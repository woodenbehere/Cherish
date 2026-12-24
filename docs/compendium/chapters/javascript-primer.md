---
title: A JavaScript primer, with lines from Cherish
summary: The handful of language features the app leans on, each shown with a real line.
---
Cherish uses plain modern JavaScript: no framework, no libraries. These are the features worth recognising.

## Arrow functions and template strings

```js
const fmtShort = s => {
  const d = parse(s);
  return `${DOW[d.getDay()]} ${MON[d.getMonth()].slice(0, 3)} ${d.getDate()}`;
};
```

`s => …` is a short function. Back-ticks make a **template string**: `${…}` drops a value into the text. Most of the screen is built this way, as HTML text ([[fmtShort]]).

## `?.`, `??`, `||=`

- `a ?? b` is `b` only when `a` is `null` or `undefined` (so `0` and `''` survive). [[esc]] uses `s ?? ''`.
- `a ||= b` sets `a` to `b` only when `a` is empty. [[ensureDay]] is `S.days[s] ||= {}`: give me today's entry, creating it if there isn't one.
- `x?.()` calls only if it exists: `matchMedia(…).addEventListener?.('change', …)` doesn't fail on an old browser without it.

## Destructuring

```js
const [h, m] = S.settings.sessionTime.split(':').map(Number);
```

`'18:30'` becomes `['18', '30']`, then the numbers `18` and `30`, named `h` and `m` ([[sessionDateTime]]). `RATINGS.forEach(([k, name, hint]) => …)` does the same with each row of [[RATINGS]].

## Promises and `async`

Anything that waits (IndexedDB, reading a file, hashing a PIN) returns a **promise**. In an `async function`, `await` pauses until it's ready, without freezing the screen:

```js
const data = await shrink(f);
await PDB.put({ id, date, data, caption: '', created: Date.now() });
```

That's from [[addPhotos]]. `Promise.all([...])` waits for several at once ([[fillThumbs]]).

## The page

- `$('#flagRow')` finds one element by a CSS selector; `$$('.chip')` finds all of them, as an array ([[$]], [[$$]]).
- `el.onclick = () => …` sets the one click handler; `el.addEventListener('click', …)` adds another.
- `el.classList.toggle('on', yes)` adds or removes a class; the stylesheets do the rest.
- `el.innerHTML = '…'` replaces what's inside with new HTML. Anything you typed goes through [[esc]] first.

## Saving

`localStorage.setItem(KEY, JSON.stringify(S))` turns the whole saved object into text and keeps it in the browser, under the app's address ([[save]]). `JSON.parse` turns it back.
