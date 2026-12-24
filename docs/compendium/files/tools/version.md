---
title: Bumping the version
summary: One command to raise the version in sw.js and rebuild.
---
@@ ^
Reads the current version from `sw.js`, raises it by one (or to the number given, which must be higher), writes it back, and runs the build so the More screen shows it. The new number also names the service worker's cache, which is what makes phones pick up the new version.
