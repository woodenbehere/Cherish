---
title: The Today screen's controls
summary: The score rows and their five colours, the Yes/Partly/No and theme buttons, the intention card and the flag.
---
@@ ^
**Score rows**: the name on the left and the hint on the right in small grey text, then five equal buttons in a grid, 42 px tall, and "Missed it" and "Fully" underneath. A chosen button is filled: `l1` red, `l2` orange, `l3` gold, `l4` olive green, `l5` green, with white numbers ([[paintRatings]]). These five colours are written out here rather than taken from the palette, so they're the same in light and dark.

**Yes / Partly / No** (`.seg`): three equal buttons; the chosen one fills green, gold or red.

**Auto / Light / Dark** (`.tseg`, on the More screen but styled here): the same shape; the chosen one fills blue.

**The intention card** (`.intent`): soft gold with a gold border (in light mode the border is missing; see [[src/css/0010-colors.css]]), the text in the serif.

**The therapy flag** (`.flagrow`): a soft blue strip with a check box; the ✓ is invisible (transparent) until the row is `on`, when the box fills blue.
