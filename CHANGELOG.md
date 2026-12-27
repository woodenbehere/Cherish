# Changelog

Newest first. Versions before 16 were numbered 1.0–1.5; the cache name now counts up as `cherish-vN`.

## v18 — 2026-12-27

- An update to this app no longer clears the other Parden apps' offline copies. All the apps share one address (woodenbehere.github.io) and so one set of caches; the service worker now clears only this app's own old caches.

## v17 — Dec 24, 2026
- Added the Code Compendium at `compendium/`: every line of the code explained, 13 live examples, screenshots with made-up sample entries, and a review list of 14 problems found (not yet fixed).
- The service worker leaves `compendium/` to its own service worker. No change to the app itself.
- The smoke test now photographs every screen with made-up sample history for the compendium.

## v16 — Dec 24, 2026
- Restructured into readable source files under `src/` with a build, code map, lint, smoke test and CI. The built script and stylesheet are identical to 1.5.0's apart from the version number.
- The footer's email link now goes to JD's address.
- The version shown on the More screen comes from `sw.js`, so the two can't drift apart.

## 1.5.0 — Dec 11, 2026
- Blue colour scheme in light and dark, and blue icons.

## 1.4.1 — Dec 11, 2026
- Updates load right away: the page is fetched network-first, and the app reloads once when a new version takes over.

## 1.4.0 — Dec 11, 2026
- The version number is shown on the More screen.

## 1.3 — Dec 11, 2026
- Auto / Light / Dark appearance setting.

## 1.2 — Dec 11, 2026
- The print / PDF summary includes the week's screenshots.

## 1.1 — Dec 11, 2026
- Screenshots and photos can be added to any day, captioned, and backed up.

## 1.0 — Dec 11, 2026
- First version: daily check-in, journal, calendar, therapy prep and printout, progress charts, achievements, PIN lock, backup.
