---
title: Charts and achievements
summary: The chart's size and tooltip, the range buttons, and the achievement tiles.
---
@@ ^
**Charts**: the SVG fills the card's width and keeps its proportions; `touch-action: pan-y` lets a finger still scroll the page up and down while dragging sideways moves the crosshair. **The tooltip** is a small card that ignores taps, so it never gets in the finger's way, with a coloured dash beside each line's name.

**Range buttons**: rounded pills; the chosen one is filled with the text colour, with the page colour for its text, so it stands out in both themes.

**Achievements**: as many 150 px-or-wider tiles per row as fit; each centred, with a big emoji, the name and the description. Not yet earned: faded to 45% and grey. Earned: full colour on soft gold with a gold border (missing in light mode; see [[src/css/0010-colors.css]]).
