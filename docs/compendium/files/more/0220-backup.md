---
title: Backup, restore and erase
summary: Downloading a file, exporting everything with the screenshots, importing it back, and erasing all data.
---
See [[pin-themes-offline|PIN, themes and offline]].

@@ ^
**`download(blob, name)`**: the usual way to save a file from a web page: a temporary link to the data with a `download` name, clicked in code, then removed half a second later.

@@ "$('#exportBtn').onclick = async () => {"
**Export backup**: records the time as the last backup (and saves it, so the backup includes it), copies `S`, marks the copy `_app: 'cherish'` with the export time, adds every screenshot record as `_photos`, and downloads it as `cherish-backup-2026-12-21.json`, indented so it's readable. If the screenshots can't be read, the backup goes ahead without them.

@@ "$('#importBtn').onclick = () => $('#importFile').click();"
**Import backup** opens a hidden file box…

@@ "$('#importFile').onchange = async e => {"
…and reads the chosen file. It must parse and have `days` and `settings`, or it's "not a Cherish backup". After a confirmation:

- `S` becomes the backup laid over the defaults, as at start-up, so an older backup still opens.
- The current PIN is kept if the backup has none; a backup with a PIN brings its PIN.
- The markers `_app`, `_exported` and `_photos` are taken off.
- The screenshot store is emptied and refilled from the backup. If that fails, the entries are still restored, with a warning.
- Then save, apply the backup's theme, a toast, and a redraw.

@@ "$('#resetBtn').onclick = () => {"
**Erase all data** asks twice, then deletes the saved data and the screenshot database and reloads into a brand-new app.
