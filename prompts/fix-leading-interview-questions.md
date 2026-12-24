---
title: Fix leading interview questions
category: Research and personas
tool: Claude
model: Claude Sonnet 5.6
tested: 2026-12-24
result:
result_alt:
when: You have a question list and an interview coming up.
tip: Add what you need to decide after the interviews, so it can cut questions that do not help.
blanks:
  topic: how people plan a weekly food shop
  questions: 1. How frustrating is it to plan your meals? 2. Would you use an app that writes your shopping list? 3. Do you check your cupboards and compare prices before you shop? 4. Tell me about your last food shop. 5. How much would you pay for a meal planner?
---

## Prompt

Check these interview questions about [topic].

Point out any that lead the person, ask two things at once, or ask them to predict the future. Rewrite each around something they did recently.

Questions:
[questions]

## Result

| # | Question | Problem | Rewrite |
|---|---|---|---|
| 1 | How frustrating is it to plan your meals? | **Leading:** it assumes planning is frustrating. It also assumes they plan. | "Think back to before your last food shop. How did you decide what you'd eat, if you decided at all?" |
| 2 | Would you use an app that writes your shopping list? | **Future prediction:** people often say yes to be polite or because it sounds useful. | "For your last shop, did you have a list? How did it get made?" |
| 3 | Do you check your cupboards and compare prices before you shop? | **Two things at once:** someone may do one and not the other. It can also nudge a "yes", since both sound like sensible habits. | 3a. "Before your last shop, what did you check at home, if anything?"<br>3b. "On that shop, was there a point where price affected what you bought? What happened?" |
| 4 | Tell me about your last food shop. | **None of the three.** It's open and about something recent. | Keep it. |
| 5 | How much would you pay for a meal planner? | **Future prediction:** a guessed price is weak evidence. It also assumes they'd pay at all. | "Have you used anything to help plan meals recently, such as an app, book or recipe box? What did it cost you, if anything?" |

**Suggested order:** 4, 1, 2, 3a, 3b, 5. Starting with the open question lets people describe the shop in their own words before you introduce lists, prices or planners. Skip anything they've already covered.

**Useful follow-ups:** "What happened next?" and "Was there anything that didn't go as you expected?" These let frustrations come up without you suggesting them.

**Timing:** if you're interviewing around now (late December), the last shop may have been a holiday one. You could ask for "your last ordinary weekly shop", or wait until January.
