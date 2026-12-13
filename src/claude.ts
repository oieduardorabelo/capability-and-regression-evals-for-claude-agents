import Anthropic from "@anthropic-ai/sdk";
import { appendFile } from "node:fs/promises";

export const OPUS = "claude-opus-5-5";
export const HAIKU = "claude-haiku-5-5";

export const client = new Anthropic({ maxRetries: 6 });

export async function readJsonl<T>(path: string): Promise<T[]> {
  const f = Bun.file(path);
  if (!(await f.exists())) return [];
  const text = (await f.text()).trim();
  return text ? text.split("\n").map((l) => JSON.parse(l) as T) : [];
}

export const appendJsonl = (path: string, row: unknown) => appendFile(path, JSON.stringify(row) + "\n");

/** Runs `fn` over `items`, `size` at a time, printing progress. */
export async function pool<T>(items: T[], size: number, fn: (item: T) => Promise<void>) {
  let next = 0;
  let done = 0;
  const worker = async () => {
    while (next < items.length) {
      const item = items[next++]!;
      await fn(item);
      done++;
      if (done % 20 === 0 || done === items.length) process.stderr.write(`  ${done}/${items.length}\n`);
    }
  };
  await Promise.all(Array.from({ length: Math.min(size, items.length) }, worker));
}

/** Text of a response, after checking it finished cleanly. */
export function finished(r: Anthropic.Message): void {
  if (r.stop_reason === "refusal") throw new Error(`refusal: ${r.stop_details?.category ?? "unknown"}`);
  if (r.stop_reason === "max_tokens") throw new Error("cut off at max_tokens");
}
