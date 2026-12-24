/* The week since the last session, summed up */
// ---------- THERAPY ----------
function weekWindow() {
  const t = todayStr(),
    p = prevSession() || addDays(t, -7);
  const keys = [];
  for (let s = p; s <= t; s = addDays(s, 1)) keys.push(s);
  const prevKeys = [];
  for (let s = addDays(p, -7); s < p; s = addDays(s, 1)) prevKeys.push(s);
  return { start: p, keys, prevKeys };
}
function statFor(keys, fn) {
  return avg(keys.map(k => fn(day(k))).filter(v => v != null));
}
function weekData() {
  const w = weekWindow();
  const metrics = RATINGS.map(([k, name]) => ({
    k,
    name,
    now: statFor(w.keys, d => (d && d[k] ? d[k] : null)),
    prev: statFor(w.prevKeys, d => (d && d[k] ? d[k] : null)),
  }));
  const logged = w.keys.filter(k => isLogged(day(k))).length;
  const it = intentionStats(w.keys.map(k => addDays(k, -1)));
  const collect = f => w.keys.filter(k => day(k) && (day(k)[f] || '').trim()).map(k => ({ k, text: day(k)[f] }));
  const triggers = w.keys
    .filter(k => day(k) && ((day(k).triggers || '').trim() || (day(k).handled || '').trim()))
    .map(k => ({ k, text: day(k).triggers || '', handled: day(k).handled || '' }));
  const flagged = w.keys.filter(k => day(k) && day(k).flagged);
  return {
    w,
    metrics,
    logged,
    it,
    wins: collect('wins'),
    struggles: collect('struggles'),
    her: collect('her'),
    triggers,
    flagged,
  };
}
const arrow = (a, b) => {
  if (a == null || b == null) return '<span class="flat">—</span>';
  const d = a - b;
  if (Math.abs(d) < 0.15) return '<span class="flat">steady</span>';
  return d > 0 ? `<span class="up">▲ ${d.toFixed(1)}</span>` : `<span class="down">▼ ${Math.abs(d).toFixed(1)}</span>`;
};
const fx = v => (v == null ? '—' : v.toFixed(1));
