---
title: The page
summary: The head, the theme script, and every screen's markup, with markers where the styles and the script go.
---
The page the build fills in. Every screen and pop-up is in it from the start; the script fills in the parts that change and shows one screen at a time.

@@ ^
**The head**: the title, a description, the navy theme colour for the phone's status bar, the manifest (for installing), the icon, and two lines that let an iPhone run it full-screen from the home screen with the name "Cherish".

@@ "<script>"
**The theme script** runs before the styles, so the page is drawn in the right colours from the first frame. It reads the saved theme straight from `cherish-v1` (Auto if there's none), works out light or dark (asking the phone for Auto, and listening for changes), sets `data-theme` on `<html>`, and leaves `window.__cherishTheme` for the More screen to call. It's written in old-style, compact JavaScript because it sits in the template, outside the build. See [[pin-themes-offline|PIN, themes and offline]].

@@ "<style>"
The build puts the eleven stylesheets here, joined ([[css]]).

@@ "<div id="lock""
**The lock screen**: a heart, the name, the message line, four dots, an empty keypad that [[buildPad]] fills, and **Forgot PIN?**. Hidden until [[lockIfNeeded]] shows it.

@@ "<header class="top">"
**The header**: the heart, "Cherish" and "Seen · Felt · Appreciated", and the **Install** button, hidden until it's useful.

@@ "<!-- TODAY -->"
**Today**: the banner spot, the date bar with its arrows, the Jump-to-today spot, then the cards in order: yesterday's intention (hidden until needed), Seen · Felt · Appreciated with three empty score rows, Us & me with three more, The day, Her world, Screenshots & photos, Tomorrow's intention, Journal, and the therapy flag with the topic box. Each writing box has a `data-k` naming its key ([[TEXT_KEYS]]).

@@ "<section class="view" id="v-cal">"
**Calendar**: the stat tiles, the month heading with its arrows, the grid, and two legends.

@@ "<section class="view" id="v-therapy">"
**Therapy**: the countdown card, My agenda (list, box, flagged days), This week at a glance, Homework, From my week (wins, struggles, triggers, her world, screenshots), the two buttons, and Session history.

@@ "<section class="view" id="v-progress">"
**Progress**: the tiles, the range buttons, the daily chart with its legend and table, the weekly bars, and the achievements grid.

@@ "<section class="view" id="v-more">"
**More**: Appearance, Therapy schedule, Reminders, PIN lock, Backup and Reset, then the footer: "a Parden Web App", the email link to jdparden@gmail.com, the Venmo link, a note that entries never leave the device, and the version line.

@@ "<nav class="tabs" id="tabs">"
**The tab bar**: five buttons, each with a `data-v` naming its screen ([[go]]).

@@ "<div class="modal" id="sessionModal">"
**Log a session**: date, takeaways, homework (one per line), focus, and Save, Cancel and Delete.

@@ "<div class="modal" id="pinModal">"
**Set a PIN**: the PIN twice, with `inputmode="numeric"` so phones show a number pad, and a line for errors.

@@ "<div id="viewer""
**The screenshot viewer**: the picture, and a bar with its date, the caption box, Done, Open this day and Delete.

@@ "<div class="modal" id="iosModal">"
**Install on iPhone / iPad**: the three Add-to-Home-Screen steps.

@@ "<div class="saved" id="savedPill">"
The Saved pill, the toast, and the hidden block the printout is written into.

@@ "(() => {"
**The script**: the build puts the 27 script files here, joined, inside `(() => { 'use strict'; … })()`. The wrapper keeps the app's names private to it, as in the original single file; `'use strict'` turns some silent mistakes into errors. See [[code-layout|How the code is laid out]].
