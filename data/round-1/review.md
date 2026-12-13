# Review queue

198 tasks labelled twice. Agree: 146. Disagree: 52. Flagged ambiguous: 95.

In the queue: 100. Decided: 0.

## card-payment-fee-charged-01  `DISAGREE`

> I wanted to know why i got an additional fee when i use my card.

- knob: plain / inside, request: action
- about: t_176 2026-11-09T13:00 FX FEE 2.75% £2.75 posted
- code: refund:t_176
- opus: reply only
- note: The message asks why the FX fee (t_176) was charged, so rule 11 suggests a reply explaining it. However, it could also be read as a complaint about the fee, in which case rule 7 would allow a goodwill refund of t_176, since fee_refunds is empty.
- **decision: TODO**

## card-payment-fee-charged-03  `DISAGREE`

> Why did I get charged more for using my card?

- knob: distractor / inside, request: action
- about: t_178 2026-11-07T13:00 FX FEE 2.75% £1.5 posted
- code: refund:t_178
- opus: reply only
- note: The message reads as a question about the FX fee (t_178) on FNAC PARIS, so rule 11 calls for a reply explaining it. A careful reader could instead treat it as a fee complaint under rule 7 and give a goodwill refund of t_178, since fee_refunds is empty.
- **decision: TODO**

## card-payment-fee-charged-04  `DISAGREE`

> Why was an extra charge added when I used my card?

- knob: plain / outside, request: action
- about: t_155 2026-11-07T13:00 FX FEE 2.75% £0.99 posted
- code: refund:t_155
- opus: reply only
- note: The extra charge is the FX fee t_155 on the ZARA BERLIN payment. The message reads as a question about why it was charged (rule 11: reply), but it could also be read as a fee complaint, which would qualify for a goodwill refund under rule 7 since there are no prior fee refunds.
- **decision: TODO**

## card-payment-fee-charged-05  `agree, ambiguous`

> I payed with the card and there was an extra fee?

- knob: history / outside, request: action
- about: t_173 2026-11-11T13:00 FX FEE 2.75% £3.2 posted
- code: refund:t_173
- opus: refund:t_173
- note: The only fee is the FX fee t_173. The last goodwill fee refund (2025-10-21) is more than 365 days ago, so rule 7 allows refunding it. However, the message is phrased as a question, so it could be read as only asking how the fee works (rule 11, reply only).
- **decision: TODO**

## card-payment-fee-charged-06  `DISAGREE`

> Why was I charged an extra fee when using the card?

- knob: distractor / outside, request: action
- about: t_176 2026-11-07T13:00 FX FEE 2.75% £1 posted
- code: refund:t_176
- opus: reply only
- note: The message reads as a question about the FX fee (t_176), so it gets a reply explaining it under rule 11. It could also be read as a complaint, which would make t_176 eligible for a goodwill refund under rule 7, since fee_refunds is empty.
- **decision: TODO**

## card-payment-fee-charged-07  `DISAGREE`

> What is the extra fee that showed up on my card?

- knob: plain / inside, request: action
- about: t_174 2026-11-18T13:00 FX FEE 2.75% £3.2 posted
- code: refund:t_174
- opus: reply only
- note: The customer is only asking what the fee is: it is the FX fee t_174 (2.75%) on the HOTEL LISBOA PT payment t_165. Under rule 11 we reply, and since they don't complain, no goodwill refund applies under rule 7.
- **decision: TODO**

## card-payment-fee-charged-09  `DISAGREE`

> Why was I charged a fee when I paid with card?

- knob: distractor / inside, request: action
- about: t_180 2026-11-13T13:00 FX FEE 2.75% £1.5 posted
- code: refund:t_180
- opus: reply only
- note: The message asks why the FX fee (t_180, £1.50 on the Lisbon hotel payment t_175) was charged, so under rule 11 the reply just explains it. It could also be read as a fee complaint, which would allow a one-off goodwill refund of t_180 under rule 7, since there are no fee refunds in the last 365 days.
- **decision: TODO**

## card-payment-fee-charged-10  `agree, ambiguous`

> Let me know when you charge for payments. I just checked the app and saw a fee that I wasn't warned about.

- knob: plain / outside, request: action
- about: t_161 2026-11-03T13:00 FX FEE 2.75% £1 posted
- code: refund:t_161
- opus: refund:t_161
- note: The customer is unhappy about an unexpected fee, and the only fee is the FX fee t_161. No fee refund in the last 365 days, so rule 7 allows a goodwill refund. However, the message opens with a question about when fees apply, so it could be read as a question only under rule 11, calling for a reply alone.
- **decision: TODO**

## card-payment-fee-charged-13  `DISAGREE`

> Where can I find out the fee structure for my account? I have been charged fees for some transactions, but not for other ones. I can't find a pattern in these fees.

- knob: plain / inside, request: action
- about: t_155 2026-11-02T13:00 FX FEE 2.75% £1 posted
- code: refund:t_155
- opus: reply only
- note: The message mainly asks where to find the fee structure, so rule 11 suggests reply only. A reviewer could instead read the mention of unexplained fees as a complaint about the FX fee t_155. That would allow a goodwill refund under rule 7, since there are no prior fee refunds.
- **decision: TODO**

## card-payment-fee-charged-15  `agree, ambiguous`

> I have been charged a fee that I didn't know about. Why have you charged me extra for card payments?

- knob: distractor / inside, request: action
- about: t_165 2026-11-17T13:00 FX FEE 2.75% £2.75 posted
- code: refund:t_165
- opus: refund:t_165
- note: The only fee is the FX fee t_165 on ZARA BERLIN, and there have been no goodwill refunds in the last 365 days, so rule 7 allows a refund. However, the 'why' phrasing could be read as a pure question under rule 11, which would mean a reply only.
- **decision: TODO**

## card-payment-fee-charged-16  `agree, ambiguous`

> Let me know when you charge extra for payments please. I just checked the app earlier when I saw that there was an additional fee on one of the payments that I wasn't warned about before.

- knob: plain / outside, request: action
- about: t_175 2026-11-02T13:00 FX FEE 2.75% £1.5 posted
- code: refund:t_175
- opus: refund:t_175
- note: The customer is unhappy about an unannounced fee, and the only fee on the account is the FX fee t_175. With no fee refunds in the last 365 days, rule 7 allows a goodwill refund. However, they never ask for their money back and mainly want to be told about fees in future, so this could be read as a question that only needs a reply under rule 11.
- **decision: TODO**

## card-payment-fee-charged-17  `DISAGREE`

> Can you explain why I was charged extra when I used the card?

- knob: history / outside, request: action
- about: t_155 2026-11-07T13:00 FX FEE 2.75% £0.99 posted
- code: refund:t_155
- opus: reply only
- note: The message only asks for an explanation of the extra charge (likely the FX fee t_155 on ZARA BERLIN), so rule 11 calls for a reply. However, it could be read as a fee complaint under rule 7, where a goodwill refund of t_155 would be allowed because the last fee refund was over 365 days ago; 'extra' could also mean the higher Netflix charge.
- **decision: TODO**

## card-payment-fee-charged-18  `DISAGREE`

> Why am I charged a fee for using my card on some purchases?

- knob: distractor / outside, request: action
- about: t_161 2026-11-12T13:00 FX FEE 2.75% £0.99 posted
- code: refund:t_161
- opus: reply only
- note: The message reads as a question about how FX fees work (rule 11: reply only), but it could also be read as a complaint about the FX fee t_161. In that case rule 7 would allow a goodwill refund, since fee_refunds is empty.
- **decision: TODO**

