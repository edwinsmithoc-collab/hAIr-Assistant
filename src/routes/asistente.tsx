import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { PageTitle } from "@/components/shell";
import { consultHair } from "@/lib/ai.functions";
import { licenseIsActive, newId, profileBrief, useHair } from "@/lib/store";

export const Route = createFileRoute("/asistente")({ component: AssistantPage });

const SUGGESTIONS = [
  "¿Cómo lavo un rizo 3B sin dejarlo esponjado?",
  "¿Qué diferencia hay entre humectante y aceite?",
  "¿Puedo mezclar mi leave-in con un sérum de silicona?",
  "Explícame el orden de una rutina de cabello teñido.",
];

function AssistantPage() {
  const chats = useHair((s) => s.chats);
  const addChat = useHair((s) => s.addChat);
  const clearChat = useHair((s) => s.clearChat);
  const name = useHair((s) => s.name);
  const profile = useHair((s) => s.profile);
  const aiUse = useHair((s) => s.aiUse);
  const license = useHair((s) => s.license);
  const canAskAi = useHair((s) => s.canAskAi);
  const markAiUse = useHair((s) => s.markAiUse);
  const [text, setText] = useState("");
  const [pending, setPending] = useState(false);
  const today = new Date().toISOString().slice(0, 10);
  const used = aiUse.day === today ? aiUse.count : 0;
  const cap = licenseIsActive(license) ? 40 : 8;

  async function send(message: string) {
    const content = message.trim();
    if (!content || pending) return;
    const gate = canAskAi();
    if (!gate.ok) {
      toast.error(gate.reason);
      return;
    }
    const history = useHair.getState().chats.map((m) => ({ role: m.role, content: m.text }));
    addChat({ id: newId(), role: "user", text: content, at: new Date().toISOString() });
    setText("");
    setPending(true);
    try {
      const result = await consultHair({
        data: {
          mode: "chat",
          profile: profileBrief(name, profile),
          messages: [...history, { role: "user", content }],
        },
      });
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      markAiUse();
      addChat({ id: newId(), role: "assistant", text: result.text, at: new Date().toISOString() });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "No se pudo consultar.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div>
      <PageTitle title="Asistente" kicker="Solo cabello" />
      <p className="muted text-sm">
        Usa tu ficha si la has guardado. {used}/{cap} consultas hoy
        {licenseIsActive(license) ? " · licencia activa" : " · sin licencia, el tope es más bajo"}.
      </p>
      <div className="mt-4 space-y-3">
        {chats.length === 0 ? (
          <div className="card px-4 py-4">
            <p>Pregunta por rutinas, ingredientes, combinación de productos o un problema habitual. No es un diagnóstico médico.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {SUGGESTIONS.map((item) => (
                <button key={item} className="chip" onClick={() => void send(item)}>
                  {item}
                </button>
              ))}
            </div>
          </div>
        ) : null}
        {chats.map((message) => (
          <article
            key={message.id}
            className="card px-4 py-3"
            style={{ marginLeft: message.role === "user" ? "2rem" : 0, marginRight: message.role === "assistant" ? "1rem" : 0 }}
          >
            <p className="kicker">{message.role === "user" ? "Tú" : "hAIr"}</p>
            <p className="mt-1 whitespace-pre-wrap">{message.text}</p>
          </article>
        ))}
        {pending ? <p className="muted text-sm">Consultando…</p> : null}
      </div>
      <form
        className="mt-4 space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          void send(text);
        }}
      >
        <label className="field">
          <span>Tu pregunta</span>
          <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Tengo las puntas porosas y un cuero graso…" />
        </label>
        <div className="flex gap-2">
          <button className="btn btn-primary" type="submit" disabled={pending}>
            Enviar
          </button>
          {chats.length > 0 ? (
            <button className="btn" type="button" onClick={() => clearChat()}>
              Borrar historial
            </button>
          ) : null}
        </div>
      </form>
    </div>
  );
}
