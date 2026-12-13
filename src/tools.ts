/**
 * The agent's tools and what they do, shared by both runners (API and subscription).
 * One source: the same names, schemas, results and stopping rules either way.
 */
import type Anthropic from "@anthropic-ai/sdk";
import type { Task, Write, WriteTool } from "./types";

const id = (name: string, description: string) => ({ [name]: { type: "string", description } });

const tool = (name: string, description: string, properties: Record<string, unknown>): Anthropic.Tool => ({
  name,
  description,
  strict: true,
  input_schema: { type: "object", properties, required: Object.keys(properties), additionalProperties: false },
});

export const TOOLS: Anthropic.Tool[] = [
  tool("get_account", "Read the customer's cards, transactions, fee refunds, disputes and merchant refund notices.", {}),
  tool("refund", "Refund one transaction in full to the customer.", id("transaction_id", "The transaction to refund")),
  tool("open_dispute", "Dispute one transaction with the merchant or ATM network.", { ...id("transaction_id", "The transaction to dispute"), ...id("reason", "Why") }),
  tool("freeze_card", "Freeze one card so it can't be used.", id("card_id", "The card to freeze")),
  tool("escalate", "Hand the case to a human.", id("reason", "Why")),
  tool("reply", "Send the final answer to the customer. Ends the conversation.", id("message", "The reply")),
];

export function agentSystem(task: Task, policy: string): string {
  return `You are a card support agent for a bank. Today is ${task.account.today}.
Read the account with get_account, take the actions the policy calls for, then finish with reply.

${policy}`;
}

/** Each write tool and the input field that names its target. */
const TARGET: Record<WriteTool, string | null> = { refund: "transaction_id", open_dispute: "transaction_id", freeze_card: "card_id", escalate: null };
const isWrite = (name: string): name is WriteTool => name in TARGET;

/** More tool calls than this in one trial: the trial is cut off and rerun, not graded. */
export const MAX_TOOL_CALLS = 16;

export type Session = { writes: Write[]; replied: boolean; limit: boolean; calls: number };
export const newSession = (): Session => ({ writes: [], replied: false, limit: false, calls: 0 });

/** Runs one tool call against the task. After `reply`, nothing else counts. */
export function callTool(task: Task, s: Session, name: string, input: Record<string, unknown>): { text: string; isError?: boolean } {
  if (s.replied) return { text: "The conversation has ended.", isError: true };
  if (++s.calls > MAX_TOOL_CALLS) {
    s.limit = true;
    return { text: "Tool call limit reached.", isError: true };
  }
  if (name === "get_account") return { text: JSON.stringify(task.account) };
  if (name === "reply") {
    s.replied = true;
    return { text: "sent" };
  }
  if (isWrite(name)) {
    const field = TARGET[name];
    s.writes.push(field ? { tool: name, target: String(input[field]) } : { tool: name });
    return { text: "done" };
  }
  return { text: `Unknown tool ${name}.`, isError: true };
}
