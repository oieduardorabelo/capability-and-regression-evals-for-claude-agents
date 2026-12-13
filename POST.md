# Capability and Regression Evals for AI Agents

*You changed the prompt. Is the agent better? Capability evals measure what it’s learning to do. Regression evals protect the behaviours your users already rely on. Here’s how to build both and use them to decide when to ship.*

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
| **Outcome** | The result | The state of the environment when the trial ends |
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
| A failure means | Not there yet | Investigate a behaviour you rely on |
| You watch | The pass rate going up | Any single failure |
| Blocks a release | No | Yes, for required behaviours |

Report the scores separately. Suppose two suites have 100 tasks each. Capability goes from 40 to 60 passing tasks, while regression slips from 100 to 99. The combined score rises from 70% to 79.5% even though a behaviour users rely on just broke.

## 2. One trial is not enough: pass@k and pass^k

Run the same task five times. You get something like:

pass, pass, **fail**, pass, pass.

So, does the agent pass it? Depends on the question you ask.

![Same 5 trials, two questions](diagrams/03-pass-at-k.png)

- **pass@k**: did *at least one* of k trials pass? "Can it ever do this?"
- **pass^k**: did *all* k trials pass? "Can I trust it every time?"

Assume the trials are independent and each has the same probability *p* of passing.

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

A task with a 90% chance of passing per trial has about a 41% chance of failing at least once in five independent trials. To report either metric across a suite, score it separately on each task and average those task scores.

Passing five trials shows that the agent passed those five attempts. Report how many tasks you ran and how many trials you ran per task alongside the score so readers can judge how much evidence it represents.

Which one you use depends on the job:

- A coding agent can generate five patches and use a reliable check to pick a passing one. **pass@k** measures how often those five attempts contain a pass.
- A support agent talking to real customers? Every conversation counts. **pass^k**.

