---
title: Welcome to the compendium
summary: What this book is, how it's organised, and the quickest ways to find your way around.
shots: 390-light-5-sample-today
---
This compendium is a companion to **Cherish**. It holds every line of the app's code and explains what it does, from the six score buttons on the Today screen to the printout you hand your therapist on Monday.

It's built from the app's own source files each time the app is released, so the code you read here is the code running on your phone. When a file changes, any explanation written for the old version is flagged **needs review** until it has been re-read and updated.

Every screenshot in this book was taken by the smoke test with **made-up sample entries** ("Long walk after dinner", "Dr. Sample"). None of it is real.

## How the book is organised

The book follows the app as it's used, not the folders on disk, though the two mostly line up:

| Part | What's in it |
|---|---|
| 📖 **Start here** | What the app does, how the code is laid out, how it's built, and a short primer on the JavaScript it uses. |
| 🧱 **Foundations** | How a day is named and counted, the helpers every screen uses, and the six scores. |
| ✍️ **The daily check-in** | The Today screen: the scores, yesterday's intention, the journal, and how every word is kept on the phone. |
| 📷 **Screenshots** | Pictures attached to a day: resized, stored in IndexedDB, viewed, printed and backed up. |
| 📅 **Looking back** | The calendar, streaks, the two charts and the achievements. |
| 🗨 **Therapy prep** | The week since the last session, the agenda, homework, session notes and the printout. |
| 🔒 **Around the app** | Settings, reminders, backup, the PIN lock, light and dark, installing and working offline. |
| 🎨 **The look** | The colours in light and dark, the layout, and every stylesheet. |

Each part opens with **concept chapters** that explain how that area works overall, followed by its **folders**. Each folder lists its files in the order they run, and every file has its own page.

## Reading a file

A file's page shows the code on the left (or on top, on a phone) and the explanation beside it. Each explanation block covers the lines from where it starts to where the next one begins; tap a block to jump to its lines. Names in the code are links: tap `sfa` anywhere to see where it's defined and who uses it. The list of a file's functions (the ☰ button above the code) jumps straight to one.

Screenshots taken by the smoke test sit beside the code that draws them.

## Live examples

Some chapters have **live examples**: a piece of the app's real code in an editor, with what it does shown underneath. Change a number or a word, and the result updates as you type.

- **The top part** is the app's own code, copied from its file on every release (the names link to it). **Below `Try it`** is a little code that uses it and shows the result: a table, a drawing, or text. You can change either part.
- **Your edits are kept** on this device until you press **Reset**. The **Live examples** page in the appendices lists every example and marks the ones you've changed.
- **Mistakes are safe.** Each run happens in a sealed-off worker that can't touch the app, this page or your saved entries, and is stopped after a few seconds. A mistake shows its message and the line it's on.
- **Things to try** under each example suggests edits worth making.

Here is one to start with: the two ways the app writes a date. Every day in Cherish is a text key like `2026-12-21`; these two functions turn it into the words you see at the top of the Today screen and beside each win on the Therapy screen.

```try
id: first-edit
title: Your first edit: how a day's name is written
kind: logic
show: fmtLong, fmtShort
inputs: Christmas Eve = '2026-12-24' | New Year's Day = '2027-01-01' | A leap day = '2028-02-29'
ideas: Show the whole month name in fmtLong: remove `.slice(0, 3)` | Add the year to fmtShort: put ` ${d.getFullYear()}` before the closing backtick | Try a day that doesn't exist, like '2026-02-30', and see where JavaScript puts it
---
print('Long:  ' + fmtLong(input));
print('Short: ' + fmtShort(input));
```

## Finding things

- **Search** (⌕ at the top) finds files, functions, chapters and any word in the explanations or the code.
- **The index** in the appendices lists every function and value the app defines, A to Z.
- **What's explained so far** shows how much of each file has an explanation, and which ones need review.
- **Optimizations & corrections** lists problems and ideas found while writing this book. They're listed, not fixed: each one waits for your decision.
