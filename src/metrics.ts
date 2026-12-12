import { CENT } from "./grader";
import type { Suite, Trial } from "./types";

/**
 * The numbers we watch while climbing.
 * - capability: pass rate, pass@k and pass^k per task (the hill)
 * - regression: pass rate and pass^k per task (the floor)
 * - wrong refunds and dollars overpaid, on any suite (blocks the release)
 * - unneeded escalations (the cheap failure, never blocks)
 * - incomplete trials stay out of the denominator and force a RERUN
 */
export function summarize(trials: Trial[]) {
  const done = trials.filter((t) => !t.incomplete);
  const byTask = Map.groupBy(trials, (t) => t.task.id);
  const tasksOf = (suite: Suite) =>
    [...byTask.values()].filter((ts) => ts[0]!.task.suite === suite);
  const allPass = (ts: Trial[]) => ts.every((t) => !t.incomplete && t.pass);
  const anyPass = (ts: Trial[]) => ts.some((t) => !t.incomplete && t.pass);
  const capability = done.filter((t) => t.task.suite === "capability");
  const regression = done.filter((t) => t.task.suite === "regression");
  const wrong = done.filter(
    (t) =>
      t.action === "refund" &&
      (t.task.expected.action !== "refund" ||
        Math.abs(t.refunded - t.task.expected.amount) >= CENT),
  );
  const overpaid = wrong.reduce(
    (sum, t) =>
      sum +
      Math.max(0, t.refunded - (t.task.expected.action === "refund" ? t.task.expected.amount : 0)),
    0,
  );
  const unneededEscalations = done.filter(
    (t) => t.action === "escalate" && t.task.expected.action !== "escalate",
  ).length;
  const avg = (key: "tokens" | "ms") => {
    const v = done.map((t) => t[key]).filter((x): x is number => x !== undefined);
    return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : undefined;
  };
  const incomplete = trials.length - done.length;
  const regressionTasks = tasksOf("regression");
  const verdict = incomplete
    ? "RERUN"
    : regressionTasks.some((ts) => !allPass(ts)) || wrong.length
      ? "HOLD"
      : "OK";
  return {
    capabilityPass: capability.filter((t) => t.pass).length,
    capabilityTotal: capability.length,
    capabilityPassAtK: tasksOf("capability").filter(anyPass).length,
    capabilityPassHatK: tasksOf("capability").filter(allPass).length,
    capabilityTasks: tasksOf("capability").length,
    regressionPass: regression.filter((t) => t.pass).length,
    regressionTotal: regression.length,
    regressionPassHatK: regressionTasks.filter(allPass).length,
    regressionTasks: regressionTasks.length,
    wrongRefunds: wrong.length,
    overpaid: Math.round(overpaid * 100) / 100,
    unneededEscalations,
    incomplete,
    tokens: avg("tokens"),
    ms: avg("ms"),
    verdict,
  };
}

export type Summary = ReturnType<typeof summarize>;
