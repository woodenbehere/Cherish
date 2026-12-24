---
title: The calendar grid
summary: The month heading, seven columns of square day cells, and where each mark sits in a cell.
---
@@ ^
**The heading**: ‹ month and year › with the name in the serif. **The grid**: seven equal columns, 5 px apart, day letters on top. Each **cell** is square, rounded, with the day number at the top left; the shade, border and text colour are set by [[renderCal]] in the cell's own `style`. `.out` cells (before the 1st) are invisible but keep their place; **today** has a gold outline just outside the cell; **future** days are faded.

The marks are positioned in the corners: ⚑ top right, 📷 just under the number, 🗨 bottom left. (The intention dot, bottom right, is styled in [[src/css/0080-lists-stats.css]].)
