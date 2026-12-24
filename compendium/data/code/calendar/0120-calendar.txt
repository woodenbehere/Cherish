/* Calendar screen */
// ---------- CALENDAR ----------
let calY, calM;
function sfaColor(v) {
  if (v == null) return null;
  if (v < 2.5) return 'var(--h1)';
  if (v < 3.5) return 'var(--h2)';
  if (v < 4.5) return 'var(--h3)';
  return 'var(--h4)';
}
function renderCal() {
  const st = streaks(),
    it = intentionStats(Object.keys(S.days));
  $('#calStats').innerHTML = [
    [st.cur, 'day streak'],
    [st.best, 'best streak'],
    [st.total, 'days logged'],
    [it.pct == null ? '—' : it.pct + '%', 'intentions kept'],
  ]
    .map(([n, t]) => `<div class="stat"><div class="n">${n}</div><div class="t">${t}</div></div>`)
    .join('');
  $('#calMonth').textContent = `${MON[calM]} ${calY}`;
  const first = new Date(calY, calM, 1),
    start = first.getDay(),
    dim = new Date(calY, calM + 1, 0).getDate();
  const t = todayStr(),
    sessDates = new Set(S.sessions.map(s => s.date));
  let h = DOW.map(d => `<div class="dow">${d[0]}</div>`).join('');
  for (let i = 0; i < start; i++) h += `<div class="c out"></div>`;
  for (let d = 1; d <= dim; d++) {
    const s = `${calY}-${pad2(calM + 1)}-${pad2(d)}`,
      dd = day(s),
      v = sfa(dd),
      col = sfaColor(v);
    const dark = v != null && v >= 3.5;
    const kc = dd && dd.kept ? { yes: 'var(--good)', partly: 'var(--gold)', no: 'var(--bad)' }[dd.kept] : null;
    h += `<div class="c ${s === t ? 'today' : ''} ${s > t ? 'future' : ''}" data-d="${s}" style="${col ? `background:${col};color:${document.documentElement.dataset.theme === 'dark' ? (v >= 4.5 ? '#0e1a28' : 'var(--ink)') : dark ? '#fff' : 'var(--ink)'};border-color:${col}` : ''}" title="${fmtLong(s)}${v != null ? ' · avg ' + v.toFixed(1) : ''}">${d}${dd && dd.flagged ? '<span class="flag">⚑</span>' : ''}${sessDates.has(s) ? '<span class="sess">🗨</span>' : ''}${dd && dd.photos && dd.photos.length ? '<span class="pic">📷</span>' : ''}${kc ? `<span class="kept" style="background:${kc};box-shadow:0 0 0 2px var(--card)"></span>` : ''}</div>`;
  }
  $('#calGrid').innerHTML = h;
  $$('#calGrid .c[data-d]').forEach(c =>
    c.addEventListener('click', () => {
      if (c.dataset.d > t) return;
      cur = c.dataset.d;
      go('today');
    })
  );
}
$('#calPrev').onclick = () => {
  calM--;
  if (calM < 0) {
    calM = 11;
    calY--;
  }
  renderCal();
};
$('#calNext').onclick = () => {
  calM++;
  if (calM > 11) {
    calM = 0;
    calY++;
  }
  renderCal();
};
