---
title: The toast, the lock screen and pop-up sheets
summary: The gold toast, the full-screen PIN keypad with its shake, and the sheets that sit at the bottom of the screen.
---
@@ ^
**The toast**: a gold rounded message near the top. Hidden, it's transparent and 20 px higher; `.show` fades it in as it slides down into place, over a third of a second ([[toast]]). It ignores taps.

**The lock screen**: covers everything (the highest layer), a navy-to-dark gradient, centred: the heart, "Cherish" in large serif, the message, four white-ringed dots that fill white per digit, and a 3 × 3 (plus one) grid of round, 72 px see-through keys. The blank key keeps its place but is invisible. **Forgot PIN?** is underlined, faded white.

**The shake**: a wrong PIN moves the dots left and right twice by 10 px in 0.4 seconds.

**Sheets** (`.modal`): a dimmed layer over the app with the sheet sitting at the bottom, full width up to 720 px, rounded at the top, scrolling if taller than 90% of the screen. They appear and disappear at once, with no animation.
