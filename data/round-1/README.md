# First labelling pass

The blind Opus labels for the first 198 tasks, before the four fixes they led to. Kept as evidence for the "two experts" proof box in the post.

| Pattern | Disagreements | Fix |
| --- | ---: | --- |
| A vague "payment I didn't make" with several one-off merchants on the account | ~25 | Noise merchants always repeat. Rule 3 says a payment that isn't named is the only one-off description |
| "Why was I charged a fee?": a question or a complaint? | ~14 | One definition, `QUESTION_RULE`, read by the slots prompt and the policy |
| Unrecognised payment past the dispute window: escalate only, or also freeze? | 4 | Always freeze. A stranger's charge means a compromised card |
| A duplicate where one copy had been pending for 15 days | 1 | A pending copy is always recent |

Agree 146/198, disagree 52, flagged ambiguous 95.
