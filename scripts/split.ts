/**
 * Step 8. Splits the reviewed, calibrated tasks into three files and freezes them.
 *
 * - Dropped in review, or failed 5/5 by Opus with the full policy: out.
 * - Regression: Haiku passes every trial with BOTH prompts. Capped per case, so one
 *   case can't fill the floor.
 * - The rest is capability, split dev / held-out per case × knob, by a hash of the id.
 *
 *   bun scripts/split.ts
 */
import { createHash } from "node:crypto";
import { HAIKU, OPUS, readJsonl } from "../src/claude";
import type { Task } from "../src/types";
import type { Trial } from "./calibrate";
import type { Decision } from "./review";

const REGRESSION_PER_CASE = 8;
const HELDOUT_SHARE = 0.4;

const tasks = await readJsonl<Task>("data/tasks.jsonl");
const decisions: Record<string, Decision> = await Bun.file("data/decisions.json").json();
const haiku = await readJsonl<Trial>(`data/calibration/${HAIKU}-medium.jsonl`);
const opus = await readJsonl<Trial>(`data/calibration/${OPUS}-medium.jsonl`);

/** Graded trials only: incomplete ones are reruns, not results. */
function passes(trials: Trial[], id: string, version: Trial["version"]) {
  const t = trials.filter((x) => x.task_id === id && x.version === version && x.pass !== null);
  return { n: t.length, pass: t.filter((x) => x.pass).length };
}
const hash = (s: string) => createHash("sha256").update(s).digest();
const unit = (s: string) => hash(s).readUInt32BE(0) / 2 ** 32;

type Bucket = "dropped" | "broken" | "regression" | "dev" | "heldout";
const out: Record<Bucket, Task[]> = { dropped: [], broken: [], regression: [], dev: [], heldout: [] };
const why: Record<string, string> = {};

const perCase: Record<string, number> = {};
const ordered = [...tasks].sort((a, b) => unit(a.id) - unit(b.id));
for (const t of ordered) {
  if (decisions[t.id]?.decision === "drop") {
    out.dropped.push(t);
    continue;
  }
  const o = passes(opus, t.id, "full");
  if (o.n && o.pass === 0 && decisions[t.id]?.decision !== "keep") {
    out.broken.push(t);
    continue;
  }
  const v0 = passes(haiku, t.id, "v0");
  const full = passes(haiku, t.id, "full");
  const solid = v0.n > 0 && v0.pass === v0.n && full.n > 0 && full.pass === full.n;
  if (solid && (perCase[t.claim.case] ?? 0) < REGRESSION_PER_CASE) {
    perCase[t.claim.case] = (perCase[t.claim.case] ?? 0) + 1;
    out.regression.push(t);
    continue;
  }
  why[t.id] = `${t.claim.case}/${t.knob}`;
}

// Capability: within each case × knob, the first HELDOUT_SHARE (by hash) go to held-out.
const strata = Object.groupBy(ordered.filter((t) => why[t.id]), (t) => why[t.id]!);
for (const group of Object.values(strata)) {
  const n = Math.round(group!.length * HELDOUT_SHARE);
  group!.forEach((t, i) => out[i < n ? "heldout" : "dev"].push(t));
}

const sums: string[] = [];
for (const b of ["regression", "dev", "heldout"] as const) {
  const text = out[b].sort((x, y) => x.id.localeCompare(y.id)).map((t) => JSON.stringify(t)).join("\n") + "\n";
  await Bun.write(`data/splits/${b}.jsonl`, text);
  sums.push(`${hash(text).toString("hex")}  ${b}.jsonl`);
}
await Bun.write("data/splits/SHA256SUMS", sums.join("\n") + "\n");
for (const b of Object.keys(out) as Bucket[]) console.log(`${b.padEnd(10)} ${out[b].length}`);
