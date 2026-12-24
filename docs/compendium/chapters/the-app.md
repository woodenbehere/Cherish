---
title: What the app does
summary: The five screens, what each one is for, and where each one lives in the code.
shots: 390-light-5-sample-today, 390-dark-5-sample-therapy
---
Cherish is a private notebook for a husband working on his marriage, with a week's preparation for therapy built in. It has five screens, chosen with the tab bar at the bottom:

| Tab | What it's for | Code |
|---|---|---|
| ✎ **Today** | The daily check-in: six 1–5 scores, what you did, wins, struggles, triggers, her world, tomorrow's intention, a journal, screenshots, a flag for therapy | [[today]] and [[photos]] |
| ▦ **Calendar** | A month at a glance, each day shaded by its Seen·Felt·Appreciated average, with marks for flags, sessions, screenshots and intentions | [[calendar]] |
| 🗨 **Therapy** | The countdown to the next session, the agenda, this week against last, homework, everything written since the last session, session notes and the printout | [[therapy]] |
| ↗ **Progress** | Streaks, two charts and nineteen achievements | [[progress]] |
| ⚙ **More** | Appearance, session day and time, reminders, PIN, backup, erase, and the version | [[more]] |

!shot 390-light-5-sample-today | The Today screen, filled with made-up sample entries

Around those screens sit the things every app of this kind needs: the PIN lock, the install button, offline support and updates ([[app]]), and the shared helpers for dates, saved data and switching screens ([[core]]).

## Where the data lives

Nothing leaves the phone. Entries, sessions, topics and settings are one object, saved as text in the browser's `localStorage` under the key `cherish-v1` ([[the-journal|The journal and how entries are kept]]). Screenshots are too big for that, so they live in the browser's IndexedDB database, `cherish-media`, and a day only keeps their ids ([[screenshots|Screenshots]]). **Export backup** writes both into one file.

## A day in the app

1. In the evening, open Today. Yesterday's intention is at the top: tap Yes, Partly or No.
2. Tap a score for each of the six rows. Each tap saves at once.
3. Write what happened. The text saves half a second after you stop typing.
4. Set tomorrow's intention. Flag the day, or add a topic, if it belongs in Monday's session.
5. On Monday, the Today screen shows a banner, and the Therapy screen has the week ready: open it, or print it.

!shot 390-dark-5-sample-therapy | The Therapy screen in dark mode, with the sample week summed up
