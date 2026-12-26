---
title: Turn research notes into an outline
category: Case studies
tool: Claude
model: Claude Sonnet 5.6
tested: 2026-12-27
result:
result_alt:
when: The project is done and the notes are still a list.
tip: Leave the gaps in. A marker shows you what to ask before you publish.
blanks:
  notes: 10 made-up lines about a meeting room tool
---

## Prompt

Here are my notes on a project:

[notes]

Draft a case-study outline with six sections: the problem as the user felt it, what we tried first, the design decisions (three, each with the trade-off), what shipped, what changed for users, and what I would do differently. Keep my numbers exactly as written; where I have no number, leave a marker rather than inventing one.

## Result

# Case study outline: Meeting room booking tool

## 1. The problem as the user felt it
- A booking tool for meeting rooms, in an office of about 400 people
- People walked over to check a room even when the tool said it was free
- 6 interviews: 5 of 6 said they did not trust the status
- [NEEDED: a quote from an interview]

## 2. What we tried first
- A bigger calendar view
- Nobody used it differently, because the status was still wrong
- What we found out: rooms stayed booked when the meeting was cancelled in email
- [NEEDED: how you found this out]

## 3. Design decisions

**Decision 1: Ask the organiser to confirm 10 minutes before, and release the room if there is no answer**
- Why: cancelled meetings were leaving rooms booked
- Trade-off: some people found the message annoying
- [NEEDED: how many found it annoying]

**Decision 2: Show "checked in" and "booked, not checked in" as two different states instead of just "busy"**
- Why: [NEEDED: your reasoning, such as how it relates to the distrust of the status]
- Trade-off: [NEEDED: your notes don't give one]

**Decision 3: Put the nearest free room first instead of listing rooms alphabetically**
- Why: [NEEDED: the reason for ordering by distance]
- Trade-off: people lost the familiar order

## 4. What shipped
- Released to one floor first, then all 4 floors
- [NEEDED: confirm that all three decisions shipped, and whether anything changed after the first floor]
- [NEEDED: rollout dates]

## 5. What changed for users
- Facilities said there were fewer complaints (no count available)
- [NEEDED: complaint numbers before and after, if facilities can supply them]
- [NEEDED: any evidence on whether people still walk over to check rooms]

## 6. What I would do differently
- Talk to facilities much earlier
- [NEEDED: what an earlier conversation would have changed]

---

**Most worth filling in:** section 5. The problem you open with is people walking over to check rooms, but the only result is fewer complaints, which doesn't show that the walking stopped. If you have no data on that, a few follow-up conversations could help. Until then, I would not claim that trust in the status was restored.
