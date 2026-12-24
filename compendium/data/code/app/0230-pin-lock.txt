/* PIN lock */
// ---------- PIN ----------
async function hashPin(p) {
  const data = new TextEncoder().encode('cherish:' + p);
  if (window.crypto && crypto.subtle) {
    const b = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(b))
      .map(x => x.toString(16).padStart(2, '0'))
      .join('');
  }
  let h = 5381;
  for (const c of data) h = ((h << 5) + h + c) >>> 0;
  return 'djb' + h;
}
$('#pinSet').onclick = () => {
  $('#pin1').value = $('#pin2').value = '';
  $('#pinErr').textContent = '';
  $('#pinModalTitle').textContent = S.settings.pinHash ? 'Change PIN' : 'Set a PIN';
  $('#pinModal').classList.add('show');
  setTimeout(() => $('#pin1').focus(), 100);
};
$('#pinCancel').onclick = () => $('#pinModal').classList.remove('show');
$('#pinSave').onclick = async () => {
  const a = $('#pin1').value,
    b = $('#pin2').value;
  if (!/^\d{4}$/.test(a)) return ($('#pinErr').textContent = 'PIN must be exactly 4 digits.');
  if (a !== b) return ($('#pinErr').textContent = "PINs don't match.");
  S.settings.pinHash = await hashPin(a);
  save();
  $('#pinModal').classList.remove('show');
  renderMore();
  toast('PIN set');
};
$('#pinRemove').onclick = () => {
  if (confirm('Remove the PIN lock?')) {
    S.settings.pinHash = null;
    save();
    renderMore();
  }
};
$('#iosClose').onclick = () => $('#iosModal').classList.remove('show');

let entry = '',
  fails = 0,
  lockedUntil = 0,
  unlocked = false,
  checking = false;
function buildPad() {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'];
  $('#lockPad').innerHTML = keys
    .map(
      k =>
        `<button class="${k === '' ? 'blank' : ''}" data-k="${k}" aria-label="${k === '⌫' ? 'Delete' : k}">${k}</button>`
    )
    .join('');
  $$('#lockPad button').forEach(b => (b.onclick = () => press(b.dataset.k)));
}
function paintDots() {
  $$('#lockDots span').forEach((s, i) => s.classList.toggle('f', i < entry.length));
}
async function press(k) {
  if (Date.now() < lockedUntil || checking) return;
  if (k === '⌫') entry = entry.slice(0, -1);
  else if (k && entry.length < 4) entry += k;
  paintDots();
  if (entry.length === 4) {
    checking = true;
    const ok = (await hashPin(entry)) === S.settings.pinHash;
    entry = '';
    checking = false;
    if (ok) {
      fails = 0;
      unlocked = true;
      $('#lock').classList.remove('show');
      $('#lockMsg').textContent = 'Enter your PIN';
      paintDots();
      sessionDayNotify();
    } else {
      fails++;
      $('#lockDots').classList.add('shake');
      setTimeout(() => {
        $('#lockDots').classList.remove('shake');
        paintDots();
      }, 400);
      if (fails >= 5) {
        lockedUntil = Date.now() + 30000;
        $('#lockMsg').textContent = 'Too many tries. Wait 30 seconds.';
        setTimeout(() => {
          $('#lockMsg').textContent = 'Enter your PIN';
          fails = 0;
        }, 30000);
      } else $('#lockMsg').textContent = 'Wrong PIN. Try again.';
    }
  }
}
document.addEventListener('keydown', e => {
  if (!$('#lock').classList.contains('show')) return;
  if (/^\d$/.test(e.key)) press(e.key);
  else if (e.key === 'Backspace') press('⌫');
});
$('#forgotBtn').onclick = () => {
  if (
    confirm(
      'The only way to reset a forgotten PIN is to ERASE ALL DATA on this device (you can restore from a backup file afterward). Erase everything?'
    )
  ) {
    localStorage.removeItem(KEY);
    PDB.wipe().then(() => location.reload());
  }
};
function lockIfNeeded() {
  if (S.settings.pinHash) {
    unlocked = false;
    entry = '';
    paintDots();
    $('#lock').classList.add('show');
  } else unlocked = true;
}
