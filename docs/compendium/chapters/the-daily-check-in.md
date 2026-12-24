---
title: The daily check-in
summary: Six scores from 1 to 5, yesterday's intention, and what one tap does from the button to the phone's storage.
shots: 390-light-5-sample-today, 390-light-2-today
---
The Today screen is the heart of the app: one card per question, top to bottom, in the order you'd think through an evening.

!shot 390-light-2-today | Today after a check-in: two scores, a win, an intention, a screenshot, the day flagged

## The six scores

Every score is a row of five buttons, 1 ("Missed it") to 5 ("Fully"). The rows come from one list, [[RATINGS]] in [[data/0030-scores.js]]:

| Key | Shown as | The question |
|---|---|---|
| `seen` | Seen | I noticed her: her mood, her effort, what she said |
| `felt` | Felt | She felt understood; I listened before fixing or defending |
| `appreciated` | Appreciated | I thanked her, honored her, told her what she means to me |
| `connection` | Connection | How close we felt today |
| `tone` | Tone & words | How I spoke to her: gentle, respectful, no edge |
| `patience` | Patience | How I handled frustration |

The first three are scored from **her** side and go on the first card; the other three go on the "Us & me" card. Each row is drawn by [[buildRatings]] into an empty `<div id="rate-seen">` (and so on) in the page. Adding a seventh score is one line in [[RATINGS]], one empty `<div>` in the template, and it appears everywhere: on Today, in the week's comparison table and on the printout.

### Two averages

Most of the app looks at the scores through two averages ([[core/0040-day-helpers.js]]):

- **[[sfa]]**: the average of Seen, Felt and Appreciated. It shades the calendar and is the blue line on the chart.
- **[[conduct]]**: the average of Tone & words and Patience, the "My conduct" line.

Both skip scores you didn't give, so a day with only Seen scored averages just that one; a day with none is `null`, not zero. A day counts as **logged** ([[isLogged]]) when any of the six scores is set; writing alone doesn't count, which matters for streaks.

```try
id: scoring-a-day
title: How a day's scores become the numbers the app uses
kind: logic
show: sfa, conduct, isLogged
ideas: Give the second day an Appreciated of 1 and watch its average fall | Make writing count as logging: add `|| !!d.journal` to isLogged | Change sfa to ignore Appreciated and see which days change
---
const days = [
  ['Every score', { seen: 4, felt: 3, appreciated: 5, connection: 4, tone: 4, patience: 3 }],
  ['Only Seen', { seen: 2 }],
  ['Journal only', { journal: 'A quiet day.' }],
  ['Nothing', null],
];
table(days.map(([what, d]) => [what, sfa(d) == null ? '—' : sfa(d).toFixed(2), conduct(d) == null ? '—' : conduct(d).toFixed(2), isLogged(d) ? 'yes' : 'no']),
  ['day', 'Seen·Felt·Appreciated', 'My conduct', 'counts as logged']);
```

## One tap, start to finish

1. [[buildRatings]] gave every button `data-k` (the score's key) and `data-n` (its number), and one click handler.
2. The handler gets today's entry with [[ensureDay]] (creating it if this is the first thing done today), and sets `d.seen = 4`. Tapping the button that's already on sets it back to `null`: a second tap takes the score away.
3. [[save]] writes everything to the phone at once; [[flashSaved]] shows the little **Saved** pill above the tab bar for under a second.
4. [[paintRatings]] colours the chosen button: red for 1, orange for 2, gold for 3, olive green for 4, green for 5 ([[src/css/0040-today.css]]).
5. [[checkAchievements]] sees whether that tap earned anything.

## Yesterday's intention

The last card of each evening is **Tomorrow's intention**: one concrete thing to do for her. The next day, [[renderToday]] finds it on *yesterday's* entry and shows it in the gold card at the top, with Yes, Partly and No. The answer is saved on **yesterday's** entry too, as `kept`, beside the intention it answers ([[today/0090-today-inputs.js]]). That keeps each promise and its result together, which is what [[intentionStats]] and the calendar's coloured dot read.

## Looking at another day

The ‹ and › arrows move `cur`, the day the screen shows, one day at a time; › stops at today. The calendar and the Therapy screen's links set `cur` too. Every card reads and writes `cur`, so editing last Tuesday works exactly like editing today. **Jump to today** appears whenever you're elsewhere.

## The session banner

On the day of a session, before it starts, [[renderBanner]] puts a blue banner above the date with **Open my prep**, which goes to the Therapy screen.
