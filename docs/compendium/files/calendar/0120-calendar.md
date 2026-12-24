---
title: The Calendar screen
summary: The four stat tiles and the month grid, shaded by each day's average, with its marks.
shots: 390-light-5-sample-cal, 390-dark-5-sample-cal
---
See [[calendar-and-progress|The calendar, streaks and progress]].

@@ ^
**`calY`, `calM`**: the year and month shown (`calM` counts from 0). Start-up sets them to this month; tapping the Calendar tab sets them to the month of the day you were looking at on Today.

@@ sfaColor
**`sfaColor(v)`**: the shade for a day's Seen·Felt·Appreciated average: below 2.5, below 3.5, below 4.5, and 4.5 or more. It returns a colour **name**, not a colour, so the stylesheet's light and dark palettes decide what it looks like ([[src/css/0010-colors.css]]).

@@ renderCal
**`renderCal()`** draws the screen:

1. **The tiles**: current streak, best streak, days logged and intentions kept, from [[streaks]] and [[intentionStats]] over every day.
2. **The heading**: month and year.
3. **The grid**: seven day-letter headings, an empty hidden cell for each weekday before the 1st, then one cell per day. A logged day gets its shade as its background and border, and a text colour that stays readable on it: white on the two dark shades in light mode; in dark mode, dark text on the brightest shade and the normal text colour otherwise. Each cell carries its marks: ⚑ flagged, 🗨 a session logged that day, 📷 screenshots, and a dot coloured by the answer to that day's intention. Hovering (on a computer) shows the date and average.
4. **Taps**: a past day or today opens that day on Today; future days do nothing.

The whole grid is rebuilt as text each time, which for 31 cells is quick and keeps the code simple.

@@ "$('#calPrev').onclick = () => {"
‹ goes back a month, rolling January back to the previous December…

@@ "$('#calNext').onclick = () => {"
…and › goes forward, without limit (future months are simply empty).
