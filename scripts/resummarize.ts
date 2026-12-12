// Recomputes the summaries of a saved run with the current task files.
// Use it when tasks move between suites or splits but the prompts and the trials stay the same:
// the suite and split are never sent to the model, so the saved trials are still valid.
//
//   bun scripts/resummarize.ts results/2026-12-12-round-2/haiku-v0-v3-dev-heldout.json
import { readFileSync } from "node:fs";
import { summarize } from "../src/metrics";
import { summaryLines, taskLines } from "../src/report";
import { tasks } from "../src/tasks";
import type { Split, Trial } from "../src/types";

type SavedTrial = Omit<Trial, "task"> & { task: string };
type Saved = { k: number; run: { version: string; effort: string; trials: SavedTrial[] }[] };

const path = process.argv[2];
if (!path) throw Error("Usage: bun scripts/resummarize.ts <run.json>");
const saved = JSON.parse(readFileSync(path, "utf8")) as Saved;
const byId = new Map(tasks.map((t) => [t.id, t]));
const order = new Map(tasks.map((t, i) => [t.id, i]));

for (const version of new Set(saved.run.map((b) => b.version))) {
  const blocks = saved.run.filter((b) => b.version === version);
  const trials: Trial[] = blocks.flatMap((b) =>
    b.trials.map((t) => {
      const task = byId.get(t.task);
      if (!task) throw Error(`Task ${t.task} is not in src/tasks`);
      return { ...t, task };
    }),
  );
  for (const split of ["dev", "heldout"] satisfies Split[]) {
    // Same task order as a live run: the order of the task files.
    const these = trials
      .filter((t) => t.task.split === split)
      .sort((a, b) => order.get(a.task.id)! - order.get(b.task.id)! || a.trial - b.trial);
    if (!these.length) continue;
    console.log(
      [
        `\n${version} ${split} (effort ${blocks[0]!.effort})`,
        ...taskLines(these),
        ...summaryLines(summarize(these), saved.k),
      ].join("\n"),
    );
  }
}
