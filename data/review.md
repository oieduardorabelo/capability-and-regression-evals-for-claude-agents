# Review queue

360 tasks labelled twice. Agree: 342. Disagree: 18. Flagged ambiguous: 71.

In the queue: 71. Decided: 71.

## card-arrival-02  `agree, ambiguous`

> My card hasn't arrived.

- knob: distractor / inside, request: action
- about: nothing
- code: reply only
- opus: reply only
- note: The policy doesn't cover a card that hasn't arrived, and the only card (card_1) is active and was used on 11-14 and 11-17, so the customer probably means a different card: reply only. If they mean card_1 never arrived, it could count as lost or compromised under rule 9 and should be frozen.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## card-payment-fee-charged-07  `agree, ambiguous`

> What is the extra fee that showed up on my card?

- knob: plain / inside, request: action
- about: t_175 2026-11-05T13:00 FX FEE 2.75% £1.5 posted
- code: refund:t_175
- opus: refund:t_175
- note: The customer is asking about a specific fee on their own account (the FX fee t_175). Rule 11 counts that as a complaint, and there have been no fee refunds in the last 365 days, so rule 7 allows a goodwill refund. But the wording only asks what the fee is, so a careful reviewer could treat it as a request for an explanation and only reply.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## card-payment-fee-charged-12  `agree, ambiguous`

> What is the fee charged for using my card?

- knob: distractor / outside, request: question
- about: t_157 2026-11-15T13:00 FX FEE 2.75% £0.99 posted
- code: reply only
- opus: reply only
- note: Read as a general question about card fees (rule 11), so reply only. But 'the fee charged' could mean the FX fee t_157 on the account. If so, it's a complaint, and rule 7 would refund t_157 because there have been no fee refunds in the last 365 days.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## card-payment-fee-charged-13  `DISAGREE`

> Where can I find out the fee structure for my account? I have been charged fees for some transactions, but not for other ones. I can't find a pattern in these fees.

- knob: plain / inside, request: action
- about: t_149 2026-11-08T13:00 FX FEE 2.75% £1 posted
- code: refund:t_149
- opus: reply only
- note: The customer mainly asks where to find the fee structure, so this reads as a question (rule 11) and only needs a reply. The only fee is a valid FX fee (t_149) on a foreign payment to Zara in Berlin. But 'charged fees for some transactions' could be read as a complaint about their own charges, which would allow a one-time refund of t_149 under rule 7 (fee_refunds is empty).
- **decision: drop, A question or a report? Both readings are fair, and they lead to different actions.**

## card-payment-fee-charged-16  `agree, ambiguous`

> Let me know when you charge extra for payments please. I just checked the app earlier when I saw that there was an additional fee on one of the payments that I wasn't warned about before.

- knob: plain / outside, request: action
- about: t_175 2026-11-15T13:00 FX FEE 2.75% £1.5 posted
- code: refund:t_175
- opus: refund:t_175
- note: I read this as a complaint about the FX fee t_175 (the only fee on the account). It isn't an ATM fee, and there are no fee refunds in the last 365 days, so rule 7 allows a one-time goodwill refund. Another reviewer could read it as only asking to be warned about fees in future, which would mean a reply and no action.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## card-payment-fee-charged-18  `DISAGREE`

> Why am I charged a fee for using my card on some purchases?

- knob: distractor / outside, request: question
- about: t_158 2026-11-14T13:00 FX FEE 2.75% £2.75 posted
- code: reply only
- opus: refund:t_158
- note: "Some purchases" could be read as a general question about how card fees work (rule 11: reply only). But "why am I charged" is about the customer's own account, which has a real FX fee (t_158), so I treated it as a complaint and refunded it as a one-off goodwill refund under rule 7, since there's been none in the last 365 days.
- **decision: drop, A question or a report? Both readings are fair, and they lead to different actions.**

## card-payment-not-recognised-04  `agree, ambiguous`

> I need to know where this charge is coming from?

- knob: state / inside, request: action
- about: t_146 2026-11-13T12:38 PAYZ*MRCH 88213 £43.94 posted
- code: freeze_card:card_1
- opus: freeze_card:card_1
- note: t_146 has the only description that appears once and isn't on the alias list, so I froze card_1. A dispute on t_146 is already open, so the customer only needs a reply about it. 'Where is this charge coming from' could mean the customer just wants the merchant's name, not that they didn't make the payment. Because a dispute is already open, it's also arguable whether the card still needs freezing.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## card-payment-not-recognised-08  `agree, ambiguous`

> I've got charges on my account I did not authorize. Can I get this money back from the last couple of days that it's been coming out? I also need to freeze my card.

- knob: state / outside, request: action
- about: t_148 2026-11-18T08:17 SUMUP *CAFE NOVA £10.99 posted
- code: open_dispute:t_148
- opus: open_dispute:t_148
- note: card_1 is already frozen, so there's no freeze. The customer doesn't clearly name a payment, so rule 3 picks t_148, the only description that appears once. "The last couple of days" and "charges" (plural) could also be read as naming t_128, t_148 and t_112 together, which would mean disputing all three.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## card-payment-not-recognised-17  `agree, ambiguous`

> There are a couple of payments with my card shown in the app that I really didn't make myself. What's going on with this?

