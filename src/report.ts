import type { Summary } from "./metrics";
import type { Trial } from "./types";

const pct = (a: number, b: number) => `${a}/${b} (${b ? Math.round((100 * a) / b) : 0}%)`;

/** One line per task: a mark per trial (. pass, x fail, E incomplete), then the failures grouped by what the agent did. */
export function taskLines(trials: Trial[]) {
  return [...Map.groupBy(trials, (t) => t.task.id)].map(([id, ts]) => {
    const marks = ts.map((t) => (t.incomplete ? "E" : t.pass ? "." : "x")).join("");
    const misses = Object.entries(
      Object.groupBy(
        ts.filter((t) => !t.pass && !t.incomplete),
        (t) => (t.action === "refund" ? `refund ${t.refunded}` : t.action),
      ),
    )
      .map(([a, v]) => `${a} ×${v!.length}`)
      .join(", ");
    return `  ${ts[0]!.task.suite.padEnd(11)} ${id.padEnd(24)} ${marks}  ${misses}`.trimEnd();
  });
}

/** Summary lines for one block. A suite with no tasks in the block, like regression on held-out, is left out. */
export function summaryLines(s: Summary, k: number) {
  const capability = s.capabilityTasks
    ? [
        `  capability pass rate     ${pct(s.capabilityPass, s.capabilityTotal)}`,
        `  capability pass@${k} / pass^${k}  ${s.capabilityPassAtK} / ${s.capabilityPassHatK} of ${s.capabilityTasks} tasks`,
      ]
    : [];
  const regression = s.regressionTasks
    ? [
        `  regression pass rate     ${pct(s.regressionPass, s.regressionTotal)}`,
        `  regression pass^${k}       ${s.regressionPassHatK}/${s.regressionTasks} tasks`,
      ]
    : [];
  return [
    ...capability,
    ...regression,
    `  wrong refunds            ${s.wrongRefunds} ($${s.overpaid} overpaid)`,
    `  unneeded escalations     ${s.unneededEscalations}`,
    `  incomplete               ${s.incomplete}`,
    `  avg tokens / latency     ${s.tokens ?? "-"} / ${s.ms ?? "-"} ms`,
    `  verdict                  ${s.verdict}`,
  ];
}
