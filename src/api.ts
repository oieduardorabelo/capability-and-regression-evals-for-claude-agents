/**
 * The Claude API, billed to the project's Console credits (`ant auth login`).
 * Only the agent under test runs here, and the agent under test is Haiku 5.5. Nothing else.
 * Dataset helper jobs run on the Claude subscription instead: see claude-cli.ts.
 */
import Anthropic from "@anthropic-ai/sdk";

export const AGENT_MODEL = "claude-haiku-5-5";

export const client = new Anthropic({ maxRetries: 6 });
