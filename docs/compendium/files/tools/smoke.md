---
title: The smoke test
summary: Opens the built app in headless Chrome at three widths in light and dark, uses every screen, then photographs it with made-up history.
---
See [[build-and-tools|The build and the tools]]. Every screenshot in this book comes from here.

@@ ^
Finds Playwright and Chrome, and the folder for the screenshots (`smoke-out/`, or `--out=`).

@@ "const TYPES ="
A tiny web server for the project folder on a free port, so the page, service worker and manifest load as they do on GitHub Pages.

@@ "const SAMPLE_SHOT"
A made-up screenshot to attach: a picture of grey and blue message bubbles with no words in them.

@@ "const browser ="
Chrome starts once; each width (344 px folded, 390 px iPhone, 884 px unfolded) and theme gets a fresh, empty browser profile. Any script error or console error is collected as a problem.

@@ "const shot = async"
**Screenshots.** For a full-page shot the window is first made as tall as the page, so the fixed tab bar sits at the bottom of the picture instead of floating in the middle.

@@ "await step('footer version'"
**The version**: opens More and checks it shows "Version N" with the number from `sw.js`.

@@ "/* ---- Cherish's own walk-through ---- */"
**Using the app.** The app's code is wrapped out of reach, so the test works out today's date itself and checks results in `localStorage`:

1. Score Seen 4 and Felt 3, write a win and an intention; check they were saved (after the half-second autosave).
2. Flag the day and add a topic; check both.
3. Attach the sample screenshot; check a thumbnail appeared. Wait for the "Screenshot added" toast to go, then photograph the screen.
4. Try the day arrows and Jump to today.
5. Open Calendar, Therapy, Progress and More, checking each shows.
6. Log a session with takeaways and homework; check it saved.
7. Set PIN 1234, reopen, check the lock shows, type 1234, check it opens.

@@ "/* ---- made-up sample history"
**Sample history for the pictures**: 45 days of made-up entries (generic wins like "Cooked together", "Busy week at work, seems tired", a trigger every ninth day, flags), two topics, one session with homework, therapist "Dr. Sample". The numbers come from a fixed pseudo-random sequence, so every run draws the same pictures, and drift upward so the charts have a shape.

@@ "await step('sample history: checks and pictures'"
Attach the sample screenshot with a caption (photographing the viewer), wait for the toast to fade, then photograph every screen, and check the calendar's best streak.

@@ "await browser.close();"
Report the problems and fail, or say it passed.
