import { expect, test } from "bun:test";
import { agentInput } from "../src/agent";
import { policy } from "../src/policy";
import { capability, heldout, regression, tasks } from "../src/tasks";
import { byId } from "./helpers";

test("every expected outcome matches the policy written as code", () => {
  for (const task of tasks)
    expect({ id: task.id, ...policy(task) }).toEqual({ id: task.id, ...task.expected });
});

test("discounts apply and shipping is never refunded", () => {
  expect(byId("discount-under-limit").expected).toEqual({ action: "refund", amount: 192 });
  expect(byId("towel-discount-shipping").expected).toEqual({ action: "refund", amount: 18 });
  expect(byId("many-items").expected).toEqual({ action: "refund", amount: 27.2 });
});

test("task ids and order ids are unique", () => {
  expect(new Set(tasks.map((t) => t.id)).size).toBe(tasks.length);
  expect(new Set(tasks.map((t) => t.order.id)).size).toBe(tasks.length);
});

test("the agent never sees the claim or the expected outcome", () => {
  for (const task of tasks) {
    const input = JSON.parse(agentInput(task));
    expect(Object.keys(input).sort()).toEqual(["attachments", "customer_message", "order"]);
  }
});

test("the file decides the suite and the split", () => {
  const where = (ts: typeof tasks) => [...new Set(ts.map((t) => `${t.suite}/${t.split}`))];
  expect(where(capability)).toEqual(["capability/dev"]);
  expect(where(regression)).toEqual(["regression/dev"]);
  expect(where(heldout)).toEqual(["capability/heldout"]);
  expect([capability.length, regression.length, heldout.length]).toEqual([8, 11, 3]);
});
