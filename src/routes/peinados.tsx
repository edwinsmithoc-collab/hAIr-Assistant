import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageTitle } from "@/components/shell";
import { LOOK_FILTERS, LOOKS } from "@/lib/content";
import { useHair } from "@/lib/store";

export const Route = createFileRoute("/peinados")({ component: LooksPage });

function LooksPage() {
  const [filter, setFilter] = useState("Todos");
  const favorites = useHair((s) => s.favoriteLooks);
  const toggle = useHair((s) => s.toggleLook);
  const visible = LOOKS.filter((look) => filter === "Todos" || (look.tags as readonly string[]).includes(filter));

  return (
    <div>
      <PageTitle title="Cortes y peinados" kicker="Inspiración" />
      <div className="flex gap-2 overflow-x-auto pb-2">
        {LOOK_FILTERS.map((item) => (
          <button key={item} className="chip shrink-0" data-on={filter === item} onClick={() => setFilter(item)}>
            {item}
          </button>
        ))}
      </div>
      {visible.length === 0 ? <p className="muted mt-4">Esta selección no tiene una foto en ese filtro.</p> : null}
      <ul className="mt-3 space-y-4">
        {visible.map((look) => (
          <li key={look.id} className="card overflow-hidden">
            <img src={look.image} alt={look.title} className="h-80 w-full object-cover" />
            <div className="px-4 py-3">
              <p className="kicker">{look.tags.join(" · ")}</p>
              <h2 className="text-4xl">{look.title}</h2>
              <p className="mt-1">{look.blurb}</p>
              <button className="btn mt-3" onClick={() => toggle(look.id)}>
                {favorites.includes(look.id) ? "En favoritos" : "Guardar"}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
