/* Today screen: score chips, drawing the day, the session banner */
// ---------- TODAY ----------
let cur = todayStr();
function buildRatings() {
  RATINGS.forEach(([k, name, hint]) => {
    const host = $('#rate-' + k);
    host.className = 'rate';
    host.innerHTML = `<div class="lbl"><b>${name}</b><span>${hint}</span></div>
      <div class="chips">${[1, 2, 3, 4, 5].map(n => `<button class="chip" data-k="${k}" data-n="${n}" aria-label="${name} ${n}">${n}</button>`).join('')}</div>
      <div class="scale-hint"><span>Missed it</span><span>Fully</span></div>`;
  });
  $$('.chip').forEach(b =>
    b.addEventListener('click', () => {
      const k = b.dataset.k,
        n = +b.dataset.n,
        d = ensureDay(cur);
      d[k] = d[k] === n ? null : n;
      d.updated = Date.now();
      save();
      flashSaved();
      paintRatings();
      checkAchievements();
    })
  );
}
function paintRatings() {
  const d = day(cur) || {};
  $$('.chip').forEach(b => {
    const on = d[b.dataset.k] === +b.dataset.n;
    b.className = 'chip' + (on ? ' on l' + b.dataset.n : '');
  });
}
function renderToday() {
  const t = todayStr();
  $('#dayLabel').innerHTML =
    `${fmtLong(cur)}<small>${cur === t ? 'Today' : cur === addDays(t, -1) ? 'Yesterday' : parse(cur).getFullYear()}</small>`;
  $('#nextDay').disabled = cur >= t;
  $('#nextDay').style.opacity = cur >= t ? 0.35 : 1;
  $('#todayJump').innerHTML = cur !== t ? `<button class="btn ghost small" id="goToday">Jump to today</button>` : '';
  if (cur !== t)
    $('#goToday').onclick = () => {
      cur = t;
      renderToday();
    };
  const d = day(cur) || {};
  TEXT_KEYS.forEach(k => {
    const el = document.querySelector(`[data-k="${k}"]`);
    if (el && document.activeElement !== el) el.value = d[k] || '';
  });
  paintRatings();
  const y = day(addDays(cur, -1));
  if (y && y.intention) {
    $('#yIntentCard').hidden = false;
    $('#yIntentText').textContent = y.intention;
    $$('#keptSeg button').forEach(b => b.classList.toggle('on', y.kept === b.dataset.v));
  } else $('#yIntentCard').hidden = true;
  $('#flagRow').classList.toggle('on', !!d.flagged);
  fillThumbs($('#dayThumbs'), d.photos || [], false);
  renderBanner();
}
function renderBanner() {
  const t = todayStr(),
    nx = nextSession();
  const host = $('#sessionBanner');
  if (cur === t && nx === t) {
    host.innerHTML = `<div class="banner"><b>Therapy today at ${fmtTime(S.settings.sessionTime)}</b><div style="font-size:14px;opacity:.9;margin-top:4px">Take five minutes to review your week and your agenda.</div><button class="btn small" id="bannerGo">Open my prep</button></div>`;
    $('#bannerGo').onclick = () => go('therapy');
  } else host.innerHTML = '';
}
