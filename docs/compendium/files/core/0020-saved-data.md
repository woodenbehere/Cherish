---
title: Saved data
summary: What an empty record looks like, loading it from the phone, saving it, and the two small messages that confirm things.
---
See [[the-journal|The journal and how entries are kept]] for the whole picture.

@@ ^
**`defaults()`** is what a brand-new record looks like: no days, topics, sessions or achievements, and the default settings: therapy on Monday (`sessionDay: 1`) at 18:30, no therapist's name, no PIN, lock again after 60 seconds away, Auto theme, never backed up, never notified. It's a function so each call gives a fresh object that nothing else shares.

@@ S
**`S`** holds everything the app keeps. The comment above it tells VS Code its shape ([[src/types/app.d.ts]]) for autocomplete; it changes nothing when the app runs.

@@ "try {"
**Loading.** Read `cherish-v1` and parse it. If there's nothing saved (`null`), use the defaults. If reading or parsing fails (damaged text, storage refused), the `catch` also falls back to the defaults, so the app always opens.

@@ "S = Object.assign(defaults(), S);"
**Filling in what's missing.** The saved object is laid over a fresh default one, so data from an older version gains any part added since (a list, say) as an empty one…

@@ "S.settings = Object.assign(defaults().settings, S.settings);"
…and the same for the settings one level down, which the first line alone wouldn't reach. That's how a phone with data from version 1.0 got `theme: 'auto'` when the theme setting arrived.

@@ save
**`save()`** writes the whole of `S` to the phone as JSON. Every change calls it. If the browser refuses (storage full), an alert says so and suggests exporting a backup.

@@ pillT
The timer for the Saved pill, kept so a new save can restart it.

@@ flashSaved
**`flashSaved()`** shows the little **Saved** pill above the tab bar, and hides it 0.9 seconds after the last save. It fades in and out ([[src/css/0050-banners-tabs.css]]).

@@ toast
**`toast(msg)`** shows a gold message near the top for 3.2 seconds: achievements, "Screenshot added", "Session saved". It takes HTML, so an achievement message can have line breaks; only the app's own words are ever passed to it.
