import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageTitle } from "@/components/shell";
import { COLOR_CHAPTERS, REFLECTIONS, TONE_LEVELS } from "@/lib/content";

export const Route = createFileRoute("/colorimetria")({ component: ColorPage });

function ColorPage() {
  const [level, setLevel] = useState(7);
  const [reflect, setReflect] = useState("1");
  const tone = TONE_LEVELS[level - 1];
  const reflection = REFLECTIONS.find((item) => item.code === reflect) ?? REFLECTIONS[0];

  return (
    <div>
      <PageTitle title="Colorimetría" kicker="Teoría, no receta" />
      <img src="/gallery/color.jpg" alt="Mechas cobrizas en un fondo claro" className="mb-4 h-52 w-full rounded-3xl object-cover" />
      <section className="card px-4 py-4">
        <h2 className="text-3xl">Altura de tono</h2>
        <p className="muted mt-1 text-sm">Del 1 al 10. Elige una altura para ver el nombre habitual.</p>
        <div className="mt-3 flex gap-1">
          {TONE_LEVELS.map((item) => (
            <button
              key={item.n}
              aria-label={`Altura ${item.n}`}
              className="h-11 flex-1 rounded-full border border-line"
              style={{ background: item.swatch, outline: level === item.n ? "2px solid var(--color-deep)" : undefined, outlineOffset: 2 }}
              onClick={() => setLevel(item.n)}
            />
          ))}
        </div>
        <p className="mt-3 text-2xl" style={{ fontFamily: "var(--font-display)" }}>
          {tone?.n}. {tone?.name}
        </p>
        <p className="muted text-sm">
          {level <= 4
            ? "Al aclarar, el fondo que aparece es rojizo o naranja. Un tinte no lo salta varios tonos."
            : level <= 7
              ? "El fondo de aclaración se mueve del naranja al amarillo."
              : "En rubios claros el fondo es amarillo. El irisado lo apaga; no lo aclara más."}
        </p>
      </section>

      <section className="card mt-4 px-4 py-4">
        <h2 className="text-3xl">Reflejo</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {REFLECTIONS.map((item) => (
            <button key={item.code} className="chip" data-on={reflect === item.code} onClick={() => setReflect(item.code)}>
              .{item.code} {item.name}
            </button>
          ))}
        </div>
        <p className="mt-3">
          Ejemplo de nomenclatura, no de una marca concreta: <strong>{level}.{reflect}</strong>. {reflection?.does}
        </p>
        <p className="muted mt-2 text-sm">Confirma el código en la carta del fabricante. Un .1 no significa lo mismo en todas las casas.</p>
      </section>

      <div className="mt-4 space-y-3">
        {COLOR_CHAPTERS.map((chapter) => (
          <article key={chapter.title} className="card prose-block px-4 py-4">
            <h2 className="text-3xl">{chapter.title}</h2>
            {chapter.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-2">
                {paragraph}
              </p>
            ))}
            {chapter.warning ? <p className="mt-3 text-sm">{chapter.warning}</p> : null}
          </article>
        ))}
      </div>
    </div>
  );
}
