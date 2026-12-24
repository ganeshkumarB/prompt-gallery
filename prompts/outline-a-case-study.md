---
title: Outline a case study from messy notes
category: Case studies
tool: Claude
model: Claude Sonnet 5.6
tested: 2026-12-24
result:
result_alt:
when: You have project notes but no story yet.
tip: Include what went wrong. It is usually the strongest part of the story.
blanks:
  audience: a hiring manager at a software company
  notes: 9 made-up lines of rough project notes
---

## Prompt

Turn these project notes into a case study outline for [audience].

Lead with the problem and my decision, not the process. Write MISSING wherever I have no evidence. Never invent numbers.

Notes:
[notes]

## Result

# Case study outline: Redesigning the leave request form

## 1. The problem
- The old leave request form in our HR tool had 14 fields. HR said people emailed them instead of using it.
- In conversations with 5 employees, most did not know how many days of leave they had left.
- **MISSING:** how many emails HR received, or what share of requests bypassed the form.

## 2. My decision
- I kept the form to one page, showed remaining leave days at the top, and cut it from 14 fields to 5.
- **MISSING:** which 5 fields stayed, and the rule you used to cut the rest.
- **MISSING:** before and after screenshots.

## 3. My role
- I worked on the form, in a team of 2 designers.
- Email approval by managers came later and was not my work.
- **MISSING:** what the other designer did, who else was involved (engineering, product) and the project timeline.

## 4. Why not a step-by-step wizard
- My first idea was a wizard. In testing, people hated it because it was too slow for a one-day request.
- That led me back to a single page.
- **MISSING:** how many people tested it, what you showed them, and any quotes or task times.

## 5. A tradeoff: the reason field
- I argued with HR about removing it. We kept it as optional.
- **MISSING:** why you wanted it gone, why HR wanted it, and whether people fill it in.

## 6. Outcome
- Shipped in March.
- The HR lead reported fewer emails afterwards.
- **MISSING:** email or form-usage numbers. I have only the HR lead's verbal or informal report.
- **MISSING:** evidence that the one-page version was tested before launch.

## 7. What I would do differently
- I would test on phones earlier. The date picker broke on small screens.
- **MISSING:** when you found the bug, whether it was fixed and how.

---

**Gaps to fill first** (for you, not for the case study):
1. **Outcome data.** Ask HR or engineering whether email counts or form submissions exist from before and after March. If not, keep the HR lead's comment and say you didn't get numbers.
2. **The 5 fields and screenshots.** A hiring manager will want to see the decision, not just read about it.
3. **Testing of the final design.** You have evidence against the wizard, but none yet that the one-page form worked better.
