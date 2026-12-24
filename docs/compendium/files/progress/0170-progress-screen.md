---
title: The Progress screen
summary: The four tiles, the range buttons, the chart's table, and the three lines the chart draws.
shots: 390-light-5-sample-progress
---
@@ ^
**`range`**: how many days the daily chart shows: 30, 90 or 365.

@@ renderProgress
**`renderProgress()`**: the tiles (current and best streak, the Seen·Felt·Appreciated average over the last 30 **logged** days, sessions logged), the range buttons, then the two charts and the achievements.

@@ "$$('#rangeBar button').forEach("
The range buttons set `range` and redraw.

@@ "$('#tableToggle').onclick = () => {"
**Show as table** shows or hides the chart's numbers as a table, for reading exact values or when the lines are hard to tell apart.

@@ SERIES
**`SERIES`**: the chart's three lines: Seen·Felt·Appreciated ([[sfa]]), Connection, and My conduct ([[conduct]]), each with its colour name. The chart, its legend, its tooltip and its table all go through this list.
