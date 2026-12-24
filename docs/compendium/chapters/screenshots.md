---
title: Screenshots
summary: Why pictures live in IndexedDB, how they're shrunk, viewed, printed and backed up.
shots: 390-light-5-sample-viewer, 390-dark-5-sample-today
---
A day can carry screenshots: a text thread, a note, a photo of a moment. They show as thumbnails on the Today screen, on the Therapy screen for the week, on the printout, and with a 📷 on the calendar.

!shot 390-light-5-sample-viewer | The viewer, with a made-up screenshot and its caption

## Why not with the rest?

Everything else is one JSON text in `localStorage` ([[the-journal|The journal and how entries are kept]]), which browsers cap at about 5 MB and which is rewritten whole on every save. A few dozen screenshots would fill it, and every score tap would re-save them all. So pictures go to **IndexedDB**, the browser's database for larger things, in a database called `cherish-media` with one store, `photos`. Each record is:

```js
{ id: 'k3j9xq2amj4…', date: '2026-12-21', data: 'data:image/jpeg;base64,…', caption: 'Her text after lunch', created: 1766345234000 }
```

and the day's entry keeps only the ids: `photos: ['k3j9xq2amj4…']`. The calendar can show its 📷 without opening the database.

[[PDB]] wraps IndexedDB's event-based interface in six promise-returning calls: `put`, `get`, `del`, `all`, `clear` and `wipe`.

## Shrinking

A phone screenshot is often 1080 × 2400 pixels and a megabyte or two as PNG. [[shrink]] draws it onto a canvas at most **1200 pixels wide and 2800 tall** (never larger than it was) on a white background, and saves it as a JPEG at quality 0.85. Text stays sharp at that size, and a typical texting screenshot ends up around 50 to 150 KB.

```try
id: shrink-sizes
title: How big each picture is kept
kind: rules
show: shrink
ideas: Allow taller screenshots: change `2800` to `4000` | Keep full width: change `1200` to `1440` and see which rows change | A panorama photo: add [8000, 2000]
---
// shrink() needs a real picture and a canvas, so this applies its sizing rule to some typical sizes
const sizes = [[1080, 2400, 'Android screenshot'], [1179, 2556, 'iPhone screenshot'], [1080, 6200, 'long scrolling screenshot'], [4032, 3024, 'camera photo'], [640, 480, 'small image']];
table(sizes.map(([w, h, what]) => {
  const sc = Math.min(1, 1200 / w, 2800 / h);
  return [what, w + ' × ' + h, Math.round(w * sc) + ' × ' + Math.round(h * sc), Math.round(sc * 100) + '%'];
}), ['picture', 'as taken', 'as kept', 'scale']);
```

A long scrolling screenshot is limited by its height, so it's narrowed much more than an ordinary one.

## Adding, viewing, deleting

- **＋ Add screenshot** opens the phone's picker (several at once is fine). On a computer, pasting an image while on Today adds it too ([[photos/0100-photo-buttons.js]]).
- [[addPhotos]] shrinks each one, stores it, adds its id to the day being shown, saves and redraws.
- Tapping a thumbnail opens the full-screen viewer ([[openViewer]]). The caption is saved when you close it ([[closeViewer]]). **Delete** asks first, then removes the record and the id.
- On the Therapy screen, thumbnails show their date and the viewer offers **Open this day**.

## Printing and backup

The printout gathers the week's screenshots on a page of their own, three across, with their date and caption ([[therapy/0160-print-summary.js]]). **Export backup** reads every record with `PDB.all()` and puts them in the backup file as `_photos`; restoring clears the store and writes them back ([[more/0220-backup.js]]). Erasing everything deletes the database.
