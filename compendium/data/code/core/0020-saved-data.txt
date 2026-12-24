/* Saved data: defaults, loading, saving, the Saved pill and toasts */
// ---------- state ----------
const defaults = () => ({
  days: {},
  topics: [],
  sessions: [],
  achievements: {},
  settings: {
    sessionDay: 1,
    sessionTime: '18:30',
    therapist: '',
    pinHash: null,
    relock: 60,
    theme: 'auto',
    lastBackup: null,
    lastNotified: null,
  },
});
/** @type {AppState} everything Cherish keeps, saved to localStorage under KEY */
let S;
try {
  S = JSON.parse(localStorage.getItem(KEY)) || defaults();
} catch {
  S = defaults();
}
S = Object.assign(defaults(), S);
S.settings = Object.assign(defaults().settings, S.settings);
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {
    alert('Could not save: storage may be full. Export a backup.');
  }
};
let pillT;
const flashSaved = () => {
  const p = $('#savedPill');
  p.classList.add('show');
  clearTimeout(pillT);
  pillT = setTimeout(() => p.classList.remove('show'), 900);
};
const toast = msg => {
  const t = $('#toast');
  t.innerHTML = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3200);
};
