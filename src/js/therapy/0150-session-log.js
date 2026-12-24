/* Logging a session */
let editing = null;
function openSession(id) {
  editing = id ? S.sessions.find(s => s.id === id) : null;
  $('#m-date').value = editing ? editing.date : prevSession() || todayStr();
  $('#m-take').value = editing ? editing.takeaways || '' : '';
  $('#m-hw').value = editing ? (editing.homework || []).map(h => h.text).join('\n') : '';
  $('#m-focus').value = editing ? editing.focus || '' : '';
  $('#m-delete').hidden = !editing;
  $('#sessionModal').classList.add('show');
}
$('#logSessionBtn').onclick = () => openSession(null);
$('#m-cancel').onclick = () => $('#sessionModal').classList.remove('show');
$('#m-delete').onclick = () => {
  if (confirm('Delete this session log?')) {
    S.sessions = S.sessions.filter(s => s !== editing);
    save();
    $('#sessionModal').classList.remove('show');
    renderTherapy();
  }
};
$('#m-save').onclick = () => {
  const date = $('#m-date').value || todayStr();
  const oldHw = editing ? editing.homework || [] : [];
  const homework = $('#m-hw')
    .value.split('\n')
    .map(x => x.trim())
    .filter(Boolean)
    .map(text => ({ text, done: !!(oldHw.find(h => h.text === text) || {}).done }));
  const rec = {
    id: editing ? editing.id : uid(),
    date,
    takeaways: $('#m-take').value.trim(),
    homework,
    focus: $('#m-focus').value.trim(),
  };
  if (editing) Object.assign(editing, rec);
  else S.sessions.push(rec);
  save();
  $('#sessionModal').classList.remove('show');
  renderTherapy();
  checkAchievements();
  toast('Session saved');
};
