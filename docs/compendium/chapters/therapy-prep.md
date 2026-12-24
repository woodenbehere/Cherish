---
title: Therapy prep
summary: The week since the last session, this week against the last, the agenda, homework, session notes and the printout.
shots: 390-light-5-sample-therapy, 390-dark-5-sample-therapy
---
The Therapy screen turns a week of evenings into something to walk into a session with. It's drawn by [[renderTherapy]] each time you open it.

!shot 390-light-5-sample-therapy | The Therapy screen with a made-up week

## "This week" means since the last session

Not Monday to Sunday: the week runs from the **previous session** to today ([[weekWindow]]). If the session is on Monday evening, then on Thursday the week is Monday to Thursday; on Monday afternoon, before the session, it's last Monday to today, eight days. The **prior week** is the seven days before that, for comparison. [[prevSession]] finds the start ([[days-and-dates|Days and dates]]).

## The week summed up

[[weekData]] gathers, for the days in the week:

- each of the six scores averaged ([[statFor]]), this week and the prior week;
- how many days were logged;
- intentions kept: the intentions set the day **before** each day in the week, since that's when they were due;
- every win, struggle, trigger (with how it was handled) and "her world" note, each with its day;
- the flagged days.

The comparison table shows each score's change as an arrow ([[arrow]]): ▲ green or ▼ red with the size of the change, or "steady" when it moved less than 0.15, so noise from one different evening isn't shown as a trend.

```try
id: arrows
title: Up, down or steady
kind: rules
show: arrow, fx
ideas: Make the table more sensitive: change `0.15` to `0.05` | Show changes as percentages instead of points
---
const pairs = [[4.0, 3.7], [3.3, 3.4], [3.6, 3.5], [2.8, 3.6], [null, 3.2], [4.2, 4.2]];
table(pairs.map(([now, prev]) => [fx(now), fx(prev), arrow(now, prev).replace(/<[^>]+>/g, '')]), ['this week', 'prior week', 'shown as']);
```

## The agenda

Topics come from two places: **Add a topic for therapy** on the Today screen (which remembers the day it was about) and the box on the Therapy screen. They're kept in `S.topics` ([[addTopic]]). Checking one off marks it discussed; the last five discussed stay visible, crossed out, under the open ones. × deletes a topic.

## Homework and session notes

**Log a session** opens a sheet ([[openSession]]) with the date (the last session, by default), key takeaways, homework (one item per line) and a focus for the week. Each line of homework becomes a checkbox on the Therapy screen until the next session is logged. Editing a session keeps the ticks on lines whose wording didn't change. The history lists every session, newest first, each with **Edit**.

## The countdown

The blue card at the top shows the next session's day and time and how far off it is: "in 4 days", "tomorrow", "today, in 3 hours", or "in 40 minutes". The therapist's name, if set on the More screen, goes beside "Next session".

## The printout

**Print / PDF summary** ([[therapy/0160-print-summary.js]]) builds a separate, hidden block of plain HTML, `#printArea`, and calls the phone's print dialog, where "Save as PDF" is one of the printers. The print stylesheet ([[src/css/0110-footer-print.css]]) hides everything else and shows only that block, in black on white whatever the app's theme. It holds the agenda, the scores against the prior week, homework, wins, struggles, triggers, her world, the flagged days with their journal, and the week's screenshots on a page of their own. The code waits for every picture to load before printing, so none comes out blank.
