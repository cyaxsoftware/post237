// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import type { Occurrence } from "@/lib/content";
import { EventList } from "./EventList";

const occ = (over: Partial<Occurrence>): Occurrence => ({
  slug: "general-meeting",
  title: "Post General Meeting",
  summary: "",
  kind: "meeting",
  audience: "members",
  location: { name: "Hall", remote: false },
  recurring: true,
  date: "2026-12-09",
  originalDate: "2026-12-09",
  start: "19:00",
  status: "scheduled",
  ...over,
});

describe("EventList", () => {
  afterEach(cleanup);

  it("shows date, time, audience and a cancelled status", () => {
    render(<EventList occurrences={[occ({ status: "cancelled" })]} empty="none" />);
    const row = screen.getByRole("link", { name: /Post General Meeting/ });
    expect(row.getAttribute("href")).toBe("/events/general-meeting");
    expect(row.textContent).toContain("Wed, Dec 9, 7 p.m.");
    expect(row.textContent).toContain("Members");
    expect(row.textContent).toContain("Cancelled");
  });

  it("labels public events and rescheduled occurrences", () => {
    render(<EventList occurrences={[occ({ audience: "public", status: "rescheduled", date: "2026-12-16" })]} empty="" />);
    expect(screen.getByText("Open to the public")).toBeTruthy();
    expect(screen.getByText("Rescheduled")).toBeTruthy();
    expect(screen.getByText(/Wed, Dec 16/)).toBeTruthy();
  });

  it("can render rows without links, and an empty state", () => {
    const { rerender } = render(<EventList occurrences={[occ({})]} empty="" linked={false} />);
    expect(screen.queryByRole("link")).toBeNull();
    rerender(<EventList occurrences={[]} empty="No events scheduled." />);
    expect(screen.getByText("No events scheduled.")).toBeTruthy();
  });
});
