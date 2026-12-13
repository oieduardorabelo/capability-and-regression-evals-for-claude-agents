# Capability and Regression Evals for AI Agents

*You changed the prompt. Did the agent get better? Did anything break? Here's how I use capability and regression evals to decide when to ship.*

You ship an agent.

You tweak the prompt. You try three messages by hand. They look fine. You ship again.

A week later, a customer gets a refund they should not get. Nobody changed the refund rule. The new prompt just made the agent a bit more generous, in a case you didn't try.

That's what shipping on vibes looks like.

An **eval** replaces "I tried three messages" with "I ran 300 tasks, five times each, and here is what changed".

I split those tasks into two suites. Here's why.

## 0. What an eval is

Think of an exam. A student answers a question. A teacher marks it. Here's what that looks like for an agent.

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

Run the same agent on the same task twice and you can get two different answers. That's why we count trials.

## 1. Two suites, two jobs

Say your agent already checks for approval before issuing a refund. Now you're teaching it to spot duplicate charges.

![Two suites, two jobs](diagrams/02-hill-and-floor.png)

A **capability eval** asks *can it do this yet?* How often does the agent spot the duplicate and refund the right charge? You want room to improve. That's the **hill**.

A **regression eval** asks *does it still do what we rely on?* Does it still wait for approval when the policy requires it? That's the **floor**.

| | Capability | Regression |
| --- | --- | --- |
| Starts at | Low | Near 100% |
| A failure means | Not there yet | Investigate a behaviour you rely on |
| You watch | The pass rate going up | Any single failure |
| Blocks a release | Only if you set a minimum | Yes, for required behaviours |

Suppose you run 100 tasks in each suite. Here's what you see if you lump them together.

| Tasks passed | Before | After |
| --- | ---: | ---: |
| Capability | 40/100 | 60/100 |
| Regression | 100/100 | 99/100 |
| **Combined** | **70%** | **79.5%** |

**Your score went up. Your agent just issued a refund without approval.**

Report the scores separately.

## 2. One trial is not enough: pass@k and pass^k

I ran a refund agent five times on the same task. A customer had been charged twice. The agent was supposed to refund the duplicate.

| Trial | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| Action | Refund | Refund | Refund | **Escalate** | Refund |

If I'd stopped after three tries, I'd have told you it worked.

So, did it pass? Depends on the question.

- **pass@5** asks whether at least one trial passed. Yes.
- **pass^5** asks whether all five passed. No.

What happens when you run the task *k* times? Assume the trials are independent and each has the same probability *p* of passing.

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

At 90% per trial, there's a 41% chance of seeing at least one failure in five tries.

For a suite, answer each question per task, then report the percentage of tasks that passed each check. Include the task count and trials per task.

Which question matters?

- A coding agent can generate five patches and use a reliable check to pick a passing one. **pass@k** measures how often those five attempts contain a pass.
- A support agent gets one shot per customer. Track the per-trial pass rate. Use **pass^k** to see which tasks it handles consistently across all k tries.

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

**Read the transcripts.** When the grader says the agent failed, can you see what it got wrong?

Read some passes too. A grader that lets everything through gives you a very comforting dashboard.

## 4. Good tasks: the part everyone skips

If every task calls for a refund, how would you catch an agent that refunds everyone?

![Where good tasks come from](diagrams/05-good-task.png)

Start with cases your users actually encounter.

- **Real failures.** Your bug tracker and your support queue. Each one is a task.
- **Real traffic.** A sample of what users actually send.
- **Public data.** Real phrasing, written by people who are not you.

Anthropic [suggests starting with a few dozen clearly specified tasks](https://www.anthropic.com/research/demystifying-evals-for-ai-agents#collect-tasks-for-the-initial-eval-dataset) drawn from real failures.

Give two domain experts the same trial to grade independently. If they disagree, check what's missing from the task or the marking scheme.

**Cover both decisions.** Give the agent two charges for the same amount. In one case, it's a duplicate. In the other, the customer bought the same thing twice.

**Test the grader.** Run a known valid solution through it for each task. If it fails, fix the task or the grader first.

## 5. One dataset, three jobs

Split your labelled tasks before you start tuning.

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

After twenty prompt changes, you know the dev tasks pretty well. Your score went up. Did the agent get better, or did you just learn the test?

![Why the held-out set exists](diagrams/08-overfit.png)

Run the original agent and the candidate on the same held-out tasks. If the gains disappear, check the task mix and trial variation before blaming overfitting. If you tune against those results, save a fresh set for the next independent check.

## 6. Climbing the hill

![The climbing loop](diagrams/07-climb-loop.png)

The rules that keep it honest:

- **One change at a time.** Change the prompt *and* the model together, and you won't know which one helped.
- **Read the failures.** "Pass rate dropped four points" tells you where to look. "It refunded the fee twice this year" tells you what to fix.
- **Look beyond the prompt.** Try changing a tool description, the schema, the model or the effort level.
- **Protect the floor.** If a change improves capability but breaks a required behaviour, fix the regression or revert the change.

## 7. Saturation, graduation and broken tasks

![The life of a task](diagrams/09-lifecycle.png)

**Saturation.** When almost everything passes, add harder tasks that reflect work you still want the agent to learn.

**Graduation.** If a task passes every trial, release after release, and users now rely on that behaviour, move it to regression.

**A task that never passes.** Check the label, the information available to the agent and whether a known valid solution passes the grader. Once you’ve ruled out defects in the task, repeated failures can tell you where the agent still struggles.

## 8. The release gate

Back to those 200 tasks. Suppose the capability gains hold up on the held-out set. You read the one regression failure. The customer never approved the refund. The agent issued it anyway.

Would you ship it?

I wouldn't.

![The release gate](diagrams/10-release-gate.png)

Here's the release policy I use for this example.

- **The floor decides.** One confirmed failure on a required behaviour blocks the release.
- **The hill informs.** I report capability gains separately. For a new feature, decide up front whether it needs a minimum score to ship.

Compare both versions on the same tasks, graders and trial counts. If both fail, check whether the behaviour was already unreliable or the eval is unstable.

Track tokens, latency and invalid trials. If the harness crashed, rerun the trial. If the agent refused or ran out of steps, grade what it got done.

## 9. After you ship

Offline evals catch what you thought to test. Users find the rest.

Watch production errors, cost and latency. Read support tickets and transcripts. Turn recurring or costly failures into tasks.

## Where to start

You don't need 300 tasks to start.

Open your support queue. Find ten things your agent got wrong. Write down what it should have done. Run each one five times.

There's your first eval.

Next time you change the prompt, run it again. You'll know which cases got better, which stayed the same and which broke.

**Climb the hill. Protect the floor.**

---

This guide builds on Anthropic Engineering’s [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents).
