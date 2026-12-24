---
title: The journal and how entries are kept
summary: The eight writing boxes, autosave, the one object that holds everything, and how it survives a new version.
shots: 390-light-5-sample-today
---
## The writing boxes

Besides the scores, a day has eight boxes of text. Their keys are listed once, in [[TEXT_KEYS]]:

| Key | Box | Card |
|---|---|---|
| `showed` | What I actually did to show it | Seen · Felt · Appreciated |
| `wins` | Wins: what went well between us | The day |
| `struggles` | Struggles: what was hard | The day |
| `triggers` | Triggers: what set me off | The day |
| `handled` | How I handled it, and what I'd do differently | The day |
| `her` | What's going on with her | Her world |
| `intention` | One concrete thing for tomorrow | Tomorrow's intention |
| `journal` | Anything else on my heart and mind | Journal |

Each box in the page carries `data-k="wins"` (and so on), which is how the code finds it: [[renderToday]] fills every box from the day's entry, and one handler per box saves it.

## Autosave

There's no Save button. Typing in a box ([[today/0090-today-inputs.js]]):

1. puts the text into the day's entry straight away (`d.wins = el.value`) and stamps `d.updated`;
2. restarts a half-second timer;
3. when you've stopped typing for half a second, [[save]] writes it all to the phone, the Saved pill flashes, and achievements are checked.

Waiting for a pause means a paragraph is saved a few times, not once per letter. The catch: if the app is closed within that half second, the last few letters can be lost (it's on the [review list](#/issues)).

When [[renderToday]] redraws, it skips the box you're typing in, so a redraw (the app coming back to the front, say) never pulls text out from under your thumb.

## Everything in one object

Everything Cherish keeps, apart from screenshots, is one object, `S`. Its shape is written down in [[src/types/app.d.ts]]:

```js
S = {
  days:         { '2026-12-21': { seen: 4, felt: 3, wins: 'Long walk after dinner', intention: '…', kept: 'yes', photos: ['…'] }, … },
  topics:       [ { id, text: 'How I react when I feel criticised', created, done } ],
  sessions:     [ { id, date: '2026-12-21', takeaways, homework: [ { text, done } ], focus } ],
  achievements: { first: '2026-12-01', s7: '2026-12-08', … },
  settings:     { sessionDay: 1, sessionTime: '18:30', therapist, pinHash, relock, theme, lastBackup, lastNotified },
}
```

Days are only created when something is done on them ([[ensureDay]]), so an untouched day takes no space.

[[save]] turns the whole object into JSON text and stores it in `localStorage` under [[KEY]], `'cherish-v1'`. A year of evenings is well under a megabyte of text; browsers allow about five. If the phone ever refuses, an alert says so and suggests exporting a backup.

## Loading, and surviving new versions

At start-up ([[core/0020-saved-data.js]]) the text is read back and parsed. If there's nothing, or it can't be read, the app starts from [[defaults]]. Then the saved object is laid **over** a fresh default one:

```js
S = Object.assign(defaults(), S);
S.settings = Object.assign(defaults().settings, S.settings);
```

That's how data saved by an older version gains a setting added later: the theme setting arrived in 1.3, and a phone with data from 1.0 got `theme: 'auto'` the first time it opened 1.3.

```try
id: old-data
title: Opening data saved by an older version
kind: logic
show: defaults
ideas: Add a new setting to defaults(), say `fontSize: 16`, and see the old data gain it | Remove the second Object.assign and see what happens to the theme
---
const fromVersion1 = { days: { '2026-12-11': { seen: 4 } }, topics: [], sessions: [], achievements: {}, settings: { sessionDay: 1, sessionTime: '18:30', pinHash: null, relock: 60 } };
let S = Object.assign(defaults(), JSON.parse(JSON.stringify(fromVersion1)));
S.settings = Object.assign(defaults().settings, S.settings);
table(Object.entries(S.settings).map(([k, v]) => [k, JSON.stringify(v), k in fromVersion1.settings ? 'saved' : 'added on loading']), ['setting', 'value', 'where from']);
```

## Text is always escaped

Whatever you write is shown again on Today, the Therapy screen and the printout, and those are built as HTML text. Before any of it goes in, [[esc]] turns the five characters HTML treats as special into harmless codes, so a `<` in a journal entry is shown as a `<`, never read as the start of a tag.

```try
id: escaping
title: Why a journal entry can't break the page
kind: logic
show: esc
ideas: Remove the `'<': '&lt;'` entry and see the third line | Try an emoji and an apostrophe: "She said it's fine 🙂"
---
for (const s of ['Long walk after dinner', 'Tom & Jerry night', 'She said <b>no</b> to dessert', '"Thank you" — her words', null])
  print(JSON.stringify(s) + '  →  ' + esc(s));
```

## What's kept elsewhere

- **Screenshots** are in IndexedDB; a day keeps only their ids in `photos` ([[screenshots|Screenshots]]).
- **The theme** is also read, before anything else, by a small script at the top of the page, straight from `cherish-v1`, so the page never flashes the wrong colours ([[pin-themes-offline|PIN, themes and offline]]).
- **A backup** is this whole object plus the screenshots, written to a JSON file ([[more/0220-backup.js]]).
