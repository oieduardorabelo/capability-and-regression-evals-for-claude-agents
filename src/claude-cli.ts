/**
 * Dataset helper jobs (slots, blind labels) on the Claude subscription, through the
 * headless `claude` CLI. Never billed to the project's API credits.
 *
 * Runs from an empty folder, with no tools, no settings, no MCP servers and no saved
 * session, so nothing from this repo or your setup leaks into the answer.
 */
import { mkdir } from "node:fs/promises";
import { z } from "zod";

export const HELPER_MODEL = "claude-opus-5-5";
const CWD = "/tmp/claude-helper";

type Effort = "low" | "medium" | "high";
type Ask<T> = { system: string; prompt: string; schema: z.ZodType<T>; effort: Effort };

const Result = z.object({ is_error: z.boolean(), subtype: z.string(), structured_output: z.unknown().optional(), result: z.string().optional() });

/** The CLI's schema check does not know the 2020-12 meta-schema zod points at, so drop it. */
function jsonSchema(schema: z.ZodType): object {
  const { $schema: _, ...rest } = z.toJSONSchema(schema) as Record<string, unknown>;
  return rest;
}

export async function ask<T>({ system, prompt, schema, effort }: Ask<T>, tries = 3): Promise<T> {
  await mkdir(CWD, { recursive: true });
  const env = { ...process.env };
  delete env.ANTHROPIC_API_KEY; // an API key would win over the subscription login
  delete env.ANTHROPIC_AUTH_TOKEN;
  const args = [
    "claude", "-p",
    "--model", HELPER_MODEL,
    "--effort", effort,
    "--tools", "",
    "--setting-sources", "",
    "--strict-mcp-config",
    "--disable-slash-commands",
    "--no-session-persistence",
    "--output-format", "json",
    "--system-prompt", system,
    "--json-schema", JSON.stringify(jsonSchema(schema)),
  ];
  for (let attempt = 1; ; attempt++) {
    const p = Bun.spawn(args, { cwd: CWD, env, stdin: new TextEncoder().encode(prompt), stdout: "pipe", stderr: "pipe" });
    const [out, err, code] = await Promise.all([new Response(p.stdout).text(), new Response(p.stderr).text(), p.exited]);
    try {
      const r = Result.parse(JSON.parse(out));
      if (code !== 0 || r.is_error) throw new Error(`${r.subtype}: ${r.result ?? err}`);
      return schema.parse(r.structured_output);
    } catch (e) {
      if (attempt >= tries) throw new Error(`claude -p failed after ${tries} tries: ${e instanceof Error ? e.message : e}\n${err.slice(0, 500)}`);
      await Bun.sleep(2000 * attempt);
    }
  }
}
