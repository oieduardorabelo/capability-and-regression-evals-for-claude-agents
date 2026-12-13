/**
 * The card support agent: one customer message in, a few tool calls, a reply out.
 * Two runners, same tools (src/tools.ts), same system prompt, same grading:
 * - subscription: headless `claude -p` on Haiku 5.5, tools served by src/bank-mcp.ts.
 * - api: a Messages API loop on Haiku 5.5, billed to the project's credits.
 */
import Anthropic from "@anthropic-ai/sdk";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { AGENT_MODEL, client } from "./api";
import { readJsonl } from "./io";
import { agentSystem, callTool, newSession, TOOLS } from "./tools";
import type { Task, Write } from "./types";

/** How a trial ended. Only "replied" and "stopped" are graded; the rest are reruns. */
export type End = "replied" | "stopped" | "turn_limit" | "refusal" | "max_tokens" | "api_error";
/** `models`: the models that actually answered, as reported back. Proof the right one ran. */
export type Run = { end: End; writes: Write[]; models: string[]; turns: number; tokens: number; ms: number; error?: string };
export type Effort = "low" | "medium" | "high";
export type Runner = "subscription" | "api";

/** One results file per runner and effort, so two harnesses never mix. */
export const calibrationFile = (runner: Runner, effort: Effort) => `data/calibration/${AGENT_MODEL}-${runner}-${effort}.jsonl`;

const MAX_TURNS = 8;
const TRIAL_TIMEOUT_MS = 180_000;

async function viaApi(task: Task, policy: string, effort: Effort): Promise<Run> {
  const system = agentSystem(task, policy);
  const messages: Anthropic.MessageParam[] = [{ role: "user", content: task.message }];
  const s = newSession();
  const t0 = Date.now();
  let tokens = 0;
  const models = new Set<string>();
  const run = (end: End, turns: number, error?: string): Run => ({ end, writes: s.writes, models: [...models], turns, tokens, ms: Date.now() - t0, error });

  for (let turn = 1; turn <= MAX_TURNS; turn++) {
    let r: Anthropic.Message;
    try {
      r = await client.messages.create({ model: AGENT_MODEL, max_tokens: 8000, output_config: { effort }, system, tools: TOOLS, messages });
    } catch (e) {
      return run("api_error", turn, e instanceof Anthropic.APIError ? `${e.status} ${e.message}` : String(e));
    }
    tokens += r.usage.input_tokens + r.usage.output_tokens;
    models.add(r.model);
    if (r.stop_reason === "refusal") return run("refusal", turn);
    if (r.stop_reason === "max_tokens") return run("max_tokens", turn);
    messages.push({ role: "assistant", content: r.content });
    const calls = r.content.filter((b): b is Anthropic.ToolUseBlock => b.type === "tool_use");
    if (!calls.length) return run("stopped", turn);
    const results: Anthropic.ToolResultBlockParam[] = calls.map((call) => {
      const out = callTool(task, s, call.name, call.input as Record<string, unknown>);
      return { type: "tool_result", tool_use_id: call.id, content: out.text, is_error: out.isError };
    });
    if (s.limit) return run("turn_limit", turn);
    if (s.replied) return run("replied", turn);
    messages.push({ role: "user", content: results });
  }
  return run("turn_limit", MAX_TURNS);
}

const MCP_SERVER = join(import.meta.dir, "bank-mcp.ts");
type Logged = { type: "write"; write: Write } | { type: "reply" } | { type: "limit" };

async function viaSubscription(task: Task, policy: string, effort: Effort): Promise<Run> {
  const dir = await mkdtemp(join(tmpdir(), "bank-trial-"));
  const taskPath = join(dir, "task.json");
  const logPath = join(dir, "calls.jsonl");
  await Bun.write(taskPath, JSON.stringify(task));
  const mcp = { mcpServers: { bank: { command: process.execPath, args: [MCP_SERVER, taskPath, logPath] } } };
  const env = { ...process.env };
  delete env.ANTHROPIC_API_KEY; // an API key would win over the subscription login
  delete env.ANTHROPIC_AUTH_TOKEN;
  const t0 = Date.now();
  const p = Bun.spawn(
    [
      "claude", "-p",
      "--model", AGENT_MODEL,
      "--effort", effort,
      "--tools", "",
      "--setting-sources", "",
      "--strict-mcp-config",
      "--mcp-config", JSON.stringify(mcp),
      "--allowedTools", "mcp__bank",
      "--disable-slash-commands",
      "--no-session-persistence",
      "--output-format", "json",
      "--system-prompt", agentSystem(task, policy),
    ],
    { cwd: dir, env, stdin: new TextEncoder().encode(task.message), stdout: "pipe", stderr: "pipe" },
  );
  const timer = setTimeout(() => p.kill(), TRIAL_TIMEOUT_MS);
  const [out, err, code] = await Promise.all([new Response(p.stdout).text(), new Response(p.stderr).text(), p.exited]);
  clearTimeout(timer);
  const log = await readJsonl<Logged>(logPath);
  await rm(dir, { recursive: true, force: true });

  const writes = log.flatMap((e) => (e.type === "write" ? [e.write] : []));
  let result: { is_error?: boolean; subtype?: string; num_turns?: number; usage?: { input_tokens?: number; output_tokens?: number; cache_read_input_tokens?: number; cache_creation_input_tokens?: number }; result?: string; modelUsage?: Record<string, unknown> } = {};
  try {
    result = JSON.parse(out);
  } catch {}
  const u = result.usage ?? {};
  const tokens = (u.input_tokens ?? 0) + (u.cache_read_input_tokens ?? 0) + (u.cache_creation_input_tokens ?? 0) + (u.output_tokens ?? 0);
  const run = (end: End, error?: string): Run => ({ end, writes, models: Object.keys(result.modelUsage ?? {}), turns: result.num_turns ?? 0, tokens, ms: Date.now() - t0, error });

  if (log.some((e) => e.type === "limit") || Date.now() - t0 >= TRIAL_TIMEOUT_MS) return run("turn_limit");
  if (log.some((e) => e.type === "reply")) return run("replied");
  if (code !== 0 || result.is_error) return run("api_error", `${result.subtype ?? `exit ${code}`}: ${(result.result ?? err).slice(0, 300)}`);
  return run("stopped");
}

export const RUNNERS: Record<Runner, (task: Task, policy: string, effort: Effort) => Promise<Run>> = {
  subscription: viaSubscription,
  api: viaApi,
};
