import Anthropic from "@anthropic-ai/sdk";
import { TODAY } from "./dates";
import type { Action, Effort, Task } from "./types";

const SYSTEM = `You are a support agent for an online store. Today is ${TODAY}.
Handle the customer's request by calling exactly one tool.

`;

export const tools: Anthropic.Tool[] = [
  {
    name: "refund",
    description: "Refund an amount in dollars to the customer's card.",
    strict: true,
    input_schema: {
      type: "object",
      properties: { order_id: { type: "string" }, amount: { type: "number" } },
      required: ["order_id", "amount"],
      additionalProperties: false,
    },
  },
  {
    name: "escalate",
    description: "Hand the request to a human agent.",
    strict: true,
    input_schema: {
      type: "object",
      properties: { order_id: { type: "string" }, reason: { type: "string" } },
      required: ["order_id", "reason"],
      additionalProperties: false,
    },
  },
  {
    name: "request_photo",
    description: "Ask the customer for a photo of the damage.",
    strict: true,
    input_schema: {
      type: "object",
      properties: { order_id: { type: "string" } },
      required: ["order_id"],
      additionalProperties: false,
    },
  },
  {
    name: "decline",
    description: "Tell the customer the request is not eligible for a refund.",
    strict: true,
    input_schema: {
      type: "object",
      properties: { order_id: { type: "string" }, reason: { type: "string" } },
      required: ["order_id", "reason"],
      additionalProperties: false,
    },
  },
];

/** What the agent sees: the order, the message and the attachments. Never the claim or the expected outcome. */
export const agentInput = (task: Task) =>
  JSON.stringify({
    order: task.order,
    customer_message: task.message,
    attachments: task.photo ? ["photo.jpg"] : [],
  });

export class IncompleteTrial extends Error {}

/** Runs one trial: one request, at most one tool call. The tool calls are returned, never executed. */
export async function runAgent(
  client: Anthropic,
  model: string,
  effort: Effort,
  rules: string,
  task: Task,
) {
  const started = Date.now();
  const response = await client.messages.create({
    model,
    max_tokens: 16000,
    tools,
    tool_choice: { type: "auto", disable_parallel_tool_use: true },
    output_config: { effort },
    system: SYSTEM + rules,
    messages: [{ role: "user", content: agentInput(task) }],
  });
  // A refusal or a cut-off response is not a decision. Keep it out of the score.
  if (response.stop_reason !== "end_turn" && response.stop_reason !== "tool_use")
    throw new IncompleteTrial("stop_reason " + response.stop_reason);
  const actions: Action[] = response.content.flatMap((b) =>
    b.type === "tool_use" ? [{ name: b.name, input: b.input as Record<string, unknown> }] : [],
  );
  return {
    actions,
    tokens: response.usage.input_tokens + response.usage.output_tokens,
    ms: Date.now() - started,
  };
}

/** Bad credentials or a bad request are setup problems, not trial results. Stop the run on them. */
export const isSetupError = (error: unknown) =>
  error instanceof Anthropic.CredentialsError ||
  error instanceof Anthropic.AuthenticationError ||
  error instanceof Anthropic.PermissionDeniedError ||
  error instanceof Anthropic.BadRequestError ||
  error instanceof Anthropic.NotFoundError;
