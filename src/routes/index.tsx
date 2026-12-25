import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  BookOpen,
  CalendarHeart,
  Droplets,
  FlaskConical,
  Images,
  Palette,
  ScanSearch,
  Scissors,
  Sparkles,
  UserRound,
} from "lucide-react";
import { useState } from "react";
import { useHair } from "@/lib/store";

export const Route = createFileRoute("/")({ component: Home });

const TILES = [
  { to: "/asistente", title: "Asistente IA", text: "Dudas, rutinas y cómo usar cada producto.", icon: Sparkles },
  { to: "/analizador", title: "Analizador", text: "Tipo, porosidad, fibra y una ficha tuya.", icon: ScanSearch },
  { to: "/rutina", title: "Mi rutina", text: "Lavado, hidratación, calor y noches.", icon: CalendarHeart },
  { to: "/ingredientes", title: "Ingredientes", text: "INCI explicado, con precauciones reales.", icon: FlaskConical },
  { to: "/colorimetria", title: "Colorimetría", text: "Alturas, reflejos y seguridad del tinte.", icon: Palette },
  { to: "/productos", title: "Mis productos", text: "Tu tocador: marca, foto y nota.", icon: Droplets },
  { to: "/academia", title: "Academia", text: "Peluquería explicada, con un quiz corto.", icon: BookOpen },
  { to: "/evolucion", title: "Mi evolución", text: "Fotos, fechas y cambios de rutina.", icon: Images },
  { to: "/peinados", title: "Cortes", text: "Inspiración por largo y textura.", icon: Scissors },
  { to: "/perfil", title: "Mi perfil", text: "Ficha, favoritos, avisos y licencia.", icon: UserRound },
] as const;

function hello(name: string): string {
  const h = new Date().getHours();
  const greet = h < 12 ? "Buenos días" : h < 20 ? "Buenas tardes" : "Buenas noches";
  return name ? `${greet}, ${name}` : greet;
}

function Home() {
  const name = useHair((s) => s.name);
  const profile = useHair((s) => s.profile);
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  return (
    <div>
      <p className="kicker">Photo & care</p>
      <div className="mt-2 flex items-end justify-between gap-4">
        <div>
          <h1 className="text-6xl leading-[0.9]">
            h<em className="text-deep">AI</em>r
          </h1>
          <p className="mt-1 text-lg">Assistant</p>
        </div>
        <img src="/gallery/ritual.jpg" alt="Ritual de cuidado: frascos, peine y un mechón" className="h-24 w-32 rounded-2xl object-cover" />
      </div>
      <p className="mt-4 text-2xl" style={{ fontFamily: "var(--font-display)" }}>
        {hello(name)}
      </p>
      <p className="muted mt-1 max-w-prose">
        El cabello se cuida con criterio, no con prisas. Diez herramientas, una ficha y tus datos en este dispositivo.
      </p>

      {profile?.type ? (
        <p className="card mt-4 px-4 py-3 text-sm">
          Ficha: {profile.type}
          {profile.curl ? ` ${profile.curl}` : ""} · porosidad {profile.porosity.toLowerCase()} · {profile.fiber.toLowerCase()}
        </p>
      ) : (
        <Link to="/analizador" className="btn btn-primary mt-4">
          Crear mi ficha capilar
        </Link>
      )}

      <form
        className="mt-5"
        onSubmit={(e) => {
          e.preventDefault();
          void navigate({ to: "/buscar", search: { q: q.trim() } });
        }}
      >
        <label className="field">
          <span>Buscar en la academia, ingredientes y peinados</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Porosidad, PPD, bob…" />
        </label>
      </form>

      <div className="mt-5 grid grid-cols-2 gap-3">
        {TILES.map((tile) => {
          const Icon = tile.icon;
          return (
            <Link key={tile.to} to={tile.to} className="tile">
              <span className="icon-blob">
                <Icon size={18} strokeWidth={1.75} />
              </span>
              <strong>{tile.title}</strong>
              <small>{tile.text}</small>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
