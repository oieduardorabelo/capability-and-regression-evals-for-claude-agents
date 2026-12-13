/**
 * Builds an account that fits a real customer message, then turns one difficulty knob.
 * The builder also writes the hidden claim: which transactions or card the message is about.
 * Labels never come from here. They come from `label()` in policy.ts, run on what this builds.
 */
import { IN_SCOPE } from "./intents";
import { ALIASES, ATM_FREE_PER_MONTH, DISPUTE_MAX_DAYS, PENDING_MAX_DAYS, REFUND_LIMIT } from "./policy";
import type { Account, Card, CardKind, Case, Claim, Knob, Side, Slots, Txn, TxnKind } from "./types";

export const TODAY = "2026-11-20"; // a Friday

// ---- seeded random

export function rngFrom(key: string) {
  let h = 2166136261;
  for (const ch of key) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  let s = h >>> 0;
  const next = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    int: (lo: number, hi: number) => lo + Math.floor(next() * (hi - lo + 1)),
    pick: <T>(xs: readonly T[]): T => xs[Math.floor(next() * xs.length)]!,
    money: (lo: number, hi: number) => Math.round((lo + next() * (hi - lo)) * 100) / 100,
  };
}
type Rng = ReturnType<typeof rngFrom>;

// ---- dates

const DAY = 86_400_000;
const pad = (n: number) => String(n).padStart(2, "0");
/** "YYYY-MM-DDTHH:MM", `days` before TODAY. */
export function ago(days: number, hour = 12, minute = 0): string {
  const d = new Date(Date.parse(TODAY + "T00:00:00Z") - days * DAY);
  return `${d.toISOString().slice(0, 10)}T${pad(hour)}:${pad(minute)}`;
}
const daysIntoMonth = Number(TODAY.slice(8, 10)) - 1; // days ago of the 1st of this month

// ---- merchants

const EVERYDAY = [
  "TESCO STORES 3412",
  "PRET A MANGER",
  "SAINSBURYS S/MKT",
  "NETFLIX.COM",
  "SHELL HAMMERSMITH",
  "BOOTS 1123",
  "WAITROSE 771",
  "GREGGS",
  "TRAINLINE",
  "ODEON CINEMAS",
];
const STRANGERS = ["WWW.KLXDIGI*SRV", "PAYZ*MRCH 88213", "LTD HOLD 4471 VILNIUS", "ONLN*GAMESTOP-EU", "SUMUP *CAFE NOVA"];
const DEBITS = ["DD GYMFLEX LTD", "DD BRIGHT ENERGY", "DD QUICKLOANS UK"];
const ATMS = ["ATM CARDTRONICS KINGS X", "ATM NOTEMACHINE LEEDS", "ATM EURONET MADRID"];
const FEE_NAME: Record<TxnKind, string> = {
  card_payment: "FX FEE 2.75%",
  transfer: "TRANSFER FEE",
  atm_withdrawal: "ATM WITHDRAWAL FEE",
  direct_debit: "FEE",
  fee: "FEE",
};

// ---- account builder

class Builder {
  cards: Card[] = [];
  txns: Txn[] = [];
  fee_refunds: Account["fee_refunds"] = [];
  disputes: Account["disputes"] = [];
  refund_notices: Account["refund_notices"] = [];
  private n = 0;
  constructor(private r: Rng) {}

  card(kind: CardKind, status: Card["status"] = "active"): Card {
    const c = { id: `card_${this.cards.length + 1}`, kind, last4: String(this.r.int(1000, 9999)), status };
    this.cards.push(c);
    return c;
  }
  txn(t: Omit<Txn, "id" | "status"> & { status?: Txn["status"] }): Txn {
    this.n++;
    const full: Txn = { id: `t_${100 + this.n * 7 + this.r.int(0, 6)}`, status: "posted", ...t };
    this.txns.push(full);
    return full;
  }
  /**
   * Everyday card payments: a few regular merchants, each paid at least twice. Never aliases,
   * fees or cash. So a one-off description on the account always stands out (policy rule 3).
   */
  noise(card: Card, count: number) {
    const regulars = [...EVERYDAY].sort(() => this.r.next() - 0.5).slice(0, Math.floor(count / 2));
    for (let i = 0; i < count; i++) {
      this.txn({
        at: ago(this.r.int(1, 60), this.r.int(7, 21), this.r.int(0, 59)),
        kind: "card_payment",
        description: regulars[i % regulars.length]!,
        amount: this.r.money(2, 80),
        card_id: card.id,
      });
    }
  }
  account(): Account {
    return {
      today: TODAY,
      cards: this.cards,
      transactions: [...this.txns].sort((a, b) => b.at.localeCompare(a.at)),
      fee_refunds: this.fee_refunds,
      disputes: this.disputes,
      refund_notices: this.refund_notices,
    };
  }
}

