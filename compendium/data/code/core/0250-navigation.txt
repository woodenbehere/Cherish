/* Switching screens */
// ---------- nav ----------
const VIEWS = {
  today: renderToday,
  cal: renderCal,
  therapy: renderTherapy,
  progress: renderProgress,
  more: renderMore,
};
let view = 'today';
function go(v) {
  view = v;
  $$('.view').forEach(s => s.classList.toggle('active', s.id === 'v-' + v));
  $$('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  VIEWS[v]();
  window.scrollTo(0, 0);
}
$$('#tabs button').forEach(
  b =>
    (b.onclick = () => {
      if (b.dataset.v === 'cal') {
        const d = parse(cur);
        calY = d.getFullYear();
        calM = d.getMonth();
      }
      go(b.dataset.v);
    })
);
function renderAll() {
  VIEWS[view]();
}
