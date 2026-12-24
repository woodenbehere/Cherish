# Cherish · Seen · Felt · Appreciated

A private daily check-in, journal and therapy-prep app for a husband working on his marriage. Score the day from her side (seen, felt, appreciated), how close you were and how you carried yourself; write down wins, struggles, triggers, her world and tomorrow's intention; attach screenshots; and walk into each therapy session with the week summed up and printable. Everything stays on the phone. It works offline, installs to the home screen, has light, dark and auto themes, and can be locked with a PIN.

Use it: https://woodenbehere.github.io/Cherish/

A Parden Web App, 2026.

**Code Compendium:** https://woodenbehere.github.io/Cherish/compendium/ explains every line of the code, with live examples you can edit and run, screenshots (made-up sample entries only) and a list of problems found. It installs as its own app (the Cherish heart with a CC seal).

## Working on the code

The app is one page, `index.html`, but that file is **built** from the sources in `src/`. Edit `src/`, never `index.html`.

```
src/
  index.template.html      the page: head, all the markup, and the (() => { … })() the script runs in
  css/NNNN-name.css        the styles, one file per part of the page
  js/core/                 helpers, saved data, dates, session timing, streaks, switching screens
  js/data/                 the six daily scores and the journal fields
  js/photos/               screenshots: IndexedDB storage, thumbnails, viewer, buttons
  js/today/                the Today screen (check-in and journal)
  js/calendar/             the Calendar screen
  js/therapy/              the Therapy screen: week summary, agenda, homework, session log, printout
  js/progress/             the Progress screen: stats, charts, achievements
  js/more/                 settings, reminders, backup
  js/app/                  PIN lock, coming back to the app, install and offline, start-up
  types/app.d.ts           the shape of the saved data, for autocomplete
tools/                     build, code map, version bump, smoke test
CODEMAP.md                 every file and every top-level name, with links (generated)
compendium/                the Code Compendium app (built; its data is generated)
docs/compendium/           the compendium's chapters and explanations (written by hand)
```

The script files all run in one shared scope, in the order of their numbers, exactly as if they were one script; the template wraps them in `(() => { 'use strict'; … })()`, as the original single file did, so none of the app's names leak onto `window`. A function in `today/` can call one in `photos/` with no imports. Numbers go up in tens, so a new file can slot in between two others.

**[CODEMAP.md](CODEMAP.md)** lists every file and every top-level name with a link to its line. In VS Code, Ctrl+P and a file name, or Ctrl+Shift+O and a function name, gets you anywhere fast.

### In VS Code

Open the folder and accept the recommended extensions (Prettier and ESLint). Then:

- **Ctrl+Shift+B** builds `index.html`.
- **Terminal › Run Task** has the rest: unminified build for debugging, lint, code map, and a local server.
- Saving a `.js` or `.css` file formats it with Prettier.
- `index.html` and `CODEMAP.md` open read-only, as a reminder that they're generated.

### Commands

| Command | What it does |
|---|---|
| `node tools/build.mjs` | Build `index.html` (minified, names kept) |
| `node tools/build.mjs --dev` | Build it unminified, easier to debug in the browser |
| `node tools/version.mjs` | Bump the version (in `sw.js`; the More screen follows) and rebuild |
| `node tools/codemap.mjs` | Refresh CODEMAP.md and the linter's list of names |
| `npx eslint src/js` | Lint: undefined names, duplicate keys and the like |
| `node tools/smoke.mjs` | Open the app at 344, 390 and 884 px in light and dark, walk through every screen, then fill it with made-up sample history and photograph each screen |

### Releasing a change

See [CLAUDE.md](CLAUDE.md). In short: edit `src/`, `node tools/version.mjs`, run the checks, add to CHANGELOG.md, push. GitHub Actions re-runs the build check, lint and the smoke test.

### Where to change things

| To change | Look in |
|---|---|
| The six scores' names and hints | `src/js/data/0030-scores.js` |
| Colours (light and dark) | `src/css/0010-colors.css` |
| Achievements | `src/js/progress/0190-achievements.js` |
| What the printout includes | `src/js/therapy/0160-print-summary.js` |
| The reminder event (.ics) | `src/js/more/0210-reminders.js` |
| Default session day and time | `defaults()` in `src/js/core/0020-saved-data.js` |
| Footer links | `src/index.template.html` |

### Saved data

Entries live in the browser's `localStorage` under `cherish-v1` (see `src/types/app.d.ts`); screenshots live in IndexedDB (`cherish-media`). Nothing is sent anywhere. **Export backup** on the More screen writes both to one JSON file.
