---
title: Photos
summary: Screenshots: the IndexedDB store, shrinking, thumbnails, the viewer and its buttons.
---
| File | What it holds |
|---|---|
| [[photos/0050-photo-store.js]] | [[PDB]], the small wrapper around IndexedDB; [[shrink]]; [[addPhotos]] |
| [[photos/0060-photo-viewer.js]] | thumbnails and the full-screen viewer |
| [[photos/0100-photo-buttons.js]] | the buttons: add, paste, close, open the day, delete |

The buttons' file sits later in the run order only because that's where the buttons were wired in the original single script; nothing in it runs until a tap. See [[screenshots|Screenshots]].
