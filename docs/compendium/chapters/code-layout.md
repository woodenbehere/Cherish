---
title: How the code is laid out
summary: One page built from 27 small script files and 11 stylesheets that run as one, in number order.
---
The app is a single web page, `index.html`, plus a service worker ([[sw.js]]), a manifest and three icons. But nobody edits `index.html`: it's **built** from the files in `src/` ([[build-and-tools|The build and the tools]]).

```
src/index.template.html     the page: all the markup, with markers where the styles and script go
src/css/NNNN-name.css       11 stylesheets, joined in number order
src/js/<folder>/NNNN-name.js  27 script files, joined in number order
src/types/app.d.ts          the shape of the saved data, for VS Code's autocomplete
```

## One script, cut into files

The files aren't modules. The build joins them, in the order of their numbers, back into one script, and the template wraps that script in `(() => { 'use strict'; … })()`, exactly as the original single file was. So:

- **Every top-level name is visible to every file.** A function in `today/` calls one in `photos/` with no `import`.
- **None of them is visible outside.** The wrapper keeps the app's names off `window`, so a test or the browser console can't reach `S` or `renderToday` directly. (The smoke test reads `localStorage` instead.)
- **Order matters for code that runs at once.** Functions are hoisted, so one can call another defined in a later file. But a statement like `$('#prevDay').onclick = …` runs as the script reaches it, so the start-up lines are last, in [[app/0270-start-up.js]].

The numbers go up in tens across all folders, in the order the code runs:

| Numbers | Folder | What |
|---|---|---|
| 0010–0040 | [[core]], [[data]] | helpers, saved data, the six scores, reading a day |
| 0050–0060 | [[photos]] | screenshot storage and viewer |
| 0070 | core | session timing |
| 0080–0090 | [[today]] | the Today screen |
| 0100 | photos | screenshot buttons |
| 0110 | core | streaks |
| 0120 | [[calendar]] | the Calendar screen |
| 0130–0160 | [[therapy]] | week summary, Therapy screen, session log, printout |
| 0170–0190 | [[progress]] | Progress screen, charts, achievements |
| 0200–0220 | [[more]] | settings, reminders, backup |
| 0230–0270 | [[app]], core | PIN, resume, navigation, install, start-up |

The folders interleave (photos appears twice, core four times) because the original script was one file written top to bottom, and the split kept its order exactly. That's what makes it provable that the split changed nothing.

## The page and the styles

[[src/index.template.html]] holds all the markup: every screen exists in the page from the start, and [[go]] shows one by giving its `<section>` the class `active`. The eleven stylesheets ([[css]]) follow the page from top to bottom: colours, page, cards and forms, Today, banners and tabs, calendar, screenshots, lists, progress, lock and pop-ups, footer and print.

**CODEMAP.md** in the repo lists every file and name with a link to its line, for VS Code.
