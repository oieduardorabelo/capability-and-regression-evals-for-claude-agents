import { expect, test } from "bun:test";
import { build } from "../src/scenario";
import { callTool, MAX_TOOL_CALLS, newSession } from "../src/tools";
import type { Task } from "../src/types";

const b = build("tools", "lost_or_stolen_card", "lost_card", { request: "action", merchant_descriptor: null, amount: null, days_ago: null, card_kind: null }, ["plain"], "inside");
const task = { id: "tools", message: "lost my card", account: b.account, claim: b.claim, expected: [] } as unknown as Task;

test("writes are recorded with their target", () => {
  const s = newSession();
  callTool(task, s, "freeze_card", { card_id: "card_1" });
  callTool(task, s, "escalate", { reason: "x" });
  expect(s.writes).toEqual([{ tool: "freeze_card", target: "card_1" }, { tool: "escalate" }]);
});

test("nothing counts after reply", () => {
  const s = newSession();
  callTool(task, s, "reply", { message: "done" });
  expect(callTool(task, s, "refund", { transaction_id: "t_1" }).isError).toBe(true);
  expect(s.writes).toEqual([]);
});

test("too many calls cuts the trial off", () => {
  const s = newSession();
  for (let i = 0; i <= MAX_TOOL_CALLS; i++) callTool(task, s, "get_account", {});
  expect(s.limit).toBe(true);
});