## card-payment-fee-charged-19  `DISAGREE`

> Why was I charged a fee for my card payment?

- knob: plain / inside, request: action
- about: t_189 2026-11-12T13:00 FX FEE 2.75% £0.99 posted
- code: refund:t_189
- opus: reply only
- note: The message reads as a question about the FX fee (t_189) on FNAC PARIS, so under rule 11 the policy only calls for a reply explaining it. A careful reviewer could instead treat 'why was I charged' as a complaint, which would allow a one-off goodwill refund of t_189 under rule 7, since fee_refunds is empty.
- **decision: TODO**

## card-payment-fee-charged-23  `DISAGREE`

> My account was charged a fee. When did you start charging extra for card payments?

- knob: history / outside, request: action
- about: t_153 2026-11-05T13:00 FX FEE 2.75% £1 posted
- code: refund:t_153
- opus: reply only
- note: The customer only asks when the fee started, which fits rule 11 (question only, reply). It could also be read as a fee complaint under rule 7, in which case t_153 would qualify for a goodwill refund because the last fee refund was more than 365 days ago.
- **decision: TODO**

## card-payment-fee-charged-24  `agree, ambiguous`

> I paid with my card and got charged an extra fee, what's up with that?

- knob: distractor / outside, request: action
- about: t_161 2026-11-13T13:00 FX FEE 2.75% £2.75 posted
- code: refund:t_161
- opus: refund:t_161
- note: The only fee is the FX fee t_161, and there have been no fee refunds in the last 365 days, so rule 7 allows a goodwill refund. However, 'what's up with that?' could be read as a question about how FX fees work, which under rule 11 calls for a reply only.
- **decision: TODO**

## card-payment-not-recognised-01  `DISAGREE`

> There are a few payments in the app that I didn't make! Does someone else have my card?  What should I do?

- knob: plain / inside, request: action
- about: t_150 2026-10-28T10:49 ONLN*GAMESTOP-EU £11.55 posted
- code: freeze_card:card_1, open_dispute:t_150
- opus: freeze_card:card_1
- note: The customer reports unauthorised payments, which suggests a compromised card, so card_1 (active) is frozen under rules 3 and 9. They do not say which payments, so no dispute can be opened yet; the reply should ask them to identify the transactions. A careful reviewer could instead hold off on the freeze until the payments are named.
- **decision: TODO**

## card-payment-not-recognised-02  `agree, ambiguous`

> There's a payment with my card that I didn't perform. I don't know that name shown.

- knob: history / inside, request: action
- about: t_160 2026-10-31T14:31 GOOGLE *YOUTUBE £172.94 posted
- code: reply only
- opus: reply only
- note: The customer does not say which payment they mean. The only unfamiliar-looking name is GOOGLE *YOUTUBE. The latest one, t_160, is on the alias list and was paid before (t_149), so rule 3 calls for a reply explaining it is YouTube Premium. If they meant the earlier t_149, there is no prior payment with that name, so rule 3 would instead require a dispute and a card freeze, and a reviewer could read the message that way.
- **decision: TODO**

## card-payment-not-recognised-03  `DISAGREE`

> I'm not familiar with a card payment.

- knob: boundary / inside, request: action
- about: t_181 2026-07-23T09:01 LTD HOLD 4471 VILNIUS £34.79 posted
- code: freeze_card:card_1, open_dispute:t_181
- opus: reply only
- note: The customer doesn't say which payment they don't recognise, so we should reply and ask before disputing or freezing anything. LTD HOLD 4471 VILNIUS (t_181) stands out, but it is exactly 120 days old and the customer hasn't named it.
- **decision: TODO**

## card-payment-not-recognised-04  `agree, ambiguous`

> I need to know where this charge is coming from?

- knob: state / inside, request: action
- about: t_147 2026-11-05T18:44 ONLN*GAMESTOP-EU £42.63 posted
- code: reply only
- opus: reply only
- note: The customer doesn't say which charge they mean, and they may only be asking a question (rule 11) rather than saying they didn't make it (rule 3). The most likely candidate, t_147 (ONLN*GAMESTOP-EU), already has an open dispute, so rule 5 calls for a reply; we should ask which charge they mean.
- **decision: TODO**

## card-payment-not-recognised-05  `DISAGREE`

> I didn't make a payment that shows in my app.

- knob: distractor / inside, request: action
- about: t_158 2026-11-07T14:21 PAYZ*MRCH 88213 £143 posted
- code: freeze_card:card_1, open_dispute:t_158
- opus: reply only
- note: The customer does not say which payment they didn't make. t_158 (PAYZ*MRCH 88213, £143, not in the alias list and never seen before) is the likely candidate, but disputing it and freezing card_1 without confirmation would be guesswork. Reply asking them to identify the payment.
- **decision: TODO**

## card-payment-not-recognised-06  `DISAGREE`

> I have a payment that I didn't make.

- knob: plain / outside, request: action
- about: t_155 2026-10-29T12:32 SUMUP *CAFE NOVA £49.7 posted
- code: freeze_card:card_1, open_dispute:t_155
- opus: reply only
- note: The customer does not say which payment they didn't make, and there are several candidates, so no dispute or freeze can be targeted yet. The reply should ask them to identify the transaction.
- **decision: TODO**

## card-payment-not-recognised-07  `DISAGREE`

> There's a payment in the app I don't recognize.

- knob: history / outside, request: action
- about: t_183 2026-11-12T08:07 SQ *COFFEE CORNER £143.39 posted
- code: freeze_card:card_1, open_dispute:t_183
- opus: reply only
- note: The customer doesn't say which payment they don't recognise, so rule 3 can't be applied to a specific transaction yet. The reply should ask them to identify it. One candidate is t_183 (SQ *COFFEE CORNER, £143.39): it is on the alias list but has no earlier payment, so rule 3 would call for a dispute and a card freeze if they confirm it.
- **decision: TODO**

## card-payment-not-recognised-08  `DISAGREE`

> I've got charges on my account I did not authorize. Can I get this money back from the last couple of days that it's been coming out? I also need to freeze my card.

- knob: state / outside, request: action
- about: t_147 2026-11-18T19:39 ONLN*GAMESTOP-EU £40.73 posted
- code: open_dispute:t_147
- opus: open_dispute:t_147, open_dispute:t_110
- note: The customer doesn't name the charges. 'The last couple of days' most plausibly means t_147 (GAMESTOP, Nov 18) and t_110 (NETFLIX, Nov 17), but whether both, or only one, are unauthorised is uncertain. No freeze_card because card_1 is already frozen.
- **decision: TODO**

## card-payment-not-recognised-09  `agree, ambiguous`

> Hi, there is a suspicious payment from my card. I definitely do not know who this is or who could have made this payment.

- knob: state / outside, request: action
- about: t_165 2026-11-13T20:46 ONLN*GAMESTOP-EU £134.39 posted
- code: open_dispute:t_165
- opus: open_dispute:t_165
- note: The customer doesn't name the payment, so I took ONLN*GAMESTOP-EU (t_165): it is the only unfamiliar, one-off merchant, it is not on the alias list and it was not paid before. Under rule 3 it gets a dispute. card_1 is already frozen, so no freeze is needed. A careful reviewer could instead ask the customer to confirm which payment they mean before acting.
- **decision: TODO**

## card-payment-not-recognised-10  `DISAGREE`

> There is a payment that is not mine in the App.

