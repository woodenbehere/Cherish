---
title: Days and dates
summary: Every day is a text key like 2026-12-21, worked out in the phone's own time; and how the next therapy session is found.
---
## A day is a key

Cherish files each day under a text key: `'2026-12-21'`. That key is the property name in `S.days`, the `date` of a session or a screenshot, and what the calendar and charts look up.

Three small helpers in [[core/0010-helpers.js]] do all the work:

| Helper | Does |
|---|---|
| [[ymd]] | a `Date` → `'2026-12-21'`, using the phone's **local** year, month and day |
| [[parse]] | `'2026-12-21'` → a `Date` at local midnight |
| [[addDays]] | `'2026-12-31'`, `1` → `'2027-01-01'` |
| [[todayStr]] | today's key |

Text keys sort in date order as plain strings (`'2026-12-09' < '2026-12-21'`), which is why [[streaks]] can just `.sort()` them, and why the calendar can test `s > t` to grey out the future.

### Why not `new Date('2026-12-21')`?

Because JavaScript reads that form as **midnight UTC**. In Louisiana (UTC−6) that's 6 p.m. the evening before, so `.getDate()` would say the 20th. [[parse]] splits the text and builds the date from local parts instead. Try both:

```try
id: date-keys
title: Day keys: local midnight, not UTC
kind: rules
show: ymd, parse, addDays
ideas: Add 365 days to '2027-02-28' and to '2028-02-28' (a leap year) | Step backwards: addDays(k, -1) on '2027-03-01' | Change parse to `new Date(s)` and see which rows go wrong
---
const rows = ['2026-12-31', '2027-02-28', '2028-02-28', '2027-03-14', '2027-11-07'].map(k => [
  k,
  addDays(k, 1),
  ymd(parse(k)),
  ymd(new Date(k)) + (ymd(new Date(k)) === k ? '' : '  ← a day early in time zones west of London'),
]);
table(rows, ['key', 'next day', 'parse → ymd', "new Date('…') → ymd"]);
```

`'2027-03-14'` and `'2027-11-07'` are the days the clocks change in the US: [[addDays]] still moves exactly one calendar day, because it changes the date, not the number of hours.

## Writing a day for people

[[fmtLong]] writes "Monday, Dec 21" (the Today screen, the printout); [[fmtShort]] writes "Mon Dec 21" (lists and thumbnails); [[fmtTime]] turns the 24-hour `'18:30'` the time box gives into "6:30 PM".

```try
id: times
title: From the time box to the screen
kind: rules
show: fmtTime
ideas: What should midnight show? Try '00:00' and explain the `|| 12` | Make it 24-hour: return `${pad2(h)}:${pad2(m)}` before the AM/PM lines
---
table(['00:00', '06:05', '12:00', '12:30', '18:30', '23:59'].map(t => [t, fmtTime(t)]), ['saved', 'shown']);
```

## When is the next session?

The settings hold a weekday (`sessionDay`, 0 = Sunday … 1 = Monday) and a time (`sessionTime`, `'18:30'`). [[nextSession]] walks forward from today, at most eight days, to the first matching weekday whose session time is **still ahead**; [[prevSession]] walks back to the last one that has **already started**. So at 7 p.m. on a Monday, the next session is next Monday and the previous one is today.

```try
id: session-timing
title: The next and the previous session, at different moments
kind: rules
show: sessionDateTime, nextSession, prevSession
cut: S
ideas: Move therapy to Thursday: change `sessionDay: 1` to `4` | Make it a morning session: '09:00' | Add the moment one minute before the session starts
---
S = { settings: { sessionDay: 1, sessionTime: '18:30' } };
const at = (k, hm) => { const d = parse(k); const [h, m] = hm.split(':').map(Number); d.setHours(h, m); return d; };
const moments = [['2026-12-20', '20:00', 'Sunday night'], ['2026-12-21', '17:00', 'Monday, before'], ['2026-12-21', '18:30', 'Monday, the minute it starts'], ['2026-12-21', '19:00', 'Monday, after'], ['2026-12-23', '09:00', 'Wednesday']];
table(moments.map(([k, hm, what]) => [what, fmtShort(nextSession(at(k, hm))), fmtShort(prevSession(at(k, hm)))]), ['now', 'next session', 'previous session']);
```

The Therapy screen's week runs from the previous session to today ([[weekWindow]]); see [[therapy-prep|Therapy prep]].
