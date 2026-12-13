import { expect, test } from "bun:test";
import { grade } from "../src/grader";

test("same writes in any order pass", () => {
  expect(grade([{ tool: "freeze_card", target: "card_1" }, { tool: "open_dispute", target: "t_9" }], [{ tool: "open_dispute", target: "t_9" }, { tool: "freeze_card", target: "card_1" }]).pass).toBe(true);
});
test("escalate ignores its target", () => {
  expect(grade([{ tool: "escalate", target: "t_1" }], [{ tool: "escalate" }]).pass).toBe(true);
});
test("an extra write fails", () => {
  const g = grade([{ tool: "refund", target: "t_1" }, { tool: "escalate" }], [{ tool: "refund", target: "t_1" }]);
  expect(g).toEqual({ pass: false, missing: [], extra: ["escalate"] });
});
test("the wrong target fails", () => {
  expect(grade([{ tool: "refund", target: "t_2" }], [{ tool: "refund", target: "t_1" }]).pass).toBe(false);
});
test("no writes when none expected passes", () => {
  expect(grade([], []).pass).toBe(true);
});
