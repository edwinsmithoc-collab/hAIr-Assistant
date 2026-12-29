/** Per-process bounded budget. For horizontally scaled deployments add a shared gateway quota. */
type Window = { minute: number; count: number };
export function createAiBudget(now = Date.now) {
  const members = new Map<string, Window>();
  let total: Window = { minute: -1, count: 0 };
  let daily = { day: -1, count: 0 };
  let running = 0;
  return {
    acquire(userId: string): (() => void) | null {
      if (!userId || userId === "dev-user") return null;
      const t = now(), minute = Math.floor(t / 60000), day = Math.floor(t / 86400000);
      if (daily.day !== day) daily = { day, count: 0 };
      if (total.minute !== minute) {
        total = { minute, count: 0 };
        members.clear();
      }
      const user = members.get(userId) ?? { minute, count: 0 };
      if (user.count >= 6 || total.count >= 30 || daily.count >= 200 || running >= 4) return null;
      user.count++; total.count++; daily.count++; running++; members.set(userId, user);
      let released = false;
      return () => { if (!released) { released = true; running--; } };
    },
  };
}
export const aiBudget = createAiBudget();
