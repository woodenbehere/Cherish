---
title: Streaks and kept intentions
summary: Current and best streaks, days logged, and the share of intentions kept.
---
See [[calendar-and-progress|The calendar, streaks and progress]], which has a live example of each.

@@ ^
**`streaks()`** returns `{ cur, best, total }`:

- **`cur`**: starts at today if today is logged, otherwise at yesterday (so the streak isn't shown as broken before you've checked in this evening), and counts back while each day is logged.
- **`best`**: goes through every logged day in date order (day keys sort correctly as text) and counts runs where each day is the day after the previous one.
- **`total`**: how many days are logged.

@@ intentionStats
**`intentionStats(keys)`**: over the given days, those with an intention and an answer: yes is 1 point, partly ½, no 0. Returns the count `n`, the points, and the percentage (`null` if there's nothing to count). An intention never answered isn't counted at all.
