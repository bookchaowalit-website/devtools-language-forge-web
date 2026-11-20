import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(join(__dirname, "..", "app", "globals.css"), "utf8");
const forced = css.slice(css.indexOf("@media (forced-colors: active)"));

describe("forced-colors phrase bank", () => {
  it("marks the current phrase with a border and keeps the outline for focus", () => {
    const current = forced.match(/\.as-lists button\[aria-current="true"\]\s*\{([^}]*)\}/)?.[1] ?? "";
    expect(current).toContain("border");
    expect(current).not.toContain("outline");
    expect(forced).toMatch(/\.as-lists button:focus-visible\s*\{[^}]*outline:\s*3px solid/);
  });
});
