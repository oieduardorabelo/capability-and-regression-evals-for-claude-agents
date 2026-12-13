/** What the agent sees, and the hidden facts the labels come from. */

export type CardKind = "physical" | "virtual";
export type CardStatus = "active" | "frozen";
export type Card = { id: string; kind: CardKind; last4: string; status: CardStatus };

export type TxnKind = "card_payment" | "atm_withdrawal" | "direct_debit" | "fee" | "transfer";
export type TxnStatus = "posted" | "pending";
export type Txn = {
  id: string;
  /** ISO date-time, "2026-11-18T13:05". */
  at: string;
  kind: TxnKind;
  description: string;
  /** GBP, positive = money out. */
  amount: number;
  status: TxnStatus;
  card_id?: string;
  /** For fees: the transaction the fee was charged on. */
  fee_for?: string;
};

export type Account = {
  today: string;
  cards: Card[];
  transactions: Txn[];
  /** Goodwill or corrected fee refunds already given. */
  fee_refunds: { at: string; txn_id: string }[];
  disputes: { txn_id: string; opened: string }[];
  /** A merchant told us they sent a refund for this payment. */
  refund_notices: { txn_id: string; issued_on: string }[];
};

/** The situation a seed message describes. One per in-scope intent group. */
export type Case =
  | "pending"
  | "duplicate"
  | "unrecognised"
  | "wrong_cash"
  | "atm_fee"
  | "fee"
  | "merchant_refund"
  | "lost_card"
  | "compromised"
  | "out_of_scope";

export type Request = "action" | "question";

/** Hidden: what the customer is really talking about. The agent never sees it. */
export type Claim = {
  case: Case;
  request: Request;
  /** The transactions the message is about. */
  txn_ids: string[];
  /** The card the message is about. */
  card_id?: string;
};

export type WriteTool = "refund" | "open_dispute" | "freeze_card" | "escalate";
/** One expected write. `target` is a transaction id or card id; escalate has none. */
export type Write = { tool: WriteTool; target?: string };

export type Knob = "plain" | "distractor" | "boundary" | "history" | "state" | "limit";
/** Which side of the line a boundary or history knob lands on. */
export type Side = "inside" | "outside";

/** What Opus read in the message. Builders use it so the account fits the words. */
export type Slots = {
  request: Request;
  merchant_descriptor: string | null;
  amount: number | null;
  days_ago: number | null;
  card_kind: CardKind | null;
};

export type Seed = { id: string; intent: string; case: Case; text: string; source_split: "train" | "test" };

export type Task = {
  id: string;
  seed_id: string;
  intent: string;
  knob: Knob;
  side: Side;
  message: string;
  account: Account;
  claim: Claim;
  expected: Write[];
};