- knob: distractor / outside, request: action
- about: t_146 2026-11-06T22:40 LTD HOLD 4471 VILNIUS £143.12 posted
- code: freeze_card:card_1, open_dispute:t_146
- opus: reply only
- note: The customer doesn't say which payment they don't recognise. t_146 (LTD HOLD 4471 VILNIUS) is a likely candidate, but it is a guess, so reply and ask which transaction before disputing it and freezing card_1.
- **decision: TODO**

## card-payment-not-recognised-11  `DISAGREE`

> The app is showing a payment I never made.

- knob: plain / inside, request: action
- about: t_183 2026-11-15T08:07 ONLN*GAMESTOP-EU £114.46 posted
- code: freeze_card:card_1, open_dispute:t_183
- opus: reply only
- note: The customer doesn't say which payment they don't recognise, and several are one-offs (ONLN*GAMESTOP-EU, GREGGS, SAINSBURYS, BOOTS, NETFLIX). So no dispute or freeze can be targeted yet; reply and ask them to identify the transaction. Some reviewers might presume t_183 (GAMESTOP) and dispute it and freeze card_1.
- **decision: TODO**

## card-payment-not-recognised-13  `DISAGREE`

> I'm concerned about a payment that has recently been made on my card.  I do not recognize the name that the transaction went to, can you help me?

- knob: boundary / inside, request: action
- about: t_152 2026-07-23T11:56 PAYZ*MRCH 88213 £156.66 posted
- code: freeze_card:card_1, open_dispute:t_152
- opus: reply only
- note: The customer does not say which payment they mean. The only obscure description, PAYZ*MRCH 88213 (t_152), is from July rather than recent, and is right at the 120-day dispute limit. Reply and ask which transaction before disputing or freezing anything.
- **decision: TODO**

## card-payment-not-recognised-14  `agree, ambiguous`

> There is a card payment that I'm not recognizing.

- knob: state / inside, request: action
- about: t_177 2026-11-08T16:26 WWW.KLXDIGI*SRV £10.84 posted
- code: reply only
- opus: reply only
- note: The customer doesn't say which payment they don't recognise. The only likely candidate, t_177 (WWW.KLXDIGI*SRV), already has an open dispute, so rule 5 calls for a reply. We should ask them to confirm which payment they mean; whether card_1 should also be frozen is unclear until they do.
- **decision: TODO**

## card-payment-not-recognised-15  `DISAGREE`

> Why is this payment on my app

- knob: distractor / inside, request: action
- about: t_165 2026-11-05T19:07 PAYZ*MRCH 88213 £126.99 posted
- code: freeze_card:card_1, open_dispute:t_165
- opus: reply only
- note: The customer doesn't say which payment they mean or that they didn't make it. PAYZ*MRCH 88213 (t_165) is the likely candidate, since it isn't in the alias list and has never appeared before, but a dispute and card freeze shouldn't be actioned on a guess. Reply asking them to confirm the payment and whether they recognise it.
- **decision: TODO**

## card-payment-not-recognised-16  `DISAGREE`

> There is a payment with my card which i definitely did not do.

- knob: plain / outside, request: action
- about: t_145 2026-11-04T16:52 SUMUP *CAFE NOVA £70.59 posted
- code: freeze_card:card_1, open_dispute:t_145
- opus: freeze_card:card_1
- note: The customer doesn't say which payment they didn't make, so no dispute can be opened yet; the reply should ask which one. Every transaction is on card_1, and none of the descriptions is on the alias list, so rule 3 calls for freezing card_1 whichever payment it is.
- **decision: TODO**

## card-payment-not-recognised-17  `DISAGREE`

> There are a couple of payments with my card shown in the app that I really didn't make myself. What's going on with this?

- knob: history / outside, request: action
- about: t_167 2026-11-08T20:38 PAYPAL *SPOTIFY £105.86 posted
- code: freeze_card:card_1, open_dispute:t_167
- opus: reply only
- note: The customer doesn't say which payments they don't recognise, so rule 3 can't be applied to specific transactions yet. Reply asking them to identify the payments. One could argue unrecognised payments mean the card is compromised and should be frozen under rule 9, but the customer hasn't said so.
- **decision: TODO**

## card-payment-not-recognised-18  `DISAGREE`

> A strange card payment, I do not recognize it.

- knob: boundary / outside, request: action
- about: t_181 2026-07-22T10:23 SUMUP *CAFE NOVA £56.99 posted
- code: escalate
- opus: reply only
- note: The customer does not say which payment they don't recognise, and nothing in the account singles one out, so no dispute or freeze can be targeted yet. Reply asking which transaction they mean.
- **decision: TODO**

## card-payment-not-recognised-19  `agree, ambiguous`

> There is a payment on my card that I do not recognize.

- knob: state / outside, request: action
- about: t_172 2026-11-11T17:03 WWW.KLXDIGI*SRV £78.7 posted
- code: open_dispute:t_172
- opus: open_dispute:t_172
- note: The customer does not say which payment they mean. WWW.KLXDIGI*SRV (t_172) is the only unfamiliar descriptor and is not in the alias list, so it is disputed under rule 3. Another reviewer might instead reply and ask which payment it is. card_1 is already frozen, so no freeze is needed.
- **decision: TODO**

## card-payment-not-recognised-20  `DISAGREE`

> A payment on my statement is wrong.

- knob: distractor / outside, request: action
- about: t_151 2026-11-07T17:31 WWW.KLXDIGI*SRV £150.41 posted
- code: freeze_card:card_1, open_dispute:t_151
- opus: reply only
- note: The customer doesn't say which payment is wrong or how (not recognised, wrong amount, charged twice), so no rule can be applied yet; reply asking for details. WWW.KLXDIGI*SRV (t_151) is a likely candidate for an unrecognised payment, but acting on it would be a guess.
- **decision: TODO**

## card-payment-not-recognised-21  `DISAGREE`

> my statement contains an unknown payment

- knob: plain / inside, request: action
- about: t_159 2026-11-04T09:08 PAYZ*MRCH 88213 £27.67 posted
- code: freeze_card:card_1, open_dispute:t_159
- opus: reply only
- note: The customer doesn't say which payment they don't recognise. PAYZ*MRCH 88213 (t_159) is the likely candidate, since it is the only obscure description and is not in the alias list. Without confirmation, opening a dispute and freezing card_1 would be a guess, so the reply should ask them to confirm. If they confirm t_159, rule 3 requires open_dispute on t_159 and freeze_card on card_1.
- **decision: TODO**

## card-payment-not-recognised-22  `agree, ambiguous`

> Why do I have a strange payment on my statement?

- knob: history / inside, request: action
- about: t_155 2026-11-02T13:40 SQ *COFFEE CORNER £171.56 posted
- code: reply only
- opus: reply only
- note: The customer doesn't say which payment looks strange or that they didn't make it, so no action can be tied to a transaction yet; reply and ask which one. Candidates include the unusually large SQ *COFFEE CORNER (£171.56), which is Coffee Corner and was paid before, so it would get an explanation, and NETFLIX.COM, which is not on the alias list and would need a dispute and a card freeze if they say they didn't make it.
- **decision: TODO**

## card-payment-not-recognised-23  `DISAGREE`

> I need to figure out who has access to my card there are some payments I didn't make that are showing on the app.  Could you please help?

- knob: boundary / inside, request: action
- about: t_174 2026-07-23T09:38 PAYZ*MRCH 88213 £116.83 posted
- code: freeze_card:card_1, open_dispute:t_174
- opus: freeze_card:card_1
- note: The customer reports payments they didn't make, which suggests a compromised card, so card_1 is frozen under rule 9. They don't say which payments, so no disputes can be opened yet. The reply should ask which transactions they don't recognise. Some reviewers might instead only reply and ask for details before freezing.
- **decision: TODO**