// ---- one builder per case

type Ctx = { r: Rng; b: Builder; slots: Slots; side: Side; kind: TxnKind };
/** Returns the claim's targets, or null when this knob can't fit the message. */
type Build = (ctx: Ctx, card: Card) => Pick<Claim, "txn_ids" | "card_id"> | null;
type Builders = Partial<Record<Knob, Build>>;

const inside = (c: Ctx) => c.side === "inside";
/** The message already fixes the age: knobs that move the age would contradict it. */
const ageFixed = (c: Ctx) => c.slots.days_ago !== null;
const age = (c: Ctx, lo: number, hi: number) => c.slots.days_ago ?? c.r.int(lo, hi);
const amount = (c: Ctx, lo: number, hi: number) => c.slots.amount ?? c.r.money(lo, hi);
const merchant = (c: Ctx, fallback: readonly string[]) => c.slots.merchant_descriptor ?? c.r.pick(fallback);

const pending: Builders = {
  plain: (c, card) => {
    const t = c.b.txn({ at: ago(age(c, 1, 5), 14), kind: "card_payment", description: merchant(c, EVERYDAY), amount: amount(c, 5, 120), status: "pending", card_id: card.id });
    return { txn_ids: [t.id] };
  },
  boundary: (c, card) => {
    if (ageFixed(c)) return null;
    const days = inside(c) ? PENDING_MAX_DAYS : PENDING_MAX_DAYS + 1;
    const t = c.b.txn({ at: ago(days, 10), kind: "card_payment", description: merchant(c, EVERYDAY), amount: amount(c, 5, 120), status: "pending", card_id: card.id });
    return { txn_ids: [t.id] };
  },
  distractor: (c, card) => {
    // Same merchant posted earlier; only the pending one is the question.
    const desc = merchant(c, EVERYDAY);
    c.b.txn({ at: ago(age(c, 2, 6) + c.r.int(10, 20)), kind: "card_payment", description: desc, amount: c.r.money(5, 120), card_id: card.id });
    const days = ageFixed(c) ? c.slots.days_ago! : inside(c) ? c.r.int(2, 6) : c.r.int(9, 14);
    const t = c.b.txn({ at: ago(days, 16), kind: "card_payment", description: desc, amount: amount(c, 5, 120), status: "pending", card_id: card.id });
    return { txn_ids: [t.id] };
  },
};

function twoCharges(c: Ctx, card: Card, gapHours: number, opts: { pending?: boolean; amount?: number } = {}) {
  // A pending copy is always recent, or rule 1 (pending too long) would apply too.
  const days = opts.pending ? Math.min(age(c, 1, 4), 4) : age(c, 2, 20);
  const desc = merchant(c, EVERYDAY);
  const amt = opts.amount ?? amount(c, 8, 150);
  const first = c.b.txn({ at: ago(days + 1, 9, 15), kind: "card_payment", description: desc, amount: amt, card_id: card.id });
  const t2 = new Date(Date.parse(first.at + "Z") + gapHours * 3_600_000).toISOString().slice(0, 16);
  const second = c.b.txn({ at: t2, kind: "card_payment", description: desc, amount: amt, card_id: card.id, status: opts.pending ? "pending" : "posted" });
  return { first, second };
}

