// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { A } from "./A";
import { ButtonLink } from "./Button";

describe("external links", () => {
  afterEach(cleanup);

  it("open http(s) links in a new tab, safely, and say so to screen readers", () => {
    render(<A href="https://www.legion.org/join">Join</A>);
    const link = screen.getByRole("link", { name: /^Join ?\(opens in a new tab\)$/ });
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
  });

  it("leave phone, email and on-site links in the same tab", () => {
    render(
      <>
        <A href="tel:+19253983684">Call</A>
        <A href="mailto:post@example.org">Email</A>
        <A href="/visit">Visit</A>
      </>,
    );
    for (const name of ["Call", "Email", "Visit"]) {
      expect(screen.getByRole("link", { name }).getAttribute("target")).toBeNull();
    }
  });

  it("apply to button links too", () => {
    render(
      <>
        <ButtonLink href="https://www.legion.org/join">Join at legion.org</ButtonLink>
        <ButtonLink href="/donate">Donate</ButtonLink>
      </>,
    );
    expect(screen.getByRole("link", { name: /Join at legion.org/ }).getAttribute("target")).toBe("_blank");
    expect(screen.getByRole("link", { name: "Donate" }).getAttribute("target")).toBeNull();
  });

  it("are not bypassed with raw <a> tags in pages or components", () => {
    const files = (dir: string): string[] =>
      readdirSync(dir).flatMap((f) => {
        const p = join(dir, f);
        return statSync(p).isDirectory() ? files(p) : p.endsWith(".tsx") && !p.endsWith(".test.tsx") ? [p] : [];
      });
    const offenders = files("src").filter((f) => {
      if (f.endsWith(join("components", "A.tsx"))) return false;
      const src = readFileSync(f, "utf8").replace(/<a href="#main" className="skip-link">/, "");
      return /<a[\s>]/.test(src);
    });
    expect(offenders).toEqual([]);
  });
});
