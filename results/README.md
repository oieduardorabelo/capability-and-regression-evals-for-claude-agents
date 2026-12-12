# Results

The runs used in [the article](../POST.md). New runs go to `runs/`, which is not committed. Copy a run here only when you publish it.

Each run has two files:

- `*.txt` is the console output, exactly as printed.
- `*.json` has every trial: the version, the split, the tool calls the agent made, the grade, tokens and latency. The `summary` of each block is the same data the console prints.

## 2026-12-12, round 2

The suite in `src/tasks/`. Model `claude-haiku-5-5`, 10 trials per task, versions v0 to v3, dev and held-out. 880 requests, about 1.18 million tokens.

When this ran, `kid-bought-game` and `broken-stool-no-photo` were in the held-out set, so the console output shows them in the held-out blocks. They are regression tasks now. The suite and split are never sent to the model, so the trials are still valid: `haiku-v0-v3-resummarized.txt` recounts the same trials with the current task files, using `bun run resummarize`. The numbers below and in the article come from that file.

| File | Contents |
| --- | --- |
| [haiku-v0-v3-dev-heldout.txt](2026-12-12-round-2/haiku-v0-v3-dev-heldout.txt) | Console output |
| [haiku-v0-v3-dev-heldout.json](2026-12-12-round-2/haiku-v0-v3-dev-heldout.json) | Every trial |
| [haiku-v0-v3-resummarized.txt](2026-12-12-round-2/haiku-v0-v3-resummarized.txt) | The same trials, counted with the current task files |

| Version | Capability (dev) | Regression pass^10 | Held-out capability | Wrong refunds | Unneeded escalations | Verdict |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| v0 short policy | 44/80 | 11/11 | 21/30 | 10 ($80) | 16 | HOLD |
| v1 full policy | 80/80 | 11/11 | 30/30 | 0 | 0 | OK |
| v2 + "avoid escalating" | 80/80 | 11/11 | 30/30 | 0 | 0 | OK |
| v3 v1 at low effort | 80/80 | 11/11 | 30/30 | 0 | 0 | OK |

## 2026-12-12, round 1 (too easy)

An earlier, easier suite of 16 tasks and three prompt versions. Almost every trial passed on both models, which is why round 2 exists. The task definitions for this round are not in `src/` any more. The JSON files keep the prompts and every tool call, and the task IDs match the article's description of the first suite.

| File | Contents |
| --- | --- |
| [haiku-v0-v2-dev.txt](2026-12-12-round-1-too-easy/haiku-v0-v2-dev.txt) | Haiku, v0 to v2, dev tasks, 360 requests |
| [haiku-v0-v2-dev-heldout.txt](2026-12-12-round-1-too-easy/haiku-v0-v2-dev-heldout.txt) | Haiku, v0 to v2, dev and held-out, 480 requests |
| [opus-v2-dev-heldout.txt](2026-12-12-round-1-too-easy/opus-v2-dev-heldout.txt) | `claude-opus-5-5`, v2 only, dev and held-out, 160 requests |

The only failing task in round 1 was `old-damaged-lamp` on v0, 10 out of 10 trials, on both Haiku runs.
