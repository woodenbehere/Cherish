---
title: The calendar, streaks and progress
summary: Shading a month by how she was cherished, counting streaks and kept intentions, two hand-drawn charts, and nineteen achievements.
shots: 390-light-5-sample-cal, 390-light-5-sample-progress
---
## The calendar

!shot 390-light-5-sample-cal | The calendar with made-up sample history: shaded days, dots for intentions, a flag

[[renderCal]] draws the month as a seven-column grid of `<div>`s, with blank cells before the 1st so it lands on the right weekday. Each logged day is shaded by its Seen·Felt·Appreciated average ([[sfa]]), in four steps of blue ([[sfaColor]]):

```try
id: shades
title: The calendar's four shades
kind: art
show: sfaColor
ideas: Make the top shade harder to reach: change `4.5` to `4.8` | Give a fifth shade to perfect days: add `if (v === 5) return 'var(--s3)';` first
---
const vals = [1, 1.7, 2.4, 2.5, 3, 3.4, 3.5, 4, 4.4, 4.5, 5];
const cells = vals.map((v, i) => `<g transform="translate(${i * 46},0)"><rect width="40" height="40" rx="8" fill="${sfaColor(v)}" stroke="var(--line)"/><text class="lbl" x="20" y="56" text-anchor="middle">${v}</text></g>`).join('');
svg(`<svg viewBox="0 0 ${vals.length * 46} 62">${cells}</svg>`, { width: 520, caption: 'Average of Seen, Felt and Appreciated → shade (the app\'s own colours for this theme)' });
```

On top of the shade, small marks: ⚑ a day flagged for therapy, 🗨 a logged session, 📷 screenshots, and a coloured dot for yesterday's intention answered (green yes, gold partly, red no). Today has a gold outline; future days are faded and can't be opened. Tapping a past day opens it on Today.

## Streaks

[[streaks]] gives three numbers:

- **Current**: counting back from today (or from yesterday, if today isn't logged yet, so the streak doesn't look broken all evening) while each day is logged.
- **Best**: the longest run of consecutive logged days ever.
- **Total**: days logged.

A day counts when any score is set ([[isLogged]]).

```try
id: streaks
title: Counting a streak
kind: logic
show: streaks
cut: S
inputs: Logged today = 0 | Not yet today = 1 | Missed yesterday = 2
ideas: Make a gap of two days in the middle and watch Best | Count a day with only a journal entry: change isLogged in its file and come back
---
S = { days: {} };
const logged = [0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 13].filter(i => i >= input);
if (input === 2) logged.unshift(0);
for (const i of logged) S.days[addDays(todayStr(), -i)] = { seen: 4 };
const r = streaks();
print('Days logged (days ago): ' + logged.join(', '));
table([[r.cur, r.best, r.total]], ['current streak', 'best streak', 'days logged']);
```

## Kept intentions

[[intentionStats]] looks at days that had an intention **and** an answer: yes counts 1, partly ½, no 0. The percentage is points over answered intentions. Unanswered ones aren't counted against you.

```try
id: intentions
title: Intentions kept, as the app counts them
kind: logic
show: intentionStats
cut: S
ideas: Count partly as nothing: change `0.5` to `0` | Count unanswered intentions as missed: change `d.intention && d.kept` to `d.intention`
---
S = { days: {
  '2026-12-14': { intention: 'Coffee before work', kept: 'yes' },
  '2026-12-15': { intention: 'Ask about her day', kept: 'partly' },
  '2026-12-16': { intention: 'No phone at dinner', kept: 'no' },
  '2026-12-17': { intention: 'Plan Saturday', kept: 'yes' },
  '2026-12-18': { intention: 'Thank her for the laundry' },
} };
const r = intentionStats(Object.keys(S.days));
print(`${r.pts} points from ${r.n} answered intentions = ${r.pct}% kept (the unanswered one isn't counted)`);
```

## The Progress screen

!shot 390-light-5-sample-progress | Progress with sample history: stats, the daily chart, intentions by week, achievements

Four tiles (current and best streak, the Seen·Felt·Appreciated average over the last 30 logged days, sessions logged), then two charts drawn by hand as SVG text, with no chart library ([[progress/0180-charts.js]]):

- **Daily scores** ([[drawLine]]): three lines over 30, 90 or 365 days, one per entry in [[SERIES]]: Seen·Felt·Appreciated, Connection, My conduct. A day not logged breaks the line rather than dropping it to zero. Dragging across shows a crosshair and that day's three numbers; **Show as table** lists them.
- **Intentions kept, by week** ([[drawBars]]): one bar per week, the weeks lined up with your therapy sessions.

## Achievements

Nineteen, in [[ACH]]: each is an id, an emoji, a name, a description and a test. [[achCtx]] counts everything once (streaks, intentions kept and the longest run of them, days with "her world" written, journal entries, perfect 5·5·5 days, sessions, finished homework), and [[checkAchievements]] runs every test against it after each change, recording the date of any newly passed and announcing it in a gold toast. Once earned, an achievement stays earned.

```try
id: achievements
title: Which achievements a sample history earns
kind: rules
show: ACH, achCtx
cut: S
ideas: Make the sample 30 days long: change `14` to `30` | Mark every intention kept: change the `kept` line to always 'yes' | Add a session: push one into S.sessions
---
S = { days: {}, sessions: [], achievements: {} };
for (let i = 14; i >= 1; i--)
  S.days[addDays(todayStr(), -i)] = { seen: 4, felt: 4, appreciated: i === 3 ? 5 : 4, her: i % 2 ? 'Busy week' : '', intention: 'x', kept: i % 5 ? 'yes' : 'no' };
S.days[addDays(todayStr(), -3)].felt = 5; S.days[addDays(todayStr(), -3)].seen = 5;
const c = achCtx();
print(`best streak ${c.best}, kept ${c.kept}, longest run kept ${c.keptRun}, her world ${c.her}, perfect day ${c.perfectDay}`);
table(ACH.map(([id, e, n, d, test]) => [e + ' ' + n, d, test(c) ? '✓ earned' : '']), ['achievement', 'for', '']);
```
