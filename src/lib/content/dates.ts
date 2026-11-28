import type { Weekday } from "./schema";

/**
 * Calendar math on local Pleasanton dates (YYYY-MM-DD strings). Dates are treated as
 * plain calendar days, computed in UTC so the machine's own time zone never matters.
 */

export const POST_TIME_ZONE = "America/Los_Angeles";

const WEEKDAYS: Weekday[] = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

const toUtc = (date: string) => new Date(`${date}T00:00:00Z`);
const fromUtc = (d: Date) => d.toISOString().slice(0, 10);

export function weekdayOf(date: string): Weekday {
  return WEEKDAYS[toUtc(date).getUTCDay()];
}

export function addDays(date: string, days: number): string {
  const d = toUtc(date);
  d.setUTCDate(d.getUTCDate() + days);
  return fromUtc(d);
}

/** The local date and time in Pleasanton at an instant, e.g. { date: "2026-11-28", time: "07:30" }. */
export function localNow(now: Date): { date: string; time: string } {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: POST_TIME_ZONE,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  return { date: `${parts.year}-${parts.month}-${parts.day}`, time: `${parts.hour}:${parts.minute}` };
}

/** All dates in [from, to] falling on a weekday. */
export function weeklyDates(weekday: Weekday, from: string, to: string): string[] {
  const offset = (WEEKDAYS.indexOf(weekday) - toUtc(from).getUTCDay() + 7) % 7;
  const out: string[] = [];
  for (let d = addDays(from, offset); d <= to; d = addDays(d, 7)) out.push(d);
  return out;
}

/** The nth (1-4, or -1 for last) weekday of a month, or null when it does not exist. */
export function nthWeekdayOfMonth(year: number, month: number, weekday: Weekday, nth: number): string | null {
  const target = WEEKDAYS.indexOf(weekday);
  if (nth === -1) {
    const last = new Date(Date.UTC(year, month, 0));
    last.setUTCDate(last.getUTCDate() - ((last.getUTCDay() - target + 7) % 7));
    return fromUtc(last);
  }
  const first = new Date(Date.UTC(year, month - 1, 1));
  first.setUTCDate(1 + ((target - first.getUTCDay() + 7) % 7) + (nth - 1) * 7);
  return first.getUTCMonth() === month - 1 ? fromUtc(first) : null;
}

/** All nth-weekday dates in [from, to]. */
export function monthlyDates(nth: number, weekday: Weekday, from: string, to: string): string[] {
  const out: string[] = [];
  let year = Number(from.slice(0, 4));
  let month = Number(from.slice(5, 7));
  const endKey = to.slice(0, 7);
  while (`${year}-${String(month).padStart(2, "0")}` <= endKey) {
    const d = nthWeekdayOfMonth(year, month, weekday, nth);
    if (d && d >= from && d <= to) out.push(d);
    month += 1;
    if (month > 12) {
      month = 1;
      year += 1;
    }
  }
  return out;
}
