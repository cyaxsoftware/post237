import { describe, expect, it } from "vitest";
import { describeSchedule, formatDate, formatDateLong, formatDateShort, formatMonth, formatTime, formatTimeRange } from "./format";

describe("format", () => {
  it("formats dates from the calendar date, not the machine time zone", () => {
    expect(formatDateLong("2026-12-05")).toBe("Saturday, December 5, 2026");
    expect(formatDateShort("2026-12-09")).toBe("Wed, Dec 9");
    expect(formatDate("2016-11-12")).toBe("November 12, 2016");
  });

  it("formats times and ranges", () => {
    expect(formatTime("07:00")).toBe("7 a.m.");
    expect(formatTime("18:30")).toBe("6:30 p.m.");
    expect(formatTime("12:00")).toBe("noon");
    expect(formatTime("00:00")).toBe("12 a.m.");
    expect(formatTimeRange("07:00", "09:00")).toBe("7–9 a.m.");
    expect(formatTimeRange("11:00", "13:00")).toBe("11 a.m.–1 p.m.");
    expect(formatTimeRange("19:00")).toBe("7 p.m.");
    expect(formatTimeRange()).toBe("");
  });
});

describe("describeSchedule", () => {
  it("describes each schedule type in words", () => {
    expect(describeSchedule({ type: "weekly", weekday: "saturday", start: "07:00", end: "09:00" })).toBe(
      "Every Saturday, 7–9 a.m.",
    );
    expect(describeSchedule({ type: "monthly", nth: 2, weekday: "wednesday", start: "19:00" })).toBe(
      "Second Wednesday of every month, 7 p.m.",
    );
    expect(describeSchedule({ type: "monthly", nth: -1, weekday: "friday" })).toBe("Last Friday of every month");
    expect(describeSchedule({ type: "once", date: "2026-09-19", start: "17:00" })).toBe(
      "Saturday, September 19, 2026, 5 p.m.",
    );
    expect(formatMonth("2026-12-09")).toBe("December 2026");
  });
});
