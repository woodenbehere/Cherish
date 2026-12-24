/* Backup, restore and erase */
function download(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 500);
}
$('#exportBtn').onclick = async () => {
  S.settings.lastBackup = Date.now();
  save();
  const copy = JSON.parse(JSON.stringify(S));
  copy._app = 'cherish';
  copy._exported = new Date().toISOString();
  try {
    copy._photos = await PDB.all();
  } catch {
    copy._photos = [];
  }
  download(
    new Blob([JSON.stringify(copy, null, 2)], { type: 'application/json' }),
    `cherish-backup-${todayStr()}.json`
  );
  renderMore();
};
$('#importBtn').onclick = () => $('#importFile').click();
$('#importFile').onchange = async e => {
  const f = e.target.files[0];
  if (!f) return;
  try {
    const d = JSON.parse(await f.text());
    if (!d.days || !d.settings) throw 0;
    if (!confirm('Replace everything on this device with this backup?')) return;
    const pin = S.settings.pinHash;
    S = Object.assign(defaults(), d);
    S.settings = Object.assign(defaults().settings, d.settings);
    if (!d.settings.pinHash) S.settings.pinHash = pin;
    const photos = d._photos || [];
    delete S._app;
    delete S._exported;
    delete S._photos;
    try {
      await PDB.clear();
      for (const p of photos) await PDB.put(p);
    } catch {
      alert('Entries restored, but the screenshots could not be restored.');
    }
    save();
    window.__cherishTheme(S.settings.theme || 'auto');
    toast('Backup restored');
    renderAll();
  } catch {
    alert('That file is not a Cherish backup.');
  }
  e.target.value = '';
};
$('#resetBtn').onclick = () => {
  if (
    confirm('Erase ALL entries, sessions and settings on this device? This cannot be undone.') &&
    confirm('Are you sure? Consider exporting a backup first.')
  ) {
    localStorage.removeItem(KEY);
    PDB.wipe().then(() => location.reload());
  }
};
