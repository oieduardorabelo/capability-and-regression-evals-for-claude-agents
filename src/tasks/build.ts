import type { Expected, Split, Suite, Task } from "../types";

/**
 * Returns a task builder for one file. The file decides the suite and the split,
 * so a task cannot say it is a regression task while living in `capability.ts`.
 * The expected outcome is a separate argument so it is easy to spot when reviewing labels.
 */
export const builder =
  (suite: Suite, split: Split) =>
  (task: Omit<Task, "suite" | "split" | "expected">, expected: Expected): Task => ({
    ...task,
    suite,
    split,
    expected,
  });

export const one = (name: string, qty = 1) => [{ name, qty }];
