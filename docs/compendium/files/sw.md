---
title: The service worker
summary: Keeps a copy of the app for offline use, fetches the page network-first so updates show at once, and leaves the compendium alone.
---
A service worker is a small script the browser keeps running beside the app's address, able to answer the app's requests itself. See [[pin-themes-offline|PIN, themes and offline]].

@@ ^
**`VERSION`** is the one place the version is written (`tools/version.mjs` raises it). It names the cache. **`ASSETS`** is what's stored when the worker installs: the page, the manifest and the three icons.

@@ "self.addEventListener('install'"
**Install**: fetch every asset fresh (`cache: 'reload'`, skipping the browser's own cache) into a cache named for this version, then take over at once (`skipWaiting`) rather than waiting for every open copy of the app to close.

@@ "self.addEventListener('activate'"
**Activate**: delete this app's own older caches (names starting `cherish-`, checked by **`OWN_CACHE`**), and take charge of open pages straight away (`clients.claim`). All the Parden Web Apps share one address, `woodenbehere.github.io`, and so one set of caches; clearing only its own means an update to this app no longer deletes the other apps' offline copies, or the Code Compendium's. The page reloads itself once when that happens ([[app/0260-install-offline.js]]).

@@ "self.addEventListener('fetch'"
**Answering requests.** Only this site's `GET` requests; anything else goes straight to the network.

@@ "// The Code Compendium next door"
Requests under `compendium/` are left alone: this book has its own service worker and cache.

@@ "// The page itself"
**The page**: network first, bypassing the browser's cache, and the fresh copy is kept as `index.html`. Offline, the kept copy is used. This is why an update shows up the next time the app is opened online.

@@ "e.respondWith(caches.match(req"
**Everything else** (icons, manifest): from the cache if it's there, otherwise fetched and, if it worked, cached for next time.

@@ "self.addEventListener('notificationclick'"
**Tapping the session-day notification** brings the app to the front, or opens it if it isn't running.