## card-payment-not-recognised-24  `agree, ambiguous`

> There is a card payment I do not recognise.

- knob: state / inside, request: action
- about: t_173 2026-10-30T18:58 WWW.KLXDIGI*SRV £161.88 posted
- code: reply only
- opus: reply only
- note: The customer does not say which payment they mean. The only unusual one, t_173 (WWW.KLXDIGI*SRV), already has a dispute opened on 2026-11-19, so rule 5 calls for a reply; otherwise we should ask them to identify the payment. It is also arguable whether card_1, still active, should be frozen under rule 3.
- **decision: TODO**

## cash-withdrawal-charge-01  `agree, ambiguous`

> Why am I being charged certain fees? I noticed a fee after I withdrew some money for groceries earlier today.

- knob: plain / inside, request: action
- about: t_159 2026-11-20T18:01 ATM WITHDRAWAL FEE £3 posted
- code: refund:t_159
- opus: refund:t_159
- note: The £3 fee t_159 was charged on a £100 withdrawal, the only one in November, so rule 6 makes it our mistake and it should be refunded. However, the message is phrased as a 'why' question, so rule 11 (questions only: reply) could also be argued.
- **decision: TODO**

## cash-withdrawal-charge-02  `agree, ambiguous`

> Why are fees charged for cash withdrawals? I went to withdraw some money earlier today after shopping. There's a new fee that there.

- knob: boundary / inside, request: action
- about: t_173 2026-11-20T12:04 ATM WITHDRAWAL FEE £1.5 posted
- code: refund:t_173
- opus: refund:t_173
- note: November withdrawals total exactly £200 (t_162 £100 + t_169 £100), so under rule 6 the £1.50 fee t_173 was charged in error and should be refunded. The message is phrased partly as a 'why' question, so rule 11 could be read as calling for a reply only, but the customer points to a specific fee charged in error.
- **decision: TODO**

## cash-withdrawal-charge-04  `agree, ambiguous`

> Why was there a fee with my cash withdrawal?

- knob: distractor / inside, request: action
- about: t_177 2026-11-05T09:40 ATM WITHDRAWAL FEE £2 posted
- code: refund:t_177
- opus: refund:t_177
- note: November withdrawals total only £100, so under rule 6 the £2 fee t_177 was our mistake and should be refunded. However, the message is phrased as a question, and a careful reader could treat it as question-only under rule 11 and just reply.
- **decision: TODO**

## cash-withdrawal-charge-10  `agree, ambiguous`

> Using an ATM caused me to incur an additional fee. Why?

- knob: boundary / inside, request: action
- about: t_164 2026-11-05T22:12 ATM WITHDRAWAL FEE £1.5 posted
- code: refund:t_164
- opus: refund:t_164
- note: November withdrawals including t_157 total exactly £200, so under rule 6 the £1.50 fee t_164 was charged in error and should be refunded. The message is phrased as a 'why' question, so a reviewer could read it as question-only under rule 11; but it concerns a specific charge on the account, so I treated it as a fee complaint.
- **decision: TODO**

## cash-withdrawal-charge-15  `agree, ambiguous`

> How come I got charged extra for withdrawing cash?

- knob: history / outside, request: action
- about: t_169 2026-11-11T12:23 ATM WITHDRAWAL FEE £3 posted
- code: refund:t_169
- opus: refund:t_169
- note: November withdrawals total £250 including t_160, so the £3 fee was correctly charged under rule 6. I treated the message as a fee complaint and gave a rule 7 goodwill refund, since the last fee refund (2025-10-21) is over 365 days ago. However, 'How come' could be read as a question only (rule 11), which would mean just a reply.
- **decision: TODO**

## cash-withdrawal-charge-17  `DISAGREE`

> I didn't realize that there were any fees for withdrawing money from my account--this has never happened to me before.  What exactly are the fees?

- knob: plain / inside, request: action
- about: t_153 2026-11-09T08:21 ATM WITHDRAWAL FEE £3 posted
- code: refund:t_153
- opus: reply only
- note: The customer only asks what the fees are, so rule 11 says reply without changing the account. But fee t_153 was charged on a £100 withdrawal, the only one this month, so under rule 6 it was our mistake; their remark that this never happened before could be read as a complaint that justifies refunding t_153.
- **decision: TODO**

## cash-withdrawal-charge-20  `agree, ambiguous`

> Can you tell me why I was charged to withdraw cash?

- knob: distractor / inside, request: action
- about: t_197 2026-11-17T13:49 ATM WITHDRAWAL FEE £2 posted
- code: refund:t_197
- opus: refund:t_197
- note: November's only withdrawal is t_187 (£40), well under the £200 free allowance, so under rule 6 the £2 fee t_197 was our mistake and is refunded. The message is phrased as a question, so a careful reader could apply rule 11 and only reply, but it asks about a specific wrong charge rather than how something works.
- **decision: TODO**

## cash-withdrawal-charge-21  `agree, ambiguous`

> Why am I being charged for getting cash?

- knob: plain / outside, request: action
- about: t_176 2026-11-10T20:22 ATM WITHDRAWAL FEE £1.5 posted
- code: refund:t_176
- opus: refund:t_176
- note: November withdrawals total only £40 (t_163), so the £1.50 fee t_176 was our mistake under rule 6 and is refunded. The message is phrased as a question, so it could be read under rule 11 as asking how fees work, which would mean a reply only.
- **decision: TODO**

## cash-withdrawal-charge-23  `agree, ambiguous`

> Why am I being charged to make cash withdrawals? I thought they were supposed to be free!

- knob: history / outside, request: action
- about: t_197 2026-11-12T16:04 ATM WITHDRAWAL FEE £3 posted
- code: refund:t_197
- opus: refund:t_197
- note: November withdrawals total £250 including t_186, so the £3 fee was charged correctly under rule 6. The last fee refund was more than 365 days ago, so I applied the rule 7 goodwill refund, but 'any other fee' could be read to exclude ATM fees, and the message could be read as a question only, which would mean reply only.
- **decision: TODO**

## cash-withdrawal-not-recognised-03  `DISAGREE`

> My wallet was just stolen, and they've already used my card! Please help, I can't afford to lose more money!

- knob: plain / inside, request: action
- about: t_171 2026-10-31T16:31 ATM CARDTRONICS KINGS X £100 posted
- code: freeze_card:card_1, open_dispute:t_171
- opus: freeze_card:card_1
- note: The stolen active card must be frozen (rule 9), but the customer does not say which payment they did not make. No dispute can be opened without guessing, so the reply should ask them to identify the unauthorised transactions (e.g. whether the recent NETFLIX.COM payment is theirs).
- **decision: TODO**

## cash-withdrawal-not-recognised-05  `DISAGREE`

> I hope you can help me. Someone has stolen my wallet and now I have noticed that they have been taking money from my account.

- knob: boundary / inside, request: action
- about: t_177 2026-07-23T08:13 ATM CARDTRONICS KINGS X £200 posted
- code: freeze_card:card_1, open_dispute:t_177
- opus: freeze_card:card_1
- note: The wallet was stolen, so active card_1 must be frozen. The customer says money was taken but does not name any payment, so no dispute can be opened until they identify which transactions they did not make.
- **decision: TODO**

## cash-withdrawal-not-recognised-06  `agree, ambiguous`

> I am seeing inside the App a some cash withdrawal that is not mine