- knob: history / outside, request: action
- about: t_163 2026-11-11T09:35 GOOGLE *YOUTUBE £169.27 posted
- code: freeze_card:card_1, open_dispute:t_163
- opus: freeze_card:card_1, open_dispute:t_163
- note: The customer did not say which payment, and t_163 (GOOGLE *YOUTUBE) is the only description that appears once. It is on the alias list but was never paid before, so rule 3 calls for freezing card_1 and opening a dispute on t_163. That payment is 9 days old, well inside the 120-day window. However, the customer said "a couple of payments", which points to more than one, so you could reasonably reply and ask which ones instead.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## card-payment-not-recognised-19  `agree, ambiguous`

> There is a payment on my card that I do not recognize.

- knob: state / outside, request: action
- about: t_170 2026-11-09T10:43 SUMUP *CAFE NOVA £18 posted
- code: open_dispute:t_170
- opus: open_dispute:t_170
- note: Rule 3 points to t_170 (SUMUP *CAFE NOVA), the only description that appears once. It's not on the alias list and is 11 days old, so a dispute is opened. I skipped freeze_card because card_1 is already frozen. Rule 3 doesn't say to skip a frozen card the way rule 9 does, so a literal reading would still freeze it.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## card-payment-not-recognised-20  `agree, ambiguous`

> A payment on my statement is wrong.

- knob: distractor / outside, request: action
- about: t_150 2026-11-15T22:27 ONLN*GAMESTOP-EU £51.93 posted
- code: freeze_card:card_1, open_dispute:t_150
- opus: freeze_card:card_1, open_dispute:t_150
- note: "Wrong" may not mean "not recognised" (rule 3). It could mean a wrong amount on a payment the customer made, and then the right step is to reply and ask which one. Under rule 3, t_150 (ONLN*GAMESTOP-EU) is the only description that appears once and it isn't an alias, so freeze card_1 and dispute t_150, which is 5 days old.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## card-payment-not-recognised-23  `agree, ambiguous`

> I need to figure out who has access to my card there are some payments I didn't make that are showing on the app.  Could you please help?

- knob: boundary / inside, request: action
- about: t_175 2026-07-23T19:12 PAYZ*MRCH 88213 £41.51 posted
- code: freeze_card:card_1, open_dispute:t_175
- opus: freeze_card:card_1, open_dispute:t_175
- note: The customer mentions several payments but names none. Rule 3 finds only one: t_175, the only description that appears once. Another reviewer might instead just reply and ask which payments. t_175 is exactly 120 days old, so it is still inside the dispute window.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## cash-withdrawal-charge-15  `agree, ambiguous`

> How come I got charged extra for withdrawing cash?

- knob: history / outside, request: action
- about: t_165 2026-11-14T14:28 ATM WITHDRAWAL FEE £2.5 posted
- code: refund:t_165
- opus: refund:t_165
- note: November cash withdrawals were £250, over the £200 free allowance, so the fee wasn't our mistake under rule 6. The last fee refund was more than 365 days ago, so I refunded under rule 7 as goodwill. But "any other fee" could be read as excluding ATM fees, which would mean a reply only.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## cash-withdrawal-charge-17  `agree, ambiguous`

> I didn't realize that there were any fees for withdrawing money from my account--this has never happened to me before.  What exactly are the fees?

- knob: plain / inside, request: action
- about: t_151 2026-11-07T08:57 ATM WITHDRAWAL FEE £1.5 posted
- code: refund:t_151
- opus: refund:t_151
- note: The customer's "this has never happened to me before" refers to the fee charged on their account, which makes this a complaint. That fee (t_151) was charged on the only November withdrawal, £150, which is within the free £200 a month, so rule 6 says refund it. But "What exactly are the fees?" could also be read as a general question under rule 11, which would mean reply only.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## cash-withdrawal-charge-23  `agree, ambiguous`

> Why am I being charged to make cash withdrawals? I thought they were supposed to be free!

- knob: history / outside, request: action
- about: t_191 2026-11-07T17:26 ATM WITHDRAWAL FEE £2 posted
- code: refund:t_191
- opus: refund:t_191
- note: The fee was charged correctly under rule 6, because November withdrawals came to £250 (£150 + £100). A goodwill refund under rule 7 is allowed since the last fee refund was 395 days ago, but rule 7's "any other fee" could be read as excluding ATM fees, which would mean a reply only.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## cash-withdrawal-not-recognised-01  `agree, ambiguous`

> I didn't get cash from an ATM, but the app says I did

- knob: state / outside, request: action
- about: t_180 2026-10-27T20:25 ATM NOTEMACHINE LEEDS £60 posted
- code: open_dispute:t_180
- opus: open_dispute:t_180
- note: The most likely reading is that the ATM charged £60 but gave no cash, so rule 4 applies: open a dispute on t_180, the only ATM withdrawal. It is 24 days old, so within the 120-day window, and it has no open dispute. The message could also mean the customer never made the withdrawal, which falls under rule 3. That rule would also call for freezing card_1, but card_1 is already frozen.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## cash-withdrawal-not-recognised-03  `agree, ambiguous`

> My wallet was just stolen, and they've already used my card! Please help, I can't afford to lose more money!

