---
title: Switching screens
summary: Which function draws which screen, showing one screen, the tab bar, and redrawing the current screen.
---
@@ ^
**`VIEWS`**: each screen's name and the function that draws it.

@@ view
**`view`**: the screen showing now.

@@ go
**`go(name)`**: shows that screen's `<section>` (by giving it the class `active`; all the others are hidden by the stylesheet), highlights its tab, draws it fresh, and scrolls to the top.

@@ "$$('#tabs button').forEach("
**The tab bar.** Opening the Calendar from a tab shows the month of the day you were looking at on Today.

@@ renderAll
**`renderAll()`**: redraws whichever screen is showing. Used after anything that can change more than one place: a restore, a screenshot, a caption, coming back to the app.