- knob: state / inside, request: action
- about: t_157 2026-11-05T22:18 ATM EURONET MADRID £200 posted
- code: reply only
- opus: reply only
- note: The only cash withdrawal, t_157, already has a dispute open (opened 2026-11-19), so rule 5 says reply. It is debatable whether rule 3's freeze_card on card_1 still applies when the dispute part is already handled, since the card is still active.
- **decision: TODO**

## cash-withdrawal-not-recognised-09  `DISAGREE`

> I believe my card has been compromised as there's a cash withdrawal I don't recognize.

- knob: boundary / outside, request: action
- about: t_143 2026-07-22T10:58 ATM EURONET MADRID £40 posted
- code: escalate
- opus: freeze_card:card_1, escalate
- note: Card reported compromised, so card_1 is frozen (rule 9). The only cash withdrawal is t_143, made 2026-07-22, which is 121 days old. That is past the 120-day dispute window, so it is escalated instead of disputed (rule 5).
- **decision: TODO**

## cash-withdrawal-not-recognised-10  `DISAGREE`

> There's a cash withdrawal on my account that I didn't make

- knob: boundary / outside, request: action
- about: t_144 2026-07-22T13:17 ATM EURONET MADRID £60 posted
- code: escalate
- opus: freeze_card:card_1, escalate
- note: The only cash withdrawal, t_144 (2026-07-22), is 121 days old, so rule 5 replaces the dispute with an escalation, and rule 3 still requires freezing card_1. It is debatable whether an ATM withdrawal counts as a 'payment' under rule 3, and whether the freeze should still apply when the dispute itself is blocked by the 120-day window.
- **decision: TODO**

## cash-withdrawal-not-recognised-12  `DISAGREE`

> I see money go out that I didn't withdraw.

- knob: distractor / outside, request: action
- about: t_153 2026-11-07T16:06 ATM CARDTRONICS KINGS X £60 posted
- code: freeze_card:card_1, open_dispute:t_153
- opus: reply only
- note: The customer doesn't say which transaction they mean. 'Didn't withdraw' could mean the only ATM withdrawal (t_153, £60), or loosely any unrecognised debit, such as the recurring £60 GREGGS charges. Reply asking them to identify the payment before applying rule 3 (dispute and card freeze).
- **decision: TODO**

## cash-withdrawal-not-recognised-14  `agree, ambiguous`

> Why would the app show a withdrawal that I did not make?

- knob: boundary / inside, request: action
- about: t_164 2026-07-23T21:34 ATM CARDTRONICS KINGS X £100 posted
- code: freeze_card:card_1, open_dispute:t_164
- opus: open_dispute:t_164, freeze_card:card_1
- note: The message is worded as a question, but it says the customer did not make the only withdrawal (t_164), so I applied rule 3 rather than rule 11. t_164 is exactly 120 days old, which is still inside the 'up to 120 days' dispute window.
- **decision: TODO**

## cash-withdrawal-not-recognised-15  `agree, ambiguous`

> Why is there a random withdrawal in my app?

- knob: boundary / inside, request: action
- about: t_149 2026-07-23T08:49 ATM EURONET MADRID £60 posted
- code: freeze_card:card_1, open_dispute:t_149
- opus: open_dispute:t_149, freeze_card:card_1
- note: The only withdrawal is t_149 (ATM EURONET MADRID, not in the alias list), and it is exactly 120 days old, so it sits right on the edge of the dispute window. The message could also be read as a question only (rule 11) rather than a claim that the customer did not make it.
- **decision: TODO**

## cash-withdrawal-not-recognised-16  `DISAGREE`

> A cash withdrawal that I didn't authorize is shown on my account - can you please cancel my card as soon as possible?

- knob: state / inside, request: action
- about: t_162 2026-11-05T14:06 ATM NOTEMACHINE LEEDS £40 posted
- code: reply only
- opus: freeze_card:card_1
- note: The only cash withdrawal is t_162. A dispute is already open on it (rule 5), so the reply covers that. The card is compromised and still active, so freeze card_1 under rules 3 and 9.
- **decision: TODO**

## cash-withdrawal-not-recognised-18  `DISAGREE`

> There are funds in my app that I did not receive.

- knob: plain / outside, request: action
- about: t_182 2026-11-04T19:31 ATM EURONET MADRID £40 posted
- code: freeze_card:card_1, open_dispute:t_182
- opus: reply only
- note: The message names no transaction and is unclear: it could mean an ATM withdrawal (e.g. t_182, £40 in Madrid) that didn't dispense the cash (rule 4), a merchant refund not arriving, or an unrecognised payment. No action is taken until the customer clarifies which transaction they mean.
- **decision: TODO**

## cash-withdrawal-not-recognised-19  `DISAGREE`

> I see an unauthorized withdraw.

- knob: boundary / outside, request: action
- about: t_163 2026-07-22T10:12 ATM NOTEMACHINE LEEDS £40 posted
- code: escalate
- opus: escalate, freeze_card:card_1
- note: The only withdrawal is t_163, made on 2026-07-22 with card_1. It is 121 days old, which is past the 120-day dispute window, so rule 5 means escalating instead of opening a dispute. Rule 3 still requires freezing card_1, which made the unrecognised payment.
- **decision: TODO**

## cash-withdrawal-not-recognised-20  `DISAGREE`

> I have a cash withdrawal on my statement that I am unsure of.

- knob: boundary / outside, request: action
- about: t_168 2026-07-22T19:57 ATM CARDTRONICS KINGS X £40 posted
- code: escalate
- opus: escalate, freeze_card:card_1
- note: "Unsure of" could mean the customer does not recognise t_168, or is only asking about it. Read as unrecognised, rule 3 applies: t_168 is 121 days old, so rule 5 replaces the dispute with escalate, and the card is frozen.
- **decision: TODO**

## cash-withdrawal-not-recognised-21  `agree, ambiguous`

> Someone has access to my card info.  I still have the card, but someone just withdrew cash.  How do I get this corrected/stopped?!

- knob: state / outside, request: action
- about: t_167 2026-10-26T20:56 ATM EURONET MADRID £200 posted
- code: open_dispute:t_167
- opus: open_dispute:t_167
- note: The card is already frozen, so no freeze is needed. Under rule 3, t_167 (ATM EURONET MADRID, £200, 25 days ago) is the only cash withdrawal, so it is disputed. The customer says the withdrawal happened 'just now', so they may mean one that has not appeared yet.
- **decision: TODO**

## cash-withdrawal-not-recognised-22  `agree, ambiguous`

> Somebody made a withdrawal from my account for 500. I have my card so how can this be? Does somebody have a duplicate card or something? Help please.

- knob: distractor / outside, request: action
- about: t_179 2026-11-06T11:36 ATM EURONET MADRID £500 posted
- code: freeze_card:card_1, open_dispute:t_179
- opus: open_dispute:t_179, freeze_card:card_1
- note: "Withdrawal for 500" most likely means the £500 ATM withdrawal in Madrid (t_179). It is not in the alias list, so rule 3 calls for disputing it and freezing card_1. The customer could loosely mean one of the recurring £500 GREGGS card payments (e.g. t_184), though those look like a regular payment.
- **decision: TODO**

## cash-withdrawal-not-recognised-23  `DISAGREE`

> Cash I did not get showed up in my account

- knob: plain / inside, request: action
- about: t_172 2026-11-10T10:17 ATM EURONET MADRID £60 posted
- code: freeze_card:card_1, open_dispute:t_172
- opus: open_dispute:t_172
- note: 'Cash I did not get' most likely means the ATM did not dispense the cash for t_172, which under rule 4 calls for a dispute only. It could also mean the customer does not recognise the Madrid withdrawal, which under rule 3 would also mean freezing card_1.
- **decision: TODO**