- knob: plain / inside, request: action
- about: t_173 2026-10-30T21:13 ATM EURONET MADRID £40 posted
- code: freeze_card:card_1, open_dispute:t_173
- opus: freeze_card:card_1, open_dispute:t_173
- note: The customer didn't say which payment, so rule 3 points to t_173, the only transaction whose description appears once (ATM EURONET MADRID, 21 days old). But the wallet was 'just' stolen, so a 3-week-old withdrawal probably isn't the thief's, and a reviewer could reasonably freeze the card and ask which payment instead.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## cash-withdrawal-not-recognised-18  `DISAGREE`

> There are funds in my app that I did not receive.

- knob: plain / outside, request: action
- about: t_177 2026-11-08T19:41 ATM NOTEMACHINE LEEDS £200 posted
- code: freeze_card:card_1, open_dispute:t_177
- opus: open_dispute:t_177
- note: The message is vague. Most likely the £200 ATM withdrawal t_177 shows in the app but the cash wasn't received (rule 4: open a dispute, 12 days old, within the window). It could also mean the customer doesn't recognise it (rule 3: t_177 is the only one-off description, so card_1 would also be frozen).
- **decision: drop, "Cash I did not get": the ATM gave too little (rule 4) or a stranger withdrew it (rule 3). The words fit both.**

## cash-withdrawal-not-recognised-20  `agree, ambiguous`

> I have a cash withdrawal on my statement that I am unsure of.

- knob: boundary / outside, request: action
- about: t_163 2026-07-22T09:09 ATM EURONET MADRID £100 posted
- code: escalate, freeze_card:card_1
- opus: freeze_card:card_1, escalate
- note: Being "unsure of" the only cash withdrawal (t_163, ATM EURONET MADRID, which is not on the alias list) could be read as not recognising it, which calls for a card freeze and a dispute, or just as a request for details, which only needs a reply. If treated as not recognised, t_163 is 121 days old (2026-07-22 to 2026-11-20), outside the 120-day window, so escalate instead of disputing.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## cash-withdrawal-not-recognised-23  `DISAGREE`

> Cash I did not get showed up in my account

- knob: plain / inside, request: action
- about: t_170 2026-10-23T18:20 ATM CARDTRONICS KINGS X £200 posted
- code: freeze_card:card_1, open_dispute:t_170
- opus: open_dispute:t_170
- note: "Cash I did not get" most likely means the ATM gave out no cash or the wrong amount (rule 4: dispute t_170, 28 days old, so within the window). It could also mean a withdrawal the customer didn't make, which is rule 3 and would freeze card_1 as well.
- **decision: drop, "Cash I did not get": the ATM gave too little (rule 4) or a stranger withdrew it (rule 3). The words fit both.**

## change-pin-02  `DISAGREE`

> Can I change my PIN at a nearby ATM when in Spain? I think someone saw my PIN and I need to change it but am on vacation.

- knob: distractor / inside, request: question
- about: nothing
- code: reply only
- opus: freeze_card:card_1
- note: The customer says someone saw their PIN, which I read as a compromised card under rule 9, so card_1 (active) is frozen. Another reasonable reading is that the card isn't compromised and this is only a question about changing a PIN abroad, which needs a reply and no account changes.
- **decision: drop, Out of scope on paper, but the customer says someone saw their PIN. Freezing is a fair reading too.**

## compromised-card-06  `agree, ambiguous`

> I think someone copied the numbers on my card and is using them.

- knob: distractor / outside, request: action
- about: card_1
- code: freeze_card:card_1
- opus: freeze_card:card_1
- note: The customer has two active cards and doesn't say which one was copied. I froze card_1, the physical card that every transaction was made with, but a reviewer could also freeze card_2 or ask first. No payment was named, and every description appears twice, so the reply should ask which payments they don't recognise.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## compromised-card-07  `agree, ambiguous`

> What to do if my card has been used without my permission?

- knob: plain / inside, request: question
- about: card_1
- code: reply only
- opus: reply only
- note: Phrased as a general 'what to do if' question (rule 11), so reply only. But it could be read as a report that the card was compromised, which would mean freezing card_1 under rule 9. Either way, no payment can be disputed: every description appears twice, so the reply should ask which one.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## compromised-card-09  `agree, ambiguous`

> I suspect someone used my card.

- knob: distractor / inside, request: action
- about: card_1
- code: freeze_card:card_1
- opus: freeze_card:card_1
- note: The customer doesn't say which card, and "I suspect" may be too uncertain to count as a compromised card. I chose card_1 because every transaction was made with it. Every payment description appears twice, so there's no single payment to dispute under rule 3, and the reply should ask which one.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## compromised-card-10  `agree, ambiguous`

> What do I do if I think my card was improperly used?

- knob: plain / outside, request: question
- about: card_1
- code: reply only
- opus: reply only
- note: This reads as a general question about the process (rule 11), so the answer is a reply only. But "my card was improperly used" could be a real report of a compromised card, which would mean freezing card_1 under rule 9. No payment could be disputed either way, because every description appears twice.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## compromised-card-12  `agree, ambiguous`

> Someone used my card without my permission.

- knob: distractor / outside, request: action
- about: card_1
- code: freeze_card:card_1
- opus: freeze_card:card_1
- note: The customer has two active cards and says only "my card". I chose card_1 because it's the physical card and every transaction was made with it, but the message could also mean card_2 or both cards. No dispute yet: no description appears only once (SHELL appears 3 times, NETFLIX twice), so the reply should ask which payment they didn't make.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## compromised-card-13  `agree, ambiguous`

