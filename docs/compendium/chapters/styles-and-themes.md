---
title: Styles and themes
summary: One palette of named colours, swapped whole for dark mode; the layout, cards and the tab bar.
shots: 390-light-5-sample-today, 390-dark-5-sample-today
---
## Named colours

Every colour the app uses is a CSS custom property, set once in [[src/css/0010-colors.css]] and used by name everywhere else:

| Name | Used for | Light | Dark |
|---|---|---|---|
| `--bg` | the page behind the cards | cool off-white | deep slate |
| `--card` | cards, tab bar | white | dark slate-blue |
| `--ink`, `--ink2` | text, quieter text | near-black, grey-blue | near-white, grey-blue |
| `--accent`, `--accent2` | header, buttons, checks | navy `#1f4e79`, blue | blue, lighter blue |
| `--accent-text` | headings and links | navy | sky blue `#8ec0f0` |
| `--gold`, `--gold-soft` | yesterday's intention, achievements, today's outline | gold | gold |
| `--good`, `--bad` | kept, missed, ▲ ▼ | green, red | lighter green, lighter red |
| `--h1` … `--h4` | the calendar's four shades | pale blue → navy | dark blue → sky blue |
| `--s1` … `--s3` | the three chart lines | blue, orange, teal | brighter versions |

Dark mode is one rule, `html[data-theme='dark']`, that sets the same names to different values. Nothing else in the stylesheets knows which theme is on. In dark mode the calendar's shades run the other way (dark for low, bright for high), so a good day still stands out most.

!shot 390-dark-5-sample-today | The same Today screen in dark mode

The score buttons are the exception: their five colours (red, orange, gold, olive, green) are written directly in [[src/css/0040-today.css]], the same in both themes.

## Layout

- The page is at most 720 px wide and centred ([[src/css/0020-page.css]]), so on an unfolded phone or a computer the cards don't stretch across the screen.
- The header sticks to the top; the tab bar is fixed to the bottom ([[src/css/0050-banners-tabs.css]]), and the page has padding underneath so the last card isn't hidden behind it. `env(safe-area-inset-…)` keeps both clear of a notch or the home bar.
- Everything sits on **cards**: white (or dark) rounded boxes with a hairline border ([[src/css/0030-cards-forms.css]]).
- Only one screen is shown at a time: every `<section class="view">` is hidden except the one with `active`.
- Pop-up sheets (log a session, set a PIN) sit at the bottom of the screen, with rounded top corners, on a dimmed background. They appear at once, with no animation ([[src/css/0100-lock-modals.css]]).

## The type

Headings, the date and the stat numbers are in a serif (Georgia, or the phone's equivalent); everything else is the phone's own system font. No web fonts are downloaded, so the app looks right offline.
