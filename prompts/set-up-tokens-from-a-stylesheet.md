---
title: Set up tokens from a stylesheet
category: Design systems
tool: Claude
model: Claude Sonnet 5.6
tested: 2026-12-27
result:
result_alt:
when: A product exists, but its colours and sizes live only in code.
tip: Ask for the one-offs too. That list is where the real decisions are.
blanks:
  stylesheet: a made-up stylesheet with 17 rules
---

## Prompt

You are helping me set up Figma variables from an existing product. Here is the stylesheet:

[stylesheet]

Extract every colour, type size, spacing and radius value that appears more than once. Group them into collections (color, type, space, radius), propose a name for each in the form `color/ink`, `space/4`, `radius/md`, and show me the values that look like one-offs so I can decide whether to keep or merge them. Do not invent values that are not in the file.

## Result

Counts are the number of declarations using each value; `.promo`, `.btn:hover` and the other rules are all included.

## Repeated values

**`color`** (Color variables)

| Name | Value | Uses | Where |
|---|---|---|---|
| `color/ink` | `#1d2433` | 3 | body, h1, h2 text |
| `color/white` | `#ffffff` | 3 | body and card background, button text |
| `color/accent` | `#2f5ee0` | 4 | button background, link, badge text, active sidebar text |
| `color/accent-subtle` | `#eef2fd` | 2 | badge and active sidebar background |
| `color/border` | `#e2e6ee` | 2 | card and input border |

**`type`** (Number variables)

| Name | Value | Uses | Where |
|---|---|---|---|
| `type/size-sm` | 12 | 3 | card meta, small button, badge |
| `type/size-md` | 14 | 3 | body, button, input |

**`space`** (Number variables)

| Name | Value | Uses | Where |
|---|---|---|---|
| `space/8` | 8 | 3 | button, input, badge |
| `space/12` | 12 | 6 | h2, stacked cards, small button, input, alert, sidebar |
| `space/16` | 16 | 5 | h1, card, button, alert, sidebar |

**`radius`** (Number variables)

| Name | Value | Uses | Where |
|---|---|---|---|
| `radius/sm` | 6 | 4 | button, small button, input, active sidebar item |
| `radius/md` | 8 | 2 | card, alert |

## One-offs for you to decide

| Value | Where | My suggestion |
|---|---|---|
| `#2f5ee1` | input focus border | **Merge** into `color/accent`. It differs by one step in blue and looks like a typo. |
| `#264fc2` | button hover | Keep as `color/accent-hover` |
| `#6b7486` | card meta text | Keep as `color/ink-muted` |
| `#f6f7fa` | sidebar background | Keep as `color/surface-subtle` |
| `#b3261e`, `#fdf0ef` | alert text and background | Keep as `color/danger` and `color/danger-subtle` |
| `#fff7e0` | promo background | Keep as `color/promo-subtle` if the promo is staying |
| Size 18, 24 | h2, h1 | Keep as `type/size-lg` and `type/size-xl`. They're used once but are part of the type scale. |
| Line height 20, 24, 32 | body, h2, h1 | Keep as `type/line-md`, `type/line-lg`, `type/line-xl` |
| Space 2 | badge vertical padding | Keep as `space/2` |
| Space 4 | small button vertical padding | Keep as `space/4` |
| Space 18 | promo padding | Consider merging into `space/16` |
| Radius 10 | promo | Consider merging into `radius/md` (8) |
| Radius 99 | badge | Keep as `radius/full` (pill shape) |

Merging the promo values would visibly change it by 2px, so check that it isn't deliberately different.

## Outside your four groups
- **Font family:** `Inter` appears once. It could be a String variable, `type/family`.
- **Border width:** 1px appears twice (card, input). Add `border/width` only if you want to control it.
- **Sidebar width:** 232px is a layout size, so I left it out of `space`.

`color/white` is named for its value because it serves as both a background and button text. If you plan to add dark mode, split it into `color/surface` and `color/on-accent`, both `#ffffff` for now.
