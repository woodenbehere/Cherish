/* Constants, DOM shortcuts and date helpers */
const KEY = 'cherish-v1';
const APP_VERSION = '@@VERSION@@'; // filled in by tools/build.mjs from VERSION in sw.js
const APP_DATE = 'Dec 11, 2026';
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const esc = s =>
  String(s ?? '').replace(
    /[&<>"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );
const pad2 = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const parse = s => {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
};
const addDays = (s, n) => {
  const d = parse(s);
  d.setDate(d.getDate() + n);
  return ymd(d);
};
const todayStr = () => ymd(new Date());
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DOWL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MON = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const fmtLong = s => {
  const d = parse(s);
  return `${DOWL[d.getDay()]}, ${MON[d.getMonth()].slice(0, 3)} ${d.getDate()}`;
};
const fmtShort = s => {
  const d = parse(s);
  return `${DOW[d.getDay()]} ${MON[d.getMonth()].slice(0, 3)} ${d.getDate()}`;
};
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
