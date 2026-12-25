import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageTitle } from "@/components/shell";
import { adviceFor } from "@/lib/content";
import { useHair, type HairProfile } from "@/lib/store";

export const Route = createFileRoute("/analizador")({ component: AnalyzerPage });

const CURLS = ["1A", "1B", "1C", "2A", "2B", "2C", "3A", "3B", "3C", "4A", "4B", "4C"];

type Draft = {
  type: string;
  curl: string;
  porosity: string;
  density: string;
  thickness: string;
  scalp: string;
  fiber: string;
  naturalColor: string;
  treatments: string[];
  needs: string[];
  silicones: string;
  sulfates: string;
  vegan: boolean;
  notes: string;
};

const EMPTY: Draft = {
  type: "",
  curl: "",
  porosity: "",
  density: "",
  thickness: "",
  scalp: "",
  fiber: "",
  naturalColor: "",
  treatments: [],
  needs: [],
  silicones: "Me da igual",
  sulfates: "Me da igual",
  vegan: false,
  notes: "",
};

function toggle(list: string[], value: string): string[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

function AnalyzerPage() {
  const saved = useHair((s) => s.profile);
  const setProfile = useHair((s) => s.setProfile);
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<Draft>(saved ? { ...EMPTY, ...saved } : EMPTY);
  const [done, setDone] = useState<HairProfile | null>(null);

  function choose(key: keyof Draft, value: string) {
    setDraft((d) => ({ ...d, [key]: value }));
  }

  function finish() {
    if (!draft.type || !draft.porosity || !draft.scalp || !draft.fiber) return;
    const profile: HairProfile = { ...draft, updatedAt: new Date().toISOString() };
    setProfile(profile);
    setDone(profile);
  }

  const advice = done ? adviceFor(done) : null;

  return (
    <div>
      <PageTitle title="Analizador" kicker={`Paso ${Math.min(step + 1, 8)} de 8`} />
      {advice ? (
        <div className="space-y-3">
          <article className="card px-4 py-4">
            <p className="kicker">Ficha guardada en este dispositivo</p>
            <h2 className="mt-1 text-4xl">{advice.summary}</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              {advice.steps.map((stepText) => (
                <li key={stepText}>{stepText}</li>
              ))}
            </ul>
            {advice.cautions.length > 0 ? (
              <div className="mt-3">
                {advice.cautions.map((item) => (
                  <p key={item} className="text-sm">
                    Precaución: {item}
                  </p>
                ))}
              </div>
            ) : null}
          </article>
          <div className="flex flex-wrap gap-2">
            <Link to="/asistente" className="btn btn-primary">
              Preguntar con esta ficha
            </Link>
            <button className="btn" onClick={() => { setDone(null); setStep(0); }}>
              Rehacer
            </button>
          </div>
        </div>
      ) : (
        <div className="card px-4 py-4">
          {step === 0 ? (
            <Choice title="Tipo de cabello" value={draft.type} options={["Liso", "Ondulado", "Rizado", "Afro"]} onPick={(v) => choose("type", v)} />
          ) : null}
          {step === 1 ? (
            <div>
              <h2 className="text-3xl">Patrón de rizo</h2>
              <p className="muted mb-3 text-sm">Aunque sea liso, el 1A–1C describe si tiene algo de cuerpo.</p>
              <div className="flex flex-wrap gap-2">
                {CURLS.map((curl) => (
                  <button key={curl} className="chip" data-on={draft.curl === curl} onClick={() => choose("curl", curl)}>
                    {curl}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
          {step === 2 ? (
            <Choice title="Porosidad" hint="Si dudas, elige media. La prueba del vaso no es un laboratorio." value={draft.porosity} options={["Baja", "Media", "Alta"]} onPick={(v) => choose("porosity", v)} />
          ) : null}
          {step === 3 ? (
            <div className="space-y-5">
              <Choice title="Densidad" hint="Cuántos cabellos, no lo gruesos que son." value={draft.density} options={["Baja", "Media", "Alta"]} onPick={(v) => choose("density", v)} />
              <Choice title="Grosor de la hebra" value={draft.thickness} options={["Fino", "Medio", "Grueso"]} onPick={(v) => choose("thickness", v)} />
            </div>
          ) : null}
          {step === 4 ? (
            <Choice title="Cuero cabelludo" value={draft.scalp} options={["Seco", "Normal", "Graso", "Sensible", "Con descamación"]} onPick={(v) => choose("scalp", v)} />
          ) : null}
          {step === 5 ? (
            <div className="space-y-5">
              <Choice title="Estado de la fibra" value={draft.fiber} options={["Sana", "Seca", "Dañada", "Muy dañada"]} onPick={(v) => choose("fiber", v)} />
              <Choice title="Color natural" value={draft.naturalColor} options={["Negro", "Castaño oscuro", "Castaño", "Castaño claro", "Rubio", "Pelirrojo", "Canoso", "Teñido ahora"]} onPick={(v) => choose("naturalColor", v)} />
            </div>
          ) : null}
          {step === 6 ? (
            <div className="space-y-5">
              <Multi title="Tratamientos anteriores" values={draft.treatments} options={["Ninguno", "Tinte permanente", "Semipermanente", "Decoloración", "Alisado", "Keratina", "Permanente", "Henna"]} onToggle={(v) => setDraft((d) => ({ ...d, treatments: toggle(d.treatments, v) }))} />
              <Multi title="Qué quieres trabajar" values={draft.needs} options={["Hidratación", "Definición", "Volumen", "Frizz", "Reparación", "Brillo", "Cuero cabelludo", "Color"]} onToggle={(v) => setDraft((d) => ({ ...d, needs: toggle(d.needs, v) }))} />
            </div>
          ) : null}
          {step === 7 ? (
            <div className="space-y-5">
              <Choice title="Siliconas" value={draft.silicones} options={["Sí", "No", "Me da igual"]} onPick={(v) => choose("silicones", v)} />
              <Choice title="Sulfatos" value={draft.sulfates} options={["Sí", "No", "Me da igual"]} onPick={(v) => choose("sulfates", v)} />
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={draft.vegan} onChange={(e) => setDraft((d) => ({ ...d, vegan: e.target.checked }))} />
                Prefiero fórmulas veganas
              </label>
              <label className="field">
                <span>Notas (alergias, embarazo, presupuesto)</span>
                <textarea value={draft.notes} onChange={(e) => setDraft((d) => ({ ...d, notes: e.target.value.slice(0, 400) }))} />
              </label>
            </div>
          ) : null}
          <div className="mt-5 flex gap-2">
            {step > 0 ? (
              <button className="btn" onClick={() => setStep((n) => n - 1)}>
                Atrás
              </button>
            ) : null}
            {step < 7 ? (
              <button className="btn btn-primary" onClick={() => setStep((n) => n + 1)} disabled={!canNext(step, draft)}>
                Seguir
              </button>
            ) : (
              <button className="btn btn-primary" onClick={finish} disabled={!draft.type || !draft.porosity || !draft.scalp || !draft.fiber}>
                Guardar ficha
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function canNext(step: number, draft: Draft): boolean {
  if (step === 0) return Boolean(draft.type);
  if (step === 1) return Boolean(draft.curl);
  if (step === 2) return Boolean(draft.porosity);
  if (step === 3) return Boolean(draft.density && draft.thickness);
  if (step === 4) return Boolean(draft.scalp);
  if (step === 5) return Boolean(draft.fiber && draft.naturalColor);
  return true;
}

function Choice({ title, hint, value, options, onPick }: { title: string; hint?: string; value: string; options: string[]; onPick: (v: string) => void }) {
  return (
    <div>
      <h2 className="text-3xl">{title}</h2>
      {hint ? <p className="muted mb-3 text-sm">{hint}</p> : <div className="mb-3" />}
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button key={option} className="chip" data-on={value === option} onClick={() => onPick(option)}>
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

function Multi({ title, values, options, onToggle }: { title: string; values: string[]; options: string[]; onToggle: (v: string) => void }) {
  return (
    <div>
      <h2 className="text-3xl">{title}</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => (
          <button key={option} className="chip" data-on={values.includes(option)} onClick={() => onToggle(option)}>
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
