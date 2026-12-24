---
title: Rewrite an error message
category: UX writing
tool: Claude
model: Claude Sonnet 5.6
tested: 2026-12-24
result:
result_alt:
when: An error in your product is vague, technical or blames the person.
tip: Paste the real error text and say what caused it. The cause is what makes the fix specific.
blanks:
  audience: first-time online shoppers
  product: a grocery delivery app
  message: Transaction declined. Error code 51.
---

## Prompt

Rewrite this error message for [audience] using [product]: “[message]”.

Say what happened, then what to do next. Use plain words and stay under 20 words. Give me 3 options and say which one you would ship.

## Result

1. "Your card was declined due to low funds. Try another card or add money."
2. "Your payment didn't go through. This card doesn't have enough money. Please try another card."
3. "Not enough money on this card, so payment failed. Choose another way to pay."

**I'd ship option 2.** It opens with what the shopper cares about (the payment didn't go through), then gives the reason and one clear next step, all in short sentences with everyday words.

This assumes code 51 has its standard card-network meaning, "insufficient funds," so check that your payment provider uses it that way. On credit cards it can also mean the credit limit has been reached. If your app serves many credit card users, "This card doesn't have enough available funds" is more accurate, though slightly less plain.