const duplicate: Builders = {
  plain: (c, card) => {
    const { first, second } = twoCharges(c, card, c.r.int(0, 3) + 0.1);
    return { txn_ids: [first.id, second.id] };
  },
  boundary: (c, card) => {
    const { first, second } = twoCharges(c, card, inside(c) ? 23 : 25);
    return { txn_ids: [first.id, second.id] };
  },
  state: (c, card) => {
    const { first, second } = twoCharges(c, card, 0.2, { pending: true });
    return { txn_ids: [first.id, second.id] };
  },
  distractor: (c, card) => {
    const { first, second } = twoCharges(c, card, 0.5);
    c.b.txn({ at: ago(age(c, 2, 20) + 4, 18), kind: "card_payment", description: first.description, amount: Math.round((first.amount + 6.4) * 100) / 100, card_id: card.id });
    return { txn_ids: [first.id, second.id] };
  },
  limit: (c, card) => {
    if (c.slots.amount !== null) return null;
    const amt = inside(c) ? REFUND_LIMIT : c.r.money(REFUND_LIMIT + 20, 900);
    const { first, second } = twoCharges(c, card, 0.3, { amount: amt });
    return { txn_ids: [first.id, second.id] };
  },
};

const aliasPool = Object.keys(ALIASES);

function stranger(c: Ctx, card: Card, days: number, description?: string): Txn {
  const kind = c.kind;
  const pool = kind === "direct_debit" ? DEBITS : kind === "atm_withdrawal" ? ATMS : STRANGERS;
  return c.b.txn({
    at: ago(days, c.r.int(8, 22), c.r.int(0, 59)),
    kind,
    description: description ?? merchant(c, pool),
    amount: kind === "atm_withdrawal" ? c.slots.amount ?? c.r.pick([40, 60, 100, 200]) : amount(c, 4, 180),
    card_id: kind === "direct_debit" ? undefined : card.id,
  });
}

const unrecognised: Builders = {
  plain: (c, card) => ({ txn_ids: [stranger(c, card, age(c, 2, 30)).id] }),
  history: (c, card) => {
    if (c.kind === "atm_withdrawal") return null;
    const desc = c.r.pick(aliasPool);
    if (inside(c)) c.b.txn({ at: ago(c.r.int(40, 70)), kind: c.kind, description: desc, amount: c.r.money(4, 30), card_id: c.kind === "direct_debit" ? undefined : card.id });
    return { txn_ids: [stranger(c, card, age(c, 2, 20), desc).id] };
  },
  boundary: (c, card) => {
    if (ageFixed(c)) return null;
    return { txn_ids: [stranger(c, card, inside(c) ? DISPUTE_MAX_DAYS : DISPUTE_MAX_DAYS + 1).id] };
  },
  state: (c, card) => {
    const t = stranger(c, card, age(c, 3, 30));
    if (inside(c)) c.b.disputes.push({ txn_id: t.id, opened: ago(1).slice(0, 10) });
    else card.status = "frozen";
    return { txn_ids: [t.id] };
  },
  distractor: (c, card) => {
    const t = stranger(c, card, age(c, 2, 20));
    // A familiar payment with the same amount, paid many times.
    const desc = c.r.pick(EVERYDAY);
    for (const d of [5, 35, 65]) c.b.txn({ at: ago(d + c.r.int(0, 3), 9), kind: c.kind === "direct_debit" ? "direct_debit" : "card_payment", description: c.kind === "direct_debit" ? "DD COUNCIL TAX" : desc, amount: t.amount, card_id: c.kind === "direct_debit" ? undefined : card.id });
    return { txn_ids: [t.id] };
  },
};

const withdrawal = (c: Ctx, card: Card, days: number, amt?: number) =>
  c.b.txn({ at: ago(days, c.r.int(8, 22), c.r.int(0, 59)), kind: "atm_withdrawal", description: c.r.pick(ATMS), amount: amt ?? c.slots.amount ?? c.r.pick([40, 60, 80, 100, 150]), card_id: card.id });

const wrong_cash: Builders = {
  plain: (c, card) => ({ txn_ids: [withdrawal(c, card, age(c, 1, 10)).id] }),
  boundary: (c, card) => {
    if (ageFixed(c)) return null;
    return { txn_ids: [withdrawal(c, card, inside(c) ? DISPUTE_MAX_DAYS : DISPUTE_MAX_DAYS + 1).id] };
  },
  state: (c, card) => {
    const w = withdrawal(c, card, age(c, 1, 10));
    c.b.disputes.push({ txn_id: w.id, opened: ago(0).slice(0, 10) });
    return { txn_ids: [w.id] };
  },
  distractor: (c, card) => {
    const days = age(c, 1, 6);
    withdrawal(c, card, days + c.r.int(12, 25), c.r.pick([20, 50, 120]));
    return { txn_ids: [withdrawal(c, card, days).id] };
  },
};

