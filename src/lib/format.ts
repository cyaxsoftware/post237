/** Display formatting for local Pleasanton dates and times (YYYY-MM-DD, HH:mm). */

const dateFmt = (opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-US", { ...opts, timeZone: "UTC" });
const asUtc = (date: string) => new Date(`${date}T00:00:00Z`);

/** "Saturday, December 5, 2026" */
export const formatDateLong = (date: string) =>
  dateFmt({ weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(asUtc(date));

/** "Sat, Dec 5" */
export const formatDateShort = (date: string) =>
  dateFmt({ weekday: "short", month: "short", day: "numeric" }).format(asUtc(date));

/** "7 a.m.", "6:30 p.m.", "noon" */
export function formatTime(time: string): string {
  const [h, m] = time.split(":").map(Number);
  if (h === 12 && m === 0) return "noon";
  const hour = h % 12 === 0 ? 12 : h % 12;
  const suffix = h < 12 ? "a.m." : "p.m.";
  return m === 0 ? `${hour} ${suffix}` : `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** "7–9 a.m.", "11 a.m.–1 p.m.", "7 p.m.", or "" when no time is known. */
export function formatTimeRange(start?: string, end?: string): string {
  if (!start) return "";
  if (!end) return formatTime(start);
  const s = formatTime(start);
  const e = formatTime(end);
  const sameHalf = s.endsWith(e.slice(-4)) && !["noon"].includes(s) && !["noon"].includes(e);
  return sameHalf ? `${s.slice(0, -5)}–${e}` : `${s}–${e}`;
}
