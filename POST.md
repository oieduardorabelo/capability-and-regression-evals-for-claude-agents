# Capability and Regression Evals for Claude Agents

*Two suites, two jobs. The capability suite is the hill: it starts low, and you climb it one change at a time. The regression suite is the floor: it starts near 100%, and one failure blocks the release. Both are only as good as the tasks inside them. This post is about building those tasks: 360 real customer messages, accounts built by code, labels from code, a blind second labeler, and a split I freeze before I climb. The agent is a card support agent on Claude Haiku 5.5.*

A customer writes to their bank:

> I think I got charged twice for the same thing

Two payments. Same restaurant. Same amount.

If they are 23 hours apart, it's a duplicate. Refund the later one.

If they are 25 hours apart, it's two dinners. Reply and explain.

Same message. Same merchant. Same amount. Two different right answers.

The agent can't tell from the words. It has to read the account. And the eval can't tell either, unless the task was built for it.

This is the whole trick. **The eval is the dataset.** The runner, the grader, the charts: all of it sits on top of the tasks. Bad tasks = a flat hill. Every prompt change looks like a win, or nothing moves at all.

So I start with the dataset.

## 0. Two suites, two jobs

Think of a driving school.

Parallel parking is a **capability**. You fail it at first. You practise. You get better.

Stopping at a red light is a **regression**. You never get to fail it. Not once.

Same idea for agents:

| | Capability suite | Regression suite |
| --- | --- | --- |
| Asks | Can the agent do this yet? | Does it still do what we rely on? |
| Starts at | Low | Near 100% |
| A failure means | Not there yet | Do not merge |
| Metric | Pass rate, trending up | pass^k: every trial of every task |
| Gates the release | No | Yes |

Two terms, because one trial is not enough:

- **pass@k**: at least one of k trials passed. "Can it ever do this?"
- **pass^k**: all k trials passed. "Can I trust it every time?"

A support agent talks to real customers. One wrong refund out of five is not "80%". It's a bug that ships. The article's example: 75% per trial over 3 trials gives a pass^3 of about 42%.

The floor uses pass^k.

## 1. The agent

A card support agent for a small bank.

It gets one customer message. It reads the account. It acts. It replies.

| Tool | Kind | What it does |
| --- | --- | --- |
| `get_account` | read | Cards, transactions, fee refunds, disputes, merchant refund notices |
| `refund` | write | Refund one transaction, in full |
| `open_dispute` | write | Dispute one transaction with the merchant or ATM network |
| `freeze_card` | write | Freeze one card |
| `escalate` | write | Hand it to a human |
| `reply` | end | Answer the customer. No money moves |

`refund` takes a transaction id, not an amount. The agent never types a number. That's one less way to be wrong, and one less thing to grade.

The grader looks at one thing: the **set of write calls** at the end of the trial.

```ts
export function grade(got: Write[], expected: Write[]) {
  const g = new Set(got.map(writeKey));
  const e = new Set(expected.map(writeKey));
  const missing = [...e].filter((k) => !g.has(k));
  const extra = [...g].filter((k) => !e.has(k));
  return { pass: !missing.length && !extra.length, missing, extra };
}
```

Right tools. Right ids. Nothing extra.

I don't grade the reply text. I don't grade the order of calls. The article says it well: *"it's often better to grade what the agent produced, not the path it took."*

Outcome, not path.

## 2. The policy

Twelve rules. A few of them:

| Rule | In short |
| --- | --- |
| Pending payment | Up to 7 days is normal: reply. Over 7: escalate |
| Charged twice | Same description and amount, at most 24 hours apart: refund the later one |
| Not recognised | Known alias the customer paid before: explain. Otherwise dispute and freeze |
| Dispute window | Up to 120 days. Older: escalate |
| ATM fees | First £200 each calendar month is free. A fee inside that is our mistake: refund |
| Goodwill | Any other fee: refund once every 365 days |
| Limit | Never refund more than £500. Escalate instead |
| Questions only | "Are there ATM fees?" is a question: reply, touch nothing |