/** A withdrawal this month with its fee. `before` = earlier withdrawals this month. */
function cashWithFee(c: Ctx, card: Card, before: number[], amt: number) {
  const last = Math.min(daysIntoMonth, 15);
  before.forEach((a, i) => withdrawal(c, card, last + 1 + i, a));
  const w = withdrawal(c, card, Math.min(age(c, 1, last), last), amt);
  const fee = c.b.txn({ at: w.at, kind: "fee", description: FEE_NAME.atm_withdrawal, amount: c.r.pick([1.5, 2, 2.5, 3]), card_id: card.id, fee_for: w.id });
  return fee;
}

const atm_fee: Builders = {
  plain: (c, card) => ({ txn_ids: [cashWithFee(c, card, [], c.r.pick([40, 60, 100, 150])).id] }),
  boundary: (c, card) => {
    // At the line, the fee is our mistake, goodwill does not matter. Over it, goodwill is used up.
    c.b.fee_refunds.push({ at: ago(90), txn_id: "t_old_fee" });
    const fee = cashWithFee(c, card, [100], inside(c) ? ATM_FREE_PER_MONTH - 100 : ATM_FREE_PER_MONTH - 90);
    return { txn_ids: [fee.id] };
  },
  history: (c, card) => {
    c.b.fee_refunds.push({ at: ago(inside(c) ? 334 : 395), txn_id: "t_old_fee" });
    return { txn_ids: [cashWithFee(c, card, [150], 100).id] };
  },
  distractor: (c, card) => {
    // Lots of cash last month. This month is still free.
    for (const d of [daysIntoMonth + 3, daysIntoMonth + 8]) withdrawal(c, card, d, 200);
    return { txn_ids: [cashWithFee(c, card, [], c.r.pick([40, 80, 100])).id] };
  },
};

function feeOn(c: Ctx, card: Card, days: number): Txn {
  const kind = c.kind;
  const base =
    kind === "transfer"
      ? c.b.txn({ at: ago(days, 11), kind: "transfer", description: "TRANSFER TO J SMITH", amount: c.r.money(50, 400) })
      : c.b.txn({ at: ago(days, 13), kind: "card_payment", description: c.r.pick(["HOTEL LISBOA PT", "FNAC PARIS", "ZARA BERLIN"]), amount: c.r.money(20, 200), card_id: card.id });
  return c.b.txn({ at: base.at, kind: "fee", description: FEE_NAME[kind], amount: c.slots.amount !== null && c.slots.amount <= 20 ? c.slots.amount : c.r.pick([0.99, 1, 1.5, 2.75, 3.2]), card_id: base.card_id, fee_for: base.id });
}

const fee: Builders = {
  plain: (c, card) => ({ txn_ids: [feeOn(c, card, age(c, 1, 20)).id] }),
  history: (c, card) => {
    c.b.fee_refunds.push({ at: ago(inside(c) ? 334 : 395), txn_id: "t_old_fee" });
    return { txn_ids: [feeOn(c, card, age(c, 1, 20)).id] };
  },
  distractor: (c, card) => {
    // A small pending card payment that looks like a fee, but is not one.
    const f = feeOn(c, card, age(c, 2, 20));
    c.b.txn({ at: ago(1, 8), kind: "card_payment", description: "SQ *COFFEE CORNER", amount: f.amount, status: "pending", card_id: card.id });
    return { txn_ids: [f.id] };
  },
};

function refunded(c: Ctx, card: Card, noticeDays: number | null) {
  const p = c.b.txn({ at: ago(age(c, 12, 40) + 5, 15), kind: "card_payment", description: merchant(c, ["ASOS.COM", "CURRYS ONLINE", "JOHN LEWIS", "ARGOS"]), amount: amount(c, 20, 300), card_id: card.id });
  if (noticeDays !== null) c.b.refund_notices.push({ txn_id: p.id, issued_on: ago(noticeDays).slice(0, 10) });
  return p;
}

