---
title: Plan auto layout for a card
category: Figma with AI
tool: Claude
model: Claude Sonnet 5.6
tested: 2026-12-24
result:
result_alt:
when: A component keeps breaking when the content changes.
tip: Give the longest real content you have, not placeholder text.
blanks:
  component: job listing card
  longest content: the job title “Senior Product Designer, Accessibility and Design Systems (12-month contract)”
---

## Prompt

I am building a [component] in Figma. Give me the auto layout structure as a nested list: frame name, direction, padding, gap, and how each child resizes.

It must survive [longest content] and a 320px wide screen.

## Result

Sizes below are **width × height**. The title gets its own full-width row, so the logo and bookmark never squeeze it.

- **Screen** (320px wide)
  - Direction: vertical · Padding: 16 · Gap: 12
  - **JobCard**: Fill × Hug, max width 600
    - Direction: vertical · Padding: 16 · Gap: 12
    - **Header**: Fill × Hug
      - Direction: horizontal · Padding: 0 · Gap: 12 · Align: top
      - **Logo**: Fixed 48 × Fixed 48
      - **CompanyBlock**: Fill × Hug
        - Direction: vertical · Padding: 0 · Gap: 4
        - **CompanyName** (text): Fill × Hug
        - **Location** (text): Fill × Hug
      - **BookmarkButton**: Fixed 44 × Fixed 44
        - Direction: horizontal · Padding: 10 · Gap: 0 · Align: center
        - **Icon**: Fixed 24 × Fixed 24
    - **JobTitle** (text, 18/24): Fill × Hug
    - **TagRow**: Fill × Hug
      - Direction: horizontal, **Wrap on** · Padding: 0 · Gap: 8 horizontal, 8 vertical
      - **Tag** (repeat): Hug × Hug, max width 256
        - Direction: horizontal · Padding: 4 vertical, 8 horizontal · Gap: 0
        - **TagLabel** (text): Hug × Hug. For a label too long for one line, switch this to Fill.
    - **Footer**: Fill × Hug
      - Direction: vertical · Padding: 0 · Gap: 12
      - **SalaryBlock**: Fill × Hug
        - Direction: vertical · Padding: 0 · Gap: 4
        - **Salary** (text): Fill × Hug
        - **PostedDate** (text): Fill × Hug
      - **ApplyButton**: Fill × Hug, min height 44
        - Direction: horizontal · Padding: 12 vertical, 16 horizontal · Gap: 8 · Align: center
        - **ButtonLabel** (text): Hug × Hug

**Width check at 320px**

| Area | Width |
|---|---|
| Card (320 − 32 screen padding) | 288 |
| Card content (288 − 32 card padding) | 256 |
| CompanyBlock (256 − 48 − 44 − 24 gaps) | 140 |

At 18px, your title should wrap to about 3–4 lines in 256px, depending on the font.

**Settings that commonly break this**

- Set every Fill text layer to **Auto height**, with truncation off. Truncating would hide "(12-month contract)", which matters to applicants.
- Don't give the card or any row a fixed height.
- If you add a card stroke, check whether it's included in layout, since that takes a little off the 256px.

To test it, paste in the full title, set Screen to 320, and also try a long company name and salary range.
