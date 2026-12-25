import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageTitle } from "@/components/shell";
import { newId, ROUTINE_KINDS, useHair, type Routine } from "@/lib/store";

export const Route = createFileRoute("/rutina")({ component: RoutinePage });

const WEEK = [
  { id: 1, label: "L" },
  { id: 2, label: "M" },
  { id: 3, label: "X" },
  { id: 4, label: "J" },
  { id: 5, label: "V" },
  { id: 6, label: "S" },
  { id: 0, label: "D" },
];

function blank(): Routine {
  return { id: newId(), name: "", kind: "lavado", steps: [""], days: [1, 4], time: "20:00", notes: "", active: true };
}

function RoutinePage() {
  const routines = useHair((s) => s.routines);
  const saveRoutine = useHair((s) => s.saveRoutine);
  const removeRoutine = useHair((s) => s.removeRoutine);
  const [editing, setEditing] = useState<Routine | null>(null);
  const [cursor, setCursor] = useState(() => new Date());
  const [selected, setSelected] = useState(() => new Date().toISOString().slice(0, 10));

  const grid = useMemo(() => buildMonth(cursor), [cursor]);
  const selectedDate = new Date(`${selected}T12:00:00`);
  const dayRoutines = routines.filter((routine) => routine.active && routine.days.includes(selectedDate.getDay()));

  return (
    <div>
      <PageTitle title="Mi rutina" kicker="Calendario" />
      <div className="card px-4 py-4">
        <div className="mb-3 flex items-center justify-between">
          <button className="btn" onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}>
            Anterior
          </button>
          <p className="text-2xl capitalize" style={{ fontFamily: "var(--font-display)" }}>
            {cursor.toLocaleDateString("es-ES", { month: "long", year: "numeric" })}
          </p>
          <button className="btn" onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}>
            Siguiente
          </button>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-sm">
          {WEEK.map((day) => (
            <span key={day.id} className="muted">
              {day.label}
            </span>
          ))}
          {grid.map((cell, index) =>
            cell ? (
              <button
                key={cell}
                className="chip min-h-11 px-0"
                data-on={cell === selected}
                onClick={() => setSelected(cell)}
              >
                {Number(cell.slice(8))}
                {routines.some((r) => r.active && r.days.includes(new Date(`${cell}T12:00:00`).getDay())) ? " ·" : ""}
              </button>
            ) : (
              <span key={`e-${index}`} />
            ),
          )}
        </div>
      </div>

      <section className="mt-4">
        <h2 className="text-3xl">
          {selectedDate.toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" })}
        </h2>
        {dayRoutines.length === 0 ? <p className="muted mt-2">Este día no tiene una rutina activa.</p> : null}
        <ul className="mt-3 space-y-3">
          {dayRoutines.map((routine) => (
            <li key={routine.id} className="card px-4 py-3">
              <p className="kicker">{labelOf(routine.kind)} · {routine.time}</p>
              <p className="text-2xl" style={{ fontFamily: "var(--font-display)" }}>{routine.name}</p>
              <ol className="mt-2 list-decimal pl-5">
                {routine.steps.filter(Boolean).map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-3xl">Todas</h2>
          <button className="btn btn-primary" onClick={() => setEditing(blank())}>
            Nueva
          </button>
        </div>
        <ul className="space-y-3">
          {routines.length === 0 ? <li className="muted">Todavía no hay rutinas. Crea la de lavado o la de la noche.</li> : null}
          {routines.map((routine) => (
            <li key={routine.id} className="card flex items-center justify-between gap-3 px-4 py-3">
              <div>
                <p>{routine.name || "Sin nombre"}</p>
                <p className="muted text-sm">
                  {labelOf(routine.kind)} · {routine.time} · {routine.active ? "activa" : "en pausa"}
                </p>
              </div>
              <button className="btn" onClick={() => setEditing(routine)}>
                Editar
              </button>
            </li>
          ))}
        </ul>
      </section>

      {editing ? (
        <form
          className="card mt-4 space-y-3 px-4 py-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (!editing.name.trim()) return;
            saveRoutine({ ...editing, name: editing.name.trim(), steps: editing.steps.map((s) => s.trim()).filter(Boolean) });
            setEditing(null);
          }}
        >
          <h2 className="text-3xl">Editar rutina</h2>
          <label className="field">
            <span>Nombre</span>
            <input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} placeholder="Lavado de medios a puntas" />
          </label>
          <label className="field">
            <span>Tipo</span>
            <select value={editing.kind} onChange={(e) => setEditing({ ...editing, kind: e.target.value })}>
              {ROUTINE_KINDS.map((kind) => (
                <option key={kind.id} value={kind.id}>
                  {kind.label}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Hora del aviso</span>
            <input type="time" value={editing.time} onChange={(e) => setEditing({ ...editing, time: e.target.value })} />
          </label>
          <div>
            <p className="muted mb-2 text-sm">Días</p>
            <div className="flex flex-wrap gap-2">
              {WEEK.map((day) => (
                <button
                  type="button"
                  key={day.id}
                  className="chip"
                  data-on={editing.days.includes(day.id)}
                  onClick={() =>
                    setEditing({
                      ...editing,
                      days: editing.days.includes(day.id)
                        ? editing.days.filter((d) => d !== day.id)
                        : [...editing.days, day.id],
                    })
                  }
                >
                  {day.label}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            {editing.steps.map((step, index) => (
              <label key={index} className="field">
                <span>Paso {index + 1}</span>
                <input
                  value={step}
                  onChange={(e) => {
                    const steps = [...editing.steps];
                    steps[index] = e.target.value;
                    setEditing({ ...editing, steps });
                  }}
                />
              </label>
            ))}
            <button type="button" className="btn" onClick={() => setEditing({ ...editing, steps: [...editing.steps, ""] })}>
              Añadir paso
            </button>
          </div>
          <label className="field">
            <span>Notas</span>
            <textarea value={editing.notes} onChange={(e) => setEditing({ ...editing, notes: e.target.value })} />
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={editing.active} onChange={(e) => setEditing({ ...editing, active: e.target.checked })} />
            Activa en el calendario y en los avisos
          </label>
          <div className="flex flex-wrap gap-2">
            <button className="btn btn-primary" type="submit">
              Guardar
            </button>
            <button className="btn" type="button" onClick={() => setEditing(null)}>
              Cancelar
            </button>
            {routines.some((r) => r.id === editing.id) ? (
              <button
                className="btn"
                type="button"
                onClick={() => {
                  removeRoutine(editing.id);
                  setEditing(null);
                }}
              >
                Eliminar
              </button>
            ) : null}
          </div>
        </form>
      ) : null}
      <p className="muted mt-4 text-sm">
        El aviso salta con la app abierta, cerca de la hora, si activas las notificaciones en Mi perfil. No hay un servidor empujando avisos con el móvil bloqueado.
      </p>
    </div>
  );
}

function labelOf(kind: string): string {
  return ROUTINE_KINDS.find((item) => item.id === kind)?.label ?? kind;
}

function buildMonth(cursor: Date): (string | null)[] {
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const first = new Date(year, month, 1);
  const pad = (first.getDay() + 6) % 7;
  const count = new Date(year, month + 1, 0).getDate();
  const cells: (string | null)[] = Array.from({ length: pad }, () => null);
  for (let day = 1; day <= count; day++) {
    const iso = new Date(year, month, day, 12).toISOString().slice(0, 10);
    cells.push(iso);
  }
  return cells;
}
