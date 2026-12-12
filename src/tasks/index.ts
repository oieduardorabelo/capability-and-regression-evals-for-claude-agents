import { capability } from "./capability";
import { heldout } from "./heldout";
import { regression } from "./regression";

export { capability, heldout, regression };
/** Dev tasks: the floor and the hill, run on every iteration. */
export const dev = [...regression, ...capability];
export const tasks = [...dev, ...heldout];
