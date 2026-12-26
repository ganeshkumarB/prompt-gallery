---
title: Critique a screen in order
category: Design review
tool: Claude
model: Claude Sonnet 5.6
tested: 2026-12-27
result:
result_alt:
when: A screen feels wrong and the feedback keeps landing on colours.
tip: Say who opens the screen and why. A review without a goal turns into taste.
blanks:
  screen: a described Team members settings page, with 9 tabs and 48 people
---

## Prompt

Review this screen the way a senior designer runs a critique: goal, flow, hierarchy, component, pixel, in that order. For each layer, say what you see, what it costs the user, and ask one question. Do not start with spacing or colour. If the goal is unclear, stop there and tell me what you would need to know.

The screen, described: [screen]

## Result

**Goal is clear enough to proceed:** an admin comes mainly to invite someone or change a role. I'm treating billing, security checks and cleanup as secondary.

## 1. Goal
**See:** The page serves at least four jobs: managing access, explaining billing, auditing security (two-step, last active) and cleaning up unused seats. Nothing on it says which comes first.

**Cost:** The admin with a routine task has to sort through material meant for occasional ones.

**Question:** Do invites and role changes really dominate the usage data, or is there a periodic seat or security review that matters as much?

## 2. Flow
**See:** To change a role, the admin has to find one person among 48, with search placed *after* the table. The change then saves immediately. To invite, they pass the tabs and help text, then pick one of three identical buttons.

**Cost:** The role flow is slow to start and too fast to finish. They scroll to find search or scan by eye, and one wrong selection can silently grant or remove access. They may not notice until someone is locked out or has seen something they shouldn't.

**Question:** What happens today if an admin picks the wrong role, or demotes themselves? Can they tell, and can they get back?

## 3. Hierarchy
**See:** The title says "Settings", and the location depends on spotting the fifth of nine tabs. Four lines of billing help sit above the work. "Export", "Invite people" and "Remove inactive" carry equal weight.

**Cost:** The most common action doesn't stand out, and a bulk destructive one looks just as inviting and may sit right beside it. The help text pushes the table down on every visit, including the hundredth.

**Question:** When does an admin need the seat and billing explanation: every visit, or only when an invite will change the bill?

My proposal: title the page "Members", make "Invite people" the only primary button, move search above the table, and move "Export" and "Remove inactive" into a secondary menu. Show seat cost inside the invite step.

## 4. Component
**See:** The role dropdown behaves like a harmless preference but changes permissions. "Remove inactive" doesn't say who counts as inactive or how many people it affects.

**Cost:** The admin can't predict the consequence before acting.

**Question:** Which changes are reversible?

For ordinary role changes, I'd show an inline "Saved" with Undo rather than confirm every one. Confirm only when granting or removing admin rights, or changing your own role. "Remove inactive" should open a review list with the count, names, last-active dates and the threshold used.

## 5. Pixel
**See:** The description only tells me the help text is grey and the buttons match. I can't judge alignment, spacing, contrast or target size.

**Cost:** Unknown. The likely risks are faint help text and tightly packed row controls.

**Question:** Can you share a screenshot at the most common window width, ideally with a long name and email in the table?

## What I'd fix first
1. Protect role changes and "Remove inactive", because mistakes there affect people's access.
2. Move search above the table.
3. Make "Invite people" clearly primary.
4. Shorten or relocate the help text.

I'd leave the nine tabs for a separate review of Settings as a whole.
