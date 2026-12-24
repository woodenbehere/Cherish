---
title: Reading a day
summary: Getting a day's entry, the two averages, whether a day counts as logged, and a plain average.
---
@@ ^
**`day(key)`** returns that day's entry, or `null` if nothing was ever done on it. Reading never creates anything.

@@ ensureDay
**`ensureDay(key)`** returns the day's entry, creating an empty one first if there isn't one. Everything that writes to a day goes through it.

@@ sfa
**`sfa(d)`**: the average of Seen, Felt and Appreciated, over the ones that are scored. `.filter(x => x)` drops missing scores (`null`, `undefined`), so one unscored question doesn't drag the average to zero. No scores at all gives `null`, which the calendar and charts read as "not logged". See [[the-daily-check-in|The daily check-in]].

@@ conduct
**`conduct(d)`**: the same for Tone & words and Patience, the "My conduct" line on the chart.

@@ isLogged
**`isLogged(d)`**: a day counts as logged when any of the six scores is set. Streaks, "days logged" and the charts all use it. Writing without scoring doesn't count.

@@ avg
**`avg(list)`**: the mean of a list of numbers, or `null` for an empty list.