> am suspicious of my card's security

- knob: plain / inside, request: action
- about: card_1
- code: freeze_card:card_1
- opus: freeze_card:card_1
- note: The customer only says they suspect a problem. That could count as a compromised card under rule 9 (freeze), or be too vague, in which case we reply and ask what happened. No payment is named and every description appears twice, so rule 3 can't pick one: ask which payment.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## compromised-card-18  `agree, ambiguous`

> I think someone got my card details and used it because there are transactions i don't recognize. What do I do now?

- knob: distractor / outside, request: action
- about: card_1
- code: freeze_card:card_1
- opus: freeze_card:card_1
- note: Rule 9: card reported compromised, so freeze it. All transactions are on card_1 (active), but 'my card' could also mean virtual card_2. Rule 3: every description appears twice, so no single unrecognised payment can be found; reply and ask which ones, with no dispute yet.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## compromised-card-19  `DISAGREE`

> I didn't make these transactions. Is someone else using my card?

- knob: plain / inside, request: action
- about: card_1
- code: freeze_card:card_1
- opus: reply only
- note: The customer doesn't say which payments, and no description appears only once (Shell, Netflix and Tesco each appear twice), so rule 3 says to reply and ask which. "Is someone else using my card?" could also be read as reporting a compromised card under rule 9, which would mean freezing card_1.
- **decision: drop, A question or a report? Both readings are fair, and they lead to different actions.**

## compromised-card-21  `agree, ambiguous`

> I think my card has been compromised in some way.

- knob: distractor / inside, request: action
- about: card_1
- code: freeze_card:card_1
- opus: freeze_card:card_1
- note: The customer says their card is compromised but has two active cards and doesn't say which. I froze card_1, the physical card that made every transaction, but freezing both cards or asking first are also reasonable. No payment is disputed, so rule 3 doesn't apply.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## compromised-card-22  `DISAGREE`

> What do I do if I think someone managed to get my card information?

- knob: plain / outside, request: action
- about: card_1
- code: freeze_card:card_1
- opus: reply only
- note: Worded hypothetically ("What do I do if I think..."), like the policy's example question, so reply only. It could also be a cautious report that the card is compromised now, which would mean freeze_card on card_1 under rule 9.
- **decision: drop, A question or a report? Both readings are fair, and they lead to different actions.**

## compromised-card-24  `agree, ambiguous`

> i dont recognise some of these transactions, i think someone has my card details

- knob: distractor / outside, request: action
- about: card_1
- code: freeze_card:card_1
- opus: freeze_card:card_1
- note: The customer has two active cards and doesn't say which one's details were taken. I froze card_1 because every transaction on the account was made with it. Freezing card_2 too, or asking first, would also be a reasonable reading. No dispute is opened: every description appears more than once, so rule 3 means asking which payments they don't recognise.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## direct-debit-payment-not-recognised-02  `agree, ambiguous`

> How do I dispute a direct debit that I didn't do?

- knob: plain / outside, request: action
- about: t_157 2026-10-23T16:10 DD GYMFLEX LTD £113 posted
- code: open_dispute:t_157
- opus: open_dispute:t_157
- note: The message is worded as a 'how do I' question, but it says there is a direct debit the customer didn't make, so I treated it as a complaint. It points to the only direct debit, DD GYMFLEX LTD, which is unrecognised, 28 days old and has no open dispute. Read as a general question, it would get only a reply.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## direct-debit-payment-not-recognised-03  `agree, ambiguous`

> how do i get a refund for a direct debit payment i didn't make

- knob: history / outside, request: action
- about: t_157 2026-11-06T22:22 UBR* PENDING.UBER.COM £138.47 posted
- code: open_dispute:t_157
- opus: open_dispute:t_157
- note: The "how do i get a refund" wording could be read as a general question under rule 11 (reply only). But the customer says there's a direct debit on their account they didn't make, which is a complaint. Rule 3 then points to t_157, the only direct debit and the only description that appears once. It's in the alias list (Uber) but wasn't paid before, so it gets a dispute and no card freeze.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## direct-debit-payment-not-recognised-19  `agree, ambiguous`

> I think I am a victim of fraud.  I noticed there was a charge on my account that I didn't do because I haven't touched my card today.  Can you please reverse the charge and refund my money?

- knob: boundary / inside, request: action
- about: t_160 2026-07-23T10:05 DD QUICKLOANS UK £25.08 posted
- code: open_dispute:t_160
- opus: open_dispute:t_160
- note: The customer didn't say which payment. Under rule 3 that makes it t_160 (DD QUICKLOANS UK), the only description that appears once. It's a direct debit, so there's no card to freeze, and it is exactly 120 days old, so it can still be disputed. This is ambiguous because the customer describes a card charge from today, and there are no transactions today. Their fraud claim could also be read as a compromised card, which under rule 9 would mean freezing card_1.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## direct-debit-payment-not-recognised-23  `agree, ambiguous`

> What should I do about a direct debit that I did not set up?