Capability suites usually report a pass rate (and pass@k, to see what's *possible*). Regression suites use pass^k. One flaky failure on the floor is still a failure.

## 3. Graders: who marks the exam

A grader turns a trial into a verdict. There are three kinds:

![Three kinds of graders](diagrams/04-graders.png)

| Grader | Good at | Watch out for |
| --- | --- | --- |
| **Code** | Exact checks for tool calls, IDs, test results and files | Can reject valid variations, such as an answer rounded to the requested precision |
| **Model** | Judgment: tone, rubric items, "did it answer the question?" | Not deterministic. Must be calibrated against humans |
| **Human** | The gold standard | Slow and expensive. Use it to calibrate the other two |

A few rules that save a lot of pain:

- **Grade the resulting state.** Check whether the refund reached the right account for the right amount. Check the transcript too when the policy requires the agent to get confirmation before acting.
- **Use code when you can.** Check exact requirements such as the account ID. Allow a tolerance when several numeric answers are valid.
- **Give model graders a way out.** An "unknown" option, one judge per dimension, and a check against human labels.
- **Make it hard to game.** If the agent can pass without doing the task, it will, eventually.
- **Isolate trials.** Each trial starts from a clean state. Leftover files or history from an earlier trial make results look better than they are.

And the one rule above all of them: **read the transcripts.** You don't know your grader works until you've read the failures it reports. A good failure looks *fair*. It's obvious what the agent got wrong.

## 4. Good tasks: the part everyone skips

An eval is only as good as its tasks. Bad tasks = a flat hill. Every change looks like a win, or nothing moves at all.

![Where good tasks come from](diagrams/05-good-task.png)

**Where tasks come from.** Start with cases your users actually encounter. A suite made entirely from cases you dreamed up can miss the ways real users phrase requests and the situations they get into.

Better sources:

- **Real failures.** Your bug tracker and your support queue. Each one is a task.
- **Real traffic.** A sample of what users actually send.
- **Public data.** Real phrasing, written by people who are not you.

Anthropic suggests starting with a few dozen clearly specified tasks drawn from real failures. [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents#collect-tasks-for-the-initial-eval-dataset)

**What makes a task good.** Ask two domain experts to grade the same trial independently. If they disagree, clarify the success criteria or give them the missing context before counting the task in your score.

Two more habits:

- **Cover both decisions.** Include tasks where the agent should take an action and tasks where it should leave things alone. A suite that only asks for refunds would miss an agent that refunds every request.
- **A reference solution.** For each task, run one known valid solution through the grader. If it fails, investigate the task or the grader before using the score.

## 5. One dataset, three jobs

You have a labelled dataset. Now split it, *before* you start improving anything:

![One dataset, three jobs](diagrams/06-splits.png)

| Split | Job | Rule |
| --- | --- | --- |
| **Regression** | The floor | Runs on every change. Failures in required behaviours block release |
| **Capability dev** | The hill | You read these failures and tune against them |
| **Capability held-out** | The honest check | Run it before you ship. Never read it while climbing |

Three rules for the split:

- **Split by source.** Two near-identical messages go in the same split. Otherwise held-out is just dev with a different name.
- **Stratify.** Keep the mix of task types comparable across dev and held-out, while keeping related cases together.
- **Freeze it.** Version the held-out tasks and record which version you used for each release comparison.

And make held-out big enough to mean something. With 3 tasks, one task is 33% of the score. With 90, it's about 1%.

## 6. Climbing the hill

Hill climbing is a loop:

![The climbing loop](diagrams/07-climb-loop.png)

The rules that keep it honest:

- **One change at a time.** Change the prompt *and* the model together, and you won't know which one helped.
- **Start from transcripts, not scores.** "Pass rate went down 4%" tells you nothing. "It refunds the fee even when it already got one this year" tells you what to fix.
- **Not only the prompt.** Tool descriptions, the tool schema, the model, the effort level. All of them are changes.
- **Hill up AND floor intact.** If a change improves capability but breaks a required behaviour, fix the regression or revert the change.

## 7. Why the held-out set exists

Here's the trap.

Every change in the loop comes from reading dev failures. After twenty changes, your prompt knows dev very well. The dev score went up. Did the agent get better, or did you just learn the test?

![Why the held-out set exists](diagrams/08-overfit.png)

Compare the original agent and the release candidate on the same held-out tasks. If most of the dev gains disappear, you may have tuned to the cases you read. Check for differences in task mix and ordinary trial variation before drawing a conclusion. If you tune in response to held-out results, reserve a fresh set for the next independent check.

## 8. Saturation, graduation and broken tasks

Tasks have a life:

![The life of a task](diagrams/09-lifecycle.png)

**Saturation.** When the agent already passes almost every task in the capability suite, the score has little room to show further improvement. Add harder tasks that reflect work you still want the agent to learn.

**Graduation.** When a capability task passes every trial, release after release, move it to the regression suite. You don't need to climb it any more. You need to never lose it. Then go find a new, harder task for the hill.

**A task that never passes.** Check the label, the information available to the agent and whether a known valid solution passes the grader. Once you’ve ruled out defects in the task, repeated failures can tell you where the agent still struggles.

## 9. The release gate

Put it all together, and a release decision is short:

![The release gate](diagrams/10-release-gate.png)

- **The floor decides.** For behaviours you require on every run, such as getting approval before issuing a refund, one valid failure blocks the release.
- **The hill informs.** Capability scores go in the report. They show the trend. They never block on their own.
- **Track tokens, latency and invalid trials.** Rerun trials invalidated by a harness or infrastructure failure. Grade refusals and runs that hit the agent’s own time or step budget against the task’s success criteria.

Compare the release candidate with the version you’re shipping today. Use the same tasks, graders and number of trials. When a regression task fails, read the transcript and record the result. If the baseline also fails, investigate whether the behaviour was already unreliable or the eval is unstable.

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

Turn recurring or consequential failures from these sources into eval tasks. Once a fix is reliable, add the task to the regression suite.

## Why it matters

An agent eval is two questions, kept apart.

*Can it do this yet?* That's the hill. It starts low, it climbs, and you learn from every failure on it.

*Does it still do what we rely on?* That's the floor. A failure in a required behaviour stops the release.

Everything else (trials, pass^k, graders, two experts, held-out sets, graduation) is there to make sure those two numbers tell the truth.

---

This guide builds on Anthropic Engineering’s [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents).
