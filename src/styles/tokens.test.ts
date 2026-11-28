import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync(new URL("./tokens.css", import.meta.url), "utf8");
const token = (name: string) => {
  const m = css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-f]{6})`, "i"));
  if (!m) throw new Error(`missing --color-${name}`);
  return m[1];
};

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(token(a)), luminance(token(b))].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// WCAG 2.2 AA: 4.5:1 for body text, 3:1 for focus indicators and UI boundaries.
describe("design token contrast", () => {
  it.each([
    ["ink", "paper", 4.5],
    ["muted", "paper", 4.5],
    ["link", "paper", 4.5],
    ["light-text", "navy", 4.5],
    ["gold", "navy", 4.5], // footer headings, current-page marker
    ["ink", "gold", 4.5], // Donate button
    ["link", "paper", 3], // focus ring on ivory
    ["gold", "navy", 3], // focus ring on navy
  ])("%s on %s meets %s:1", (fg, bg, min) => {
    expect(contrast(fg, bg)).toBeGreaterThanOrEqual(min);
  });
});
