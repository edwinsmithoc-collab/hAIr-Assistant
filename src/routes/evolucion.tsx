import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { PageTitle } from "@/components/shell";
import { consultHair } from "@/lib/ai.functions";
import { compressImage } from "@/lib/images";
import { newId, profileBrief, useHair, type JournalEntry } from "@/lib/store";

export const Route = createFileRoute("/evolucion")({ component: JournalPage });

function blank(): JournalEntry {
  return { id: newId(), date: new Date().toISOString().slice(0, 10), note: "", routineChange: "", treatment: "", photo: "" };
}

function JournalPage() {
  const journal = useHair((s) => s.journal);
  const saveJournal = useHair((s) => s.saveJournal);
  const removeJournal = useHair((s) => s.removeJournal);
  const name = useHair((s) => s.name);
  const profile = useHair((s) => s.profile);
  const canAskAi = useHair((s) => s.canAskAi);
  const markAiUse = useHair((s) => s.markAiUse);
  const [editing, setEditing] = useState<JournalEntry | null>(null);
  const [left, setLeft] = useState("");
  const [right, setRight] = useState("");
  const [reading, setReading] = useState("");
  const [pending, setPending] = useState(false);
  const ordered = [...journal].sort((a, b) => b.date.localeCompare(a.date));
  const a = ordered.find((item) => item.id === left);
  const b = ordered.find((item) => item.id === right);

  async function readPhoto(photo: string) {
    const gate = canAskAi();
    if (!gate.ok) {
      toast.error(gate.reason);
      return;
    }
    setPending(true);
    setReading("");
    try {
      const result = await consultHair({
        data: { mode: "hair", image: photo, profile: profileBrief(name, profile), messages: [] },
      });
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      markAiUse();
      setReading(result.text);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "No se pudo analizar la foto.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div>
      <PageTitle title="Mi evolución" kicker="Diario" />
      <button className="btn btn-primary" onClick={() => setEditing(blank())}>
        Nueva entrada
      </button>
      <ul className="mt-4 space-y-3">
        {ordered.length === 0 ? <li className="muted">Cuando subas una foto con fecha, podrás compararla con otra.</li> : null}
        {ordered.map((entry) => (
          <li key={entry.id} className="card overflow-hidden">
            {entry.photo ? <img src={entry.photo} alt={`Cabello el ${entry.date}`} className="h-56 w-full object-cover" /> : null}
            <div className="px-4 py-3">
              <p className="kicker">{new Date(`${entry.date}T12:00:00`).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" })}</p>
              <p className="mt-1">{entry.note || "Sin observación."}</p>
              {entry.routineChange ? <p className="mt-2 text-sm">Cambio de rutina: {entry.routineChange}</p> : null}
              {entry.treatment ? <p className="text-sm">Tratamiento: {entry.treatment}</p> : null}
              <div className="mt-3 flex flex-wrap gap-2">
                <button className="btn" onClick={() => setEditing(entry)}>Editar</button>
                <button className="btn" onClick={() => removeJournal(entry.id)}>Eliminar</button>
                {entry.photo ? (
                  <button className="btn" disabled={pending} onClick={() => void readPhoto(entry.photo)}>
                    {pending ? "Mirando…" : "Lectura visual"}
                  </button>
                ) : null}
              </div>
            </div>
          </li>
        ))}
      </ul>

      {reading ? (
        <article className="card mt-4 px-4 py-4">
          <p className="kicker">Lectura del modelo</p>
          <p className="mt-2 whitespace-pre-wrap text-sm">{reading}</p>
          <p className="muted mt-2 text-sm">Es lo que devolvió la IA sobre esta foto. No es un diagnóstico ni una porosidad medida.</p>
        </article>
      ) : null}

      {ordered.filter((entry) => entry.photo).length >= 2 ? (
        <section className="card mt-5 px-4 py-4">
          <h2 className="text-3xl">Comparar</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <SelectDate label="Antes" value={left} onChange={setLeft} entries={ordered} />
            <SelectDate label="Después" value={right} onChange={setRight} entries={ordered} />
          </div>
          {a?.photo && b?.photo ? (
            <div className="mt-3 grid grid-cols-2 gap-2">
              <figure>
                <img src={a.photo} alt="" className="h-52 w-full rounded-2xl object-cover" />
                <figcaption className="muted mt-1 text-sm">{a.date}</figcaption>
              </figure>
              <figure>
                <img src={b.photo} alt="" className="h-52 w-full rounded-2xl object-cover" />
                <figcaption className="muted mt-1 text-sm">{b.date}</figcaption>
              </figure>
            </div>
          ) : null}
        </section>
      ) : null}

      {editing ? (
        <form
          className="card mt-4 space-y-3 px-4 py-4"
          onSubmit={(e) => {
            e.preventDefault();
            saveJournal(editing);
            setEditing(null);
          }}
        >
          <h2 className="text-3xl">Entrada</h2>
          <label className="field">
            <span>Fecha</span>
            <input type="date" value={editing.date} onChange={(e) => setEditing({ ...editing, date: e.target.value })} required />
          </label>
          <label className="field">
            <span>Observación</span>
            <textarea value={editing.note} onChange={(e) => setEditing({ ...editing, note: e.target.value })} />
          </label>
          <label className="field">
            <span>Cambio de rutina</span>
            <input value={editing.routineChange} onChange={(e) => setEditing({ ...editing, routineChange: e.target.value })} />
          </label>
          <label className="field">
            <span>Tratamiento hecho</span>
            <input value={editing.treatment} onChange={(e) => setEditing({ ...editing, treatment: e.target.value })} />
          </label>
          <label className="field">
            <span>Fotografía</span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                void compressImage(file)
                  .then((photo) => setEditing({ ...editing, photo }))
                  .catch((error: unknown) => toast.error(error instanceof Error ? error.message : "Foto no válida"));
              }}
            />
          </label>
          {editing.photo ? <img src={editing.photo} alt="" className="h-40 rounded-2xl object-cover" /> : null}
          <div className="flex gap-2">
            <button className="btn btn-primary" type="submit">Guardar</button>
            <button className="btn" type="button" onClick={() => setEditing(null)}>Cancelar</button>
          </div>
        </form>
      ) : null}
    </div>
  );
}

function SelectDate({ label, value, onChange, entries }: { label: string; value: string; onChange: (v: string) => void; entries: JournalEntry[] }) {
  return (
    <label className="field">
      <span>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">Elegir</option>
        {entries.filter((entry) => entry.photo).map((entry) => (
          <option key={entry.id} value={entry.id}>
            {entry.date}
          </option>
        ))}
      </select>
    </label>
  );
}
