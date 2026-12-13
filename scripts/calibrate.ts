/**
 * Step 7. Runs the agent (Haiku 5.5) on every task, several trials per prompt version, and
 * saves each trial. The pass rates decide difficulty and the regression floor. Resumable.
 * The runner is the subscription (claude -p) by default; --runner api uses the credits.
 * Each runner writes its own file, so results from two harnesses never mix.
 *
 *   bun scripts/calibrate.ts --versions v0,full --trials 5
 *   bun scripts/calibrate.ts --versions full --trials 1 --only ids.txt   # a cheap smoke test
 */
import { parseArgs } from "node:util";
import { calibrationFile, RUNNERS, type Effort, type End, type Runner } from "../src/agent";
import { AGENT_MODEL } from "../src/api";
import { appendJsonl, pool, readJsonl } from "../src/io";
import { grade } from "../src/grader";
import { PROMPTS, type Version } from "../src/prompts";
import type { Task, Write } from "../src/types";

const { values: a } = parseArgs({
  options: {
    runner: { type: "string", default: "subscription" },
    versions: { type: "string", default: "v0,full" },
    trials: { type: "string", default: "5" },
    effort: { type: "string", default: "medium" },
    tasks: { type: "string", default: "data/tasks.jsonl" },
    only: { type: "string" },
    out: { type: "string" },
    concurrency: { type: "string", default: "6" },
  },
});

export type Trial = { task_id: string; version: Version; trial: number; end: End; writes: Write[]; pass: boolean | null; missing: string[]; extra: string[]; turns: number; tokens: number; ms: number; error?: string };

const effort = a.effort as Effort;
const runner = a.runner as Runner;
if (!(runner in RUNNERS)) throw new Error(`--runner must be one of ${Object.keys(RUNNERS).join(", ")}`);
const out = a.out ?? calibrationFile(runner, effort);
const versions = a.versions!.split(",") as Version[];
let tasks = await readJsonl<Task>(a.tasks!);
if (a.only) {
  const ids = new Set((await Bun.file(a.only).text()).split(/\s+/).filter(Boolean));
  tasks = tasks.filter((t) => ids.has(t.id));
}

/** Incomplete trials are not results. Rerun them. */
const GRADED: Record<End, boolean> = { replied: true, stopped: true, turn_limit: false, refusal: false, max_tokens: false, api_error: false };
const k = (t: Pick<Trial, "task_id" | "version" | "trial">) => `${t.task_id}|${t.version}|${t.trial}`;
const done = new Set((await readJsonl<Trial>(out)).filter((t) => GRADED[t.end]).map(k));

const jobs = versions.flatMap((version) => tasks.flatMap((task) => Array.from({ length: Number(a.trials) }, (_, i) => ({ task, version, trial: i + 1 }))));
const todo = jobs.filter((j) => !done.has(k({ task_id: j.task.id, version: j.version, trial: j.trial })));
console.log(`${AGENT_MODEL} via ${runner} @ ${effort}: ${todo.length} of ${jobs.length} trials to run -> ${out}`);

await pool(todo, Number(a.concurrency), async ({ task, version, trial }) => {
  const r = await RUNNERS[runner](task, PROMPTS[version], effort);
  const g = GRADED[r.end] ? grade(r.writes, task.expected) : { pass: null, missing: [], extra: [] };
  await appendJsonl(out, { task_id: task.id, version, trial, ...r, ...g } satisfies Trial);
});
