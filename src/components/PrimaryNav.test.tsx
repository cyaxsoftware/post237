// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PrimaryNav } from "./PrimaryNav";

const nav = vi.hoisted(() => ({ pathname: "/" }));
vi.mock("next/navigation", () => ({ usePathname: () => nav.pathname }));

describe("PrimaryNav", () => {
  beforeEach(() => {
    nav.pathname = "/";
  });
  afterEach(cleanup);

  it("lists the sitemap's primary labels and a Donate link", () => {
    render(<PrimaryNav />);
    const main = screen.getByRole("navigation", { name: "Main" });
    for (const label of ["Visit & Contact", "Join", "Events", "Programs", "Get Help", "About", "Donate"]) {
      expect(within(main).getAllByRole("link", { name: label }).length).toBeGreaterThan(0);
    }
  });

  it("opens and closes the menu from the keyboard, returning focus on Escape", async () => {
    const user = userEvent.setup();
    render(<PrimaryNav />);
    const toggle = screen.getByRole("button", { name: "Menu" });
    const menu = document.getElementById("site-menu")!;
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(menu.hidden).toBe(true);

    toggle.focus();
    await user.keyboard("{Enter}");
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(menu.hidden).toBe(false);
    expect(within(menu).getByRole("link", { name: "New Member Guide" })).toBeTruthy();

    await user.keyboard("{Escape}");
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(menu.hidden).toBe(true);
    expect(document.activeElement).toBe(toggle);

    await user.keyboard(" ");
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
  });

  it("closes the menu after navigating", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<PrimaryNav />);
    await user.click(screen.getByRole("button", { name: "Menu" }));
    nav.pathname = "/events";
    rerender(<PrimaryNav />);
    expect(screen.getByRole("button", { name: "Menu" }).getAttribute("aria-expanded")).toBe("false");
  });

  it("marks the current section, including child pages", () => {
    nav.pathname = "/services/honor-guard";
    render(<PrimaryNav />);
    const bar = screen.getByRole("navigation", { name: "Main" }).querySelector("ul")!;
    expect(within(bar).getByRole("link", { name: "Get Help" }).getAttribute("aria-current")).toBe("true");
    expect(within(bar).getByRole("link", { name: "Join" }).getAttribute("aria-current")).toBeNull();
  });
});
