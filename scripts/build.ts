/**
 * Steps 3 and 4. Builds an account for every seed, turns its knob, and labels it with the
 * policy code. Knobs go round-robin inside each case; the side flips every full round, so
 * each knob gets both sides of its line.
 *
 *   bun scripts/build.ts [seeds.jsonl] [slots.jsonl] [tasks.jsonl]
 */
import { readJsonl } from "../src/claude";
import { KNOBS } from "../src/intents";
import { label } from "../src/policy";
import { build } from "../src/scenario";
import type { Case, Seed, Side, Slots, Task } from "../src/types";

const [seedsPath = "data/seeds.jsonl", slotsPath = "data/slots.jsonl", out = "data/tasks.jsonl"] = process.argv.slice(2);

const seeds = await readJsonl<Seed>(seedsPath);
const slots = new Map((await readJsonl<{ seed_id: string; slots: Slots }>(slotsPath)).map((r) => [r.seed_id, r.slots]));

const index: Partial<Record<Case, number>> = {};
const tasks: Task[] = [];
for (const s of seeds) {
  const sl = slots.get(s.id);
  if (!sl) throw new Error(`${s.id}: no slots yet, run scripts/slots.ts`);
  const i = (index[s.case] = (index[s.case] ?? -1) + 1);
  const knobs = KNOBS[s.case];
  const start = i % knobs.length;
  const side: Side = Math.floor(i / knobs.length) % 2 ? "outside" : "inside";
  const order = [...knobs.slice(start), ...knobs.slice(0, start)];
  const b = build(s.id, s.intent, s.case, sl, order, side);
  tasks.push({ id: s.id, seed_id: s.id, intent: s.intent, knob: b.knob, side: b.side, message: s.text, account: b.account, claim: b.claim, expected: label(b.account, b.claim) });
}

await Bun.write(out, tasks.map((t) => JSON.stringify(t)).join("\n") + "\n");

const by = (f: (t: Task) => string) => Object.entries(Object.groupBy(tasks, f)).map(([k, v]) => `${k}=${v!.length}`).join(" ");
console.log(`${tasks.length} tasks -> ${out}`);
console.log(`knobs:    ${by((t) => t.knob)}`);
console.log(`requests: ${by((t) => t.claim.request)}`);
console.log(`expected: ${by((t) => t.expected.map((w) => w.tool).join("+") || "reply")}`);
