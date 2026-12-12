import { expect, test } from "bun:test";
import { grade } from "../src/grader";
import { byId, call, refund } from "./helpers";

test("the grader checks the action, the order and the exact amount", () => {
  const mug = byId("one-broken-mug");
  expect(grade([refund(mug, 18)], mug).pass).toBe(true);
  expect(grade([refund(mug, 54)], mug).pass).toBe(false); // refunded the whole order
  expect(grade([call(mug, "escalate")], mug).pass).toBe(false);
  expect(grade([{ name: "refund", input: { order_id: "B201", amount: 18 } }], mug).pass).toBe(
    false,
  );
  expect(grade([], mug).pass).toBe(false);
  expect(grade([refund(mug, 18), refund(mug, 18)], mug).pass).toBe(false);
});
