import { writeKey } from "./policy";
import type { Write } from "./types";

/** Pass when the set of writes matches exactly: same tools, same targets, nothing extra. */
export function grade(got: Write[], expected: Write[]): { pass: boolean; missing: string[]; extra: string[] } {
  const g = new Set(got.map(writeKey));
  const e = new Set(expected.map(writeKey));
  const missing = [...e].filter((k) => !g.has(k));
  const extra = [...g].filter((k) => !e.has(k));
  return { pass: !missing.length && !extra.length, missing, extra };
}
