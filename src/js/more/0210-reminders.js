/* Calendar reminder file and notifications */
$('#icsBtn').onclick = () => {
  const nx = nextSession(),
    [h, m] = S.settings.sessionTime.split(':').map(Number);
  const end = new Date(sessionDateTime(nx).getTime() + 3600e3);
  const fmt = d =>
    `${d.getFullYear()}${pad2(d.getMonth() + 1)}${pad2(d.getDate())}T${pad2(d.getHours())}${pad2(d.getMinutes())}00`;
  const byday = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'][S.settings.sessionDay];
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Parden Web Apps//Cherish//EN',
    'BEGIN:VEVENT',
    'UID:cherish-therapy-' + Date.now() + '@pardenwebapps',
    'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z',
    'DTSTART:' + fmt(sessionDateTime(nx)),
    'DTEND:' + fmt(end),
    'RRULE:FREQ=WEEKLY;BYDAY=' + byday,
    'SUMMARY:Therapy session',
    'DESCRIPTION:Open Cherish and review your weekly prep beforehand.',
    'BEGIN:VALARM',
    'TRIGGER:-PT60M',
    'ACTION:DISPLAY',
    'DESCRIPTION:Therapy in 1 hour: review your prep in Cherish',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  download(new Blob([ics], { type: 'text/calendar' }), 'cherish-therapy-reminder.ics');
};
$('#notifBtn').onclick = async () => {
  if (!('Notification' in window)) return alert('Notifications are not supported in this browser.');
  await Notification.requestPermission();
  renderMore();
  sessionDayNotify();
};
function sessionDayNotify() {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  const t = todayStr();
  if (nextSession() !== t || S.settings.lastNotified === t) return;
  S.settings.lastNotified = t;
  save();
  const body = `Therapy today at ${fmtTime(S.settings.sessionTime)}. Your weekly prep is ready.`;
  if (navigator.serviceWorker && navigator.serviceWorker.controller)
    navigator.serviceWorker.ready.then(r => r.showNotification('Cherish', { body, icon: 'icons/icon-192.png' }));
  else
    try {
      new Notification('Cherish', { body });
    } catch {}
}
