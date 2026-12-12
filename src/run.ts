import Anthropic from "@anthropic-ai/sdk";
import { mkdirSync, writeFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { isSetupError, runAgent } from "./agent";
import { TODAY } from "./dates";
import { grade } from "./grader";
import { summarize } from "./metrics";
import { summaryLines, taskLines } from "./report";
import { tasks } from "./tasks";
import type { Split, Trial } from "./types";
import { versions } from "./versions";

const { values: args } = parseArgs({
  options: {
    trials: { type: "string", default: "10" },
    versions: { type: "string", default: Object.keys(versions).join(",") },
    heldout: { type: "boolean", default: false },
    gate: { type: "boolean", default: false },
    concurrency: { type: "string", default: "4" },
    out: { type: "string", default: "runs" },
  },
});

const model = process.env.CLAUDE_MODEL ?? "claude-haiku-5-5";
const k = Number(args.trials);
const selected = args.versions.split(",");
const splits: Split[] = args.heldout ? ["dev", "heldout"] : ["dev"];
for (const v of selected)
  if (!versions[v])
    throw Error(`Unknown version "${v}". Known: ${Object.keys(versions).join(", ")}`);

async function pool<T>(jobs: (() => Promise<T>)[], size: number) {
  const results: T[] = Array.from({ length: jobs.length });
  let next = 0;
  await Promise.all(
    Array.from({ length: size }, async () => {
      while (next < jobs.length) {
        const i = next++;
        results[i] = await jobs[i]!();
      }
    }),
  );
  return results;
}

const client = new Anthropic({ maxRetries: 5 });
const run: Record<string, unknown>[] = [];
let lastVerdict = "OK";
console.log(`${model} / ${k} trials per task`);

for (const name of selected) {
  const { rules, effort, change } = versions[name]!;
  for (const split of splits) {
    const jobs = tasks
      .filter((t) => t.split === split)
      .flatMap((task) =>
        Array.from({ length: k }, (_, i) => async (): Promise<Trial> => {
          try {
            const r = await runAgent(client, model, effort, rules, task);
            return {
              task,
              trial: i + 1,
              ...grade(r.actions, task),
              actions: r.actions,
              tokens: r.tokens,
              ms: r.ms,
            };
          } catch (error) {
            if (isSetupError(error)) throw error;
            return {
              task,
              trial: i + 1,
              pass: false,
              action: "none",
              refunded: 0,
              errors: [],
              incomplete: String(error),
            };
          }
        }),
      );
    const trials = await pool(jobs, Number(args.concurrency));
    const summary = summarize(trials);
    console.log(
      [
        `\n${name} ${split} (${change}, effort ${effort})`,
        ...taskLines(trials),
        ...summaryLines(summary, k),
      ].join("\n"),
    );
    run.push({
      version: name,
      split,
      effort,
      summary,
      trials: trials.map(({ task, ...t }) => ({ task: task.id, ...t })),
    });
    lastVerdict = summary.verdict;
  }
}

mkdirSync(args.out, { recursive: true });
const file = `${args.out}/${new Date().toISOString().replace(/[:.]/g, "-")}-${model}.json`;
const used = Object.fromEntries(selected.map((v) => [v, versions[v]]));
writeFileSync(
  file,
  JSON.stringify({ model, k, today: TODAY, versions: used, run }, null, 2) + "\n",
);
console.log(`\nSaved ${file}`);
if (args.gate && lastVerdict !== "OK") process.exitCode = 1;
