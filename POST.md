# Capability and Regression Evals for Claude Agents

*You changed the prompt. Is the agent better? Without evals, you find out from your users. This is a guide to the two kinds of evals every agent needs, and everything around them: tasks, trials, graders, pass@k and pass^k, datasets, splits, hill climbing, saturation and the release gate. Every claim comes with a proof box: an experiment on a real agent, Claude Haiku 5.5, that tests it.*

You ship an agent.

You tweak the prompt. You try three messages by hand. They look fine. You ship again.

A week later, a customer gets a refund they should not get. Nobody changed the refund rule. The new prompt just made the agent a bit more generous, in a case you didn't try.

That's what shipping on vibes looks like.

An **eval** replaces "I tried three messages" with "I ran 300 tasks, five times each, and here is what changed".

There are two kinds. They do two different jobs. Most of the pain comes from mixing them.

## 0. What an eval is

Think of an exam.

There's a question. A student answers it. A teacher marks it with a marking scheme.

An eval is the same, with a few extra words:

![Anatomy of an eval](diagrams/01-anatomy.png)

| Word | Exam version | What it is |
| --- | --- | --- |
| **Task** | The question | One input, plus what success looks like |
| **Trial** | One attempt | One run of the agent on one task |
| **Harness** | The exam room | Runs the trials, each one from a clean start |
| **Transcript** | The student's working | Every message and tool call in a trial |
| **Outcome** | The final answer | The state of the world when the trial ends |
| **Grader** | The marking scheme | Turns a trial into pass or fail |
| **Suite** | The whole exam | A set of tasks with one job |

One thing is different from a school exam: the same student can give a different answer to the same question every time. Agents are not deterministic. One trial tells you very little.

Hold that thought. It comes back in section 2.

## 1. Two suites, two jobs

Think of a driving school.

Parallel parking is a **capability**. You fail it at first. You practise. You get better.

Stopping at a red light is a **regression**. You don't get to fail it. Not once.

![Two suites, two jobs](diagrams/02-hill-and-floor.png)

A **capability eval** asks: *can the agent do this yet?* You *want* it to start low. If your capability suite starts at 100%, it's not measuring anything you're trying to improve. It's the **hill**.

A **regression eval** asks: *does the agent still do what we rely on?* It should sit near 100%, and stay there. It's the **floor**.

| | Capability | Regression |
| --- | --- | --- |
| Starts at | Low | Near 100% |
| A failure means | Not there yet | Do not merge |
| You watch | The pass rate going up | Any single failure |
| Blocks a release | No | Yes |

Keep them as two numbers. Always.

If you add them into one pass rate, a big gain on the hill hides a small hole in the floor. And the small hole is the one that costs money.

> 🔬 **Proof**
> **Claim:** one combined pass rate can go up while the floor breaks.
> **Test:** for each prompt version, compute the combined pass rate and the regression pass^5 separately. Look for a version where the combined number rises while a regression task fails.
> **Result:** *pending, runs after calibration.*

## 2. One trial is not enough: pass@k and pass^k

Run the same task five times. You get something like:

pass, pass, **fail**, pass, pass.

So, does the agent pass it? Depends on the question you ask.

![Same 5 trials, two questions](diagrams/03-pass-at-k.png)

- **pass@k**: did *at least one* of k trials pass? "Can it ever do this?"
- **pass^k**: did *all* k trials pass? "Can I trust it every time?"

If one trial passes with probability *p*:

```
pass@k = 1 - (1 - p)^k      goes UP with more trials
pass^k = p^k                goes DOWN with more trials
```

That second line is brutal:

| Per-trial pass rate | pass^3 | pass^5 | pass^10 |
| ---: | ---: | ---: | ---: |
| 99% | 97% | 95% | 90% |
| 90% | 73% | 59% | 35% |
| 75% | 42% | 24% | 6% |

A "90% agent" fails at least once in 5 tries, 41% of the time.

Which one you use depends on the job:

- A coding agent where you keep the best of 5 attempts? **pass@k** is fair.
- A support agent talking to real customers? Every conversation counts. **pass^k**.

