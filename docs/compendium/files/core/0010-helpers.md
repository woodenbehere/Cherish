---
title: Constants, DOM shortcuts and date helpers
summary: The storage key, the version, $ and $$, escaping text for HTML, and turning dates into day keys and words.
---
The first file to run. Everything here is a constant or a tiny function used all over the app.

@@ ^
**`KEY`** is the name the saved data goes under in the browser's `localStorage`: `'cherish-v1'`. The `v1` is the data format, not the app version; it has never needed to change. The theme script at the top of the page reads the same key, written out separately ([[src/index.template.html]]).

@@ APP_VERSION
**`APP_VERSION`** is a placeholder: the build replaces `@@VERSION@@` with the number from `VERSION` in [[sw.js]], so the More screen and the service worker always agree.

@@ APP_DATE
**`APP_DATE`** is the date shown after the version on the More screen. Unlike the version it's typed by hand, and it still says Dec 11 (see the [review list](#/issues)).

@@ $
**`$`** finds the first element matching a CSS selector (`$('#flagRow')`); **`$$`** finds all of them and returns a real array, so `.forEach` and `.map` work on it.

@@ esc
**`esc(s)`** makes text safe to put inside HTML: `&`, `<`, `>`, `"` and `'` become their HTML codes. Everything you type passes through it before it's shown. `s ?? ''` turns a missing value into empty text instead of the word "undefined". See [[the-journal|The journal and how entries are kept]].

@@ pad2
**`pad2`** writes a number with at least two digits (`7` → `'07'`), for day keys and times.

@@ ymd
**`ymd(date)`** → `'2026-12-21'`, using the phone's local year, month and day. `getMonth()` counts from 0, hence the `+ 1`.

@@ parse
**`parse(key)`** turns `'2026-12-21'` back into a `Date` at local midnight, from its three numbers. It doesn't use `new Date('2026-12-21')`, which JavaScript reads as midnight in London and which is still the 20th in Louisiana. See [[days-and-dates|Days and dates]].

@@ addDays
**`addDays(key, n)`** moves a day key `n` days (negative goes back). Changing the date rather than adding 24 hours keeps it right across the clock changes, and `Date` rolls months and years over by itself.

@@ todayStr
**`todayStr()`** is today's key. It's a function, not a constant, because the app can stay open past midnight.

@@ DOW
Day names, short (`DOW`) for lists and the calendar's column heads, and long (`DOWL`) for headings.

@@ MON
Month names, written out in full; most places use the first three letters.

@@ fmtLong
**`fmtLong(key)`** → "Monday, Dec 21": the Today screen's heading, the printout, the viewer.

@@ fmtShort
**`fmtShort(key)`** → "Mon Dec 21": lists, links and thumbnails.

@@ uid
**`uid()`** makes an id for a topic, session or screenshot: eight random letters and digits, then the time in base 36. Unique enough for one person's records.
