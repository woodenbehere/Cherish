---
title: What you can do on the Today screen
summary: Autosaving the writing boxes, answering yesterday's intention, the flag, the day arrows and adding a topic.
---
These lines run once, at start-up, and connect the Today screen's boxes and buttons to the code.

@@ ^
**`typeT`**: the half-second autosave timer.

@@ "TEXT_KEYS.forEach(k => {"
**Autosave.** Each writing box, found by its `data-k`, gets an `input` handler: the text goes into the current day straight away, then the save waits until you've paused for half a second ([[the-journal|The journal and how entries are kept]]). One timer is shared by all the boxes, which is fine because the text is already in `S`: the save writes everything.

@@ "$$('#keptSeg button').forEach(b =>"
**Yes / Partly / No.** The answer is stored on the **previous** day's entry, as `kept`, beside the intention it answers. Tapping the chosen answer again clears it.

@@ "$('#flagRow').addEventListener('click', () => {"
**Bring this day to therapy** turns the day's `flagged` on or off. Flagged days are listed on the Therapy screen and printed with their journal.

@@ "$('#prevDay').onclick = () => {"
The ‹ arrow goes back a day…

@@ "$('#nextDay').onclick = () => {"
…and › goes forward, never past today.

@@ addTopic
**`addTopic(text, from)`** adds a topic to the therapy agenda: trimmed, ignored if empty, with the day it was added and, from the Today screen, the day it's about. Returns whether it added one.

@@ "$('#quickTopicBtn').onclick = () => {"
**Add** under "Add a topic for therapy" adds the topic, about the day being shown, and confirms with a toast…

@@ "$('#quickTopic').addEventListener('keydown', e => {"
…and Enter in the box does the same.
