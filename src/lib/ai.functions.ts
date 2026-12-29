import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "./auth/middleware";

type ChatTurn = { role: "user" | "assistant"; content: string };

export type ConsultResult =
  | { ok: true; text: string }
  | { ok: false; error: string };

const HAIR_SYSTEM = `Eres la asesora de hAIr Assistant, especialista en cuidado, mantenimiento, color y peluquería del cabello (liso, ondulado, rizado y afro). Respondes siempre en español, con tono profesional, claro y cercano, sin infantilizar.
Reglas:
- Adapta la respuesta a la ficha capilar que te pasen. Si no hay ficha, dilo y pregunta solo lo imprescindible.
- No diagnostiques enfermedades de la piel ni del cuero cabelludo. Si hay dolor, caída súbita, placas o heridas, recomienda consultar a dermatología.
- No des fórmulas caseras de decoloración ni mezclas de oxidante. La colorimetría se explica como teoría, con prueba de mecha y prueba de alergia, y las correcciones grandes se derivan a un profesional.
- Recomienda tipos de producto y cómo usarlos, no marcas inventadas como si existieran.
- Si la pregunta no es de cabello, piel del cuero cabelludo o cosmética capilar, reconduce con una frase.
- Sé concreta: rutina en pasos cuando pidan una rutina. Nada de relleno.`;

function clip(value: string, max: number): string {
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

function sanitize(input: unknown): {
  mode: "chat" | "label" | "hair";
  messages: ChatTurn[];
  profile: string;
  image: string;
} {
  const data = (input ?? {}) as {
    mode?: string;
    messages?: ChatTurn[];
    profile?: string;
    image?: string;
  };
  const mode = data.mode === "label" || data.mode === "hair" ? data.mode : "chat";
  const messages = Array.isArray(data.messages) ? data.messages.slice(-10) : [];
  const clean: ChatTurn[] = [];
  for (const turn of messages) {
    if (!turn || (turn.role !== "user" && turn.role !== "assistant")) continue;
    const content = clip(String(turn.content ?? ""), 1800);
    if (content) clean.push({ role: turn.role, content });
  }
  const image = typeof data.image === "string" ? data.image : "";
  if (image.length > 1_400_000) throw new Error("La foto es demasiado pesada. Prueba con una más pequeña.");
  if (image && !/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(image)) throw new Error("La imagen no tiene un formato válido.");
  return {
    mode,
    messages: clean,
    profile: clip(String(data.profile ?? ""), 1800),
    image,
  };
}

export const consultHair = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(sanitize)
  .handler(async ({ data, context }): Promise<ConsultResult> => {
    // A shared development identity must never consume the owner's paid API.
    if (!context.userId || context.userId === "dev-user") {
      return { ok: false, error: "Inicia sesión con una cuenta verificada para usar la IA." };
    }
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) {
      return {
        ok: false,
        error:
          "La inteligencia artificial no está disponible en este entorno. El resto de la aplicación sigue funcionando.",
      };
    }
    if (data.mode === "chat" && data.messages.length === 0) {
      return { ok: false, error: "Escribe una pregunta." };
    }
    if ((data.mode === "label" || data.mode === "hair") && !data.image && data.messages.length === 0) {
      return { ok: false, error: "Falta la foto o el texto." };
    }

    const profileLine = data.profile
      ? `Ficha de la persona:\n${data.profile}`
      : "No hay ficha capilar todavía.";

    let messages: unknown[];
    if (data.mode === "chat") {
      messages = [
        { role: "system", content: `${HAIR_SYSTEM}\n\n${profileLine}` },
        ...data.messages,
      ];
    } else if (data.mode === "label") {
      const ask =
        data.messages[0]?.content ||
        "Transcribe únicamente los ingredientes que se lean en la etiqueta.";
      const content: unknown[] = [
        {
          type: "text",
          text: `${ask}\nResponde SOLO con JSON válido: {"ingredients":["nombre INCI"],"note":"si algo no se lee, dilo aquí"}. No inventes ingredientes que no estén escritos. Si la foto no es una etiqueta, ingredients debe ser [] y explícalo en note.`,
        },
      ];
      if (data.image) content.push({ type: "image_url", image_url: { url: data.image } });
      messages = [
        {
          role: "system",
          content:
            "Transcribes etiquetas cosméticas. No completas listas de memoria. No das un análisis químico inventado: solo lo legible.",
        },
        { role: "user", content },
      ];
    } else {
      const content: unknown[] = [
        {
          type: "text",
          text: `Observa esta fotografía de cabello. ${profileLine}\nResponde SOLO JSON: {"visible":true|false,"observaciones":["solo lo que se ve"],"limites":["qué no se puede afirmar con esta foto"],"aviso":"orientación visual, no diagnóstico"}. Si no se ve cabello con claridad, visible=false y no inventes tipo de rizo, porosidad ni diagnóstico.`,
        },
      ];
      if (data.image) content.push({ type: "image_url", image_url: { url: data.image } });
      messages = [
        {
          role: "system",
          content:
            "Describes únicamente rasgos visibles del cabello en una foto. No diagnosticas. No inventas porosidad ni historia química si no se ve.",
        },
        { role: "user", content },
      ];
    }

    const { aiBudget } = await import("./ai-budget.server");
    const release = aiBudget.acquire(context.userId);
    if (!release) return { ok: false, error: "Límite temporal de consultas alcanzado. Inténtalo más tarde." };
    try {
      const res = await fetch("https://api.x.ai/v1/chat/completions", {
        method: "POST",
        redirect: "error",
        signal: AbortSignal.timeout(45_000),
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "grok-4.5",
          temperature: data.mode === "chat" ? 0.4 : 0.1,
          max_tokens: 700,
          messages,
        }),
      });

      if (!res.ok) {
        return { ok: false, error: `La IA no pudo responder (error ${res.status}). Inténtalo de nuevo en un momento.` };
      }
      const body = (await res.json()) as {
        choices?: { message?: { content?: string } }[];
      };
      const text = body.choices?.[0]?.message?.content?.trim() ?? "";
      if (!text) return { ok: false, error: "La IA devolvió una respuesta vacía." };
      return { ok: true, text };
    } catch {
      return { ok: false, error: "No se pudo completar la consulta. Inténtalo más tarde." };
    } finally { release(); }
  });