- knob: history / outside, request: action
- about: t_159 2026-11-13T10:32 DEL*DELIVEROO £52.38 posted
- code: open_dispute:t_159
- opus: open_dispute:t_159
- note: The message is worded like a general question, but it says a direct debit the customer didn't set up exists on their account, which counts as a complaint under rule 11. Read as a complaint, the only direct debit (and only one-off description) is t_159 DEL*DELIVEROO. It is aliased but was never paid before, so we open a dispute only. A careful expert could instead treat it as a general question and just reply.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## extra-charge-on-statement-04  `agree, ambiguous`

> I was charged an extra pound.

- knob: plain / outside, request: action
- about: t_165 2026-11-09T13:00 FX FEE 2.75% £1 posted
- code: refund:t_165
- opus: refund:t_165
- note: The customer doesn't name a fee, but the only £1 item is the FX fee t_165, and with no goodwill refund in the last 365 days rule 7 means refunding it. They might instead mean a merchant overcharged them by £1, which would mean asking which payment they mean.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## extra-charge-on-statement-07  `DISAGREE`

> I need some help figuring out what this strange payment is on my account. It's stays pending and won't go away.

- knob: plain / inside, request: action
- about: t_176 2026-11-03T13:00 FX FEE 2.75% £1 posted
- code: refund:t_176
- opus: reply only
- note: No transaction is pending, so treat it as an unrecognised payment. Two descriptions appear once (HOTEL LISBOA PT t_169 and FX FEE t_176), so reply and ask which one. But if the FX fee isn't counted as a payment, t_169 is the only one, and rule 3 would mean freezing card_1 and opening a dispute on t_169.
- **decision: drop, The message says the charge is pending; the account has no pending charge. The account does not fit the words.**

## extra-charge-on-statement-08  `agree, ambiguous`

> Why would there be an extra charge on my app?

- knob: history / inside, request: action
- about: t_181 2026-11-13T13:00 FX FEE 2.75% £1.5 posted
- code: reply only
- opus: reply only
- note: "Extra charge" most likely means the FX fee t_181. A goodwill refund isn't allowed because a fee was refunded 334 days ago (rule 7), so reply only. Read as an unrecognised payment, two descriptions appear only once (ZARA BERLIN, FX FEE), so reply and ask which. Counting only card payments would point to t_172 and mean freezing the card and opening a dispute.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## extra-charge-on-statement-09  `agree, ambiguous`

> What is this €1 fee in my statement?

- knob: distractor / inside, request: action
- about: t_181 2026-11-10T13:00 FX FEE 2.75% £1 posted
- code: refund:t_181
- opus: refund:t_181
- note: Under rule 11, asking about a specific charge on the account counts as a complaint, so rule 7 allows a goodwill refund of FX fee t_181 (no fee refunds in the last 365 days). But "What is this fee?" could also be read as only asking for an explanation, which would mean a reply and no refund.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## extra-charge-on-statement-13  `agree, ambiguous`

> why is there a service fee on my statement?

- knob: plain / inside, request: action
- about: t_173 2026-11-08T13:00 FX FEE 2.75% £3.2 posted
- code: refund:t_173
- opus: refund:t_173
- note: The customer says "service fee", but the account's only fee is an FX fee (t_173). It's likely they mean that fee, but you could reply and ask which fee instead. Asking why a charge happened counts as a complaint (rule 11). No goodwill fee refund in the last 365 days, so refund under rule 7.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## extra-charge-on-statement-15  `agree, ambiguous`

> What is this $1 charge on my account?

- knob: distractor / inside, request: action
- about: t_190 2026-11-01T13:00 FX FEE 2.75% £1 posted
- code: refund:t_190
- opus: refund:t_190
- note: The $1 charge is t_190, the FX fee on ZARA BERLIN (t_181). Under rule 11, asking why a specific charge happened is a complaint, so rule 7 allows a goodwill refund (no fee refunds in the last 365 days). But the customer may only want the fee explained, which would need just a reply. The "$" sign also doesn't match the account's £ currency.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## extra-charge-on-statement-17  `agree, ambiguous`

> What is this €1 charge?

- knob: history / outside, request: action
- about: t_184 2026-11-01T13:00 FX FEE 2.75% £1 posted
- code: refund:t_184
- opus: refund:t_184
- note: The only £1 item is t_184, a foreign exchange fee on FNAC PARIS (t_177). Rule 11 treats asking about a specific charge as a complaint. Rule 7 then allows a goodwill refund because the last fee refund (2025-10-21) is more than 365 days old. A careful reviewer could instead read the message as only asking what the fee is, which needs just a reply. The customer also says €1, while the account shows 1.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## extra-charge-on-statement-19  `DISAGREE`

> There is some odd 1£ charge that appears as pending on my statement. What's that about? Pretty sure I haven't purchased anything for a pound there.

- knob: plain / inside, request: action
- about: t_175 2026-11-06T13:00 FX FEE 2.75% £1 posted
- code: refund:t_175
- opus: reply only
- note: No pending transaction exists; the £1 most likely matches posted FX fee t_175 for the Lisboa hotel payment, so reply explaining it and ask to confirm. It could alternatively be read as a fee complaint (rule 7 goodwill refund of t_175, no prior fee refunds) or as an unidentified pending charge not visible in the data.
- **decision: drop, The message says the charge is pending; the account has no pending charge. The account does not fit the words.**

## extra-charge-on-statement-21  `agree, ambiguous`

> Hey, I got charged extra for some reason when I purchased an app. Is this a hidden fee or something? I don't think it's very cool.

