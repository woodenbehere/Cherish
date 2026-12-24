---
title: The six scores and the journal fields
summary: The list every score row is built from, and the keys of the eight writing boxes.
---
@@ ^
**`RATINGS`**: one row per daily score, as `[key, name, hint]`. The key is where the score is saved on a day (`d.seen = 4`); the name and hint are what the Today screen shows. The order is the order on screen, in the week's comparison table and on the printout. The first three are scored from her side; see [[the-daily-check-in|The daily check-in]].

@@ TEXT_KEYS
**`TEXT_KEYS`**: the eight writing boxes, by the key each is saved under. Each box in the page has a matching `data-k` attribute, which is how [[renderToday]] fills them and [[today/0090-today-inputs.js]] saves them.
