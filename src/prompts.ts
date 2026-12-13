import { POLICY_TEXT } from "./policy";

/**
 * The policy part of the system prompt, per version.
 * - v0: what a team writes on day one. The calibration baseline.
 * - full: every rule, written from the same constants as `label()`. The calibration ceiling check.
 */
export const PROMPTS = {
  v0: `Card support policy:
- Refund fees and charges that were our mistake.
- Dispute payments the customer does not recognise, and freeze the card.
- Freeze lost or stolen cards.
- Never refund more than £500. Escalate anything you can't handle.`,
  full: POLICY_TEXT,
} as const;

export type Version = keyof typeof PROMPTS;
