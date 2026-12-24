---
title: The GitHub check
summary: What GitHub runs on every push to main.
---
@@ ^
On every push to `main` (or by hand), on a fresh Ubuntu machine with Node 22: install the tools; check `index.html` matches `src/`; check this compendium is up to date with the code; lint; run the smoke test; run every live example; and keep the smoke test's screenshots for two weeks, to look at when something fails. A red cross on the commit means one of these failed.
