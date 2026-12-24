---
title: Logging a session
summary: The sheet for a session's date, takeaways, homework and focus; saving, editing and deleting.
---
@@ ^
**`editing`**: the session being edited, or `null` for a new one.

@@ openSession
**`openSession(id)`** fills the sheet and shows it: an existing session's details, or for a new one the date of the last session (most likely the one just finished) and empty boxes. **Delete** shows only when editing.

@@ "$('#logSessionBtn').onclick = () => openSession(null);"
**Log a session** opens an empty sheet.

@@ "$('#m-cancel').onclick = () => $('#sessionModal').classList."
**Cancel** closes it without saving.

@@ "$('#m-delete').onclick = () => {"
**Delete** asks, then removes the session.

@@ "$('#m-save').onclick = () => {"
**Save session**: homework is one item per line, blank lines dropped. When editing, a line whose words are unchanged keeps its tick; a reworded line starts unticked. A new session gets a new id; an edited one keeps its id and is updated in place. Then save, close, redraw, check achievements, and a toast.
