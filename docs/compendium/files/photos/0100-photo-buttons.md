---
title: The screenshot buttons
summary: Add, paste, close, open the day and delete.
---
@@ ^
**＋ Add screenshot** clicks a hidden file box (`accept="image/*" multiple`), which opens the phone's picture picker.

@@ "$('#photoInput').onchange = async e => {"
When pictures are chosen, they're added to the day being shown ([[addPhotos]]). The box is emptied first, so choosing the same picture again later still counts as a change.

@@ "document.addEventListener('paste', e => {"
**Pasting** an image (mostly useful on a computer) while the Today screen is open adds it the same way. Pasting text into a writing box is untouched: only pasted image files are caught.

@@ "$('#vClose').onclick = closeViewer;"
**Done** closes the viewer, saving the caption ([[closeViewer]]).

@@ "$('#vOpenDay').onclick = async () => {"
**Open this day** closes the viewer and opens the picture's day on Today.

@@ "$('#vDel').onclick = async () => {"
**Delete** asks first, then removes the id from its day and the record from the database, saves and redraws.