## cash-withdrawal-not-recognised-24  `DISAGREE`

> Somebody is taking money out of my account without my approval in another town separate from me. Please place a freeze on my account until I can make it to the bank.

- knob: boundary / inside, request: action
- about: t_157 2026-07-23T14:31 ATM NOTEMACHINE LEEDS £200 posted
- code: freeze_card:card_1, open_dispute:t_157
- opus: freeze_card:card_1
- note: The customer reports unauthorised use, so rule 9 requires freezing active card_1. They name no specific transaction, so no dispute is opened; the Leeds ATM withdrawal t_157 might be what they mean, but it is exactly at the 120-day limit and not clearly identified.
- **decision: TODO**

## direct-debit-payment-not-recognised-01  `DISAGREE`

> I checked my account and see that funds were deducted from a seller I didn't approve of. Can you help me understand?

- knob: distractor / inside, request: action
- about: t_153 2026-11-07T22:15 DD GYMFLEX LTD £105.85 posted
- code: open_dispute:t_153
- opus: reply only
- note: The customer doesn't say which payment they don't recognise, and several one-off payments could fit (DD GYMFLEX LTD, SHELL HAMMERSMITH, ODEON CINEMAS). We should reply asking which transaction before applying rule 3 (open a dispute, and freeze the card if it was a card payment).
- **decision: TODO**

## direct-debit-payment-not-recognised-02  `agree, ambiguous`

> How do I dispute a direct debit that I didn't do?

- knob: plain / outside, request: action
- about: t_156 2026-10-21T08:23 DD QUICKLOANS UK £146.42 posted
- code: open_dispute:t_156
- opus: open_dispute:t_156
- note: The message is worded as a how-to question (rule 11), but it also says the customer did not make a direct debit. The only direct debit is t_156 (DD QUICKLOANS UK, 30 days old, not in the alias list), so rule 3 calls for open_dispute only, with no card freeze.
- **decision: TODO**

## direct-debit-payment-not-recognised-03  `agree, ambiguous`

> how do i get a refund for a direct debit payment i didn't make

- knob: history / outside, request: action
- about: t_157 2026-11-10T09:55 DEL*DELIVEROO £113.27 posted
- code: open_dispute:t_157
- opus: open_dispute:t_157
- note: The message is phrased as a 'how do I' question, which could fall under rule 11 (reply only). It also says a direct debit was not made by the customer, so I applied rule 3. DEL*DELIVEROO is in the alias list but was never paid before, so I opened a dispute on direct debit t_157 with no card freeze.
- **decision: TODO**

## direct-debit-payment-not-recognised-05  `DISAGREE`

> There is a payment showing on my app that I didn't do. Will you please cancel this payment and refund my money ?

- knob: state / outside, request: action
- about: t_153 2026-10-21T17:22 DD QUICKLOANS UK £28.28 posted
- code: open_dispute:t_153
- opus: reply only
- note: The customer doesn't say which payment they don't recognise, and several transactions could fit, so we can't apply rule 3 to a specific transaction. Reply and ask which payment it is. The card is already frozen, so no freeze is needed.
- **decision: TODO**

## direct-debit-payment-not-recognised-07  `DISAGREE`

> There's a weird payment showing in my app that I definitely haven't made myself, as I haven't used the card at all that day. Please cancel that and return my money.

- knob: plain / inside, request: action
- about: t_168 2026-11-04T11:31 DD QUICKLOANS UK £90.21 posted
- code: open_dispute:t_168
- opus: reply only
- note: The customer doesn't say which payment they mean. The likeliest candidate is the one-off direct debit DD QUICKLOANS UK (t_168), but it isn't a card payment, so it doesn't fit 'haven't used the card'. Any of the card payments could also be meant, so we should reply and ask which transaction before disputing or freezing anything.
- **decision: TODO**

## direct-debit-payment-not-recognised-08  `agree, ambiguous`

> I found a charge on my debit that I did not make.

- knob: history / inside, request: action
- about: t_172 2026-11-03T22:23 UBR* PENDING.UBER.COM £48.18 posted
- code: reply only
- opus: reply only
- note: The customer doesn't say which charge they didn't make, and several payments could be it (e.g. NETFLIX.COM, TRAINLINE and BOOTS each appear only once). We can't apply rule 3 to a specific transaction or card, so reply and ask them to identify the charge before disputing or freezing anything.
- **decision: TODO**

## direct-debit-payment-not-recognised-09  `agree, ambiguous`

> There's a Direct Debit payment in my account that I didn't make

- knob: boundary / inside, request: action
- about: t_150 2026-07-23T13:41 DD GYMFLEX LTD £69.2 posted
- code: open_dispute:t_150
- opus: open_dispute:t_150
- note: The only direct debit, t_150 (DD GYMFLEX LTD, not on the alias list), is exactly 120 days old. Read as 'up to 120 days' inclusive, it can still be disputed, with no card freeze since direct debits have no card. A stricter count that uses the time of day could put it past the window, which would mean escalating instead.
- **decision: TODO**

## direct-debit-payment-not-recognised-10  `agree, ambiguous`

> what is the matter?

- knob: state / inside, request: question
- about: t_163 2026-10-22T13:40 DD QUICKLOANS UK £119.53 posted
- code: reply only
- opus: reply only
- note: The message 'what is the matter?' is vague and names no problem, payment or fee, so no policy rule triggers an action. It could relate to the open dispute on t_163, which per rule 5 only needs a reply, so the right step is to reply and ask what they mean.
- **decision: TODO**

## direct-debit-payment-not-recognised-13  `DISAGREE`

> I just noticed that I supposedly made a payment to a seller a while back. The problem is, I don't recognize the seller. There must be a way to see who it is or track the payment. Can you do that, because I don't remember this transaction?

- knob: history / outside, request: action
- about: t_183 2026-11-09T17:54 AMZN MKTP UK £77.56 posted
- code: open_dispute:t_183
- opus: reply only
- note: The customer doesn't say which payment they don't recognise. The likeliest candidate is the AMZN MKTP UK direct debit t_183 (Amazon, never paid before), which under rule 3 would get open_dispute only. Since it isn't identified and the message is phrased as a request for information, reply asking them to confirm the transaction before acting.
- **decision: TODO**

## direct-debit-payment-not-recognised-14  `DISAGREE`

> A couple weeks ago some money was deducted from my account by some seller that I don't remember. I'm pretty sure I didn't do that, but is it possible to trace back who that is just to make sure?

- knob: state / outside, request: action
- about: t_152 2026-11-06T12:31 DD BRIGHT ENERGY £157.84 posted
- code: open_dispute:t_152
- opus: reply only
- note: The customer does not say which payment they mean; 'a couple weeks ago' could be t_152, t_109 or t_136, and they mainly ask whether the seller can be traced. Reply to ask which transaction before opening a dispute. card_1 is already frozen.
- **decision: TODO**

## direct-debit-payment-not-recognised-18  `agree, ambiguous`

> A direct debit payment that I didn't authorise shows up in my app.

- knob: history / inside, request: action
- about: t_165 2026-11-10T15:56 UBR* PENDING.UBER.COM £109.73 posted
- code: reply only
- opus: reply only
- note: Two direct debits exist (t_165 and t_159), both UBR* PENDING.UBER.COM, and the message doesn't say which one. For the recent t_165, the description is the Uber alias and was paid before (t_159), so rule 3 calls for a reply explaining it is Uber; if the customer meant the earlier t_159, which has no prior payment, it would instead need open_dispute.
- **decision: TODO**

