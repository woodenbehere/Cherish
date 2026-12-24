---
title: The footer and the printout
summary: The More screen's footer, and the print stylesheet that shows only the weekly summary.
---
@@ ^
**The footer**, at the bottom of the More screen: centred, small, grey, with the links in the accent's text colour.

**`#printArea`**, where the printout is written, is hidden on screen.

@@ "@media print {"
**When printing** (or saving as PDF), only this applies:

- white page, whatever the theme;
- the header, tab bar, every screen, the Saved pill, the toast, the lock screen, sheets and footer hidden, so only the summary prints;
- the summary in black, with navy serif headings, each underlined with a grey rule;
- small, bordered tables and tight lists, to fit a page or two;
- the Screenshots heading starts a new page; the pictures go three across, never split across pages, each at most 8.5 inches tall and shown from the top.
