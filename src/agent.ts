/** The card support agent: one customer message in, a few tool calls, a reply out. */
import Anthropic from "@anthropic-ai/sdk";
import { AGENT_MODEL, client } from "./api";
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

/** Each write tool and the input field that names its target. */
const TARGET: Record<WriteTool, string | null> = { refund: "transaction_id", open_dispute: "transaction_id", freeze_card: "card_id", escalate: null };
const isWrite = (name: string): name is WriteTool => name in TARGET;

/** How a trial ended. Only "replied" and "stopped" are graded; the rest are reruns. */
export type End = "replied" | "stopped" | "turn_limit" | "refusal" | "max_tokens" | "api_error";
export type Run = { end: End; writes: Write[]; turns: number; tokens: number; ms: number; error?: string };

const MAX_TURNS = 8;

export async function runAgent(task: Task, policy: string, effort: "low" | "medium" | "high"): Promise<Run> {
  const system = `You are a card support agent for a bank. Today is ${task.account.today}.
Read the account with get_account, take the actions the policy calls for, then finish with reply.

${policy}`;
  const messages: Anthropic.MessageParam[] = [{ role: "user", content: task.message }];
  const writes: Write[] = [];
  const t0 = Date.now();
  let tokens = 0;
  const run = (end: End, turns: number, error?: string): Run => ({ end, writes, turns, tokens, ms: Date.now() - t0, error });

  for (let turn = 1; turn <= MAX_TURNS; turn++) {
    let r: Anthropic.Message;
    try {
      r = await client.messages.create({ model: AGENT_MODEL, max_tokens: 8000, output_config: { effort }, system, tools: TOOLS, messages });
    } catch (e) {
      return run("api_error", turn, e instanceof Anthropic.APIError ? `${e.status} ${e.message}` : String(e));
    }
    tokens += r.usage.input_tokens + r.usage.output_tokens;
    if (r.stop_reason === "refusal") return run("refusal", turn);
    if (r.stop_reason === "max_tokens") return run("max_tokens", turn);
    messages.push({ role: "assistant", content: r.content });
    const calls = r.content.filter((b): b is Anthropic.ToolUseBlock => b.type === "tool_use");
    if (!calls.length) return run("stopped", turn);

    const results: Anthropic.ToolResultBlockParam[] = [];
    let replied = false;
    for (const call of calls) {
      const input = call.input as Record<string, string>;
      if (call.name === "get_account") results.push({ type: "tool_result", tool_use_id: call.id, content: JSON.stringify(task.account) });
      else if (call.name === "reply") {
        replied = true;
        results.push({ type: "tool_result", tool_use_id: call.id, content: "sent" });
      } else if (isWrite(call.name)) {
        const field = TARGET[call.name];
        writes.push(field ? { tool: call.name, target: input[field] } : { tool: call.name });
        results.push({ type: "tool_result", tool_use_id: call.id, content: "done" });
      } else results.push({ type: "tool_result", tool_use_id: call.id, content: "unknown tool", is_error: true });
    }
    if (replied) return run("replied", turn);
    messages.push({ role: "user", content: results });
  }
  return run("turn_limit", MAX_TURNS);
}