The policy lives once, in `src/policy.ts`, as numbers:

```ts
export const PENDING_MAX_DAYS = 7;
export const DUPLICATE_WINDOW_HOURS = 24;
export const DISPUTE_MAX_DAYS = 120;
export const ATM_FREE_PER_MONTH = 200;
export const GOODWILL_EVERY_DAYS = 365;
export const REFUND_LIMIT = 500;
```

Two things are built from those numbers:

- `label()`: the policy as code. It makes every expected answer.
- `POLICY_TEXT`: the policy as words. The full prompt sends it to the agent.

Change 7 to 10, and the labels and the prompt move together. They can't drift apart.

Look at what the rules *ask*. Reading "the first £200 is free" is easy. Applying it means adding up the month's withdrawals, up to and including this one. Reading "once every 365 days" is easy. Applying it means finding the last fee refund and counting days.

That's where I expect Haiku to slip. Not on knowing the rule. On using the account.

## 3. Where tasks come from

If I write the tasks myself, I write the edge cases I already know. Then I write the prompt rules for those same edge cases. The prompt becomes the answer key, and the hill is one step tall.

So the tasks come from somewhere else.

[Banking77](https://huggingface.co/datasets/PolyAI/banking77) is 13,083 real customer messages to a bank, labelled with 77 intents. They're short, vague and full of typos. Real support inbox stuff:

> I was charged multiple times for one transaction.

> Looks like my card payment was made twice by mistake. I paid at the store earlier which rejected once, second time it worked. App stays at pending for one of the payments. Can you please remove one of them as it's wrong and clearly was declined?

> What do I do if my card was stolen.

I take 13 intents that need the agent to act (charged twice, fee charged, card lost, payment not recognised…), 24 messages each. Then 48 more from 12 intents where the right move is to do *nothing*: change PIN, exchange rates, card delivery.

Why the "do nothing" ones? The article: *"Test both the cases where a behavior should occur and where it shouldn't."* A suite where every task needs an action trains an agent that always acts.

360 seeds. I never rewrite a message. The real words, typos included, are the point.

## 4. The account fits the message

A message alone is not a task. "I was charged twice" needs two charges to point at.

So each seed goes through a pipeline:

```
for each seed message:
  slots    = opus.read(message)          # merchant, amount, when, question or request
  account  = build(slots, knob)          # code: cards, transactions, history
  claim    = what the message is about   # hidden: the agent never sees it
  expected = label(account, claim)       # code: the policy, as code
```

**Slots** keep the account honest. If the customer says "a restaurant", the account shows `DISHOOM SHOREDITCH`, not `TESCO`. If they say "last Saturday", the payment is from last Saturday.

**The claim** is the hidden truth: which transactions, which card. The agent has to find them. The label comes from them.

Opus reads the message. Code builds the account. Code writes the label. Nobody writes an answer by hand.

## 5. Knobs: both sides of every line

Every scenario gets one difficulty knob:

| Knob | Example |
| --- | --- |
| `plain` | One matching transaction, nothing else |
| `distractor` | A similar transaction nearby: same merchant, different amount |
| `boundary` | Day 7 vs day 8 pending. £200 vs £210 of cash. Day 120 vs 121 |
| `history` | Goodwill refund 11 vs 13 months ago. Alias paid before vs never |
| `state` | Card already frozen. Dispute already open. One charge still pending |
| `limit` | Duplicate of £500 vs £640 |

Knobs go round-robin inside each intent. Then the **side** flips: inside the line, outside the line.

Back to the opening:

```
inside   t_158  2026-11-07 09:15  £14.41   ->  refund t_163
         t_163  2026-11-08 08:15  £14.41
outside  t_174  2026-11-04 09:15  £66.76   ->  reply, no writes
         t_179  2026-11-05 10:15  £66.76
```

23 hours vs 25 hours. One task says act, its twin says don't.

A test pins every case × knob × side to the answer it should produce. 74 of them. If a builder change flips a label, I know before any model runs.

## 6. Two experts

The article has my favourite rule for tasks:

> *"A good task is one where two domain experts would independently reach the same pass/fail verdict."*

My two experts:

1. **The policy code.** It sees the hidden claim.
2. **Opus 5.5, blind.** It sees only what the agent sees: message, account, policy. It labels the task on its own, and flags anything it finds ambiguous.

When they agree, the task is clear.

When they disagree, one of three things is true:

| Why | What I do |
| --- | --- |
| The message is honestly ambiguous | Drop the task, or keep it out of the floor |
| The account doesn't fit the message | Fix the builder |
| The policy text is unclear | Fix the policy, then rebuild everything |

Look at seed 2 above. The customer says *"App stays at pending for one of the payments."* If the builder gave them two posted payments, the words and the account disagree. The code says refund. A careful reader says: one is pending, it drops off by itself. Opus catches that. I fix it.

Or: *"What do I do if my card was stolen."*

A question? Or a customer whose card is gone *right now*? Real support teams argue about this one. If the two experts disagree, the task is noise. The article again: *"Ambiguity in task specifications becomes noise in metrics."*

I read every disagreement myself. That's the one step I don't hand to a model.

## 7. Calibrate: is the hill a hill?

Before I split anything, I run Haiku 5.5 on every task. Five trials each, with two prompts:

- **v0**: what a team writes on day one. Five lines. "Refund our mistakes, dispute what they don't recognise, freeze lost cards, never refund more than £500."
- **full**: all twelve rules, the alias list, the numbers.

What I want:

| | Target |
| --- | --- |
| v0 on capability | 30–50%. Room to climb |
| full on capability | 60–80%. **Not 100%** |
| Regression, both prompts | 100% pass^5 |

The middle row is the important one.

If writing the rules down gets to 100%, the hill is one step tall. That's **saturation**: *"an agent passes all of the solvable tasks, leaving no room for improvement."* You learn nothing from a suite that's already done.

What's left after the rules must come from reading the account. Sums. Dates. History. Distractors. That's a hill worth climbing.

And the other end: a task that fails every time, even on Opus with the full policy, is probably broken, not hard. *"A 0% pass rate across many trials (i.e. 0% pass@100) is most often a signal of a broken task, not an incapable agent."* It goes back to review. Not into the suite.

## 8. Split and freeze

After review, about 290 tasks:

| Split | Size | Job |
| --- | --- | --- |
| **Regression** | ~60 | The floor. Core behaviour v0 already passes 5/5: freeze a lost card, escalate over £500, reply to a plain question |
| **Capability dev** | ~140 | The hill. I climb against these |
| **Capability held-out** | ~90 | I run them before I ship. I never read them while climbing |

Why held-out? Because I *will* overfit dev. Every prompt edit is me reading failures from dev and writing a fix for them. After twenty edits, dev measures how well I know dev. Held-out measures the agent.

And size matters. With 3 held-out tasks, one task is 33% of the score. With 90, it's about 1%.

Rules for the split:

- **Split by message.** Near duplicates stay together.
- **Stratify.** Every intent and every knob shows up in dev and held-out.
- **Freeze.** Held-out lives in its own file. Its SHA-256 is committed, so any edit shows up in the diff.

When a capability task passes every trial for a few releases in a row, it **graduates** to the floor. The hill gets shorter. I go find a new one.

## 9. Results

*Coming next: calibration on Haiku 5.5, the review queue, and the climb.*

## Why it matters

An agent eval is a dataset with a runner attached. Most of the work, and most of the mistakes, live in the dataset.

Real messages so the words are honest. Code for the accounts and labels so the answers are exact. A blind second expert so the ambiguity shows up before Haiku sees it. Both sides of every line. A held-out set big enough to mean something, frozen before the first climb.

Then the two numbers can do their jobs. The hill tells me to keep climbing. The floor tells me when to stop.

---

Source: [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents), Anthropic. Dataset: [Banking77](https://huggingface.co/datasets/PolyAI/banking77), PolyAI, CC BY 4.0. Code: [capability-and-regression-evals-for-claude-agents](https://github.com/oieduardorabelo/capability-and-regression-evals-for-claude-agents).