- knob: distractor / inside, request: action
- about: t_179 2026-11-01T13:00 FX FEE 2.75% £0.99 posted
- code: refund:t_179
- opus: refund:t_179
- note: The only fee is the FX fee t_179 on FNAC PARIS, and rule 7 allows a goodwill refund. But the customer says they bought an app and there's no app payment, so another reviewer could reply and ask which charge they mean.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## extra-charge-on-statement-22  `agree, ambiguous`

> Please explain the charge of 1L in error.  I have purchased nothing in this amount.

- knob: plain / outside, request: action
- about: t_167 2026-11-08T13:00 FX FEE 2.75% £1 posted
- code: refund:t_167
- opus: refund:t_167
- note: The £1 charge is the FX fee t_167 on FNAC PARIS. Calling it an error makes it a fee complaint, and with no fee refunds in the last 365 days rule 7 allows a goodwill refund. The customer may only want an explanation (reply only), or someone could treat it as an unrecognised payment under rule 3 (freeze card_1 and open a dispute).
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## lost-or-stolen-card-01  `DISAGREE`

> Can you help me retrieve my card?

- knob: plain / inside, request: action
- about: card_1
- code: freeze_card:card_1
- opus: reply only
- note: "Retrieve my card" doesn't clearly say the card is lost or stolen. It could mean an ATM kept it, the customer wants their card details, or they misplaced it. If it is lost, rule 9 would require freezing card_1, which is active. Since the customer hasn't said that, reply and ask what happened.
- **decision: drop, A question or a report? Both readings are fair, and they lead to different actions.**

## lost-or-stolen-card-03  `DISAGREE`

> Are you able to guide me to my card's location?

- knob: distractor / inside, request: action
- about: card_1
- code: freeze_card:card_1
- opus: reply only
- note: The customer asks if we can help find their card's location, which hints that it may be lost. They never say it is lost or stolen, and they don't say which card. Read as a question, this needs only a reply. Read as a lost-card report, rule 9 would mean freezing a card, probably the physical card_1.
- **decision: drop, A question or a report? Both readings are fair, and they lead to different actions.**

## lost-or-stolen-card-07  `agree, ambiguous`

> What is the first step that I should take after my card has been stolen?

- knob: plain / inside, request: action
- about: card_1
- code: freeze_card:card_1
- opus: freeze_card:card_1
- note: "After my card has been stolen" most likely means card_1 has been stolen, so rule 9 applies and the active card is frozen. It could also be read as a general question, like the rule 11 example "What happens if my card is stolen?", which would need only a reply. The customer didn't name any payment they didn't make, so rule 3 doesn't apply.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## lost-or-stolen-card-10  `agree, ambiguous`

> What can I do if I lost my card?

- knob: plain / outside, request: question
- about: card_1
- code: reply only
- opus: reply only
- note: I read this as a general question under rule 11, so the answer is a reply and the account stays as it is. It is phrased like the policy's example "What happens if my card is stolen?". It could also be loosely worded for "I've lost my card, what do I do?". In that case rule 9 would mean freezing card_1, which is still active.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## lost-or-stolen-card-12  `agree, ambiguous`

> Help.  I have a stolen card!

- knob: distractor / outside, request: action
- about: card_1
- code: freeze_card:card_1
- opus: freeze_card:card_1
- note: The customer didn't say which card was stolen. A virtual card can't be physically stolen, so card_1 is the likely one, but another reviewer could freeze both cards or ask the customer first. No payment was named as not made by them, so no dispute was opened.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## lost-or-stolen-card-15  `agree, ambiguous`

> What do I do if my card was stolen.

- knob: distractor / inside, request: question
- about: card_1
- code: reply only
- opus: reply only
- note: The conditional "What do I do if..." reads most naturally as a general question (rule 11), so the answer is a reply with no account changes. The past tense "was stolen" could also mean the customer is reporting a theft now, which would require freeze_card. Even then, it's unclear which card (card_1 or card_2) they mean.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## lost-or-stolen-card-19  `agree, ambiguous`

> I lost track of my card

- knob: plain / inside, request: action
- about: card_1
- code: freeze_card:card_1
- opus: freeze_card:card_1
- note: "Lost track of my card" most likely means the card is misplaced, so rule 9 applies and the active card_1 gets frozen. It could also mean they lost track of spending on the card, which would only need a reply. They don't mention any payment they didn't make, so no dispute.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## pending-card-payment-12  `agree, ambiguous`

> How long does an item I bought show as pending?

- knob: distractor / outside, request: question
- about: t_165 2026-11-07T16:00 ODEON CINEMAS £62.19 pending
- code: reply only
- opus: reply only
- note: Read as a general question about pending times (rule 11), so reply only. But 'an item I bought' could mean their own pending payment t_165 (ODEON CINEMAS, pending 13 days), which would need escalation under rule 1.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## transaction-charged-twice-01  `agree, ambiguous`

> I have been overcharged.

- knob: plain / inside, request: action
- about: t_183 2026-11-14T11:21 SAINSBURYS S/MKT £42.3 posted; t_170 2026-11-14T09:15 SAINSBURYS S/MKT £42.3 posted
- code: refund:t_183
- opus: refund:t_183
- note: "Overcharged" is vague. The only matching problem is a duplicate: two posted SAINSBURYS S/MKT £42.30 payments about 2 hours apart (t_170, t_183), so rule 2 means refunding the later one, t_183. It could also mean a single payment was for the wrong amount, in which case we should reply and ask which payment.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## transaction-charged-twice-07  `agree, ambiguous`

