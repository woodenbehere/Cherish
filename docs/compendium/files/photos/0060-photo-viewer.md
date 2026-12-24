---
title: Thumbnails and the viewer
summary: Drawing a row of thumbnails from a list of ids, and the full-screen viewer with its caption.
shots: 390-light-5-sample-viewer
---
@@ ^
**`thumbHTML(p, showDate)`**: one thumbnail as a button: the picture, cropped to fill a 3 : 4 tile ([[src/css/0070-screenshots.css]]), the date in a dark tag at the top left if `showDate` (the Therapy screen), and the caption over a dark fade at the bottom. `loading="lazy"` lets the browser leave off-screen pictures until they're scrolled to.

@@ fillThumbs
**`fillThumbs(host, ids, showDate)`** draws the thumbnails for a list of ids into `host`. With no ids it shows nothing on Today, or "None this week." on the Therapy screen. Otherwise it fetches every record at once; an id whose record is gone (a failed restore, say) is quietly dropped. Each thumbnail opens the viewer.

It's `async` and nothing waits for it, so the rest of the screen draws without waiting for the pictures.

@@ vPhoto
**`vPhoto`**: the record shown in the viewer, or `null` when it's closed.

@@ openViewer
**`openViewer(id, fromElsewhere)`** loads the record, puts the picture, its caption and its day's name in the viewer, and shows it. **Open this day** appears only when the viewer was opened from somewhere other than that day (the Therapy screen).

@@ closeViewer
**`closeViewer()`** saves the caption if it changed (trimmed), hides the viewer, clears the picture (so a large image isn't kept in memory), and redraws the current screen so the new caption shows on the thumbnail.
