/* Today screen: autosave, intention follow-through, flag, day arrows, topics */
let typeT;
TEXT_KEYS.forEach(k => {
  const el = document.querySelector(`[data-k="${k}"]`);
  el.addEventListener('input', () => {
    const d = ensureDay(cur);
    d[k] = el.value;
    d.updated = Date.now();
    clearTimeout(typeT);
    typeT = setTimeout(() => {
      save();
      flashSaved();
      checkAchievements();
    }, 500);
  });
});
$$('#keptSeg button').forEach(b =>
  b.addEventListener('click', () => {
    const y = ensureDay(addDays(cur, -1));
    y.kept = y.kept === b.dataset.v ? null : b.dataset.v;
    save();
    flashSaved();
    renderToday();
    checkAchievements();
  })
);
$('#flagRow').addEventListener('click', () => {
  const d = ensureDay(cur);
  d.flagged = !d.flagged;
  save();
  flashSaved();
  renderToday();
});
$('#prevDay').onclick = () => {
  cur = addDays(cur, -1);
  renderToday();
};
$('#nextDay').onclick = () => {
  if (cur < todayStr()) {
    cur = addDays(cur, 1);
    renderToday();
  }
};
function addTopic(text, from) {
  text = text.trim();
  if (!text) return false;
  S.topics.push({ id: uid(), text, created: todayStr(), from: from || null, done: false });
  save();
  flashSaved();
  return true;
}
$('#quickTopicBtn').onclick = () => {
  if (addTopic($('#quickTopic').value, cur)) toast('Added to your therapy agenda');
  $('#quickTopic').value = '';
};
$('#quickTopic').addEventListener('keydown', e => {
  if (e.key === 'Enter') $('#quickTopicBtn').click();
});
