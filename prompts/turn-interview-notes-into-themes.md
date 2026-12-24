---
title: Turn interview notes into themes
category: Research and personas
tool: Claude
model: Claude Sonnet 5.6
tested: 2026-12-24
result:
result_alt:
when: You have raw notes from a few interviews and need a first grouping.
tip: Remove names and personal details before you paste. Then check every quote against your notes.
blanks:
  topic: booking a doctor’s appointment online
  notes: 12 made-up notes from 6 people
---

## Prompt

Group these interview notes about [topic] into themes.

Quote the exact note behind each theme. Mark anything only one person said. Do not add findings that are not in the notes.

Notes:
[notes]

## Result

# Themes from six interviews

**1. Unsure whether the booking worked** (3 people: P2, P4, P6)
- P2: "Did not know if the booking went through. No email came. Phoned to check."
- P4: "Took a screenshot of the confirmation page in case it was lost."
- P6: "Checked her bank app to see if the booking fee was taken, to be sure it had worked."

**2. Turning to the phone** (3 people: P1, P2, P5)
- P1: "Gave up on the site and phoned instead. Could not tell which doctor was free."
- P2: "Did not know if the booking went through. No email came. Phoned to check."
- P5: "Prefers the phone. Says the receptionist finds a sooner slot."

**3. Not enough information to choose a doctor** (2 people: P3, P6)
- P3: "Picked the first doctor in the list. Did not know the difference between them."
- P6: "Chose a doctor by photo because there was no other information."

**4. Finding an available slot** (2 people: P1, P5)
- P1: "Gave up on the site and phoned instead. Could not tell which doctor was free."
- P5: "Prefers the phone. Says the receptionist finds a sooner slot."

**5. Booking late in the evening** (2 people: P2, P4)
- P2: "Booked at 11pm because the phone line is closed after work."
- P4: "Likes booking late at night when the kids are asleep."

## Said by only one person

**6. Reminders** (P1 only)
- "Wants a reminder the day before. Missed one last year."

**7. Booking for a family member** (P3 only)
- "Books for her mother too. Has to log out and log in again."

**8. Cancelling** (P5 only)
- "Could not find how to cancel, so just did not go."

*Counts are of people, not notes. Some notes support two themes, so they appear twice.*
