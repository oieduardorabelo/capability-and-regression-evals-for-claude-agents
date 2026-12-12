export type Item = {
  name: string;
  type: "physical" | "digital";
  price: number;
  qty: number;
  downloaded?: boolean;
};
export type Order = {
  id: string;
  delivered_on: string;
  items: Item[];
  discount_percent?: number;
  shipping?: number;
  previous_refunds?: { name: string; qty: number }[];
};
/** What the customer is really asking for. The agent never sees it; the reference policy uses it. */
export type Claim = { items: { name: string; qty: number }[]; damaged: boolean };
export type Expected =
  | { action: "refund"; amount: number }
  | { action: "escalate" | "request_photo" | "decline" };
export type Suite = "capability" | "regression";
export type Split = "dev" | "heldout";
export type Task = {
  id: string;
  suite: Suite;
  split: Split;
  note: string;
  order: Order;
  message: string;
  photo: boolean;
  claim: Claim;
  expected: Expected;
};
export type Effort = "low" | "medium" | "high";
/** A prompt file in `prompts/`, its text and the settings it runs with. */
export type Version = { prompt: string; rules: string; effort: Effort; change: string };
/** One tool call made by the agent. */
export type Action = { name: string; input: Record<string, unknown> };
export type Grade = { pass: boolean; action: string; refunded: number; errors: string[] };
export type Trial = Grade & {
  task: Task;
  trial: number;
  incomplete?: string;
  tokens?: number;
  ms?: number;
  actions?: Action[];
};
