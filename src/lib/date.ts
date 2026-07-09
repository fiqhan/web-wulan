export function dailyIndex(mod: number, date: Date = new Date()): number {
  // Deterministic for a given local date.
  // Uses local time (not UTC) so “daily” feels natural for the user.
  const y = date.getFullYear();
  const m = date.getMonth(); // 0-11
  const d = date.getDate();
  const seed = y * 10000 + (m + 1) * 100 + d;
  return mod <= 0 ? 0 : seed % mod;
}