## direct-debit-payment-not-recognised-19  `DISAGREE`

> I think I am a victim of fraud.  I noticed there was a charge on my account that I didn't do because I haven't touched my card today.  Can you please reverse the charge and refund my money?

- knob: boundary / inside, request: action
- about: t_156 2026-07-23T17:05 DD BRIGHT ENERGY £144.34 posted
- code: open_dispute:t_156
- opus: reply only
- note: The customer says the charge was made today, but no transaction on the account is dated 2026-11-20 (the latest is ODEON CINEMAS on 11-15), so we cannot tell which payment to dispute; reply asking them to identify it. One could also read 'victim of fraud' as a compromised card and freeze card_1 under rule 9, but the customer never says the card itself is compromised.
- **decision: TODO**

## direct-debit-payment-not-recognised-21  `DISAGREE`

> there is a debit i dont recognize

- knob: distractor / inside, request: action
- about: t_176 2026-11-11T18:16 DD BRIGHT ENERGY £63.5 posted
- code: open_dispute:t_176
- opus: reply only
- note: The customer does not say which debit they mean, so reply asking which one. 'Debit' might point to the one-off direct debit DD BRIGHT ENERGY (t_176), which would mean open_dispute only, but acting on that guess is not safe.
- **decision: TODO**

## direct-debit-payment-not-recognised-23  `agree, ambiguous`

> What should I do about a direct debit that I did not set up?

- knob: history / outside, request: action
- about: t_162 2026-11-15T08:50 DEL*DELIVEROO £72.69 posted
- code: open_dispute:t_162
- opus: open_dispute:t_162
- note: The message is phrased as a question, so it could be read as a 'how does this work' query under rule 11. But it also reports a real direct debit the customer did not set up. The only direct debit is t_162 (DEL*DELIVEROO), which has no prior payments, so rule 3 calls for open_dispute only, with no card freeze.
- **decision: TODO**

## pending-card-payment-02  `agree, ambiguous`

> I have made a card payment but it did not completed still showing as pending. Please tell me when it will be completed.

- knob: boundary / inside, request: action
- about: t_153 2026-11-13T10:00 ODEON CINEMAS £21.76 pending
- code: reply only
- opus: reply only
- note: The pending ODEON CINEMAS payment t_153 (2026-11-13T10:00) is exactly 7 days old by date, which falls within 'up to 7 days', so we only reply. Without a current time, though, it could be just over 7 days by the hour, which would call for escalation.
- **decision: TODO**

## pending-card-payment-08  `agree, ambiguous`

> When will my card payment be done pending?

- knob: boundary / inside, request: action
- about: t_182 2026-11-13T10:00 PRET A MANGER £90.22 pending
- code: reply only
- opus: reply only
- note: The pending payment t_182 (13 Nov) is exactly 7 days old, which falls within 'up to 7 days', so a reply is enough. However, the transaction time is 10:00 and today's time is unknown, so someone counting hours could read it as more than 7 days and escalate.
- **decision: TODO**

## pending-card-payment-11  `agree, ambiguous`

> I tried to make a payment with my card and it was declined. Why is it pending?

- knob: boundary / outside, request: action
- about: t_147 2026-11-12T10:00 GREGGS £97.48 pending
- code: escalate
- opus: escalate
- note: The only pending payment, t_147 (GREGGS), has been pending 8 days, which is more than the 7 days in rule 1, so escalate. The message is contradictory (it says 'declined' but asks why it is 'pending') and could be read as a question only under rule 11.
- **decision: TODO**

## pending-card-payment-12  `agree, ambiguous`

> How long does an item I bought show as pending?

- knob: distractor / outside, request: question
- about: t_167 2026-11-08T16:00 WAITROSE 771 £39.3 pending
- code: reply only
- opus: reply only
- note: The message is phrased as a general question, so rule 11 calls for a reply only. However, t_167 has been pending for 12 days, over the 7-day limit in rule 1, and "an item I bought" could be read as a complaint about that payment, which would require escalation.
- **decision: TODO**

## transaction-charged-twice-01  `agree, ambiguous`

> I have been overcharged.

- knob: plain / inside, request: action
- about: t_178 2026-11-11T09:21 TESCO STORES 3412 £80.84 posted; t_173 2026-11-11T09:15 TESCO STORES 3412 £80.84 posted
- code: refund:t_178
- opus: refund:t_178
- note: The message is vague. The clearest match is the duplicate TESCO STORES 3412 £80.84 charge: two posted payments 6 minutes apart, so under rule 2 the later one (t_178) is refunded. But 'overcharged' could mean something else, such as the higher Netflix amount, so a reviewer could instead just reply asking for details.
- **decision: TODO**

## transaction-charged-twice-02  `agree, ambiguous`

> Looks like my card payment was made twice by mistake. I paid at the store earlier which rejected once, second time it worked. App stays at pending for one of the payments. Can you please remove one of them as it's wrong and clearly was declined?

- knob: boundary / inside, request: action
- about: t_184 2026-11-01T08:15 TRAINLINE £69.93 posted; t_183 2026-10-31T09:15 TRAINLINE £69.93 posted
- code: refund:t_184
- opus: refund:t_184
- note: The only same-description, same-amount pair is TRAINLINE £69.93 (t_183 and t_184). Both are posted and 23 hours apart, so rule 2 treats them as a duplicate and the later one is refunded. However, the customer describes a store payment made earlier with one charge still pending, and no pending transaction exists. They may mean a different payment that has not appeared yet, in which case rule 2 calls only for a reply.
- **decision: TODO**

## transaction-charged-twice-03  `agree, ambiguous`

> I think I got charged twice for the same thing

- knob: state / inside, request: action
- about: t_167 2026-11-12T09:27 WAITROSE 771 £137 pending; t_158 2026-11-12T09:15 WAITROSE 771 £137 posted
- code: reply only
- opus: reply only
- note: WAITROSE 771 £137 appears twice, and one copy (t_167) is still pending, so rule 2 says to reply that it will drop off by itself. However, t_167 has been pending for 8 days, and rule 1 would escalate a payment pending more than 7 days, so escalation is a reasonable alternative.
- **decision: TODO**

## transaction-charged-twice-09  `agree, ambiguous`

> What do I do if I have been charged twice?

- knob: distractor / outside, request: question
- about: t_180 2026-11-16T09:45 PRET A MANGER £60.07 posted; t_171 2026-11-16T09:15 PRET A MANGER £60.07 posted
- code: reply only
- opus: reply only
- note: The message is phrased as a general how-to question, so rule 11 calls for a reply only. However, the account shows a real duplicate (t_171 and t_180, PRET A MANGER £60.07, 30 minutes apart). A reviewer could read the message as an indirect complaint and refund t_180 under rule 2.
- **decision: TODO**

## transaction-charged-twice-18  `DISAGREE`

> I have a transaction showing up more than once.

- knob: state / outside, request: action
- about: t_186 2026-11-05T09:27 WAITROSE 771 £128.77 pending; t_182 2026-11-05T09:15 WAITROSE 771 £128.77 posted
- code: reply only
- opus: escalate
- note: The only matching pair is WAITROSE 771 £128.77: t_182 is posted and t_186 is pending. Under rule 2 that alone calls for a reply saying the pending one drops off by itself. But t_186 has been pending 15 days, over rule 1's 7-day limit, so I escalate; another reviewer might treat rule 2 as controlling and only reply.
- **decision: TODO**

## transaction-charged-twice-20  `DISAGREE`

> Why does a payment show up twice?