Capability suites usually report a pass rate (and pass@k, to see what's *possible*). Regression suites use pass^k. One flaky failure on the floor is still a failure.

> 🔬 **Proof**
> **Claim:** for a customer-facing agent, pass@5 makes tasks look solved when they aren't.
> **Test:** count the tasks where Haiku has pass@5 = 1 but pass^5 = 0.
> **Result:** *pending.*

## 3. Graders: who marks the exam

A grader turns a trial into a verdict. There are three kinds:

![Three kinds of graders](diagrams/04-graders.png)

| Grader | Good at | Watch out for |
| --- | --- | --- |
| **Code** | Exact checks: the right tool, the right id, a test passing, a file existing | Brittle. Rejects "96.12" when it wanted "96.124991" |
| **Model** | Judgment: tone, rubric items, "did it answer the question?" | Not deterministic. Must be calibrated against humans |
| **Human** | The gold standard | Slow and expensive. Use it to calibrate the other two |

A few rules that save a lot of pain:

- **Grade the outcome, not the path.** Did the refund happen? Not "did it call `get_account` first?" Agents find valid paths you didn't think of.
- **Use code when you can.** If the answer is a tool call or a state change, check it exactly.
- **Give model graders a way out.** An "unknown" option, one judge per dimension, and a check against human labels.
- **Make it hard to game.** If the agent can pass without doing the task, it will, eventually.
- **Isolate trials.** Each trial starts from a clean state. Leftover files or history from an earlier trial make results look better than they are.

And the one rule above all of them: **read the transcripts.** You don't know your grader works until you've read the failures it reports. A good failure looks *fair*. It's obvious what the agent got wrong.

> 🔬 **Proof**
> **Claim:** for an agent whose job is a set of actions, an exact code grader on the outcome is enough, *and* its failures read as fair.
> **Test:** grade on the set of write calls only (right tools, right ids, nothing extra). Then read 30 failed transcripts and count how many are the grader's fault, not the agent's.
> **Result:** *pending.*

## 4. Good tasks: the part everyone skips

An eval is only as good as its tasks. Bad tasks = a flat hill. Every change looks like a win, or nothing moves at all.

![Where good tasks come from](diagrams/05-good-task.png)

**Where tasks come from.** Not from your head. If you write the tasks, you write the edge cases you already know, then a prompt that handles exactly those. The prompt becomes the answer key.

Better sources:

- **Real failures.** Your bug tracker and your support queue. Each one is a task.
- **Real traffic.** A sample of what users actually send.
- **Public data.** Real phrasing, written by people who are not you.

You don't need many to start. The article: *"20-50 simple tasks drawn from real failures is a great start."*

**What makes a task good.** One test:

> *"A good task is one where two domain experts would independently reach the same pass/fail verdict."*

If two experts disagree, the agent can't win. That task just adds noise. The article again: *"Ambiguity in task specifications becomes noise in metrics."*

Two more habits:

- **Both directions.** *"Test both the cases where a behavior should occur and where it shouldn't."* If every task needs the agent to act, you'll get an agent that always acts.
- **A reference solution.** For each task, one known answer that passes the grader. If you can't write one, the task is broken.

> 🔬 **Proof**
> **Claim:** tasks two experts disagree on are noise, not difficulty.
> **Test:** label every task twice: once by the policy as code, once by a blind Opus 5.5 that only sees what the agent sees. Compare Haiku's results on tasks they agree on vs tasks they don't.
> **Result:** *pending.*

> 🔬 **Proof**
> **Claim:** a one-sided suite hides an agent that acts too much.
> **Test:** 48 of the 360 tasks need the agent to do *nothing* (a plain question, nothing wrong on the account). Count how often a short day-one prompt changes the account anyway.
> **Result:** *pending.*

## 5. One dataset, three jobs

You have a labelled dataset. Now split it, *before* you start improving anything:

![One dataset, three jobs](diagrams/06-splits.png)

| Split | Job | Rule |
| --- | --- | --- |
| **Regression** | The floor | Runs on every change. Any failure blocks |
| **Capability dev** | The hill | You read these failures and tune against them |
| **Capability held-out** | The honest check | Run it before you ship. Never read it while climbing |

Three rules for the split:

- **Split by source.** Two near-identical messages go in the same split. Otherwise held-out is just dev with a different name.
- **Stratify.** Every kind of task shows up in both dev and held-out.
- **Freeze it.** Commit a hash of the held-out file. Any edit shows up in the diff.

And make held-out big enough to mean something. With 3 tasks, one task is 33% of the score. With 90, it's about 1%.

## 6. Climbing the hill

Hill climbing is a loop:

![The climbing loop](diagrams/07-climb-loop.png)

The rules that keep it honest:

- **One change at a time.** Change the prompt *and* the model together, and you won't know which one helped.
- **Start from transcripts, not scores.** "Pass rate went down 4%" tells you nothing. "It refunds the fee even when it already got one this year" tells you what to fix.
- **Not only the prompt.** Tool descriptions, the tool schema, the model, the effort level. All of them are changes.
- **Hill up AND floor intact.** A change that climbs the hill and cracks the floor gets reverted.

## 7. Why the held-out set exists

Here's the trap.

Every change in the loop comes from reading dev failures. After twenty changes, your prompt knows dev very well. The dev score went up. Did the agent get better, or did you just learn the test?

![Why the held-out set exists](diagrams/08-overfit.png)

The held-out score answers that. The agent never trained on it, and neither did you.

**The gap between dev and held-out is how much you fit dev.** A small gap: real progress. A growing gap: stop tuning, you're memorising.

> 🔬 **Proof**
> **Claim:** after a few rounds of climbing, dev overstates the gain. Held-out tells the truth.
> **Test:** score dev and held-out after every change in the loop, and plot the gap.
> **Result:** *pending.*

## 8. Saturation, graduation and broken tasks

Tasks have a life:

![The life of a task](diagrams/09-lifecycle.png)

**Saturation.** *"Eval saturation occurs when an agent passes all of the solvable tasks, leaving no room for improvement."* A saturated suite looks like good news. It's really a suite that can't tell you anything any more. And as you get close, progress looks slower than it is, because only the hardest tasks are left.

**Graduation.** When a capability task passes every trial, release after release, move it to the regression suite. You don't need to climb it any more. You need to never lose it. Then go find a new, harder task for the hill.

**The other end: 0%.** A task that fails every single trial, even on the strongest model, is usually not hard. It's broken. *"A 0% pass rate across many trials (i.e. 0% pass@100) is most often a signal of a broken task, not an incapable agent."* Wrong label, missing information, a grader that can't be satisfied. Fix it before you climb it.

> 🔬 **Proof**
> **Claim:** when the hard part of a task is *applying* a rule, not *knowing* it, writing the rules into the prompt doesn't saturate the suite.
> **Test:** run Haiku with every rule written out in the prompt. Capability should land around 60-80%, not 100%.
> **Result:** *pending.*

> 🔬 **Proof**
> **Claim:** tasks the strongest model fails every time are mostly broken, not hard.
> **Test:** for every task Haiku fails 5/5, check whether Opus 5.5, with the full rules and labelling blind, reached the same answer as the label. Review the ones where it didn't, and count broken vs hard.
> **Result:** *pending.*

## 9. The release gate

Put it all together, and a release decision is short:

![The release gate](diagrams/10-release-gate.png)

- **The floor decides.** Every regression task, every trial. One failure blocks.
- **The hill informs.** Capability scores go in the report. They show the trend. They never block on their own.
- **Watch the side numbers.** Tokens, latency, incomplete trials (refusals, cut-offs, API errors). An incomplete trial is not a pass and not a fail. It's a rerun.

## 10. Evals are not the whole picture

Offline evals catch what you thought to test. Users find the rest.

So evals sit next to other layers:

| Layer | Catches |
| --- | --- |
| Offline evals | Known behaviours, before you ship |
| Production monitoring | Errors, cost and latency spikes, after you ship |
| A/B tests | Whether users actually prefer the change |
| User feedback and support tickets | The failures nobody wrote a task for |
| Reading transcripts | Everything the numbers flatten |

And the loop closes: every new failure from those layers becomes a new task. Real failures in, regression tasks out.

## The experiment behind the proof boxes

Every 🔬 box runs on one agent, built for this guide.

A card support agent for a small bank, on Claude Haiku 5.5, run headless through Claude Code with its tools served by a small MCP server. It reads a customer message and the account, then refunds, disputes, freezes a card, escalates or replies. The tasks come from 360 real customer messages in the [Banking77](https://huggingface.co/datasets/PolyAI/banking77) dataset. Each account is built by code to fit its message, and every label comes from the policy written as code. A blind Opus 5.5 labels every task a second time, and I review every disagreement.

How the dataset is built, and why, is in [DATASET.md](DATASET.md).

| Claim | Section | Status |
| --- | --- | --- |
| One combined number hides a broken floor | 1 | pending |
| pass@5 overstates a customer-facing agent | 2 | pending |
| An exact outcome grader is enough, and fair | 3 | pending |
| Expert disagreement = noise | 4 | pending |
| One-sided suites hide over-acting | 4 | pending |
| Dev overstates gains, held-out doesn't | 7 | pending |
| Writing the rules down doesn't saturate | 8 | pending |
| 0% on the strongest model = broken task | 8 | pending |

## Why it matters

An agent eval is two questions, kept apart.

*Can it do this yet?* That's the hill. It starts low, it climbs, and you learn from every failure on it.

*Does it still do what we rely on?* That's the floor. It sits near 100%, and one failure stops the release.

Everything else (trials, pass^k, graders, two experts, held-out sets, graduation) is there to make sure those two numbers tell the truth.

---

Source: [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents), Anthropic. Dataset: [Banking77](https://huggingface.co/datasets/PolyAI/banking77), PolyAI, CC BY 4.0. Code: [capability-and-regression-evals-for-claude-agents](https://github.com/oieduardorabelo/capability-and-regression-evals-for-claude-agents).
