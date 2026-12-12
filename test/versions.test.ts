import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import type { Effort } from "../src/types";
import { versions } from "../src/versions";

test("every version has a prompt file with text in it", () => {
  for (const [name, v] of Object.entries(versions))
    expect({ name, empty: !v.rules.trim() }).toEqual({ name, empty: false });
});

test("v2 is v1 plus exactly one line", () => {
  const v1 = versions.v1!.rules.split("\n");
  const v2 = versions.v2!.rules.split("\n");
  expect(v2.slice(0, -1)).toEqual(v1);
  expect(v2.length).toBe(v1.length + 1);
});

test("the prompts are the same text the published results were run with", () => {
  const published = JSON.parse(
    readFileSync(
      new URL("../results/2026-12-12-round-2/haiku-v0-v3-dev-heldout.json", import.meta.url),
      "utf8",
    ),
  ) as { versions: Record<string, { rules: string; effort: Effort }> };
  for (const [name, v] of Object.entries(published.versions)) {
    expect({ name, rules: versions[name]!.rules, effort: versions[name]!.effort }).toEqual({
      name,
      rules: v.rules,
      effort: v.effort,
    });
  }
});
