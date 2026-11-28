import { describe, expect, it } from "vitest";
import { about as realAbout } from "@content/about";
import { events as realEvents } from "@content/events";
import { giving as realGiving } from "@content/giving";
import { officers as realOfficers } from "@content/officers";
import { programs as realPrograms } from "@content/programs";
import { membership as realMembership } from "@content/membership";
import { services as realServices } from "@content/services";
import { site as realSite } from "@content/site";
import { localNow, monthlyDates, nthWeekdayOfMonth, weekdayOf } from "./dates";
import { expandSeries, pastEvents, upcomingOccurrences } from "./events";
import { ContentError, getVerificationItems, parseContent } from "./index";
import { programView } from "./programs";
import { EventSeries, Program } from "./schema";

/** An instant given as Pleasanton local time (PST, UTC-8, for the dates used here). */
const pst = (local: string) => new Date(`${local}:00-08:00`);

const series = (overrides: Partial<Record<string, unknown>>) =>
  EventSeries.parse({
    slug: "test-event",
    title: "Test event",
    summary: "Summary",
    kind: "meeting",
    audience: "public",
    schedule: { type: "weekly", weekday: "saturday", from: "2026-01-03", start: "07:00", end: "09:00" },
    location: { name: "Hall" },
    ...overrides,
  });

describe("dates", () => {
  it("derives weekdays from dates", () => {
    expect(weekdayOf("2026-11-09")).toBe("monday");
    expect(weekdayOf("2026-11-28")).toBe("saturday");
  });

  it("finds nth and last weekdays of a month", () => {
    expect(nthWeekdayOfMonth(2026, 12, "wednesday", 1)).toBe("2026-12-02");
    expect(nthWeekdayOfMonth(2026, 12, "wednesday", 2)).toBe("2026-12-09");
    expect(nthWeekdayOfMonth(2026, 12, "wednesday", -1)).toBe("2026-12-30");
    expect(monthlyDates(2, "wednesday", "2026-11-28", "2027-01-31")).toEqual(["2026-12-09", "2027-01-13"]);
  });

  it("reads the current date and time in Pleasanton, across daylight saving", () => {
    expect(localNow(new Date("2026-11-28T06:30:00Z"))).toEqual({ date: "2026-11-27", time: "22:30" });
    expect(localNow(new Date("2026-07-04T06:30:00Z"))).toEqual({ date: "2026-07-03", time: "23:30" });
  });
});

describe("event occurrences", () => {
  it("cancels one occurrence without changing the rest of the series", () => {
    const coffee = series({ exceptions: [{ date: "2026-12-05", status: "cancelled", note: "Hall closed" }] });
    const list = expandSeries(coffee, "2026-11-28", "2026-12-19");
    expect(list.map((o) => [o.date, o.status])).toEqual([
      ["2026-11-28", "scheduled"],
      ["2026-12-05", "cancelled"],
      ["2026-12-12", "scheduled"],
      ["2026-12-19", "scheduled"],
    ]);
    expect(list[1].note).toBe("Hall closed");
  });

  it("moves a rescheduled occurrence and keeps its original date", () => {
    const meeting = series({
      schedule: { type: "monthly", nth: 2, weekday: "wednesday", from: "2026-01-01", start: "19:00" },
      exceptions: [{ date: "2026-12-09", status: "rescheduled", to: { date: "2026-12-16", start: "18:30" } }],
    });
    const list = expandSeries(meeting, "2026-12-01", "2027-01-31");
    expect(list.map((o) => [o.date, o.start, o.status, o.originalDate])).toEqual([
      ["2026-12-16", "18:30", "rescheduled", "2026-12-09"],
      ["2027-01-13", "19:00", "scheduled", "2027-01-13"],
    ]);
  });

  it("includes an occurrence moved into the window from outside it", () => {
    const meeting = series({
      exceptions: [{ date: "2026-11-21", status: "rescheduled", to: { date: "2026-12-01" } }],
    });
    expect(expandSeries(meeting, "2026-11-30", "2026-12-04").map((o) => o.date)).toEqual(["2026-12-01"]);
  });

  it("cancels every occurrence when the whole series is cancelled", () => {
    const list = expandSeries(series({ status: "cancelled" }), "2026-11-28", "2026-12-12");
    expect(list.every((o) => o.status === "cancelled")).toBe(true);
  });

  it("drops occurrences from the upcoming list once they end", () => {
    const coffee = series({});
    const during = upcomingOccurrences([coffee], { now: pst("2026-11-28T08:30"), limit: 1 });
    expect(during[0].date).toBe("2026-11-28");
    const after = upcomingOccurrences([coffee], { now: pst("2026-11-28T09:01"), limit: 1 });
    expect(after[0].date).toBe("2026-12-05");
  });

  it("drops a past one-time event from upcoming and archives it", () => {
    const parade = series({ slug: "parade", schedule: { type: "once", date: "2026-11-09" } });
    const now = pst("2026-11-28T12:00");
    expect(upcomingOccurrences([parade], { now })).toEqual([]);
    expect(pastEvents([parade, series({})], now).map((p) => p.series.slug)).toEqual(["parade"]);
  });

  it("filters by audience and keeps the audience label on each occurrence", () => {
    const pub = series({ slug: "coffee" });
    const members = series({
      slug: "meeting",
      audience: "members",
      schedule: { type: "monthly", nth: 2, weekday: "wednesday", from: "2026-01-01", start: "19:00" },
    });
    const now = pst("2026-11-28T12:00");
    expect(upcomingOccurrences([pub, members], { now, audience: "public" }).every((o) => o.slug === "coffee")).toBe(
      true,
    );
    const all = upcomingOccurrences([pub, members], { now });
    expect(all.find((o) => o.slug === "meeting")?.audience).toBe("members");
  });
});

