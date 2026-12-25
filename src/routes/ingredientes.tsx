import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { PageTitle } from "@/components/shell";
import { consultHair } from "@/lib/ai.functions";
import { lookupIngredient, splitInci, type Ingredient } from "@/lib/content";
import { compressImage } from "@/lib/images";
import { useHair } from "@/lib/store";

export const Route = createFileRoute("/ingredientes")({ component: IngredientsPage });

type Row = { label: string; known: Ingredient | null };

function IngredientsPage() {
  const canAskAi = useHair((s) => s.canAskAi);
  const markAiUse = useHair((s) => s.markAiUse);
  const [raw, setRaw] = useState("");
  const [where, setWhere] = useState("Aclarado");
  const [rows, setRows] = useState<Row[] | null>(null);
  const [photoNote, setPhotoNote] = useState("");
  const [preview, setPreview] = useState("");
  const [pending, setPending] = useState(false);

  function explain(list: string) {
    const names = splitInci(list);
    setRows(names.map((label) => ({ label, known: lookupIngredient(label) ?? null })));
  }

  async function readPhoto() {
    if (!preview) {
      toast.error("Elige una foto de la etiqueta.");
      return;
    }
    const gate = canAskAi();
    if (!gate.ok) {
      toast.error(gate.reason);
      return;
    }
    setPending(true);
    setPhotoNote("");
    try {
      const result = await consultHair({
        data: {
          mode: "label",
          image: preview,
          messages: [{ role: "user", content: "Lee la lista INCI de esta etiqueta." }],
        },
      });
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      markAiUse();
      const parsed = parseIngredients(result.text);
      if (!parsed) {
        setPhotoNote(result.text);
        toast.error("La lectura no llegó como lista. No he inventado ingredientes.");
        return;
      }
      setPhotoNote(parsed.note);
      if (parsed.ingredients.length === 0) {
        setRows([]);
        return;
      }
      const joined = parsed.ingredients.join(", ");
      setRaw(joined);
      explain(joined);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "No se pudo leer la foto.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div>
      <PageTitle title="Ingredientes" kicker="INCI" />
      <p className="muted">
        La explicación sale de una ficha local. Si un nombre no está, se dice. La foto solo transcribe lo que el modelo alcance a leer.
      </p>
      <label className="field mt-4">
        <span>Lista de ingredientes</span>
        <textarea value={raw} onChange={(e) => setRaw(e.target.value)} placeholder="Aqua, Glycerin, Cetyl Alcohol…" />
      </label>
      <label className="field mt-3">
        <span>Dónde va el producto</span>
        <select value={where} onChange={(e) => setWhere(e.target.value)}>
          <option>Aclarado</option>
          <option>Sin aclarado</option>
          <option>Tinte u oxidante</option>
        </select>
      </label>
      <button className="btn btn-primary mt-3" onClick={() => explain(raw)} disabled={!raw.trim()}>
        Analizar lista
      </button>

      <div className="card mt-5 px-4 py-4">
        <h2 className="text-3xl">Foto de la etiqueta</h2>
        <p className="muted mt-1 text-sm">Se comprime en el dispositivo y se envía solo cuando pulsas leer. Si la IA no está, no se simula una lectura.</p>
        <input
          className="mt-3"
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            void compressImage(file, 1100, 0.7).then(setPreview).catch((error: unknown) => {
              toast.error(error instanceof Error ? error.message : "Imagen no válida");
            });
          }}
        />
        {preview ? <img src={preview} alt="Etiqueta elegida" className="mt-3 max-h-64 rounded-2xl object-contain" /> : null}
        <button className="btn mt-3" disabled={pending || !preview} onClick={() => void readPhoto()}>
          {pending ? "Leyendo…" : "Leer etiqueta"}
        </button>
        {photoNote ? <p className="mt-3 text-sm">{photoNote}</p> : null}
      </div>

      {rows ? (
        <ul className="mt-5 space-y-3">
          {rows.length === 0 ? <li className="muted">No hay ingredientes que mostrar.</li> : null}
          {rows.map((row, index) => (
            <li key={`${row.label}-${index}`} className="card px-4 py-3">
              <p className="kicker">{row.known ? row.known.role : "Sin ficha local"}</p>
              <h3 className="text-2xl">{row.label}</h3>
              {row.known ? (
                <>
                  <p className="mt-1">{row.known.about}</p>
                  {row.known.caution ? <p className="mt-2 text-sm">Precaución: {row.known.caution}</p> : null}
                  <ContextNote item={row.known} where={where} index={index} total={rows.length} />
                </>
              ) : (
                <p className="muted mt-1 text-sm">No está en la base de esta versión. No invento para qué sirve.</p>
              )}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function ContextNote({ item, where, index, total }: { item: Ingredient; where: string; index: number; total: number }) {
  const early = index < Math.min(5, total);
  if (where === "Sin aclarado" && early && /Alcohol Denat|Isopropyl/.test(item.name)) {
    return <p className="mt-2 text-sm">En un leave-in, y tan arriba de la lista, este solvente puede resecar.</p>;
  }
  if (where === "Aclarado" && /Alcohol Denat|Isopropyl/.test(item.name)) {
    return <p className="mt-2 text-sm">En un aclarado pesa menos: se va con el agua.</p>;
  }
  if (where === "Tinte u oxidante" && /Phenylenediamine|Toluene-2,5|Resorcinol|Hydrogen Peroxide|Ammonium/.test(item.name)) {
    return <p className="mt-2 text-sm">En coloración oxidativa: prueba de parche y no aplicar sobre cuero irritado.</p>;
  }
  return null;
}

function parseIngredients(text: string): { ingredients: string[]; note: string } | null {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  try {
    const data = JSON.parse(text.slice(start, end + 1)) as { ingredients?: unknown; note?: unknown };
    if (!Array.isArray(data.ingredients)) return null;
    const ingredients = data.ingredients.filter((item): item is string => typeof item === "string" && item.trim().length > 1).map((item) => item.trim());
    return { ingredients, note: typeof data.note === "string" ? data.note : "" };
  } catch {
    return null;
  }
}
