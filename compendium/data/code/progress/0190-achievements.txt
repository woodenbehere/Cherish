/* Achievements */
// ---------- ACHIEVEMENTS ----------
const ACH = [
  ['first', '🌱', 'First step', 'Logged your first day', c => c.total >= 1],
  ['s3', '🔥', 'Three days', '3-day streak', c => c.best >= 3],
  ['s7', '📅', 'One week', '7-day streak', c => c.best >= 7],
  ['s14', '💪', 'Two weeks', '14-day streak', c => c.best >= 14],
  ['s30', '🏅', 'A month of showing up', '30-day streak', c => c.best >= 30],
  ['s60', '🥈', 'Sixty days', '60-day streak', c => c.best >= 60],
  ['s100', '🏆', 'One hundred', '100-day streak', c => c.best >= 100],
  ['s365', '💍', 'A full year', '365-day streak', c => c.best >= 365],
  ['i1', '✅', 'Followed through', 'Kept your first intention', c => c.kept >= 1],
  ['i10', '🎯', 'Man of his word', 'Kept 10 intentions', c => c.kept >= 10],
  ['i50', '🛡️', 'Consistent', 'Kept 50 intentions', c => c.kept >= 50],
  ['pw', '⭐', 'Perfect week', '7 intentions kept in a row', c => c.keptRun >= 7],
  ['555', '♥', 'Seen, felt, appreciated', 'A day of 5 · 5 · 5', c => c.perfectDay],
  ['her10', '👂', 'Paying attention', 'Wrote about her world 10 days', c => c.her >= 10],
  ['j30', '📖', 'Keeping the record', '30 journal entries', c => c.journal >= 30],
  ['sess1', '🗨', 'Doing the work', 'Logged your first session', c => c.sessions >= 1],
  ['sess4', '🧭', 'A month of sessions', 'Logged 4 sessions', c => c.sessions >= 4],
  ['sess12', '🌄', 'Season of growth', 'Logged 12 sessions', c => c.sessions >= 12],
  ['hw', '📝', 'Homework done', 'Finished all homework from a session', c => c.hwDone],
];
function achCtx() {
  const st = streaks(),
    keys = Object.keys(S.days).sort();
  let kept = 0,
    run = 0,
    keptRun = 0,
    her = 0,
    journal = 0,
    perfectDay = false;
  keys.forEach(k => {
    const d = S.days[k];
    if (d.kept === 'yes') {
      kept++;
      run++;
      keptRun = Math.max(keptRun, run);
    } else if (d.kept) run = 0;
    if ((d.her || '').trim()) her++;
    if ((d.journal || '').trim()) journal++;
    if (d.seen === 5 && d.felt === 5 && d.appreciated === 5) perfectDay = true;
  });
  return {
    ...st,
    kept,
    keptRun,
    her,
    journal,
    perfectDay,
    sessions: S.sessions.length,
    hwDone: S.sessions.some(s => s.homework && s.homework.length && s.homework.every(h => h.done)),
  };
}
function checkAchievements() {
  const c = achCtx();
  const newly = [];
  ACH.forEach(([id, e, n, , test]) => {
    if (!S.achievements[id] && test(c)) {
      S.achievements[id] = todayStr();
      newly.push(`${e} ${n}`);
    }
  });
  if (newly.length) {
    save();
    toast('Achievement unlocked<br>' + newly.join('<br>'));
  }
}
function renderAch() {
  $('#achGrid').innerHTML = ACH.map(
    ([id, e, n, d]) =>
      `<div class="a ${S.achievements[id] ? 'got' : ''}"><div class="e">${e}</div><div class="n">${n}</div><div class="d">${d}${S.achievements[id] ? '<br>' + fmtShort(S.achievements[id]) : ''}</div></div>`
  ).join('');
}
