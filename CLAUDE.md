# Cherish — working notes

The app's source is `src/` (see CODEMAP.md). `index.html` is built from it; **never edit index.html by hand** — a hand edit is overwritten by the next build, and CI fails while index.html and src/ disagree.

The script files run in one shared scope inside the `(() => { 'use strict'; … })()` in `src/index.template.html`, so the app's names are not on `window`: tests that need dates or state work them out themselves or read `localStorage`.

Never put real entries, names or photos in the repo, screenshots, tests or sample data. Sample history must be made up and generic.

## Releasing a change

1. Edit `src/`. New files: `src/js/<folder>/NNNN-name.js`, numbered to run in the right place, starting with a one-line `/* title */` comment.
2. `node tools/version.mjs` bumps `VERSION` in `sw.js` and rebuilds; `APP_VERSION` (shown on the More screen) follows it automatically.
3. `node tools/codemap.mjs`, `npx eslint src/js`, `node tools/build.mjs --check`, `node tools/smoke.mjs` (all must pass), then look at the screenshots in `smoke-out/`.
4. If the storage format changes, migrate old data on load and test with a sample of the old format.
5. Add a section to `CHANGELOG.md`.
6. Commit and push to `main`. CI runs the build check, lint and the smoke test. GitHub Pages serves the repo root.
