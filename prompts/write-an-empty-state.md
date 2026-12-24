---
title: Write an empty state that helps
category: UX writing
tool: Claude
model: Claude Sonnet 5.6
tested: 2026-12-24
result:
result_alt:
when: A screen has nothing to show yet and only says “No data”.
tip: Say why it is empty. New, cleared and filtered screens need different words.
blanks:
  screen: the saved reports list
  product: an analytics tool for small shops
  situation: not saved any reports yet
---

## Prompt

Write the empty state for [screen] in [product]. The person has [situation].

Give a headline under 6 words, one helpful sentence, and a button label that says exactly what happens. No jokes.

## Result

**Headline:** No saved reports yet

**Sentence:** Save a report to find it here and reopen it without setting up your filters and date range again.

**Button:** Create a new report
