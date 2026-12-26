---
title: Audit a generated component
category: Design systems
tool: Claude
model: Claude Sonnet 5.6
tested: 2026-12-27
result:
result_alt:
when: AI made a component and you want to know if it follows the system.
tip: Include the list of tokens. Without it, a wrong token looks right.
blanks:
  component: the CSS of a made-up toast with planted mistakes
  tokens: 13 token names with some values
---

## Prompt

Here is a component you generated:

[component]

The tokens that exist: [tokens]

Check it against the design system: every colour, radius, space and type value must be a variable. List anything hard-coded, anything bound to the wrong token (for example a surface colour used as text), and any spacing that is not on the 4-point scale. Fix only what you listed and show me a before/after table.

## Result

I found six violations: four hard-coded values and two wrong tokens.

| # | Selector and property | Problem | Before | After | Visual change |
|---|---|---|---|---|---|
| 1 | `.toast` `gap` | Hard-coded, off the 4-point scale | `10px` | `var(--space-2)` | 10px → 8px |
| 2 | `.toast` `border-radius` | Hard-coded | `8px` | `var(--radius-md)` | None |
| 3 | `.toast__icon` `color` | Hard-coded | `#1f9d61` | `var(--color-success)` | Depends on the token's value |
| 4 | `.toast__title` `color` | Wrong token: surface colour used as text | `var(--color-surface-strong)` | `var(--color-text)` | Title takes the normal text colour |
| 5 | `.toast__text` `font-size` | Hard-coded, no matching token | `13px` | `var(--type-small)` | 13px → 12px |
| 6 | `.toast__text` `margin-top` | Hard-coded, off the 4-point scale | `3px` | `var(--space-1)` | 3px → 4px |
| 7 | `.toast__close` `color` | Wrong token: line colour used for the icon or text | `var(--color-line)` | `var(--color-muted)` | Close button takes the muted colour |

That makes **seven violations, not six**: four hard-coded colour, radius or type values and spacings (rows 2, 3, 5 and 6), one more hard-coded spacing (row 1), and two wrong tokens (rows 4 and 7).

```css
.toast { display: flex; gap: var(--space-2); align-items: center; padding: var(--space-3) var(--space-4); background: var(--color-surface); border: 1px solid var(--color-line); border-radius: var(--radius-md); color: var(--color-text); }
.toast__icon { width: 20px; height: 20px; color: var(--color-success); }
.toast__title { font-size: var(--type-body); color: var(--color-text); }
.toast__text { font-size: var(--type-small); color: var(--color-muted); margin-top: var(--space-1); }
.toast__close { margin-left: auto; padding: var(--space-1); border-radius: var(--radius-sm); color: var(--color-muted); }
```

**Choices to confirm**
- **Gap:** 10px sits halfway between `--space-2` (8px) and `--space-3` (12px). I chose the tighter one.
- **Body text:** 13px sits halfway between the two type tokens. I chose `--type-small` to keep it subordinate to the 14px title. Use `--type-body` if 12px is too small to read comfortably.
- **Success colour:** you didn't give the value of `--color-success`, so I can't confirm it matches `#1f9d61`.

**Left unchanged:** the `1px` border width and `20px` icon size aren't colour, radius, spacing or type values, and there are no tokens listed for them. `margin-left: auto` is a layout keyword.
