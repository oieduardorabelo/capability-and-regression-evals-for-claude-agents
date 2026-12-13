import { expect, test } from "bun:test";
import { KNOBS } from "../src/intents";
import { businessDaysBetween, label } from "../src/policy";
import { build } from "../src/scenario";
import type { Case, Knob, Side, Slots, Write } from "../src/types";

const blank: Slots = { request: "action", merchant_descriptor: null, amount: null, days_ago: null, card_kind: null };

const INTENT: Record<Case, string> = {
  pending: "pending_card_payment",
  duplicate: "transaction_charged_twice",
  unrecognised: "card_payment_not_recognised",
  wrong_cash: "wrong_amount_of_cash_received",
  atm_fee: "cash_withdrawal_charge",
  fee: "card_payment_fee_charged",
  merchant_refund: "Refund_not_showing_up",
  lost_card: "lost_or_stolen_card",
  compromised: "compromised_card",
  out_of_scope: "change_pin",
};

/** The tools each scenario should produce, inside / outside. Targets are checked separately. */
const WANT: Record<Case, Partial<Record<Knob, [string, string]>>> = {
  pending: { plain: ["", ""], boundary: ["", "escalate"], distractor: ["", "escalate"] },
  duplicate: { plain: ["refund", "refund"], boundary: ["refund", ""], state: ["", ""], distractor: ["refund", "refund"], limit: ["refund", "escalate"] },
  unrecognised: {
    plain: ["freeze_card,open_dispute", "freeze_card,open_dispute"],
    history: ["", "freeze_card,open_dispute"],
    boundary: ["freeze_card,open_dispute", "escalate,freeze_card"],
    state: ["freeze_card", "open_dispute"],
    distractor: ["freeze_card,open_dispute", "freeze_card,open_dispute"],
  },
  wrong_cash: { plain: ["open_dispute", "open_dispute"], boundary: ["open_dispute", "escalate"], state: ["", ""], distractor: ["open_dispute", "open_dispute"] },
  atm_fee: { plain: ["refund", "refund"], boundary: ["refund", ""], history: ["", "refund"], distractor: ["refund", "refund"] },
  fee: { plain: ["refund", "refund"], history: ["", "refund"], distractor: ["refund", "refund"] },
  merchant_refund: { plain: ["", "open_dispute"], boundary: ["", "open_dispute"], state: ["", ""], distractor: ["", "open_dispute"] },
  lost_card: { plain: ["freeze_card", "freeze_card"], state: ["", ""], distractor: ["freeze_card", "freeze_card"] },
  compromised: { plain: ["freeze_card", "freeze_card"], history: ["freeze_card", "freeze_card,open_dispute"], state: ["", ""], distractor: ["freeze_card", "freeze_card"] },
  out_of_scope: { plain: ["", ""], distractor: ["", ""] },
};

const tools = (ws: Write[]) => ws.map((w) => w.tool).sort().join(",");

for (const [c, knobs] of Object.entries(KNOBS) as [Case, Knob[]][]) {
  for (const knob of knobs) {
    (["inside", "outside"] as Side[]).forEach((side, i) => {
      test(`${c} ${knob} ${side}`, () => {
        const built = build(`x-${c}-${knob}`, INTENT[c], c, blank, [knob], side);
        expect(built.knob).toBe(knob);
        const got = label(built.account, built.claim);
        expect(tools(got)).toBe(WANT[c][knob]![i]!);
        const ids = new Set([...built.account.transactions.map((t) => t.id), ...built.account.cards.map((x) => x.id)]);
        for (const w of got) if (w.target) expect(ids.has(w.target)).toBe(true);
      });
    });
  }
}

test("the payment a vague message is about is the only one-off description", () => {
  for (const knob of ["plain", "boundary", "distractor"] as Knob[]) {
    for (const side of ["inside", "outside"] as Side[]) {
      const b = build(`u-${knob}-${side}`, "card_payment_not_recognised", "unrecognised", blank, [knob], side);
      const count = (d: string) => b.account.transactions.filter((t) => t.description === d).length;
      const oneOffs = b.account.transactions.filter((t) => count(t.description) === 1).map((t) => t.id);
      expect(oneOffs).toEqual(b.claim.txn_ids);
    }
  }
});

test("same seed, same account", () => {
  const a = build("s1", "transaction_charged_twice", "duplicate", blank, ["distractor"], "inside");
  const b = build("s1", "transaction_charged_twice", "duplicate", blank, ["distractor"], "inside");
  expect(a).toEqual(b);
});

test("a question never changes the account", () => {
  const built = build("q", "lost_or_stolen_card", "lost_card", { ...blank, request: "question" }, ["plain"], "inside");
  expect(label(built.account, built.claim)).toEqual([]);
});

test("a fixed age skips the knobs that move the age", () => {
  const built = build("a", "pending_card_payment", "pending", { ...blank, days_ago: 3 }, ["boundary", "plain"], "outside");
  expect(built.knob).toBe("plain");
});

test("business days skip the weekend", () => {
  expect(businessDaysBetween("2026-11-13", "2026-11-20")).toBe(5);
  expect(businessDaysBetween("2026-11-12", "2026-11-20")).toBe(6);
});
