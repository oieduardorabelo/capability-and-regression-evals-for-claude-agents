# Prompts

Each file is the refund policy part of the system prompt, sent to the model exactly as written. Do not put comments in these files: the model reads every line.

| File | Used by | What changed |
| --- | --- | --- |
| [v0.md](v0.md) | v0 | The short policy the store started with |
| [v1.md](v1.md) | v1, v3 | The full policy, seven rules |
| [v2.md](v2.md) | v2 | v1 plus one line: "avoid escalating" |

The settings each version runs with, such as the effort level, live in [src/versions.ts](../src/versions.ts). v3 uses `v1.md` at `low` effort, so it changes a setting, not the prompt.

The files are written out in full, even when one is another plus a line. That way the change is a plain diff:

```bash
git diff --no-index prompts/v1.md prompts/v2.md
```

The text before the policy, "You are a support agent… Today is …", is part of how the agent runs, and lives in [src/agent.ts](../src/agent.ts).

## When you change `v1.md`

[src/policy.ts](../src/policy.ts) is the same policy written as code, and `bun test` checks every task label against it. If you change a rule in the prompt, change `policy()` too. Otherwise the prompt and the labels drift apart, and the eval starts grading the agent against rules it was never given.