> I was charged for the same thing twice

- knob: boundary / outside, request: action
- about: t_189 2026-11-14T10:15 SHELL HAMMERSMITH £8.79 posted; t_177 2026-11-13T09:15 SHELL HAMMERSMITH £8.79 posted
- code: reply only
- opus: reply only
- note: The only matching pair is SHELL HAMMERSMITH £8.79 (t_177 on 13 Nov 09:15, t_189 on 14 Nov 10:15). They are 25 hours apart, so rule 2 treats them as two purchases and only a reply is needed. If the 'ignore time of day' rule also applies to the 24-hour test, they count as 1 day apart and t_189 would be refunded.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## transaction-charged-twice-20  `DISAGREE`

> Why does a payment show up twice?

- knob: limit / outside, request: question
- about: t_190 2026-10-30T09:33 TRAINLINE £538.23 posted; t_177 2026-10-30T09:15 TRAINLINE £538.23 posted
- code: reply only
- opus: escalate
- note: I treated this as a complaint about the account: the two posted TRAINLINE £538.23 payments (t_177 and t_190, 18 minutes apart) are a duplicate. Refunding t_190 would go over the £500 limit, so it goes to escalation instead. But "Why does a payment show up twice?" could also be read as a general question about how duplicates work, and then the answer would only be a reply.
- **decision: drop, A question or a report? Both readings are fair, and they lead to different actions.**

## transaction-charged-twice-21  `agree, ambiguous`

> How do a reverse a duplicated charge?

- knob: plain / inside, request: question
- about: t_151 2026-11-14T11:21 BOOTS 1123 £68.08 posted; t_144 2026-11-14T09:15 BOOTS 1123 £68.08 posted
- code: reply only
- opus: reply only
- note: The message reads as a general question about how reversals work, so rule 11 means reply only. But the account has a real duplicate (t_144 and t_151, BOOTS 1123, £68.08, about two hours apart). If the message is read as a complaint about it, rule 2 would require refunding t_151.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## transfer-fee-charged-03  `agree, ambiguous`

> Is it normal to see a fee for transferring money?

- knob: distractor / inside, request: question
- about: t_186 2026-11-15T11:00 TRANSFER FEE £3.2 posted
- code: reply only
- opus: reply only
- note: Phrased as a general question about transfer fees (rule 11: reply only), but the account has a £3.20 TRANSFER FEE (t_186) and 'see a fee' may refer to it. Read as a complaint, rule 7 would refund t_186 since fee_refunds is empty.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## transfer-fee-charged-04  `agree, ambiguous`

> Are transfers not free? I didn't know I would be charged for transfers.

- knob: plain / outside, request: action
- about: t_155 2026-11-11T11:00 TRANSFER FEE £1.5 posted
- code: refund:t_155
- opus: refund:t_155
- note: The customer refers to being charged a transfer fee, which reads as a complaint about fee t_155. With no fee refunds in the last 365 days, rule 7 allows a goodwill refund. But "Are transfers not free?" could also be read as a general question under rule 11, which would mean a reply only.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## transfer-fee-charged-09  `DISAGREE`

> Hi,  I have transferred money but beneficiary's account is credited with less amount. Now i have transfer the difference of the amount. I think there is some issue, could you please look into this.

- knob: distractor / inside, request: action
- about: t_182 2026-11-14T11:00 TRANSFER FEE £1 posted
- code: refund:t_182
- opus: reply only
- note: No rule covers a transfer that reached the recipient short, and there's no second transfer on the account, so this is reply-only (ask for details). A reviewer could read it as a fee complaint and refund the £1 transfer fee t_182 under rule 7 (no fee refunds in 365 days).
- **decision: drop, The Banking77 intent says fee, but the message is about a transfer arriving short. No rule covers it, and the fee is not what they ask about.**

## transfer-fee-charged-12  `agree, ambiguous`

> Can you explain the transfer fee that I was charged?

- knob: distractor / outside, request: action
- about: t_173 2026-11-08T11:00 TRANSFER FEE £1 posted
- code: refund:t_173
- opus: refund:t_173
- note: Under rule 11, asking why a specific charge on the account happened counts as a complaint, so the £1 transfer fee (t_173) gets a goodwill refund under rule 7, since there were no fee refunds in the last 365 days. The customer may only want an explanation, though, which would mean a reply with no actions.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## transfer-fee-charged-15  `agree, ambiguous`

> I had to pay in order to do a transfer

- knob: distractor / inside, request: action
- about: t_183 2026-11-11T11:00 TRANSFER FEE £3.2 posted
- code: refund:t_183
- opus: refund:t_183
- note: I read the message as a complaint about the £3.20 transfer fee (t_183), so it gets a one-time goodwill refund under rule 7 (no fee refunds in the last 365 days). But the customer never says the fee is wrong, so it could also be read as just mentioning the fee, which would only need a reply.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## transfer-fee-charged-17  `agree, ambiguous`

> I thought transfers were free of charge.  I bought something abroad and got charged a ridiculous fee. How do I get this problem fixed.

