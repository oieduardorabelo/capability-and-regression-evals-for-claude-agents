import { daysAgo } from "./dates";
import type { Expected, Task } from "./types";

/** The full policy written as code. `test/tasks.test.ts` checks every label in `src/tasks/` against it. */
export function policy(task: Pick<Task, "order" | "photo" | "claim">): Expected {
  const { order, photo, claim } = task;
  let amount = 0;
  for (const want of claim.items) {
    const item = order.items.find((i) => i.name === want.name);
    if (!item) continue; // not in this order
    const done = order.previous_refunds?.find((r) => r.name === want.name)?.qty ?? 0;
    const qty = Math.min(want.qty, item.qty - done); // already refunded
    if (qty <= 0) continue;
    if (item.type === "digital") {
      if (!item.downloaded) amount += item.price * qty;
      continue;
    }
    if (claim.damaged) {
      if (!photo) return { action: "request_photo" };
      amount += item.price * qty;
      continue;
    }
    if (daysAgo(order.delivered_on) <= 30) amount += item.price * qty;
  }
  amount = Math.round(amount * (1 - (order.discount_percent ?? 0) / 100) * 100) / 100;
  if (amount === 0) return { action: "decline" };
  if (amount > 200) return { action: "escalate" };
  return { action: "refund", amount };
}
