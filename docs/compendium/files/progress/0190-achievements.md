---
title: Achievements
summary: The nineteen achievements, counting everything they test once, awarding new ones, and drawing the grid.
---
See [[calendar-and-progress|The calendar, streaks and progress]], which has a live example.

@@ ^
**`ACH`**: each achievement is `[id, emoji, name, description, test]`. Streaks of 3, 7, 14, 30, 60, 100 and 365 days; intentions kept (1, 10, 50, and 7 in a row); a day of 5 · 5 · 5; ten days of "her world"; thirty journal entries; 1, 4 and 12 sessions logged; and all of a session's homework done. The id is what's saved, so names and descriptions can be changed freely.

@@ achCtx
**`achCtx()`** counts everything the tests need in one pass over the days: the streaks, intentions answered yes, the longest run of yes answers (a partly or no ends a run; a day with no answer doesn't), days with "her world" or a journal entry, and whether any day was 5 · 5 · 5. Then sessions logged, and whether any session's homework is all ticked.

@@ checkAchievements
**`checkAchievements()`**: runs every test that isn't already passed; any that now passes is recorded with today's date, and they're announced together in one toast. Achievements are never taken back, even if the entry that earned them is changed. It's called after each change that could earn one (a score, a text save, an answer, a session, homework).

@@ renderAch
**`renderAch()`**: the grid on the Progress screen; earned ones in gold with the date, the rest greyed out.
