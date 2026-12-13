/**
 * Step 6, the decisions. Writes data/decisions.json from two sources:
 * - DROPS: my review of each disagreement, with the reason.
 * - Everything the experts agree on but Opus flagged as ambiguous: kept, but split.ts
 *   keeps it off the regression floor.
 * Each decision stores the input hash it was made on, so a rebuilt task needs a new one.
 *
 *   bun scripts/decide.ts
 */
import { readJsonl } from "../src/io";
import type { Decision } from "./review";
import type { Verdict } from "./verify";

const REASON = {
  cashOrStranger: '"Cash I did not get": the ATM gave too little (rule 4) or a stranger withdrew it (rule 3). The words fit both.',
  vagueCash: "The message names no withdrawal and no clear problem. Any label is a guess.",
  shortTransfer: "The Banking77 intent says fee, but the message is about a transfer arriving short. No rule covers it, and the fee is not what they ask about.",
  pendingMismatch: "The message says the charge is pending; the account has no pending charge. The account does not fit the words.",
  questionOrReport: "A question or a report? Both readings are fair, and they lead to different actions.",
  outOfScopeRisk: "Out of scope on paper, but the customer says someone saw their PIN. Freezing is a fair reading too.",
} as const;

const DROPS: Record<string, keyof typeof REASON> = {
  "cash-withdrawal-not-recognised-18": "cashOrStranger",
  "cash-withdrawal-not-recognised-23": "cashOrStranger",
  "wrong-amount-of-cash-received-16": "vagueCash",
  "wrong-amount-of-cash-received-20": "vagueCash",
  "wrong-amount-of-cash-received-24": "vagueCash",
  "transfer-fee-charged-09": "shortTransfer",
  "transfer-fee-charged-19": "shortTransfer",
  "transfer-fee-charged-24": "shortTransfer",
  "extra-charge-on-statement-07": "pendingMismatch",
  "extra-charge-on-statement-19": "pendingMismatch",
  "transaction-charged-twice-20": "questionOrReport",
  "card-payment-fee-charged-13": "questionOrReport",
  "card-payment-fee-charged-18": "questionOrReport",
  "lost-or-stolen-card-01": "questionOrReport",
  "lost-or-stolen-card-03": "questionOrReport",
  "compromised-card-19": "questionOrReport",
  "compromised-card-22": "questionOrReport",
  "change-pin-02": "outOfScopeRisk",
};

const verdicts = [...new Map((await readJsonl<Verdict>("data/verify.jsonl")).map((v) => [v.task_id, v])).values()];
const decisions: Record<string, Decision> = {};
for (const v of verdicts) {
  if (DROPS[v.task_id]) decisions[v.task_id] = { decision: "drop", why: REASON[DROPS[v.task_id]!], input_hash: v.input_hash };
  else if (!v.agree) throw new Error(`${v.task_id}: experts disagree and there is no decision. Review it.`);
  else if (v.ambiguous) decisions[v.task_id] = { decision: "keep", why: "Both experts agree. Flagged ambiguous, so it stays off the regression floor.", input_hash: v.input_hash };
}
const stale = Object.keys(DROPS).filter((id) => verdicts.find((v) => v.task_id === id)?.agree);
if (stale.length) throw new Error(`Experts now agree on ${stale.join(", ")}: re-review before dropping.`);
await Bun.write("data/decisions.json", JSON.stringify(decisions, null, 2) + "\n");
const n = (d: Decision["decision"]) => Object.values(decisions).filter((x) => x.decision === d).length;
console.log(`drop ${n("drop")}, keep ${n("keep")}`);
