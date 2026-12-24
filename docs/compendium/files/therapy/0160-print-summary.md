---
title: The printout
summary: Building the week's summary as plain HTML and opening the phone's print dialog.
---
@@ ^
**Print / PDF summary.** It gathers the week ([[weekData]]), the next session's date, the latest session, and the week's screenshot records. `ul(list, f)` makes a bulleted list, or "Nothing logged."

Then it writes the summary into the hidden `#printArea`: a heading with the next session's date; who it's for and which days it covers; the open agenda; a table of the six scores and intentions against the prior week; the latest homework with ☑ and ☐; wins, struggles, triggers with how they were handled, her world, each with its day; the flagged days with their journal; and the screenshots, three across with date and caption. Everything typed is escaped.

The print stylesheet ([[src/css/0110-footer-print.css]]) hides the app and shows only `#printArea`, in black on white, with the screenshots starting a new page. Before calling `window.print()`, it waits for every picture to finish loading, so none prints blank. The phone's print dialog can print it or save it as a PDF.

The summary stays in the page, hidden, until the next print replaces it.
