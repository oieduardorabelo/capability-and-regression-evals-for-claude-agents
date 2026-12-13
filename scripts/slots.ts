/**
 * Step 2. Opus reads each seed message and writes down what it says, so the account we
 * build next fits the words. Resumable: seeds already in the output file are skipped.
 *
 *   bun scripts/slots.ts [seeds.jsonl] [slots.jsonl]
 */
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod";
import { appendJsonl, client, finished, OPUS, pool, readJsonl } from "../src/claude";
import type { Seed, Slots } from "../src/types";

const [seedsPath = "data/seeds.jsonl", out = "data/slots.jsonl"] = process.argv.slice(2);

const SlotsSchema = z.object({
  request: z.enum(["action", "question"]),
  merchant_descriptor: z.string().nullable(),
  amount: z.number().nullable(),
  days_ago: z.number().int().nullable(),
  card_kind: z.enum(["physical", "virtual"]).nullable(),
});

const SYSTEM = `You read one message a customer sent to their bank's card support, and you write down what it says. Do not guess beyond the words.

- request: "action" if the customer reports something about their own account or card right now (a payment, a fee, a missing refund, a lost card), even when it is phrased as a question ("Why was I charged twice?"). "question" if they ask how something works in general or for a hypothetical ("Are there ATM fees?", "What happens if my card is stolen?").
- merchant_descriptor: if the message names a shop or a kind of place, a realistic UK card statement descriptor for it, in capitals ("a restaurant" -> "DISHOOM SHOREDITCH", "Amazon" -> "AMAZON.CO.UK"). Otherwise null.
- amount: the amount of the payment, fee or cash the message is about, as a number. Otherwise null.
- days_ago: how many days ago it happened, if the message says ("yesterday" = 1, "last week" = 7, "two weeks" = 14). Otherwise null.
- card_kind: "virtual" if they talk about a virtual or online card, "physical" only if they say physical or plastic card. Otherwise null.`;

type Row = { seed_id: string; slots: Slots };

const seeds = await readJsonl<Seed>(seedsPath);
const done = new Set((await readJsonl<Row>(out)).map((r) => r.seed_id));
const todo = seeds.filter((s) => !done.has(s.id));
console.log(`${todo.length} of ${seeds.length} seeds to read`);

await pool(todo, 8, async (s) => {
  const r = await client.messages.parse({
    model: OPUS,
    max_tokens: 4000,
    output_config: { effort: "low", format: zodOutputFormat(SlotsSchema) },
    system: SYSTEM,
    messages: [{ role: "user", content: s.text }],
  });
  finished(r);
  if (!r.parsed_output) throw new Error(`${s.id}: no parsed output`);
  await appendJsonl(out, { seed_id: s.id, slots: r.parsed_output } satisfies Row);
});
