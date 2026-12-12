import { readFileSync } from "node:fs";
import type { Version } from "./types";

/** Reads a prompt from `prompts/`. Files end with one newline, which is not sent to the model. */
export const readPrompt = (file: string) =>
  readFileSync(new URL(`../prompts/${file}`, import.meta.url), "utf8").replace(/\n$/, "");

const version = (prompt: string, effort: Version["effort"], change: string): Version => ({
  prompt,
  rules: readPrompt(prompt),
  effort,
  change,
});

// One change per version. A version is a prompt file plus the settings it runs with.
export const versions: Record<string, Version> = {
  v0: version("v0.md", "medium", "baseline: the short policy"),
  v1: version("v1.md", "medium", "write the full policy down"),
  v2: version("v2.md", "medium", "v1 + 'avoid escalating'"),
  v3: version("v1.md", "low", "v1 at low effort"),
};
