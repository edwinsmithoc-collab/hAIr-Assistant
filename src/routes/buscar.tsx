import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageTitle } from "@/components/shell";
import { searchLibrary } from "@/lib/content";
import { useHair } from "@/lib/store";

export const Route = createFileRoute("/buscar")({
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search.q === "string" ? search.q : "",
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const navigate = useNavigate();
  const [text, setText] = useState(q);
  const products = useHair((s) => s.products);
  const routines = useHair((s) => s.routines);
  const library = useMemo(() => searchLibrary(text), [text]);
  const needle = text.trim().toLowerCase();
  const own =
    needle.length < 2
      ? []
      : [
          ...products
            .filter((p) => `${p.name} ${p.brand} ${p.category} ${p.ingredients}`.toLowerCase().includes(needle))
            .map((p) => ({ title: p.name, href: "/productos", kind: p.category, text: p.brand || "Tu producto" })),
          ...routines
            .filter((r) => `${r.name} ${r.kind} ${r.notes}`.toLowerCase().includes(needle))
            .map((r) => ({ title: r.name, href: "/rutina", kind: "Rutina", text: r.time })),
        ];
  const hits = [...own, ...library];

  function open(href: string) {
    const [path, query] = href.split("?");
    const search = Object.fromEntries(new URLSearchParams(query ?? ""));
    void navigate({ to: (path || "/") as never, search: search as never });
  }

  return (
    <div>
      <PageTitle title="Buscar" kicker="Biblioteca y tu tocador" />
      <label className="field">
        <span>Escribe al menos dos letras</span>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Cutícula, glicerina, trenza…" />
      </label>
      <ul className="mt-4 space-y-3">
        {needle.length >= 2 && hits.length === 0 ? <li className="muted">Nada con ese texto.</li> : null}
        {hits.map((hit) => (
          <li key={`${hit.href}-${hit.title}`} className="card px-4 py-3">
            <p className="kicker">{hit.kind}</p>
            <button className="mt-1 block text-left text-2xl" style={{ fontFamily: "var(--font-display)" }} onClick={() => open(hit.href)}>
              {hit.title}
            </button>
            <p className="muted mt-1 text-sm">{hit.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
