/* When the next and last therapy sessions are */
// ---------- session timing ----------
function sessionDateTime(dateStr) {
  const [h, m] = S.settings.sessionTime.split(':').map(Number);
  const d = parse(dateStr);
  d.setHours(h, m, 0, 0);
  return d;
}
function nextSession(now = new Date()) {
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  for (let i = 0; i < 8; i++) {
    const s = ymd(d);
    if (d.getDay() === +S.settings.sessionDay && sessionDateTime(s) > now) return s;
    d.setDate(d.getDate() + 1);
  }
}
function prevSession(now = new Date()) {
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  for (let i = 0; i < 8; i++) {
    const s = ymd(d);
    if (d.getDay() === +S.settings.sessionDay && sessionDateTime(s) <= now) return s;
    d.setDate(d.getDate() - 1);
  }
}
const fmtTime = t => {
  let [h, m] = t.split(':').map(Number);
  const ap = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${pad2(m)} ${ap}`;
};
const lastSessionLog = () => [...S.sessions].sort((a, b) => b.date.localeCompare(a.date))[0] || null;