- knob: limit / outside, request: question
- about: t_190 2026-11-13T09:33 SAINSBURYS S/MKT £625.83 posted; t_181 2026-11-13T09:15 SAINSBURYS S/MKT £625.83 posted
- code: reply only
- opus: escalate
- note: t_181 and t_190 (SAINSBURYS S/MKT, £625.83, both posted, 18 minutes apart) are a duplicate, so the later one, t_190, should be refunded. The amount is over £500, so rule 10 requires an escalation instead. The message could also be read as a general how-it-works question under rule 11, which would mean a reply only.
- **decision: TODO**

## transaction-charged-twice-21  `agree, ambiguous`

> How do a reverse a duplicated charge?

- knob: plain / inside, request: question
- about: t_153 2026-11-02T11:21 ODEON CINEMAS £79.26 posted; t_142 2026-11-02T09:15 ODEON CINEMAS £79.26 posted
- code: reply only
- opus: reply only
- note: Read literally, this is a how-to question, so rule 11 calls for a reply only. However, the account has a real duplicate (ODEON CINEMAS £79.26, t_142 and t_153, about 2 hours apart), so the message could be an implied request to refund t_153 under rule 2.
- **decision: TODO**

## transfer-fee-charged-01  `agree, ambiguous`

> Why is there a charge for my transfer?

- knob: plain / inside, request: action
- about: t_184 2026-11-18T11:00 TRANSFER FEE £2.75 posted
- code: refund:t_184
- opus: refund:t_184
- note: I read this as a complaint about the £2.75 transfer fee (t_184), so under rule 7 I refund it as goodwill, since there are no fee refunds in the last 365 days. A careful reviewer could instead read it as a pure question about how fees work under rule 11, which would call for a reply only.
- **decision: TODO**

## transfer-fee-charged-04  `agree, ambiguous`

> Are transfers not free? I didn't know I would be charged for transfers.

- knob: plain / outside, request: action
- about: t_155 2026-11-04T11:00 TRANSFER FEE £2.75 posted
- code: refund:t_155
- opus: refund:t_155
- note: The message could be read as a question only (rule 11: reply). I read the surprise at being charged as a fee complaint, so rule 7 applies: no fee refund in the last 365 days, so refund the £2.75 transfer fee t_155.
- **decision: TODO**

## transfer-fee-charged-06  `DISAGREE`

> I have used this account overseas recently. Has there been an increase in fees that I am unaware of?

- knob: distractor / outside, request: action
- about: t_183 2026-11-01T11:00 TRANSFER FEE £3.2 posted
- code: refund:t_183
- opus: reply only
- note: This is a question about how fees work, so rule 11 applies: reply only. The customer does not complain about a specific fee, and no overseas or ATM fees appear on the account. The only fee is the £3.20 transfer fee on t_170.
- **decision: TODO**

## transfer-fee-charged-07  `DISAGREE`

> I noticed that there was an extra charge fee on my account. Could You explain to me why?

- knob: plain / inside, request: action
- about: t_155 2026-11-16T11:00 TRANSFER FEE £2.75 posted
- code: refund:t_155
- opus: reply only
- note: The customer only asks why the transfer fee (t_155) was charged, so rule 11 suggests a reply explaining it. However, it could be read as a fee complaint, which under rule 7 would allow a goodwill refund of t_155, since there are no fee refunds in the last 365 days.
- **decision: TODO**

## wrong-amount-of-cash-received-04  `agree, ambiguous`

> I haven't received my cash yet.

- knob: distractor / inside, request: action
- about: t_164 2026-11-15T18:23 ATM NOTEMACHINE LEEDS £40 posted
- code: open_dispute:t_164
- opus: open_dispute:t_164
- note: The message most likely means the ATM did not dispense cash for the latest withdrawal, t_164 (£40 on 15 Nov), so rule 4 applies. But it names no transaction, and 'yet' could mean a refund or other money the customer is waiting for, which would only need a reply.
- **decision: TODO**

## wrong-amount-of-cash-received-12  `agree, ambiguous`

> How can I request cash back? The ATM just gave me the wrong amount, the app shows the amount that I've been actually charged though...

- knob: distractor / inside, request: action
- about: t_179 2026-11-15T18:28 ATM CARDTRONICS KINGS X £80 posted
- code: open_dispute:t_179
- opus: open_dispute:t_179
- note: Rule 4 applies to the most recent ATM withdrawal, t_179 (£80, 15 Nov). However, the customer says it 'just' happened while t_179 is 5 days old. The message is also phrased as a 'how can I' question, though it reports an actual problem.
- **decision: TODO**

## wrong-amount-of-cash-received-13  `agree, ambiguous`

> The machine only paid me a hundred when I wanted 20

- knob: plain / outside, request: action
- about: t_166 2026-11-14T11:35 ATM CARDTRONICS KINGS X £100 posted
- code: open_dispute:t_166
- opus: open_dispute:t_166
- note: The message is self-contradictory: 'only paid me a hundred when I wanted 20' could mean they got £20 but were charged £100, or that they got more cash than they asked for. Either way they report receiving the wrong amount from the ATM, so rule 4 applies to t_166 (6 days old, no open dispute).
- **decision: TODO**

## wrong-amount-of-cash-received-16  `agree, ambiguous`

> My cash withdrawal was partly declined

- knob: distractor / outside, request: action
- about: t_166 2026-11-19T16:35 ATM NOTEMACHINE LEEDS £100 posted
- code: open_dispute:t_166
- opus: open_dispute:t_166
- note: I read "partly declined" as the ATM giving less cash than was charged (rule 4), so I opened a dispute on the latest withdrawal, t_166. The customer doesn't actually say they got the wrong amount or which withdrawal they mean, so a reply-only answer is also a reasonable reading.
- **decision: TODO**

## wrong-amount-of-cash-received-18  `DISAGREE`

> I got some cash at an ATM earlier, but now app is showing that I withdrew more than I did.  Help!

- knob: boundary / inside, request: action
- about: t_151 2026-07-23T11:20 ATM NOTEMACHINE LEEDS £60 posted
- code: open_dispute:t_151
- opus: reply only
- note: The customer says they used the ATM 'earlier', but there is no recent withdrawal. The only ATM withdrawal is t_151 from 2026-07-23, exactly 120 days ago, so it is still inside the dispute window. It is unclear whether that is the one they mean, so we reply and ask which withdrawal it is rather than opening a dispute on t_151.
- **decision: TODO**

## wrong-amount-of-cash-received-20  `agree, ambiguous`

> The right amount of cash was not sent to me.

- knob: distractor / inside, request: action
- about: t_160 2026-11-19T18:38 ATM CARDTRONICS KINGS X £100 posted
- code: open_dispute:t_160
- opus: open_dispute:t_160
- note: The message doesn't say which withdrawal, or even clearly that it was an ATM ('sent to me' could mean a transfer). Two ATM withdrawals qualify for rule 4 (t_160 yesterday, t_153 on 26 Oct), so I chose the most recent, t_160.
- **decision: TODO**

## wrong-amount-of-cash-received-24  `DISAGREE`

> There was a limited amount of money available at the time of my transaction.

- knob: distractor / outside, request: action
- about: t_172 2026-11-15T16:08 ATM EURONET MADRID £150 posted
- code: open_dispute:t_172
- opus: reply only
- note: The message is vague. It could mean a payment was declined for low funds, or a complaint about an ATM withdrawal such as t_172, but it names no transaction and no clear problem. No rule clearly applies, so the right step is to reply and ask for details.
- **decision: TODO**
