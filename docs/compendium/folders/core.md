---
title: Core
summary: Helpers, saved data, reading a day, session timing, streaks and switching screens.
---
The shared code every screen leans on. Its files are spread through the run order (0010 to 0250) because they stay where they were in the original single script.

| File | What it holds |
|---|---|
| [[core/0010-helpers.js]] | the storage key, the version, `$` and `$$`, escaping, and the date helpers |
| [[core/0020-saved-data.js]] | loading and saving `S`, the Saved pill and toasts |
| [[core/0040-day-helpers.js]] | reading a day: its averages and whether it was logged |
| [[core/0070-session-timing.js]] | when the next and previous sessions are |
| [[core/0110-streaks.js]] | streaks and kept intentions |
| [[core/0250-navigation.js]] | switching screens and redrawing the current one |

The ideas are in [[days-and-dates|Days and dates]] and [[the-journal|The journal and how entries are kept]].