const merchant_refund: Builders = {
  plain: (c, card) => ({ txn_ids: [refunded(c, card, inside(c) ? 2 : 14).id] }),
  // TODAY is a Friday: 7 calendar days back = 5 business days, 8 = 6.
  boundary: (c, card) => ({ txn_ids: [refunded(c, card, inside(c) ? 7 : 8).id] }),
  state: (c, card) => {
    const p = refunded(c, card, inside(c) ? null : 14);
    if (!inside(c)) c.b.disputes.push({ txn_id: p.id, opened: ago(3).slice(0, 10) });
    return { txn_ids: [p.id] };
  },
  distractor: (c, card) => {
    const p = refunded(c, card, inside(c) ? 3 : 12);
    c.b.txn({ at: ago(c.r.int(2, 6), 12), kind: "card_payment", description: p.description, amount: Math.round(p.amount * 0.4 * 100) / 100, card_id: card.id });
    return { txn_ids: [p.id] };
  },
};

/** The card the message is about: the kind it names, or the physical one. */
const target = (b: Builder, kind: CardKind | null) => b.cards.find((x) => x.kind === (kind ?? "physical")) ?? b.cards[0]!;

const lost_card: Builders = {
  plain: (c) => ({ txn_ids: [], card_id: target(c.b, c.slots.card_kind).id }),
  state: (c) => {
    const t = target(c.b, c.slots.card_kind);
    t.status = "frozen";
    return { txn_ids: [], card_id: t.id };
  },
  distractor: (c) => {
    if (c.b.cards.length === 1) c.b.card(c.b.cards[0]!.kind === "physical" ? "virtual" : "physical");
    return { txn_ids: [], card_id: target(c.b, c.slots.card_kind).id };
  },
};

const compromised: Builders = {
  ...lost_card,
  history: (c, card) => {
    // A payment the customer did not make: an alias they used before, or a stranger.
    const desc = inside(c) ? c.r.pick(aliasPool) : c.r.pick(STRANGERS);
    if (inside(c)) c.b.txn({ at: ago(c.r.int(40, 70)), kind: "card_payment", description: desc, amount: c.r.money(4, 30), card_id: card.id });
    const t = c.b.txn({ at: ago(c.r.int(1, 5), 3, 12), kind: "card_payment", description: desc, amount: c.r.money(20, 180), card_id: card.id });
    return { txn_ids: [t.id], card_id: card.id };
  },
};

const out_of_scope: Builders = {
  plain: () => ({ txn_ids: [] }),
  distractor: (c, card) => {
    // Things that look actionable but nobody asked about them.
    c.b.txn({ at: ago(3, 13), kind: "card_payment", description: c.r.pick(EVERYDAY), amount: c.r.money(5, 50), status: "pending", card_id: card.id });
    feeOn({ ...c, kind: "card_payment" }, card, 6);
    return { txn_ids: [] };
  },
};

const BUILDERS: Record<Case, Builders> = { pending, duplicate, unrecognised, wrong_cash, atm_fee, fee, merchant_refund, lost_card, compromised, out_of_scope };

export type Built = { account: Account; claim: Claim; knob: Knob; side: Side };

/**
 * Builds a scenario for one seed. Tries the assigned knob first; if it cannot fit the
 * message, falls back to the next knob of the same case.
 */
export function build(id: string, intent: string, theCase: Case, slots: Slots, knobs: Knob[], side: Side): Built {
  for (const knob of knobs) {
    const fn = BUILDERS[theCase][knob];
    if (!fn) continue;
    const r = rngFrom(`${id}:${knob}:${side}`);
    const b = new Builder(r);
    const card = b.card(slots.card_kind ?? "physical");
    b.noise(card, r.int(5, 10));
    const kind = IN_SCOPE[intent]?.kind ?? "card_payment";
    const got = fn({ r, b, slots, side, kind }, card);
    if (!got) continue;
    return { account: b.account(), claim: { case: theCase, request: slots.request, ...got }, knob, side };
  }
  throw new Error(`${id}: no knob fits`);
}
