---
title: Name a colour scale
category: Design systems
tool: Claude
model: Claude Sonnet 5.6
tested: 2026-12-24
result:
result_alt:
when: Your file is full of hex values and nobody agrees on names.
tip: List where each colour is used today. Without that, the names are guesses.
blanks:
  product: a hotel booking app
  hex values: #1A56DB main buttons, #1B57DC links, #1E429F button hover, #111827 headings, #374151 body text, #6B7280 hints, #6C7281 placeholder text, #F9FAFB page background, #E5E7EB borders, #C81E1E error text, #FDF2F2 error background, #046C4E booking confirmed text
---

## Prompt

Here are the colours in [product]:
[hex values]

Group them into scales, then propose token names based on purpose, not appearance. Show each as a table: token, hex, where to use it. Flag near-duplicates to merge.

## Result

Your 12 colours reduce to **10 values** in four scales, after merging two near-duplicate pairs.

## Merge these

| Keep | Drop | Difference (RGB) | Notes |
|---|---|---|---|
| `#1A56DB` (buttons) | `#1B57DC` (links) | 1, 1, 1 | Not visibly different. Buttons and links keep separate tokens that point to one value. |
| `#6B7280` (hints) | `#6C7281` (placeholder) | 1, 0, 1 | Not visibly different. Use one value and one token. |

## Base scales

The step numbers follow the Tailwind/Flowbite convention. Components shouldn't use these directly.

### Blue
| Token | Hex | Where to use it |
|---|---|---|
| `blue-700` | `#1A56DB` | Primary actions and links |
| `blue-800` | `#1E429F` | Hover state |

### Gray
| Token | Hex | Where to use it |
|---|---|---|
| `gray-50` | `#F9FAFB` | Page background |
| `gray-200` | `#E5E7EB` | Borders |
| `gray-500` | `#6B7280` | Secondary text |
| `gray-700` | `#374151` | Body text |
| `gray-900` | `#111827` | Headings |

### Red
| Token | Hex | Where to use it |
|---|---|---|
| `red-50` | `#FDF2F2` | Error surface |
| `red-700` | `#C81E1E` | Error text |

### Green
| Token | Hex | Where to use it |
|---|---|---|
| `green-700` | `#046C4E` | Success text |

## Purpose tokens

### Actions
| Token | Hex | Where to use it |
|---|---|---|
| `color-action-primary` | `#1A56DB` | Main button fill, such as "Book now" |
| `color-action-primary-hover` | `#1E429F` | Main button on hover |
| `color-link` | `#1A56DB` | Text links |

### Text
| Token | Hex | Where to use it |
|---|---|---|
| `color-text-heading` | `#111827` | Hotel names, page and section titles |
| `color-text-body` | `#374151` | Descriptions, booking details |
| `color-text-subtle` | `#6B7280` | Hints and placeholders |

### Surfaces and borders
| Token | Hex | Where to use it |
|---|---|---|
| `color-surface-page` | `#F9FAFB` | Page background |
| `color-border-default` | `#E5E7EB` | Card edges, dividers |

### Status
| Token | Hex | Where to use it |
|---|---|---|
| `color-status-error-text` | `#C81E1E` | Validation and payment error messages |
| `color-status-error-surface` | `#FDF2F2` | Background behind error messages |
| `color-status-success-text` | `#046C4E` | "Booking confirmed" |

## Gaps to check

- **Input borders:** `#E5E7EB` is very faint on white or `#F9FAFB`. It's fine for dividers, but if it's the only thing marking the edge of a form field, it falls short of the 3:1 contrast WCAG asks for. Add a darker `color-border-input` for that case.
- **Missing states:** your list has no focus, disabled or link-hover colours. It also has no success background to match the error one.
