---
title: Session timing
summary: Turning the session day and time into moments, finding the next and previous sessions, and writing the time.
---
See [[days-and-dates|Days and dates]], which has a live example of all three.

@@ ^
**`sessionDateTime(key)`**: the moment the session starts on that day, from the saved `'18:30'`.

@@ nextSession
**`nextSession(now)`**: walks forward from today, up to eight days, to the first day that's the session's weekday **and** whose session hasn't started yet; returns its key. Eight steps are enough to reach next week's session even when today's has just begun. `+S.settings.sessionDay` makes sure the setting is compared as a number. `now` can be given, for testing; it defaults to this moment.

@@ prevSession
**`prevSession(now)`**: the mirror: walks back to the latest session that **has** started (today's counts from the minute it begins). The week on the Therapy screen starts here ([[weekWindow]]).

@@ fmtTime
**`fmtTime('18:30')`** → "6:30 PM". `h % 12 || 12` turns 0 and 12 into 12, so midnight is 12:00 AM and noon is 12:00 PM.

@@ lastSessionLog
**`lastSessionLog()`**: the logged session with the latest date, or `null`. Its homework is what the Therapy screen shows. It sorts a copy, so the saved order isn't changed.
