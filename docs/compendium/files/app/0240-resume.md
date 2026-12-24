---
title: Coming back to the app
summary: Locking again, moving on to a new day, redrawing and the session-day notification when the app returns to the front.
---
@@ ^
**`hiddenAt`**: when the app last went to the background. **`lastDay`**: the day it was when the app was last on screen.

@@ "document.addEventListener('visibilitychange', () => {"
Going to the background just notes the time. Coming back:

1. **Lock** if there's a PIN and the app was away at least the "Lock again after" time.
2. **A new day**: if midnight passed while away, and the Today screen was on the old today, it moves to the new today. If you'd gone back to an earlier day on purpose, it stays there.
3. **Redraw** the current screen (so the Therapy countdown and the streaks are fresh), unless a text box has the cursor.
4. **The notification**, if unlocked and due.
