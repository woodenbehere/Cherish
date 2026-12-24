---
title: The Therapy screen
summary: The countdown, the agenda, this week against the last, the week's writing and screenshots, homework and session history.
shots: 390-light-5-sample-therapy, 390-dark-5-sample-therapy
---
See [[therapy-prep|Therapy prep]].

@@ ^
**`renderTherapy()`** draws the whole screen, top to bottom. First, **the countdown**: the next session's moment, the hours until it, and the whole days until it, counted between day keys so that tonight at 11 p.m. and tomorrow at 6:30 p.m. are "tomorrow", not "in 0 days". Under an hour it counts minutes. The therapist's name goes beside "Next session" if one is set, escaped like anything typed.

@@ renderTherapy / const tl = $('#topicList');
**The agenda**: open topics first, then the last five discussed, crossed out. Each shows when it was added and, if it came from a different day's Today screen, which day it was about. The check box marks it discussed (with the date); × deletes it, at once, with no question asked.

@@ renderTherapy / const W = weekData();
**The week**: [[weekData]] once, then the flagged days as links, the date range and days logged, and the comparison table (six scores, this week and prior, with [[arrow]]; and intentions kept). Below it, the wins, struggles, triggers (with "→ how I handled it" in grey) and her-world notes, each with its day as a link that opens that day on Today. Then the week's screenshots, dated.

@@ renderTherapy / const last = lastSessionLog();
**Homework**, from the latest logged session: one checkbox per item. Ticking one saves and checks achievements (finishing all of a session's homework earns one).

@@ renderTherapy / const hist = [...S.sessions]
**Session history**, newest first: each session folds open to show its takeaways and homework, and has **Edit**.

@@ "$('#topicAdd').onclick = () => {"
**Add** on the Therapy screen adds a topic (with no "about" day) and redraws…

@@ "$('#topicInput').addEventListener('keydown', e => {"
…and Enter does the same.
