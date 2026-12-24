---
title: Installing and offline updates
summary: The Install button, the iPhone steps, registering the service worker, and reloading once a new version takes over.
---
See [[pin-themes-offline|PIN, themes and offline]].

@@ ^
**`deferred`**: the browser's install offer, kept until the Install button is tapped.

@@ standalone
**`standalone`**: true when the app is already running installed (from the home screen).

@@ isIOS
**`isIOS`**: an iPhone or iPad, including iPads that say they're a Mac (they're told apart by having a touch screen).

@@ "window.addEventListener('beforeinstallprompt', e => {"
Chrome and Edge offer installing with `beforeinstallprompt`. The app holds the offer back and shows its own **Install** button in the header instead.

@@ "window.addEventListener('appinstalled', () => {"
Once installed, the button goes.

@@ "if (!standalone && isIOS) $('#installBtn').hidden = false;"
Safari has no install offer, so on an iPhone or iPad not yet installed, the button shows anyway…

@@ "$('#installBtn').onclick = async () => {"
…and tapping it opens the three Add-to-Home-Screen steps. Elsewhere it shows the browser's own install prompt.

@@ "if ('serviceWorker' in navigator && location.protocol !== 'file:') {"
**The service worker** ([[sw.js]]) is registered, except when the page is opened as a file, where service workers can't run. `updateViaCache: 'none'` makes the browser always check the network for a new `sw.js`, and every time the app comes back to the front it asks for an update check.

When a new version takes over (`controllerchange`), the page reloads once so you're on the new code, but only if a service worker was already in charge when the page opened (not on the very first visit), and not while you're typing in a box.