it("can list only the next occurrence of each series, excluding some", () => {
  const coffee = series({ slug: "coffee" });
  const meeting = series({
    slug: "meeting",
    schedule: { type: "monthly", nth: 2, weekday: "wednesday", from: "2026-01-01", start: "19:00" },
  });
  const now = pst("2026-11-28T12:00");
  expect(upcomingOccurrences([coffee, meeting], { now, distinct: true }).map((o) => o.slug)).toEqual([
    "coffee",
    "meeting",
  ]);
  expect(upcomingOccurrences([coffee, meeting], { now, distinct: true, exclude: ["coffee"] }).map((o) => o.date)).toEqual([
    "2026-12-09",
  ]);
});

describe("program status", () => {
  const scholarship = Program.parse({
    slug: "scholarship",
    name: "Scholarship",
    summary: "s",
    audience: "a",
    status: "open",
    owner: "Lead",
    cycle: { opens: "2026-01-01", deadline: "2026-12-31", eventDate: "2027-02-01" },
  });

  it("shows an open program as open until its deadline", () => {
    const v = programView(scholarship, pst("2026-12-31T12:00"));
    expect(v.effectiveStatus).toBe("open");
    expect(v.upcoming).toEqual({ deadline: "2026-12-31", eventDate: "2027-02-01" });
  });

  it("never shows a past deadline as upcoming", () => {
    const v = programView(scholarship, pst("2027-01-01T08:00"));
    expect(v.effectiveStatus).toBe("closed");
    expect(v.upcoming.deadline).toBeUndefined();
    expect(v.upcoming.opens).toBeUndefined();
  });
});

describe("content files", () => {
  const raw = {
    events: realEvents,
    programs: realPrograms,
    officers: realOfficers,
    site: realSite,
    membership: realMembership,
    services: realServices,
    about: realAbout,
    giving: realGiving,
  };

  it("are valid", () => {
    expect(() => parseContent(raw)).not.toThrow();
  });

  it("list items awaiting Post verification", async () => {
    const items = await getVerificationItems();
    expect(items.find((r) => r.record === "Event: Saturday Coffee")?.items.length).toBeGreaterThan(0);
  });

  it("fail with a readable error naming the file, record and field", () => {
    const bad = {
      ...raw,
      events: [
        ...realEvents,
        { ...realEvents[0], slug: "bad-date", schedule: { type: "once", date: "2026-02-30" } },
        { ...realEvents[0], slug: "bad-time", schedule: { ...realEvents[0].schedule, start: "10:00", end: "09:00" } },
        { ...realEvents[0], slug: "bad-program", program: "nope" },
        realEvents[0],
      ],
    };
    let message = "";
    try {
      parseContent(bad);
    } catch (e) {
      expect(e).toBeInstanceOf(ContentError);
      message = (e as Error).message;
    }
    expect(message).toContain("content/events.ts: bad-date → schedule.date: is not a real calendar date");
    expect(message).toContain("bad-time → schedule.end: must be after the start time");
    expect(message).toContain('bad-program → program: no program "nope"');
    expect(message).toContain('slug "saturday-coffee" is used more than once');
  });
});
