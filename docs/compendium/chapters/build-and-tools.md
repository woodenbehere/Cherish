---
title: The build and the tools
summary: How src/ becomes index.html, how the version is kept in one place, and the checks run on every push.
---
## Building

`node tools/build.mjs` ([[tools/build.mjs]]) reads the template, joins the stylesheets and the scripts in number order, minifies them with esbuild (spaces and comments go, **names stay**), and writes `index.html`. `--dev` writes it unminified, which is easier to step through in the browser's debugger.

## The version

The version lives in one place: `VERSION = 'cherish-vN'` (cherish-v17 as this was written) in [[sw.js]]. The build copies the number into [[APP_VERSION]], which the More screen shows. `node tools/version.mjs` ([[tools/version.mjs]]) raises it by one and rebuilds. Changing `VERSION` is also what makes phones fetch the new version: the service worker's cache is named after it.

## The checks

| Command | What it checks |
|---|---|
| `node tools/build.mjs --check` | `index.html` matches `src/`: nobody edited the built file by hand |
| `npx eslint src/js` | Undefined names, duplicate keys, unused code and the like ([[eslint.config.mjs]]) |
| `node tools/smoke.mjs` | Opens the app in headless Chrome at 344, 390 and 884 px, light and dark; scores a day, writes, adds a screenshot, visits every screen, logs a session, sets a PIN and unlocks; then fills it with sample history and photographs every screen ([[tools/smoke.mjs]]) |
| `node tools/compendium.mjs --check` | This book is up to date with the code |
| `node tools/try-check.js` | Every live example in this book runs |

GitHub runs all of them on every push ([[.github/workflows/check.yml]]).

## Proving the restructure changed nothing

When the app was split from one file into `src/`, the original script and the joined files were both minified the same way and compared character by character: identical, apart from the version number. Minifying throws away comments and formatting, so what's left is what the browser runs.

## The other tools

- [[tools/codemap.mjs]] writes CODEMAP.md and the list of names the linter accepts as defined.
- [[tools/compendium.mjs]], [[tools/tries.mjs]], [[tools/try-check.js]] and [[tools/compendium-shots.py]] build this book.
- `.vscode/` makes Ctrl+Shift+B build, formats on save, and marks `index.html` read-only.
