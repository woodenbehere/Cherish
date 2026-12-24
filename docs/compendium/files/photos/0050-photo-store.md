---
title: Screenshot storage
summary: A small promise-based wrapper around IndexedDB, shrinking a picture to JPEG, and adding pictures to a day.
---
Why screenshots don't go in with everything else is explained in [[screenshots|Screenshots]].

@@ ^
**`PDB`** is built once, by a function that runs at once and returns six methods. Inside:

- **`open()`** opens the `cherish-media` database, version 1. The first time, `onupgradeneeded` creates the `photos` store, keyed by each record's `id`, with an index on `date` (made for looking up a day's pictures; nothing uses it yet, since days keep their own lists of ids). The opening promise is kept in `dbp`, so the database is opened once and shared.
- **`tx(mode, fn)`** runs `fn` inside one transaction and resolves when the transaction **completes**, not when the request succeeds, so a write is really on disk before the caller goes on. `fn` can hand back a result with `set`.

The six methods: `put` (add or replace a record), `get` (one record by id), `del`, `all` (every record, for backups), `clear` (empty the store, before a restore) and `wipe` (delete the whole database, when erasing everything). `wipe` resolves whatever happens, even if the database is blocked or missing, because it's followed by a reload.

@@ shrink
**`shrink(file)`** reads a picture from the phone and returns it as a JPEG `data:` text:

1. `URL.createObjectURL` gives the file a temporary address an `<img>` can load.
2. Once loaded, the scale is the smallest of 1 (never enlarge), 1200 ÷ width and 2800 ÷ height.
3. It's drawn onto a canvas of that size, on **white** first, because a transparent PNG would otherwise turn black as a JPEG.
4. Saved as JPEG at quality 0.85; the temporary address is released.

A file that isn't a readable picture rejects with "bad image". The live example in [[screenshots|Screenshots]] shows the sizes.

@@ addPhotos
**`addPhotos(files, date)`** adds pictures to a day: for each file that's an image, shrink it, store it under a new id, and add the id to the day's `photos` list (creating the list if needed). A picture that fails is reported and skipped; the others still go in. Then one save, a toast ("Screenshot added" or "3 screenshots added"), and a redraw.
