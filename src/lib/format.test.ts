import { describe, expect, it } from "vitest";
import { formatDateLong, formatDateShort, formatTime, formatTimeRange } from "./format";

describe("format", () => {
  it("formats dates from the calendar date, not the machine time zone", () => {
    expect(formatDateLong("2026-12-05")).toBe("Saturday, December 5, 2026");
    expect(formatDateShort("2026-12-09")).toBe("Wed, Dec 9");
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
