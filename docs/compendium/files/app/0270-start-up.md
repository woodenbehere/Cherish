---
title: Start-up
summary: The last lines of the script: build the score rows and keypad, set the calendar's month, draw Today, lock if there's a PIN.
---
These lines run last, once everything they use has been defined.

@@ ^
Build the six score rows ([[buildRatings]])…

@@ "buildPad();"
…and the PIN keypad ([[buildPad]]).

@@ sd
The calendar starts on this month…

@@ "calY = sd.getFullYear();"
…its year…

@@ "calM = sd.getMonth();"
…and its month.

@@ "renderToday();"
Draw today on the Today screen, the screen the app opens on.

@@ "lockIfNeeded();"
Show the lock screen if there's a PIN. The page underneath is already drawn, so unlocking is instant.

@@ "if (unlocked) sessionDayNotify();"
With no PIN, show the session-day notification now if it's due; with a PIN, that waits for the unlock.
