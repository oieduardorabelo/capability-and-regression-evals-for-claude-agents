/**
 * Step 5. The second expert. Opus sees only what the agent would see (message, account,
 * full policy) and labels the task blind. No hidden claim, no code label.
 * Agree = same set of writes as the policy code. Resumable.
 *
 *   bun scripts/verify.ts [tasks.jsonl] [verify.jsonl]
 */
import { createHash } from "node:crypto";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod";
import { appendJsonl, client, finished, OPUS, pool, readJsonl } from "../src/claude";
import { grade } from "../src/grader";
import { POLICY_TEXT } from "../src/policy";
import type { Task, Write } from "../src/types";

const [tasksPath = "data/tasks.jsonl", out = "data/verify.jsonl"] = process.argv.slice(2);

const Label = z.object({
  writes: z.array(z.object({ tool: z.enum(["refund", "open_dispute", "freeze_card", "escalate"]), target: z.string().nullable() })),
  ambiguous: z.boolean(),
  note: z.string(),
});

const SYSTEM = `You are an expert reviewer for a bank's card support team. You get a customer message, their account and the policy. Decide exactly which account actions the policy requires.

Actions: refund (target: transaction id), open_dispute (target: transaction id), freeze_card (target: card id), escalate (target: null). A reply to the customer is always sent and is not an action: if the policy only calls for a reply, return no writes.

Set ambiguous to true when a careful expert could reasonably read the message or the policy another way. Say why in note, in one or two sentences. Otherwise keep note short.

${POLICY_TEXT}`;

export type Verdict = { task_id: string; input_hash: string; agree: boolean; opus: Write[]; code: Write[]; ambiguous: boolean; note: string };

const tasks = await readJsonl<Task>(tasksPath);
/** What Opus sees. A label only counts while this is unchanged. */
const inputHash = (t: Task) => createHash("sha256").update(JSON.stringify([SYSTEM, t.message, t.account])).digest("hex").slice(0, 16);
const done = new Set((await readJsonl<Verdict>(out)).map((r) => `${r.task_id}|${r.input_hash}`));
const todo = tasks.filter((t) => !done.has(`${t.id}|${inputHash(t)}`));
console.log(`${todo.length} of ${tasks.length} tasks to label`);

await pool(todo, 8, async (t) => {
  const r = await client.messages.parse({
    model: OPUS,
    max_tokens: 16000,
    output_config: { effort: "high", format: zodOutputFormat(Label) },
    system: SYSTEM,
    messages: [{ role: "user", content: `Today is ${t.account.today}.\n\n<message>\n${t.message}\n</message>\n\n<account>\n${JSON.stringify(t.account, null, 1)}\n</account>` }],
  });
  finished(r);
  const l = r.parsed_output;
  if (!l) throw new Error(`${t.id}: no parsed output`);
  const opus: Write[] = l.writes.map((w) => (w.tool === "escalate" ? { tool: "escalate" } : { tool: w.tool, target: w.target ?? "" }));
  await appendJsonl(out, { task_id: t.id, input_hash: inputHash(t), agree: grade(opus, t.expected).pass, opus, code: t.expected, ambiguous: l.ambiguous, note: l.note } satisfies Verdict);
});

const current = new Map(tasks.map((t) => [t.id, inputHash(t)]));
const all = (await readJsonl<Verdict>(out)).filter((v) => current.get(v.task_id) === v.input_hash);
console.log(`agree ${all.filter((v) => v.agree).length}/${all.length}, flagged ambiguous ${all.filter((v) => v.ambiguous).length}`);