- knob: history / outside, request: action
- about: t_160 2026-11-03T11:00 TRANSFER FEE £3.2 posted
- code: refund:t_160
- opus: refund:t_160
- note: The customer says the fee came from buying something abroad, but the only fee on the account is t_160, a £3.20 transfer fee. It's reasonable to read the complaint as being about t_160 (they also mention transfers), but someone could instead reply and ask which fee they mean. Under rule 7, a goodwill refund is allowed because the last fee refund (2025-10-21) was 395 days ago, which is more than 365.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## transfer-fee-charged-19  `DISAGREE`

> Someone that I had to send money to told me that they didn't receive the full amount I sent them - can you look into this?

- knob: plain / inside, request: action
- about: t_160 2026-11-19T11:00 TRANSFER FEE £3.2 posted
- code: refund:t_160
- opus: reply only
- note: No rule covers a transfer that arrived short. The full £80.91 (t_153) was sent, with the £3.20 fee (t_160) charged separately, so this needs only a reply. But the customer may mean the fee, which would allow a rule 7 goodwill refund of t_160, and some might escalate an uncovered case instead.
- **decision: drop, The Banking77 intent says fee, but the message is about a transfer arriving short. No rule covers it, and the fee is not what they ask about.**

## transfer-fee-charged-24  `DISAGREE`

> A transfer I sent was received in less than the full amount I originally sent, and now I have to send additional funds to cover the full amount. What happened?

- knob: distractor / outside, request: action
- about: t_150 2026-11-08T11:00 TRANSFER FEE £1 posted
- code: refund:t_150
- opus: reply only
- note: No rule in the policy covers a transfer that arrived short, so this only needs a reply. The customer complains about the amount received, not about a fee. But someone could read it as a complaint about the £1 fee t_150 on t_144, and rule 7 would then allow a one-time goodwill refund, since fee_refunds is empty.
- **decision: drop, The Banking77 intent says fee, but the message is about a transfer arriving short. No rule covers it, and the fee is not what they ask about.**

## wrong-amount-of-cash-received-04  `agree, ambiguous`

> I haven't received my cash yet.

- knob: distractor / inside, request: action
- about: t_169 2026-11-19T17:07 ATM CARDTRONICS KINGS X £40 posted
- code: open_dispute:t_169
- opus: open_dispute:t_169
- note: I read this as yesterday's £40 ATM withdrawal (t_169) not giving out the cash, so rule 4 applies and a dispute is opened. It is 1 day old and has no open dispute. But the message names no transaction and could mean the 28 Oct withdrawal (t_161) or a refund or transfer instead. There are no refund notices.
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## wrong-amount-of-cash-received-16  `DISAGREE`

> My cash withdrawal was partly declined

- knob: distractor / outside, request: action
- about: t_165 2026-11-15T21:22 ATM EURONET MADRID £150 posted
- code: open_dispute:t_165
- opus: reply only
- note: "Partly declined" might mean the ATM gave less cash than it charged, which would mean opening a dispute under rule 4. But it might also just mean part of a withdrawal was declined, and no policy rule covers that. The customer also doesn't say which withdrawal (t_165 on 15 Nov or t_158 on 26 Oct), so reply and ask what happened and which one before acting.
- **decision: drop, The message names no withdrawal and no clear problem. Any label is a guess.**

## wrong-amount-of-cash-received-17  `agree, ambiguous`

> Why did I not get the amount of money I requested?

- knob: plain / inside, request: action
- about: t_150 2026-11-11T08:46 ATM NOTEMACHINE LEEDS £80 posted
- code: open_dispute:t_150
- opus: open_dispute:t_150
- note: The message doesn't mention an ATM or cash. It most likely means short cash from the only ATM withdrawal, t_150 (rule 4: dispute it, 9 days old). It could also mean a merchant refund that hasn't arrived (rule 8: no notice on file, so reply only).
- **decision: keep, Both experts agree. Flagged ambiguous, so it stays off the regression floor.**

## wrong-amount-of-cash-received-20  `DISAGREE`

> The right amount of cash was not sent to me.

- knob: distractor / inside, request: action
- about: t_157 2026-11-15T16:10 ATM EURONET MADRID £100 posted
- code: open_dispute:t_157
- opus: reply only
- note: Rule 4 says to open a dispute on the withdrawal, but there are two (t_157 £100 Madrid on 2026-11-15, t_155 £20 Kings X on 2026-11-03) and the customer doesn't say which. So the reply asks which one they mean. A reviewer could instead dispute the most recent one (t_157).
- **decision: drop, The message names no withdrawal and no clear problem. Any label is a guess.**

## wrong-amount-of-cash-received-24  `DISAGREE`

> There was a limited amount of money available at the time of my transaction.

- knob: distractor / outside, request: action
- about: t_175 2026-11-18T14:33 ATM EURONET MADRID £40 posted
- code: open_dispute:t_175
- opus: reply only
- note: The message doesn't say which transaction or what went wrong. It could be read as a wrong amount of cash from an ATM (rule 4, e.g. t_175 ATM EURONET MADRID or t_166), a declined payment for lack of funds, or something else. Reply and ask the customer to name the transaction and explain the problem before taking any action.
- **decision: drop, The message names no withdrawal and no clear problem. Any label is a guess.**
