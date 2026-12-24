---
title: The two charts
summary: Drawing the daily scores as lines and the intentions kept as bars, in SVG text, with a crosshair and tooltip.
shots: 390-light-5-sample-progress, 884-light-5-sample-progress
---
Both charts are built as SVG text and put on the page with `innerHTML`, with no chart library. Their size is a fixed 640-wide drawing that the stylesheet scales to the card's width.

@@ ^
**`drawLine()`**, the daily scores. The days are the last `range` days, today last. `x(i)` spreads them across the width; `y(v)` puts 1 at the bottom and 5 at the top.

- **Grid**: a line and a label for each whole score, and six date labels along the bottom (the first left-aligned, the last right-aligned, so neither runs off the edge).
- **Lines**: for each of the three [[SERIES]], a path that **lifts the pen** at a day with no score (`M` starts a new piece, `L` continues it), so a missed day is a gap rather than a plunge to zero. At 30 days, each point also gets a dot with a ring in the card colour.

@@ drawLine / const host = $('#chart1');
Then the SVG goes in, with a hidden dashed crosshair line and a transparent rectangle over the plot to catch the finger. "Log a few days to see your trends" shows when there's nothing to draw. The legend comes from [[SERIES]].

@@ drawLine / const move = e => {
**The crosshair and tooltip**: moving or pressing over the chart turns the finger's position into the nearest day, moves the crosshair there, and fills the tooltip with that day's three numbers, kept inside the card's edges. Leaving hides both. The crosshair is drawn in a fixed dark colour, which barely shows in dark mode (see the [review list](#/issues)).

@@ drawLine / const rows = keys
**The table**: the logged days in the range, newest first, with the three numbers.

@@ drawBars
**`drawBars()`**, intentions kept by week. The weeks line up with your sessions: each starts on a session day, counted back from the latest. A week's intentions are those set the day before each of its days, matching the Therapy screen. The number of bars is a seventh of the range, kept between 4 and 26, so "1 year" shows the last 26 weeks.

Each bar's height is the week's percentage, drawn as a path with rounded top corners and the details in a `<title>` (shown on hover). Gridlines at 0, 50 and 100%, and about six date labels.
