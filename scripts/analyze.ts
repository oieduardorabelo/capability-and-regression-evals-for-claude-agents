/**
 * The numbers behind the proof boxes, from saved trials only. No model calls.
 *
 *   bun scripts/analyze.ts [--split]    # --split also reports per split, after split.ts
 */
import { calibrationFile } from "../src/agent";
import { readJsonl } from "../src/io";
import type { Version } from "../src/prompts";
import type { Task } from "../src/types";
import type { Trial } from "./calibrate";
import type { Verdict } from "./verify";

const tasks = new Map((await readJsonl<Task>("data/tasks.jsonl")).map((t) => [t.id, t]));
const verdicts = new Map((await readJsonl<Verdict>("data/verify.jsonl")).map((v) => [v.task_id, v]));
const trials = (await readJsonl<Trial>(calibrationFile("subscription", "medium"))).filter((t) => t.pass !== null);
const versions: Version[] = ["v0", "full"];

const pct = (a: number, b: number) => (b ? `${a}/${b} (${Math.round((100 * a) / b)}%)` : "n/a");

type PerTask = { id: string; n: number; pass: number };
function perTask(version: Version, ids?: Set<string>): PerTask[] {
  const by = Object.groupBy(trials.filter((t) => t.version === version && (!ids || ids.has(t.task_id))), (t) => t.task_id);
  return Object.entries(by).map(([id, ts]) => ({ id, n: ts!.length, pass: ts!.filter((t) => t.pass).length }));
}

function report(title: string, ids?: Set<string>) {
  console.log(`\n## ${title}`);
  for (const v of versions) {
    const pt = perTask(v, ids);
    const n = pt.reduce((s, x) => s + x.n, 0);
    const p = pt.reduce((s, x) => s + x.pass, 0);
    const at = pt.filter((x) => x.pass > 0).length;
    const hat = pt.filter((x) => x.pass === x.n).length;
    const gap = pt.filter((x) => x.pass > 0 && x.pass < x.n).length;
    console.log(`${v.padEnd(5)} pass rate ${pct(p, n)} | pass@k ${pct(at, pt.length)} | pass^k ${pct(hat, pt.length)} | flaky (pass@k but not pass^k) ${gap}`);
  }
}

report("All kept tasks");

// Proof: one-sided suites hide over-acting. Tasks that expect no writes.
console.log("\n## Do-nothing tasks (expected: reply only)");
for (const v of versions) {
  const ts = trials.filter((t) => t.version === v && tasks.get(t.task_id)!.expected.length === 0);
  const acted = ts.filter((t) => t.writes.length > 0);
  console.log(`${v.padEnd(5)} changed the account anyway in ${pct(acted.length, ts.length)} trials`);
}

// Proof: ambiguity = noise. Flaky share on tasks Opus flagged vs not.
console.log("\n## Flagged ambiguous vs clear (full prompt)");
for (const flagged of [true, false]) {
  const ids = new Set([...verdicts.values()].filter((x) => x.agree && x.ambiguous === flagged).map((x) => x.task_id));
  const pt = perTask("full", ids);
  const flaky = pt.filter((x) => x.pass > 0 && x.pass < x.n).length;
  const p = pt.reduce((s, x) => s + x.pass, 0);
  const n = pt.reduce((s, x) => s + x.n, 0);
  console.log(`${flagged ? "flagged" : "clear  "} tasks ${pt.length} | pass rate ${pct(p, n)} | flaky ${pct(flaky, pt.length)}`);
}

// Proof: 0% tasks. Every kept task already has the blind Opus reaching the label.
console.log("\n## Tasks Haiku fails every trial (full prompt)");
const zero = perTask("full").filter((x) => x.pass === 0);
console.log(`${zero.length} tasks, all with a blind Opus label that matches: ${zero.every((x) => verdicts.get(x.id)?.agree)}`);
for (const z of zero.slice(0, 40)) {
  const t = tasks.get(z.id)!;
  const wrong = trials.filter((x) => x.task_id === z.id && x.version === "full").map((x) => x.writes.map((w) => w.tool).join("+") || "reply");
  console.log(`  ${z.id.padEnd(40)} ${t.claim.case}/${t.knob}/${t.side}  expected ${t.expected.map((w) => w.tool).join("+") || "reply"}  got ${[...new Set(wrong)].join(" | ")}`);
}

// Where the hill is: pass rate per case × knob, full prompt.
console.log("\n## Full prompt by case and knob");
const cells = Object.groupBy(trials.filter((t) => t.version === "full"), (t) => `${tasks.get(t.task_id)!.claim.case}/${tasks.get(t.task_id)!.knob}`);
for (const [k, ts] of Object.entries(cells).sort()) console.log(`  ${k.padEnd(28)} ${pct(ts!.filter((t) => t.pass).length, ts!.length)}`);

if (process.argv.includes("--split")) {
  for (const s of ["regression", "dev", "heldout"]) {
    const ids = new Set((await readJsonl<Task>(`data/splits/${s}.jsonl`)).map((t) => t.id));
    report(`Split: ${s}`, ids);
  }
}
