---
title: Reminders
summary: Writing a weekly calendar event with an alert, asking for notifications, and the session-day notification.
---
See [[pin-themes-offline|PIN, themes and offline]] for why reminders work this way.

@@ ^
**Add weekly reminder to calendar** writes an iCalendar (`.ics`) file and downloads it; the phone offers to add it to its calendar. The event:

- starts at the next session and lasts an hour (`DTSTART`, `DTEND`, written in local time with no time zone, so the calendar treats them as your local time);
- repeats weekly on the session's weekday (`RRULE:FREQ=WEEKLY;BYDAY=MO`);
- has an alert 60 minutes before (`VALARM`, `TRIGGER:-PT60M`).

Lines end in `\r\n`, as the iCalendar standard asks. The `[h, m]` read from the session time isn't used (see the [review list](#/issues)). Each download has a new `UID`, so adding it twice gives two events.

@@ "$('#notifBtn').onclick = async () => {"
**Allow in-app notifications** asks the browser for permission, updates the More screen, and shows today's notification at once if it's due.

@@ sessionDayNotify
**`sessionDayNotify()`**: if notifications are allowed, today is session day, the session hasn't started, and no notification was shown today, it shows "Therapy today at 6:30 PM. Your weekly prep is ready." Through the service worker when there is one (needed on Android), otherwise directly. It's called at start-up, after unlocking, and when the app comes back to the front: a web app can't wake itself, so this only happens when it's opened.
