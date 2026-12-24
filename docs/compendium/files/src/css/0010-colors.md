---
title: Colours
summary: Every colour as a named custom property, for light, and the same names with dark values.
---
See [[styles-and-themes|Styles and themes]] for the table of what each colour is for.

@@ ^
**Light** (`:root`): the page, card, text and line colours; navy and a lighter blue for the accent; green, amber and red for good, warning and bad; the chart lines' blue, orange and teal (`--s1`…`--s3`); the calendar's four shades (`--h1`…`--h4`); the corner radius and card shadow; and the two font stacks (a serif for headings, the phone's own font for the rest). `color-scheme: light` tells the browser to draw its own controls (date and time pickers, scrollbars) light.

Two lines here name themselves: `--field: var(--field)` and `--gold-line: var(--gold-line)`. A custom property that refers to itself is invalid, so in light mode text boxes and score buttons have no background colour of their own (they show the white card behind) and the intention card and earned achievements have no gold border. See the [review list](#/issues).

@@ "html[data-theme='dark']"
**Dark**: the same names with dark values, switched on by `data-theme="dark"` on `<html>` (set by the theme script in [[src/index.template.html]]). Here `--field` and `--gold-line` are set properly. The calendar's shades run from dark blue to sky blue, so the best days are the brightest.
