# Capability and Regression Evals for Claude Agents

Code and results for the article [Capability and Regression Evals for Claude Agents](POST.md).

A refund agent for a small online store reads an order and a customer message, then calls one of four tools: `refund`, `escalate`, `request_photo` or `decline`. The eval runs it against two suites:

- **Capability** tasks are the hill. They start low, and you climb them one change at a time.
- **Regression** tasks are the floor. They start near 100%, and one failure blocks the release.

The runner reports the two suites separately, along with wrong refunds and dollars overpaid, unneeded escalations, incomplete trials, tokens and latency.

## Quick start

You need [Bun](https://bun.sh).

```bash
bun install
bun run check          # type check + tests, no API calls
```

To run the eval against Claude, sign in with `ant auth login` or set `ANTHROPIC_API_KEY`.

```bash
bun run eval                                  # all versions, dev tasks, 10 trials each
bun run eval --heldout                        # dev and held-out tasks
bun run eval --versions v0,v1 --trials 3      # a quick comparison
bun run eval:gate                             # v1 only, exit code 1 unless the verdict is OK
CLAUDE_MODEL=claude-opus-5-5 bun run eval --versions v1
```

The default model is `claude-haiku-5-5`. Every trial is a billable Messages API request: a full run with `--heldout` is 4 versions × 22 tasks × 10 trials = 880 requests. Each run writes every trial to `runs/`.

## Layout

| Path | What it does |
| --- | --- |
| [src/types.ts](src/types.ts) | Orders, tasks, versions, tool calls and trials |
| [src/dates.ts](src/dates.ts) | A fixed "today", so day 30 stays day 30 |
| [src/policy.ts](src/policy.ts) | The refund policy written as code, used to check every label |
| [src/tasks/capability.ts](src/tasks/capability.ts) | 8 capability tasks: the hill, you tune against these |
| [src/tasks/regression.ts](src/tasks/regression.ts) | 11 regression tasks: the floor, they gate the release |
| [src/tasks/heldout.ts](src/tasks/heldout.ts) | 3 held-out capability tasks: run them before you ship, never tune against them |
| [prompts/](prompts) | The refund policy prompt for each iteration, one Markdown file each |
| [src/versions.ts](src/versions.ts) | The iterations being compared: a prompt file plus its settings |
| [src/agent.ts](src/agent.ts) | The tools, the system prompt and one Messages API call per trial |
| [src/grader.ts](src/grader.ts) | Pass or fail for one trial: right tool, right order, exact amount |
| [src/metrics.ts](src/metrics.ts) | The numbers per suite, and the verdict: `OK`, `HOLD` or `RERUN` |
| [src/report.ts](src/report.ts) | Console output |
| [src/run.ts](src/run.ts) | The CLI: runs the trials, prints the report, saves the run |
| [test/](test) | Labels against the policy, the prompt files, the grader and the metrics. No API calls |
| [scripts/resummarize.ts](scripts/resummarize.ts) | Recounts a saved run with the current task files, no API calls |
| [results/](results) | The published runs used in the article |

## The verdict

| Verdict | When |
| --- | --- |
| `OK` | Every regression task passed every trial, and no trial refunded the wrong amount |
| `HOLD` | A regression task failed at least once, or any trial on any suite refunded the wrong amount |
| `RERUN` | At least one trial was incomplete: a refusal, a cut-off response or an API error after retries |

Unneeded escalations never block. They are the cheap failure.

## Results

From [results/2026-12-12-round-2](results/2026-12-12-round-2), `claude-haiku-5-5`, 10 trials per task.

| Version | Capability (dev) | Regression pass^10 | Held-out capability | Wrong refunds | Verdict |
| --- | ---: | ---: | ---: | ---: | --- |
| v0 short policy | 44/80 (55%) | 11/11 | 21/30 | 10 ($80 overpaid) | HOLD |
| v1 full policy | 80/80 | 11/11 | 30/30 | 0 | OK |
| v2 + "avoid escalating" | 80/80 | 11/11 | 30/30 | 0 | OK |
| v3 v1 at low effort | 80/80 | 11/11 | 30/30 | 0 | OK |

## Adding your own

- **A task:** add it to `capability.ts`, `regression.ts` or `heldout.ts` in `src/tasks/`. The file decides the suite and the split. If the policy covers the task, `bun test` checks your expected outcome against `policy()`.
- **Moving a task to the floor:** move its block from `capability.ts` to `regression.ts`.
- **Moving tasks between files after a run:** the suite and split are never sent to the model, so you can recount a saved run with `bun run resummarize <run.json>` instead of running it again.
- **An iteration:** copy a prompt in `prompts/` and make one change, or reuse a prompt with different settings. Add an entry to `src/versions.ts`, then run `bun run eval --versions v1,<yours>`.
- **A rule:** change the prompt in `prompts/` and `policy()` in `src/policy.ts` together, or the labels and the prompt drift apart.
