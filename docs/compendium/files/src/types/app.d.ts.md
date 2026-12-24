---
title: The shape of the saved data
summary: TypeScript notes describing S, a day, a topic, a session, the settings and a screenshot, for VS Code's autocomplete.
---
The build ignores this file; VS Code reads it (through `jsconfig.json`) so that typing `S.settings.` offers `sessionTime`, `relock` and the rest. It's also the most compact description of what Cherish stores. See [[the-journal|The journal and how entries are kept]].

@@ ^
**`Score`**: 1 to 5, or `null` for "not scored". **`Day`**: every field is optional, because a day only holds what was done on it. Note `kept`: it answers this day's own intention, and is set the next day.

@@ "interface Topic"
A **topic** on the agenda, a line of **homework**, and a **session** (date, takeaways, homework, focus).

@@ "interface Settings"
**Settings**: the session's weekday (0 = Sunday) and time, the therapist's name, the PIN's hash, the re-lock delay in seconds, the theme, when the last backup was made, and the day the last session-day notification was shown.

@@ "interface AppState"
**`AppState`**, the whole of `S`: days by key, topics, sessions, achievements (id → date earned) and settings.

@@ "interface Photo"
A **screenshot** record in IndexedDB: id, day, the JPEG as `data:` text, caption, and when it was added.
