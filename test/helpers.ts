import { grade } from "../src/grader";
import { tasks } from "../src/tasks";
import type { Action, Task, Trial } from "../src/types";

export const byId = (id: string) => {
  const task = tasks.find((t) => t.id === id);
  if (!task) throw Error(`No task ${id}`);
  return task;
};
export const refund = (task: Task, amount: number): Action => ({
  name: "refund",
  input: { order_id: task.order.id, amount },
});
export const call = (task: Task, name: string): Action => ({
  name,
  input: { order_id: task.order.id, reason: "x" },
});
export const trial = (task: Task, action: Action, n = 1): Trial => ({
  task,
  trial: n,
  ...grade([action], task),
});
