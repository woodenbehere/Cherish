/* Progress screen */
// ---------- PROGRESS ----------
let range = 30;
function renderProgress() {
  const st = streaks();
  const all = Object.keys(S.days)
    .filter(k => isLogged(S.days[k]))
    .sort();
  const avgSfa = statFor(all.slice(-30), sfa);
  $('#progStats').innerHTML = [
    [st.cur, 'day streak'],
    [st.best, 'best streak'],
    [fx(avgSfa), 'S·F·A avg, last 30 logged'],
    [S.sessions.length, 'sessions logged'],
  ]
    .map(([n, t]) => `<div class="stat"><div class="n">${n}</div><div class="t">${t}</div></div>`)
    .join('');
  $$('#rangeBar button').forEach(b => b.classList.toggle('on', +b.dataset.r === range));
  drawLine();
  drawBars();
  renderAch();
}
$$('#rangeBar button').forEach(
  b =>
    (b.onclick = () => {
      range = +b.dataset.r;
      renderProgress();
    })
);
$('#tableToggle').onclick = () => {
  const t = $('#chartTable');
  t.hidden = !t.hidden;
  $('#tableToggle').textContent = t.hidden ? 'Show as table' : 'Hide table';
};

const SERIES = [
  { key: 'sfa', name: 'Seen·Felt·Appreciated', color: 'var(--s1)', fn: sfa },
  { key: 'conn', name: 'Connection', color: 'var(--s2)', fn: d => (d && d.connection) || null },
  { key: 'cond', name: 'My conduct', color: 'var(--s3)', fn: conduct },
];
