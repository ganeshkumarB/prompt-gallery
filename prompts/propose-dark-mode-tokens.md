---
title: Propose dark mode tokens
category: Design systems
tool: Claude
model: Claude Sonnet 5.6
tested: 2026-12-27
result:
result_alt:
when: Your light theme is settled and dark mode is next.
tip: Give it the role of each colour, not only the hex. Then check the ratios yourself.
blanks:
  tokens: 6 light-mode colours with their roles
---

## Prompt

Here are my light-mode colour tokens:

[tokens]

Propose a dark-mode value for each that keeps the same role (background, surface, text, muted, line, accent) and the same contrast ratios against the text tokens, within ±0.3. Flag any pair that cannot reach 4.5:1 and suggest the smallest change that fixes it. Output as a two-column table: token, light, dark, contrast.

## Result

| Token | Light | Dark | Contrast (light → dark) |
|---|---|---|---|
| background | `#FFFFFF` | `#12151C` | text on it: 15.53 → 15.57<br>muted on it: 4.70 → 4.87 |
| surface | `#F6F7FA` | `#191C24` | text on it: 14.50 → 14.53<br>muted on it: **4.39 ⚠** → 4.54 |
| text | `#1D2433` | `#EAEDF3` | on background: 15.53 → 15.57<br>on surface: 14.50 → 14.53 |
| muted | `#6B7486` | `#7B8498` | on background: 4.70 → 4.87<br>on surface: **4.39 ⚠** → 4.54 |
| line | `#E2E6EE` | `#252932` | on background: 1.25 → 1.25<br>on surface: 1.17 → 1.17 |
| accent | `#2F5EE0` | `#668AEA` | on background: 5.53 → 5.56<br>on surface: 5.16 → 5.18 |

I used the four columns you listed rather than two. All dark ratios are within ±0.3 of your current light ones.

**Failing pair: muted on surface, light mode (4.39:1).** Change light `muted` from `#6B7486` to **`#6A7284`**. This gives 4.50:1 on surface and 4.82:1 on background, a barely visible shift. It only just clears the threshold, so use `#697284` (4.52:1) if you want a little margin. The dark values still match within ±0.3 after this fix.

**Also check these:**
- **Text on accent fills:** white on the light accent is fine (5.53:1), but white on the dark accent `#668AEA` is only about 3.29:1. For dark-mode buttons, use `#12151C` as the label colour (5.56:1).
- **Line:** it is very faint in both modes, which is fine for decorative dividers. If it is the only thing marking the edge of an input or control, it needs 3:1, so use a separate, stronger border token.
