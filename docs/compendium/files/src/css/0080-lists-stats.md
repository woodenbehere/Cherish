---
title: Lists, tiles and tables
summary: The calendar's intention dot, legends, stat tiles, check lists, the comparison table, and small helpers.
---
@@ ^
**The intention dot**: an 8 px circle at the bottom right of a calendar cell; its colour comes from [[renderCal]]. (It belongs with the calendar's styles in [[src/css/0060-calendar.css]]; it's here because it was added later, after the lists.)

**Legends**: small grey text with little colour squares. **Stat tiles**: two per row on a phone, four from 560 px wide, each a card with a big serif number in the accent's text colour.

**Lists**: rows separated by hairlines; the text keeps its line breaks; a small grey line underneath for dates. A **done** row is crossed out and grey. **`.ck`**: a rounded check box that fills blue when on. **`.x`**: the grey × for deleting.

**The comparison table**: full width; the number columns right-aligned, never wrapped, with digits of equal width so decimals line up. `.up` green, `.down` red, `.flat` grey ([[arrow]]).

**Small things**: `.pill` (a rounded blue tag, for flagged days), `.empty` (grey italic "Nothing logged."), the folding session history boxes, and `.daylink` (underlined links to a day).
