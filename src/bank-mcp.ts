/**
 * A tiny MCP server (stdio, JSON-RPC) that serves the agent's tools for one trial.
 * It answers from the task's account and logs every call that counts to a JSONL file,
 * which the subscription runner reads after the trial.
 *
 *   bun src/bank-mcp.ts <task.json> <calls.jsonl>
 */
import { appendFileSync } from "node:fs";
import { callTool, newSession, TOOLS } from "./tools";
import type { Task } from "./types";

const [taskPath, logPath] = process.argv.slice(2) as [string, string];
const task: Task = await Bun.file(taskPath).json();
const session = newSession();

const send = (msg: unknown) => process.stdout.write(JSON.stringify(msg) + "\n");
const log = (e: unknown) => appendFileSync(logPath, JSON.stringify(e) + "\n");

type Req = { jsonrpc: "2.0"; id?: number | string; method: string; params?: Record<string, any> };

function handle(req: Req): unknown {
  switch (req.method) {
    case "initialize":
      return { protocolVersion: req.params?.protocolVersion ?? "2025-06-18", capabilities: { tools: {} }, serverInfo: { name: "bank", version: "1.0.0" } };
    case "tools/list":
      return { tools: TOOLS.map((t) => ({ name: t.name, description: t.description, inputSchema: t.input_schema })) };
    case "tools/call": {
      const name = String(req.params?.name);
      const before = session.writes.length;
      const out = callTool(task, session, name, req.params?.arguments ?? {});
      if (session.writes.length > before) log({ type: "write", write: session.writes.at(-1) });
      if (name === "reply" && !out.isError) log({ type: "reply" });
      if (session.limit) log({ type: "limit" });
      return { content: [{ type: "text", text: out.text }], isError: out.isError ?? false };
    }
    case "ping":
      return {};
    default:
      return undefined;
  }
}

let buf = "";
for await (const chunk of process.stdin) {
  buf += new TextDecoder().decode(chunk);
  let nl: number;
  while ((nl = buf.indexOf("\n")) >= 0) {
    const line = buf.slice(0, nl).trim();
    buf = buf.slice(nl + 1);
    if (!line) continue;
    const req = JSON.parse(line) as Req;
    if (req.id === undefined) continue; // a notification: no answer
    const result = handle(req);
    send(result === undefined ? { jsonrpc: "2.0", id: req.id, error: { code: -32601, message: `Unknown method ${req.method}` } } : { jsonrpc: "2.0", id: req.id, result });
  }
}
