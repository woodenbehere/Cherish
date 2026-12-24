---
title: The More screen
summary: Filling in the settings, and saving each one the moment it changes.
shots: 390-light-5-sample-more
---
@@ ^
**`renderMore()`** puts the saved settings into the screen: session day and time, the therapist's name, the re-lock delay, the version and its date, which theme button is on, whether a PIN is set (and so whether the button says Set or Change, and whether Remove shows), when the last backup was made, and what the browser says about notifications.

@@ "$('#s-day').onchange = e => {"
Each setting saves as soon as it changes. The session day is stored as a number, 0 for Sunday.

@@ "$('#s-time').onchange = e => {"
The session time is saved as the time box gives it, `'18:30'`; clearing the box is ignored, so there's always a time.

@@ "$('#s-therapist').oninput = e => {"
The therapist's name saves on every keystroke (it's short); it appears on the Therapy screen and the printout.

@@ "$$('#themeSeg button').forEach("
**Auto / Light / Dark**: saves the choice and passes it to the theme script at the top of the page, which applies it at once ([[pin-themes-offline|PIN, themes and offline]]).

@@ "matchMedia('(prefers-color-scheme: dark)').addEventListener?"
When the phone switches between light and dark while the calendar is open, the calendar is redrawn, because its day numbers' colours are chosen in code for the theme that was on when it was drawn. (The rest of the screen follows by itself, through the stylesheet.)

@@ "$('#s-relock').onchange = e => {"
**Lock again after leaving the app**: immediately, or after 1, 5 or 15 minutes away, in seconds.
