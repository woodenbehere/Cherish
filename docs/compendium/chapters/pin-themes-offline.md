---
title: PIN, themes and offline
summary: What the PIN does and doesn't protect, light/dark/auto without a flash, backups, reminders, and how updates reach the phone.
shots: 390-light-4-pin, 390-light-5-sample-more
---
## The PIN lock

!shot 390-light-4-pin | The PIN screen

Setting a PIN on the More screen stores a **hash** of it, never the digits: SHA-256 of `'cherish:' + PIN`, as 64 hex characters ([[hashPin]]). When the app opens, or comes back after being away longer than the "Lock again after" setting, a full-screen keypad covers everything ([[lockIfNeeded]]). Four digits are hashed and compared ([[press]]); five wrong tries in a row lock the keypad for 30 seconds.

Be clear about what it is: a **privacy screen**, not encryption. It keeps the app closed to someone who picks up your phone and taps the icon. The entries themselves are stored as plain text in the browser's storage, and there are only 10,000 four-digit PINs, so anyone with the phone unlocked and a computer could get at them. The lock also starts again from zero tries after a reload.

**Forgot PIN?** can only erase everything (after asking), because there's nothing to recover the PIN from. Restore a backup afterwards.

## Light, dark and auto

The colours are CSS custom properties ([[styles-and-themes|Styles and themes]]): `html[data-theme=dark]` swaps the whole palette. Which one applies is decided by a tiny script at the very top of the page ([[src/index.template.html]]), **before** the styles load, so the page never shows light for a moment and then turns dark:

1. It reads `settings.theme` straight from the saved data (`'auto'` if there's none).
2. For Auto it asks the phone (`prefers-color-scheme: dark`) and keeps listening, so it switches the moment the phone does.
3. It sets `data-theme` on `<html>` and leaves a function, `window.__cherishTheme`, that the More screen calls when you choose.

## Reminders

A web app can't wake itself at a set time. So **Add weekly reminder to calendar** ([[more/0210-reminders.js]]) writes a small `.ics` calendar file: a weekly event on the session's day and time, with an alert an hour before. The phone opens it in its calendar app. **Allow in-app notifications** adds a second, weaker reminder: on session day, the first time the app is opened before the session ([[sessionDayNotify]]).

## Backup

**Export backup** writes `S` and every screenshot into one JSON file named for the day. **Import backup** checks it looks like a Cherish backup, asks before replacing anything, keeps your current PIN if the backup has none, restores the screenshots and applies the backup's theme ([[more/0220-backup.js]]). **Erase all data** asks twice.

## Installing and offline

The **Install** button in the header appears when the browser offers installing (Chrome on Android) and on iPhone, where it shows the three Add-to-Home-Screen steps instead ([[app/0260-install-offline.js]]).

The service worker ([[sw.js]]) keeps a copy of the page and icons in a cache named after the version (`cherish-v17` at the time of writing):

| Request | How it's answered |
|---|---|
| The page itself | **Network first**: the newest page if online, the cached copy if not |
| Icons, manifest | **Cache first**, fetched and cached the first time |
| Anything under `compendium/` | Left alone: this book has its own service worker |

When a new version is published, the new worker installs, takes over at once, and deletes the old cache; the page notices and reloads once, unless you're typing. It also checks for an update every time the app comes back to the front.

## Coming back to the app

When the app returns to the front ([[app/0240-resume.js]]): lock again if it's been long enough, move to the new day if midnight passed while it was open on today, redraw (unless you're in the middle of typing), and show the session-day notification if it's due.
