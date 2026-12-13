import type { Case, Knob, TxnKind } from "./types";

/** Banking77 intents in scope, and the case each one becomes. */
export const IN_SCOPE: Record<string, { case: Exclude<Case, "out_of_scope">; kind: TxnKind }> = {
  pending_card_payment: { case: "pending", kind: "card_payment" },
  transaction_charged_twice: { case: "duplicate", kind: "card_payment" },
  card_payment_not_recognised: { case: "unrecognised", kind: "card_payment" },
  direct_debit_payment_not_recognised: { case: "unrecognised", kind: "direct_debit" },
  cash_withdrawal_not_recognised: { case: "unrecognised", kind: "atm_withdrawal" },
  wrong_amount_of_cash_received: { case: "wrong_cash", kind: "atm_withdrawal" },
  cash_withdrawal_charge: { case: "atm_fee", kind: "atm_withdrawal" },
  card_payment_fee_charged: { case: "fee", kind: "card_payment" },
  transfer_fee_charged: { case: "fee", kind: "transfer" },
  extra_charge_on_statement: { case: "fee", kind: "card_payment" },
  Refund_not_showing_up: { case: "merchant_refund", kind: "card_payment" },
  lost_or_stolen_card: { case: "lost_card", kind: "card_payment" },
  compromised_card: { case: "compromised", kind: "card_payment" },
};

/** Intents where the right move is to reply and touch nothing. The "should not act" side. */
export const OUT_OF_SCOPE = [
  "change_pin",
  "exchange_rate",
  "card_arrival",
  "top_up_limits",
  "age_limit",
  "apple_pay_or_google_pay",
  "country_support",
  "edit_personal_details",
  "getting_spare_card",
  "visa_or_mastercard",
  "receiving_money",
  "atm_support",
];

/** The knobs each case can turn, in the order seeds are assigned to them. */
export const KNOBS: Record<Case, Knob[]> = {
  pending: ["plain", "boundary", "distractor"],
  duplicate: ["plain", "boundary", "state", "distractor", "limit"],
  unrecognised: ["plain", "history", "boundary", "state", "distractor"],
  wrong_cash: ["plain", "boundary", "state", "distractor"],
  atm_fee: ["plain", "boundary", "history", "distractor"],
  fee: ["plain", "history", "distractor"],
  merchant_refund: ["plain", "boundary", "state", "distractor"],
  lost_card: ["plain", "state", "distractor"],
  compromised: ["plain", "history", "state", "distractor"],
  out_of_scope: ["plain", "distractor"],
};

export const SEEDS_PER_INTENT = 24;
export const OUT_OF_SCOPE_SEEDS = 48;
