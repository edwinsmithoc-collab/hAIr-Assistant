import { Link, useRouterState } from "@tanstack/react-router";
import { CalendarDays, FlaskConical, Home, Sparkles, UserRound } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { createDeviceId } from "@/lib/license";
import { useHair, type Routine } from "@/lib/store";

const NAV = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/rutina", label: "Rutinas", icon: CalendarDays },
  { href: "/asistente", label: "Asistente", icon: Sparkles },
  { href: "/productos", label: "Productos", icon: FlaskConical },
  { href: "/perfil", label: "Perfil", icon: UserRound },
] as const;

function dueNow(routines: Routine[], dismissed: Record<string, string>, enabled: boolean): Routine[] {
  if (!enabled) return [];
  const now = new Date();
  const day = now.getDay();
  const today = now.toISOString().slice(0, 10);
  const mins = now.getHours() * 60 + now.getMinutes();
  return routines.filter((routine) => {
    if (!routine.active || !routine.days.includes(day)) return false;
    if (dismissed[routine.id] === today) return false;
    const [h, m] = routine.time.split(":").map((n) => Number(n));
    if (Number.isNaN(h) || Number.isNaN(m)) return false;
    const at = h * 60 + m;
    return mins >= at - 10 && mins <= at + 120;
  });
}

export function Shell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const hydrated = useHair((s) => s.hydrated);
  const routines = useHair((s) => s.routines);
  const notifications = useHair((s) => s.settings.notifications);
  const dismissed = useHair((s) => s.dismissedReminders);
  const dismissReminder = useHair((s) => s.dismissReminder);
  const [due, setDue] = useState<Routine[]>([]);

  useEffect(() => {
    let live = true;
    void useHair.persist.rehydrate().finally(() => {
      if (live) useHair.getState().markHydrated();
    });
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    if (!useHair.getState().license.deviceId) {
      void createDeviceId().then((id) => useHair.getState().setDeviceId(id));
    }
  }, [hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    const tick = () => {
      const next = dueNow(useHair.getState().routines, useHair.getState().dismissedReminders, useHair.getState().settings.notifications);
      setDue(next);
      if (typeof Notification !== "undefined" && Notification.permission === "granted") {
        const today = new Date().toISOString().slice(0, 10);
        for (const routine of next) {
          const token = `${routine.id}:${today}`;
          if (sessionStorage.getItem(token)) continue;
          sessionStorage.setItem(token, "1");
          new Notification("hAIr Assistant", { body: `Toca ${routine.name}.` });
        }
      }
    };
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, [hydrated, routines, notifications, dismissed]);

  return (
    <>
      <div className="shell">
        {hydrated ? (
          <>
            {due.map((routine) => (
              <div key={routine.id} className="card mb-3 flex items-center justify-between gap-3 px-4 py-3">
                <p>
                  <span className="kicker">Recordatorio</span>
                  <br />
                  {routine.name} · {routine.time}
                </p>
                <button
                  className="btn"
                  onClick={() => dismissReminder(routine.id, new Date().toISOString().slice(0, 10))}
                >
                  Hecho
                </button>
              </div>
            ))}
            <div className="page-enter" key={pathname}>
              {children}
            </div>
          </>
        ) : (
          <div className="pt-16">
            <p className="kicker">hAIr Assistant</p>
            <h1 className="mt-2 text-5xl">Preparando tu tocador</h1>
          </div>
        )}
      </div>
      <nav className="dock" aria-label="Principal">
        {NAV.map((item) => {
          const on = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link key={item.href} to={item.href} data-on={on} aria-current={on ? "page" : undefined}>
              <Icon size={20} strokeWidth={1.75} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}

export function PageTitle({ title, kicker }: { title: string; kicker?: string }) {
  return (
    <header className="mb-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <Link to="/" className="btn btn-ghost">
          Inicio
        </Link>
        {kicker ? <p className="kicker">{kicker}</p> : null}
      </div>
      <h1 className="text-5xl leading-none">{title}</h1>
    </header>
  );
}
