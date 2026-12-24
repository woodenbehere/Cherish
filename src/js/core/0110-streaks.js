/* Streaks and intention follow-through */
// ---------- streaks / stats ----------
function streaks() {
  const t = todayStr();
  let curS = 0,
    s = isLogged(day(t)) ? t : addDays(t, -1);
  while (isLogged(day(s))) {
    curS++;
    s = addDays(s, -1);
  }
  const keys = Object.keys(S.days)
    .filter(k => isLogged(S.days[k]))
    .sort();
  let best = 0,
    run = 0,
    prev = null;
  keys.forEach(k => {
    run = prev && addDays(prev, 1) === k ? run + 1 : 1;
    best = Math.max(best, run);
    prev = k;
  });
  return { cur: curS, best, total: keys.length };
}
function intentionStats(keys) {
  let n = 0,
    pts = 0;
  keys.forEach(k => {
    const d = day(k);
    if (d && d.intention && d.kept) {
      n++;
      pts += d.kept === 'yes' ? 1 : d.kept === 'partly' ? 0.5 : 0;
    }
  });
  return { n, pts, pct: n ? Math.round((100 * pts) / n) : null };
}
