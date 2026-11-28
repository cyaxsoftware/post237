import { addDays, localNow, monthlyDates, weeklyDates } from "./dates";
import type { Audience, EventSeries } from "./schema";

export type OccurrenceStatus = "scheduled" | "cancelled" | "rescheduled";

/** One dated instance of an event series, after exceptions are applied. */
export type Occurrence = {
  slug: string;
  title: string;
  summary: string;
  kind: EventSeries["kind"];
  audience: Audience;
  location: EventSeries["location"];
  recurring: boolean;
  /** The date it actually happens on. */
  date: string;
  /** The date it would have fallen on without a reschedule. */
  originalDate: string;
  start?: string;
  end?: string;
  status: OccurrenceStatus;
  note?: string;
};

/** How far outside a window to look for occurrences that were rescheduled into it. */
const RESCHEDULE_REACH_DAYS = 62;

function baseDates(series: EventSeries, from: string, to: string): string[] {
  const s = series.schedule;
  switch (s.type) {
    case "once":
      return s.date >= from && s.date <= to ? [s.date] : [];
    case "weekly":
    case "monthly": {
      const lo = s.from > from ? s.from : from;
      const hi = s.until && s.until < to ? s.until : to;
      if (lo > hi) return [];
      return s.type === "weekly" ? weeklyDates(s.weekday, lo, hi) : monthlyDates(s.nth, s.weekday, lo, hi);
    }
  }
}

/** Occurrences of one series whose actual date falls within [from, to]. */
export function expandSeries(series: EventSeries, from: string, to: string): Occurrence[] {
  const exceptions = new Map(series.exceptions.map((x) => [x.date, x]));
  const candidates = baseDates(series, addDays(from, -RESCHEDULE_REACH_DAYS), addDays(to, RESCHEDULE_REACH_DAYS));

  return candidates
    .map((date): Occurrence => {
      const base: Occurrence = {
        slug: series.slug,
        title: series.title,
        summary: series.summary,
        kind: series.kind,
        audience: series.audience,
        location: series.location,
        recurring: series.schedule.type !== "once",
        date,
        originalDate: date,
        start: series.schedule.start,
        end: series.schedule.end,
        status: series.status === "cancelled" ? "cancelled" : "scheduled",
      };
      const x = exceptions.get(date);
      if (!x || base.status === "cancelled") return base;
      if (x.status === "cancelled") return { ...base, status: "cancelled", note: x.note };
      return {
        ...base,
        date: x.to.date ?? date,
        start: x.to.start ?? base.start,
        end: x.to.end ?? base.end,
        status: "rescheduled",
        note: x.note,
      };
    })
    .filter((o) => o.date >= from && o.date <= to);
}

const sortKey = (o: Occurrence) => `${o.date}T${o.start ?? "00:00"}`;
const byTime = (a: Occurrence, b: Occurrence) => sortKey(a).localeCompare(sortKey(b));

/** True once an occurrence has ended (or its day has ended, when no end time is known). */
export function isOver(o: Occurrence, now: Date): boolean {
  const local = localNow(now);
  return `${o.date}T${o.end ?? "23:59"}` < `${local.date}T${local.time}`;
}

export type UpcomingOptions = {
  now: Date;
  limit?: number;
  /** Days ahead to include. */
  horizonDays?: number;
  audience?: Audience;
  slug?: string;
  /** Series slugs to leave out, e.g. one featured elsewhere on the page. */
  exclude?: string[];
  /** Only the next occurrence of each series. */
  distinct?: boolean;
};

/** Upcoming occurrences across series, soonest first. Cancelled occurrences stay listed and labeled. */
export function upcomingOccurrences(all: EventSeries[], opts: UpcomingOptions): Occurrence[] {
  const today = localNow(opts.now).date;
  const to = addDays(today, opts.horizonDays ?? 120);
  const list = all
    .filter(
      (s) =>
        (!opts.audience || s.audience === opts.audience) &&
        (!opts.slug || s.slug === opts.slug) &&
        !opts.exclude?.includes(s.slug),
    )
    .flatMap((s) => expandSeries(s, today, to))
    .filter((o) => !isOver(o, opts.now))
    .sort(byTime)
    .filter((o, i, all) => !opts.distinct || all.findIndex((x) => x.slug === o.slug) === i);
  return opts.limit ? list.slice(0, opts.limit) : list;
}

/** Past events for the archive: finished one-time events, plus series marked for the archive. Newest first. */
export function pastEvents(all: EventSeries[], now: Date): { series: EventSeries; occurrence: Occurrence }[] {
  return all
    .filter((s) => s.archive ?? s.schedule.type === "once")
    .flatMap((s) => {
      const first = s.schedule.type === "once" ? s.schedule.date : s.schedule.from;
      return expandSeries(s, first, localNow(now).date)
        .filter((o) => isOver(o, now))
        .slice(-1)
        .map((occurrence) => ({ series: s, occurrence }));
    })
    .sort((a, b) => byTime(b.occurrence, a.occurrence));
}
