/**
 * Step 1. Samples real messages from Banking77: SEEDS_PER_INTENT per in-scope intent,
 * OUT_OF_SCOPE_SEEDS spread over the out-of-scope intents. Exact and near duplicates are
 * dropped first, so the same words never land in two splits.
 *
 *   bun scripts/seeds.ts [source.jsonl] [out.jsonl]
 */
import { IN_SCOPE, OUT_OF_SCOPE, OUT_OF_SCOPE_SEEDS, SEEDS_PER_INTENT } from "../src/intents";
import { rngFrom } from "../src/scenario";
import type { Seed } from "../src/types";

const [src = "data/source/banking77/banking77.jsonl", out = "data/seeds.jsonl"] = process.argv.slice(2);

type Row = { split: Seed["source_split"]; text: string; intent: string };
const rows: Row[] = (await Bun.file(src).text()).trim().split("\n").map((l) => JSON.parse(l));

/** Lowercase words, no punctuation. Two messages with the same key are the same message. */
const key = (t: string) => t.toLowerCase().replace(/[^a-z0-9£$€ ]/g, " ").split(/\s+/).filter(Boolean).join(" ");

function sample(intent: string, n: number, r: ReturnType<typeof rngFrom>): Row[] {
  const seen = new Set<string>();
  const pool = rows.filter((x) => {
    if (x.intent !== intent) return false;
    const k = key(x.text);
    if (k.split(" ").length < 3 || seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(r.next() * (i + 1));
    [pool[i], pool[j]] = [pool[j]!, pool[i]!];
  }
  return pool.slice(0, n);
}

const r = rngFrom("seeds-v1");
const seeds: Seed[] = [];
const add = (intent: string, picked: Row[]) =>
  picked.forEach((x, i) => {
    const c = IN_SCOPE[intent]?.case ?? "out_of_scope";
    seeds.push({ id: `${intent.toLowerCase().replace(/[^a-z]+/g, "-")}-${String(i + 1).padStart(2, "0")}`, intent, case: c, text: x.text, source_split: x.split });
  });

for (const intent of Object.keys(IN_SCOPE)) add(intent, sample(intent, SEEDS_PER_INTENT, r));
const perOut = Math.ceil(OUT_OF_SCOPE_SEEDS / OUT_OF_SCOPE.length);
for (const intent of OUT_OF_SCOPE) add(intent, sample(intent, perOut, r));

// Near duplicates across intents, too.
const keys = new Map<string, string>();
for (const s of seeds) {
  const k = key(s.text);
  if (keys.has(k)) throw new Error(`duplicate message: ${s.id} and ${keys.get(k)}`);
  keys.set(k, s.id);
}

await Bun.write(out, seeds.map((s) => JSON.stringify(s)).join("\n") + "\n");
console.log(`${seeds.length} seeds -> ${out}`);
