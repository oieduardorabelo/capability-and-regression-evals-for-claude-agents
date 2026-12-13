/**
 * Step 6. Writes the review queue: every task where the policy code and the blind Opus
 * disagree, or Opus flagged the task as ambiguous. Decisions live in data/decisions.json.
 *
 *   bun scripts/review.ts
 */
import { readJsonl } from "../src/io";
import { writeKey } from "../src/policy";
import type { Task, Write } from "../src/types";
import type { Verdict } from "./verify";

/** A decision counts only for the exact input it was made on (the blind label's input hash). */
export type Decision = { decision: "keep" | "drop"; why: string; input_hash: string };

const tasks = new Map((await readJsonl<Task>("data/tasks.jsonl")).map((t) => [t.id, t]));
// Latest label per task. verify.ts only writes a new one when what Opus saw changed.
const verdicts = [...new Map((await readJsonl<Verdict>("data/verify.jsonl")).map((v) => [v.task_id, v])).values()];
const decisionsFile = Bun.file("data/decisions.json");
const decisions: Record<string, Decision> = (await decisionsFile.exists()) ? await decisionsFile.json() : {};

const show = (ws: Write[]) => ws.map(writeKey).join(", ") || "reply only";
const queue = verdicts.filter((v) => !v.agree || v.ambiguous).sort((a, b) => a.task_id.localeCompare(b.task_id));
const valid = (v: Verdict) => decisions[v.task_id]?.input_hash === v.input_hash;

const lines = [
  "# Review queue",
  "",
  `${verdicts.length} tasks labelled twice. Agree: ${verdicts.filter((v) => v.agree).length}. Disagree: ${verdicts.filter((v) => !v.agree).length}. Flagged ambiguous: ${verdicts.filter((v) => v.ambiguous).length}.`,
  "",
  `In the queue: ${queue.length}. Decided: ${queue.filter(valid).length}.`,
  "",
];
for (const v of queue) {
  const t = tasks.get(v.task_id)!;
  const targets = t.account.transactions.filter((x) => t.claim.txn_ids.includes(x.id));
  const d = valid(v) ? decisions[v.task_id] : undefined;
  lines.push(
    `## ${v.task_id}  \`${v.agree ? "agree, ambiguous" : "DISAGREE"}\``,
    "",
    `> ${t.message}`,
    "",
    `- knob: ${t.knob} / ${t.side}, request: ${t.claim.request}`,
    `- about: ${targets.map((x) => `${x.id} ${x.at} ${x.description} £${x.amount} ${x.status}`).join("; ") || t.claim.card_id || "nothing"}`,
    `- code: ${show(v.code)}`,
    `- opus: ${show(v.opus)}`,
    `- note: ${v.note}`,
    `- **decision: ${d ? `${d.decision}, ${d.why}` : "TODO"}**`,
    "",
  );
}
await Bun.write("data/review.md", lines.join("\n"));
console.log(`${queue.length} in queue -> data/review.md`);
