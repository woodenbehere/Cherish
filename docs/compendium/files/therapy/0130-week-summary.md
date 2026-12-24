---
title: The week summed up
summary: Which days count as "this week", averaging a score over days, everything gathered from the week, and the change arrows.
---
See [[therapy-prep|Therapy prep]].

@@ ^
**`weekWindow()`**: the days from the previous session to today (`keys`), and the seven days before that (`prevKeys`). With no session found it falls back to the last seven days. Day keys compare as text, so `s <= t` works in the loop.

@@ statFor
**`statFor(keys, fn)`**: the average of `fn(day)` over those days, skipping days where it's `null`.

@@ weekData
**`weekData()`** gathers everything the Therapy screen and the printout need, once:

- `metrics`: each of the six scores averaged this week and the prior week;
- `logged`: how many of the week's days are logged;
- `it`: intentions kept, over the days **before** each day of the week, since an intention set on Sunday is due on Monday;
- `wins`, `struggles`, `her`: each day's text with its key, skipping empty ones;
- `triggers`: days with a trigger **or** a "how I handled it", kept together;
- `flagged`: the flagged days.

@@ arrow
**`arrow(now, prev)`**: the Change column: a dash if either week has no score, "steady" for a change smaller than 0.15, otherwise ▲ or ▼ and the size of the change, coloured by the classes `up` and `down` ([[src/css/0080-lists-stats.css]]).

@@ fx
**`fx(v)`**: a score to one decimal place, or a dash.
