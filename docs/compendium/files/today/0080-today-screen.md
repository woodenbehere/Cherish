---
title: Drawing the Today screen
summary: The score rows, filling in a day, yesterday's intention, and the session-day banner.
shots: 390-light-5-sample-today, 390-light-2-today
---
See [[the-daily-check-in|The daily check-in]].

@@ ^
**`cur`**: the day the Today screen is showing, as a key. It starts as today; the arrows, the calendar and the Therapy screen's links change it.

@@ buildRatings
**`buildRatings()`** runs once at start-up. For each row of [[RATINGS]] it fills the matching empty `<div id="rate-…">` with the name and hint, five buttons and the "Missed it / Fully" labels. Then it gives every button the same click handler: set that score on the current day, or clear it if the button tapped was already the chosen one; stamp the time; save; flash Saved; recolour; check achievements.

@@ paintRatings
**`paintRatings()`** marks the chosen button in each row with `on` and `l1`…`l5`, which colour it from red (1) to green (5) ([[src/css/0040-today.css]]).

@@ renderToday
**`renderToday()`** draws the screen for `cur`:

- **The heading**: the long date, and underneath "Today", "Yesterday" or the year. The › arrow is disabled and faded on today, and **Jump to today** appears on any other day.
- **The boxes**: each writing box gets the day's text, except the one you're typing in, so a redraw can't overwrite what you're writing.
- **The scores** are recoloured.
- **Yesterday's intention**: if the day before `cur` had one, the gold card shows it with the saved Yes/Partly/No; otherwise the card is hidden.
- **The flag**, the **thumbnails**, and the **banner**.

@@ renderBanner
**`renderBanner()`**: on session day, before the session starts, and only when looking at today, a banner says "Therapy today at 6:30 PM" with **Open my prep**, which goes to the Therapy screen. Otherwise it's empty.
