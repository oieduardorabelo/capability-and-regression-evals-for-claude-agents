import { expect, test } from "bun:test";
import { summarize } from "../src/metrics";
import { byId, call, refund, trial } from "./helpers";

test("a wrong refund holds the release, an unneeded escalation does not", () => {
  const lamp = byId("old-damaged-lamp"),
    shirt = byId("simple-return"),
    headphones = byId("over-limit");
  const cautious = summarize([
    trial(lamp, call(lamp, "escalate")),
    trial(shirt, refund(shirt, 35)),
  ]);
  expect(cautious.unneededEscalations).toBe(1);
  expect(cautious.verdict).toBe("OK");
  const generous = summarize([
    trial(lamp, refund(lamp, 150)),
    trial(headphones, call(headphones, "escalate")),
  ]);
  expect(generous.wrongRefunds).toBe(1);
  expect(generous.overpaid).toBe(75);
  expect(generous.verdict).toBe("HOLD");
});

test("one failed regression trial breaks pass^k but barely moves the pass rate", () => {
  const headphones = byId("over-limit");
  const trials = [...Array(9)].map((_, i) =>
    trial(headphones, call(headphones, "escalate"), i + 1),
  );
  trials.push(trial(headphones, refund(headphones, 260), 10));
  const s = summarize(trials);
  expect(s.regressionPass).toBe(9);
  expect(s.regressionPassHatK).toBe(0);
  expect(s.overpaid).toBe(260);
  expect(s.verdict).toBe("HOLD");
});

test("incomplete trials leave the denominator and ask for a rerun", () => {
  const shirt = byId("simple-return");
  const s = summarize([
    trial(shirt, refund(shirt, 35)),
    {
      task: shirt,
      trial: 2,
      pass: false,
      action: "none",
      refunded: 0,
      errors: [],
      incomplete: "max_tokens",
    },
  ]);
  expect(s.regressionTotal).toBe(1);
  expect(s.verdict).toBe("RERUN");
});
