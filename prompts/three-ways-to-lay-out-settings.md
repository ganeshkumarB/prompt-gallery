---
title: Three ways to lay out settings
category: UI ideas
tool: Claude
model: Claude Sonnet 5.6
tested: 2026-12-24
result:
result_alt:
when: You are about to draw the first layout that comes to mind.
tip: Say how many settings there are today and how many you expect in a year.
blanks:
  product: a staff scheduling tool with 40 settings today and about 90 expected next year
  audience: shift managers in small clinics
---

## Prompt

Suggest 3 clearly different layouts for the settings page of [product], used by [audience].

For each one: describe the structure, what it makes easy, what it makes harder, and when it stops working as settings grow.

## Result

I've assumed managers visit settings occasionally, often between interruptions, usually to change one specific thing. The growth limits below are design judgments, not tested thresholds.

## 1. One long page with a sticky index

```
[ Search settings ]
Shifts      | SHIFTS
Time off    |   Default length      [8h]
Swaps       |   Minimum rest        [11h]
Alerts      | TIME OFF
Staff       |   Notice required     [14 days]
```

**Structure:** All settings are on one scrolling page under 5–7 headings. A side index jumps between them, and rarely used options are collapsed within each section.

- **Makes easy:** Browsing, browser find, reviewing the whole configuration during setup, and seeing neighbouring rules together.
- **Makes harder:** Finding one item without knowing its name, keeping your place after an interruption, and handling permissions or saving clearly across a long form.
- **Stops working:** It should be comfortable at 40. I'd expect strain around 60, and at 90 it becomes a very long scroll where collapsed items are easy to miss.

## 2. Category sidebar with separate pages

```
Scheduling rules | SHIFT SWAPS
  Shifts         |   Who approves        [Manager]
  Swaps        ◄ |   Same role only      [On]
  Overtime       |   Cutoff before shift [24h]
Time off         |
Notifications    |              [Save changes]
Clinic & staff   |
```

**Structure:** A two-level sidebar leads to short pages of about 5–12 settings, each saved separately.

- **Makes easy:** Focusing on one topic, learning where things live, linking to a page from elsewhere, and hiding pages by role.
- **Makes harder:** Comparing rules across topics, and guessing where cross-cutting items belong. For example, is "notify me about swap requests" under Swaps or Notifications?
- **Stops working:** It handles 90 well, at roughly 10–14 pages. Strain starts when the sidebar needs a third level or a "General" or "Advanced" page becomes a dumping ground, perhaps around 150.

## 3. Search and task hub

```
[ What do you want to change? ______________ ]

Common tasks:  Change who approves swaps
               Set holiday notice period
               Stop late-night text alerts

Recently changed:  Minimum rest, 10h → 11h (Priya, Tue)

Browse all settings →
```

**Structure:** The landing page offers search, common tasks and recent changes. A result opens a small focused panel containing that setting and closely related ones.

- **Makes easy:** Making a known change quickly, finding things by everyday words ("holiday" finds "leave"), and checking what a colleague changed.
- **Makes harder:** Discovering options you didn't know existed and auditing the whole setup. It also needs ongoing work on synonyms and task lists.
- **Stops working:** Search can scale to hundreds, but the curated task list stays useful only while it's short. It fails earlier if search misses the words managers use, or if "Browse all" is poorly organised.

## My recommendation

**Use layout 2 and add the search box from layout 3.** It accommodates 90 settings without depending on managers knowing what to type. Build it now, while moving things around affects only 40.

Two things could matter more than the layout:

- **Scope:** If settings can differ by clinic, team or person, show which level is being edited and whether a value is inherited.
- **Ownership:** If many of the 90 are admin-only, managers may see far fewer, which would make layout 1 more viable.

To test the categories, give a few shift managers 10 real changes to make and see where they look first.
