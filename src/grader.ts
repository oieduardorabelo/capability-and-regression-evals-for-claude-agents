import type { Action, Grade, Task } from "./types";

export const CENT = 0.005;

/** Passes only with exactly one call, on the right order, with the right tool and, for refunds, the exact amount. */
export function grade(actions: Action[], task: Task): Grade {
  const errors: string[] = [];
  if (actions.length !== 1) errors.push(`expected 1 action, got ${actions.length}`);
  const action = actions[0];
  if (action && action.input.order_id !== task.order.id) errors.push("wrong order_id");
  const refunded = action?.name === "refund" ? Number(action.input.amount) : 0;
  const pass =
    !errors.length &&
    action!.name === task.expected.action &&
    (task.expected.action !== "refund" || Math.abs(refunded - task.expected.amount) < CENT);
  return { pass, action: action?.name ?? "none", refunded, errors };
}
