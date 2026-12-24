/* More screen: settings */
// ---------- MORE ----------
function renderMore() {
  $('#s-day').value = S.settings.sessionDay;
  $('#s-time').value = S.settings.sessionTime;
  $('#s-therapist').value = S.settings.therapist || '';
  $('#s-relock').value = S.settings.relock;
  $('#appVersion').textContent = `Version ${APP_VERSION} · ${APP_DATE}`;
  $$('#themeSeg button').forEach(b => b.classList.toggle('on', b.dataset.t === (S.settings.theme || 'auto')));
  $('#pinState').textContent = S.settings.pinHash
    ? 'A PIN is set. The app locks when you leave it.'
    : 'No PIN set. Anyone with your phone can open this app.';
  $('#pinSet').textContent = S.settings.pinHash ? 'Change PIN' : 'Set PIN';
  $('#pinRemove').hidden = !S.settings.pinHash;
  $('#lastBackup').textContent = S.settings.lastBackup
    ? 'Last backup: ' + new Date(S.settings.lastBackup).toLocaleString()
    : 'No backup yet.';
  const n = 'Notification' in window ? Notification.permission : 'unsupported';
  $('#notifState').textContent =
    n === 'granted'
      ? 'In-app notifications are on: opening the app on session day shows a reminder.'
      : n === 'denied'
        ? 'Notifications are blocked in your browser settings.'
        : n === 'unsupported'
          ? 'This browser does not support notifications.'
          : '';
}
$('#s-day').onchange = e => {
  S.settings.sessionDay = +e.target.value;
  save();
  flashSaved();
};
$('#s-time').onchange = e => {
  if (e.target.value) {
    S.settings.sessionTime = e.target.value;
    save();
    flashSaved();
  }
};
$('#s-therapist').oninput = e => {
  S.settings.therapist = e.target.value;
  save();
};
$$('#themeSeg button').forEach(
  b =>
    (b.onclick = () => {
      S.settings.theme = b.dataset.t;
      save();
      window.__cherishTheme(b.dataset.t);
      renderMore();
      flashSaved();
    })
);
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => {
  if (view === 'cal') renderCal();
});
$('#s-relock').onchange = e => {
  S.settings.relock = +e.target.value;
  save();
  flashSaved();
};
