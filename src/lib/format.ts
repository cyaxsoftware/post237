/** Display formatting for local Pleasanton dates and times (YYYY-MM-DD, HH:mm). */

const dateFmt = (opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-US", { ...opts, timeZone: "UTC" });
const asUtc = (date: string) => new Date(`${date}T00:00:00Z`);

/** "Saturday, December 5, 2026" */
export const formatDateLong = (date: string) =>
  dateFmt({ weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(asUtc(date));

/** "December 5, 2026" */
export const formatDate = (date: string) =>
  dateFmt({ month: "long", day: "numeric", year: "numeric" }).format(asUtc(date));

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

const ORDINAL: Record<number, string> = { 1: "First", 2: "Second", 3: "Third", 4: "Fourth", [-1]: "Last" };
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

type ScheduleLike =
  | { type: "once"; date: string; start?: string; end?: string }
  | { type: "weekly"; weekday: string; start?: string; end?: string }
  | { type: "monthly"; nth: number; weekday: string; start?: string; end?: string };

/** "Every Saturday, 7–9 a.m.", "Second Wednesday of every month, 7 p.m.", "Saturday, September 19, 2026, 5 p.m." */
export function describeSchedule(s: ScheduleLike): string {
  const when =
    s.type === "once"
      ? formatDateLong(s.date)
      : s.type === "weekly"
        ? `Every ${cap(s.weekday)}`
        : `${ORDINAL[s.nth]} ${cap(s.weekday)} of every month`;
  const time = formatTimeRange(s.start, s.end);
  return time ? `${when}, ${time}` : when;
}

/** "December 2026" */
export const formatMonth = (date: string) => dateFmt({ month: "long", year: "numeric" }).format(asUtc(date));
