Problems and ideas found while reading every line of Cherish for this book. **None of them has been fixed**: each waits for JD's decision. Fixed items come off this list.

## [high] [Look] Two light-mode colours refer to themselves, so they're missing
In [[src/css/0010-colors.css]], the light palette says `--field: var(--field)` and `--gold-line: var(--gold-line)`. A custom property that names itself is invalid, so in light mode text boxes, score buttons, calendar cells, thumbnails and the theme buttons have no background of their own (they show the card behind them), and the intention card and earned achievements have no gold border. Dark mode is unaffected. It came from the find-and-replace that introduced these names in 1.3.

**Fix:** give them real values in the light palette: `--field: #fffdfb` (or a cool `#fbfcfe` to suit the blue scheme) and `--gold-line: #ecd9ad`.

## [medium] [Data safety] The last half-second of typing can be lost
Writing is saved half a second after typing stops ([[today/0090-today-inputs.js]]). If the app is swiped away, or a new version reloads the page, within that half second (for example, finish a sentence and close the app at once), the last words are never saved.

**Fix:** also call `save()` when the page is hidden (`visibilitychange` to hidden, or `pagehide`) in [[app/0240-resume.js]]; it's cheap.

## [medium] [Privacy] The PIN is easy to get past for someone with the phone and a computer
[[hashPin]] stores an unsalted SHA-256 of `'cherish:' + PIN`, and the entries themselves are plain text in `localStorage`. There are only 10,000 PINs, and the five-tries lock-out resets on reload. The app already describes the PIN as a lock screen; this is a note so nobody mistakes it for more.

**Fix (if wanted):** encrypt the saved data with a key derived from the PIN (PBKDF2 with a random salt, many iterations, then AES-GCM via `crypto.subtle`), and keep the lock-out count in storage. That is a bigger change, with a real cost: a forgotten PIN would then truly lose the data unless a backup exists.

## [medium] [Look] The chart's crosshair is invisible in dark mode
[[drawLine]] draws the dashed crosshair in a fixed `#1b2633` (the light theme's text colour), which barely shows on the dark card.

**Fix:** use `stroke="var(--ink)"` (or `var(--ink2)`), like the rest of the chart.

## [low] [Correctness] The version date is typed by hand and out of date
[[APP_DATE]] says "Dec 11, 2026" while the version is now 17 (Dec 24). The version itself comes from `sw.js`, but the date doesn't.

**Fix:** have the build fill in the date (a `@@DATE@@` placeholder set from the day of the build), or drop the date.

## [low] [Correctness] Thumbnails from the wrong day can flash in
[[fillThumbs]] fetches pictures asynchronously and nothing waits for it. Tapping ‹ quickly through days with screenshots could let a slower, older fetch finish last and show the previous day's thumbnails until the next redraw.

**Fix:** remember which day the request was for (or a counter) and skip the update if `cur` has changed by the time the pictures arrive.

## [low] [Correctness] "1 year" shows 26 weeks of bars
On Progress, the daily chart shows 365 days for "1 year", but [[drawBars]] caps the weekly bars at 26 weeks, so the two charts cover different spans.

**Fix:** raise the cap to 53, or label the bars "last 26 weeks".

## [low] [Correctness] Achievements are only checked after a change
[[checkAchievements]] runs after a tap or a save, not at start-up or after restoring a backup. Restoring months of history earns nothing until the next score is tapped, and then everything arrives in one toast.

**Fix:** call `checkAchievements()` after a restore (in [[more/0220-backup.js]]) and at start-up.

## [low] [Data safety] Topics are deleted without asking
On the Therapy screen, × removes an agenda topic at once ([[renderTherapy]]). Everything else that deletes asks first.

**Fix:** a `confirm()`, or an "Undo" in the toast.

## [low] [Correctness] Reworded homework loses its tick
Editing a session keeps a homework tick only when the line's words are exactly the same ([[therapy/0150-session-log.js]]); fixing a typo unticks it.

**Fix:** match by position when the number of lines hasn't changed, or keep ids on homework items.

## [low] [Tidiness] Unused values in the reminder code
`[h, m]` is read from the session time in [[more/0210-reminders.js]] but never used (the start time comes from [[sessionDateTime]]). And each download gets a new `UID`, so adding the reminder twice creates two repeating events.

**Fix:** remove `[h, m]`; use a fixed UID such as `cherish-therapy@pardenwebapps`, so re-importing updates the existing event.

## [low] [Tidiness] The storage key is written twice
`'cherish-v1'` appears as [[KEY]] and again in the theme script in [[src/index.template.html]]. If the key ever changes, the theme would silently stop being remembered.

**Fix:** note it beside [[KEY]], or have the build fill both from one place.

## [low] [Tidiness] A calendar style lives with the lists
The intention dot (`.cal .c .kept`) is the first rule of [[src/css/0080-lists-stats.css]] rather than with the other calendar marks in [[src/css/0060-calendar.css]]. Harmless, but surprising when looking for it.

**Fix:** move it to the end of the calendar stylesheet (nothing between the two files styles it, so the move is safe).

## [low] [Storage] Screenshots are stored as text
[[shrink]] keeps each picture as a `data:` URL, which is about a third larger than the same JPEG stored as binary. IndexedDB can hold `Blob`s directly.

**Fix:** store `canvas.toBlob()` results, and convert to `data:` text only for backups (and accept both forms when reading, for pictures already saved).
