/* Therapy screen */
function renderTherapy() {
  const now = new Date(),
    nx = nextSession(now),
    dt = sessionDateTime(nx);
  const hrs = (dt - now) / 36e5;
  const dayDiff = Math.round((parse(nx) - parse(todayStr())) / 864e5);
  const when =
    dayDiff === 0
      ? hrs < 1
        ? `in ${Math.max(1, Math.round(hrs * 60))} minutes`
        : `today, in ${Math.round(hrs)} hours`
      : dayDiff === 1
        ? 'tomorrow'
        : `in ${dayDiff} days`;
  $('#nextSessionCard').innerHTML =
    `<div style="font-size:12px;letter-spacing:1.5px;text-transform:uppercase;opacity:.85">Next session${S.settings.therapist ? ' · ' + esc(S.settings.therapist) : ''}</div><b style="font-size:21px">${fmtLong(nx)} · ${fmtTime(S.settings.sessionTime)}</b><div style="opacity:.9;margin-top:2px">${when}</div>`;

  const tl = $('#topicList');
  const open = S.topics.filter(t => !t.done),
    done = S.topics.filter(t => t.done).slice(-5);
  tl.innerHTML =
    open.length || done.length
      ? [...open, ...done]
          .map(
            t =>
              `<li class="${t.done ? 'done' : ''}"><button class="ck ${t.done ? 'on' : ''}" data-id="${t.id}" aria-label="Mark discussed">${t.done ? '✓' : ''}</button><div class="tx">${esc(t.text)}<small>added ${fmtShort(t.created)}${t.from && t.from !== t.created ? ' · about ' + fmtShort(t.from) : ''}</small></div><button class="x" data-del="${t.id}" aria-label="Delete">×</button></li>`
          )
          .join('')
      : `<li><span class="empty">No topics yet. Add them through the week as they come up.</span></li>`;
  tl.querySelectorAll('.ck').forEach(
    b =>
      (b.onclick = () => {
        const t = S.topics.find(x => x.id === b.dataset.id);
        t.done = !t.done;
        t.doneOn = t.done ? todayStr() : null;
        save();
        renderTherapy();
      })
  );
  tl.querySelectorAll('[data-del]').forEach(
    b =>
      (b.onclick = () => {
        S.topics = S.topics.filter(x => x.id !== b.dataset.del);
        save();
        renderTherapy();
      })
  );

  const W = weekData();
  $('#flaggedDays').innerHTML = W.flagged.length
    ? `<h3>Days I flagged</h3><div class="row">${W.flagged.map(k => `<span class="pill daylink" data-go="${k}">⚑ ${fmtShort(k)}</span>`).join('')}</div>`
    : '';
  $('#weekRange').textContent =
    `Since last session (${fmtShort(W.w.start)}) · ${W.logged} of ${W.w.keys.length} days logged`;
  $('#weekCompare').innerHTML =
    `<table class="cmp"><thead><tr><th>Score</th><th class="num">This week</th><th class="num">Prior week</th><th class="num">Change</th></tr></thead><tbody>
    ${W.metrics.map(m => `<tr><td>${m.name}</td><td class="num"><b>${fx(m.now)}</b></td><td class="num">${fx(m.prev)}</td><td class="num">${arrow(m.now, m.prev)}</td></tr>`).join('')}
    <tr><td>Intentions kept</td><td class="num"><b>${W.it.n ? W.it.pts + ' / ' + W.it.n : '—'}</b></td><td></td><td></td></tr></tbody></table>`;
  const li = (arr, f) => (arr.length ? arr.map(f).join('') : `<li><span class="empty">Nothing logged.</span></li>`);
  $('#wkWins').innerHTML = li(
    W.wins,
    x => `<li><div class="tx">${esc(x.text)}<small class="daylink" data-go="${x.k}">${fmtShort(x.k)}</small></div></li>`
  );
  $('#wkStruggles').innerHTML = li(
    W.struggles,
    x => `<li><div class="tx">${esc(x.text)}<small class="daylink" data-go="${x.k}">${fmtShort(x.k)}</small></div></li>`
  );
  $('#wkTriggers').innerHTML = li(
    W.triggers,
    x =>
      `<li><div class="tx">${esc(x.text)}${x.handled ? `<br><i style="color:var(--ink2)">→ ${esc(x.handled)}</i>` : ''}<small class="daylink" data-go="${x.k}">${fmtShort(x.k)}</small></div></li>`
  );
  $('#wkHer').innerHTML = li(
    W.her,
    x => `<li><div class="tx">${esc(x.text)}<small class="daylink" data-go="${x.k}">${fmtShort(x.k)}</small></div></li>`
  );
  $$('#v-therapy [data-go]').forEach(
    e =>
      (e.onclick = () => {
        cur = e.dataset.go;
        go('today');
      })
  );
  fillThumbs(
    $('#wkThumbs'),
    W.w.keys.flatMap(k => (day(k) && day(k).photos) || []),
    true
  );

  const last = lastSessionLog();
  if (last && last.homework && last.homework.length) {
    $('#hwSub').textContent = `From my session on ${fmtShort(last.date)}${last.focus ? ' · Focus: ' + last.focus : ''}`;
    $('#hwList').innerHTML = last.homework
      .map(
        (h, i) =>
          `<li class="${h.done ? 'done' : ''}"><button class="ck ${h.done ? 'on' : ''}" data-i="${i}" aria-label="Mark done">${h.done ? '✓' : ''}</button><div class="tx">${esc(h.text)}</div></li>`
      )
      .join('');
    $('#hwList')
      .querySelectorAll('.ck')
      .forEach(
        b =>
          (b.onclick = () => {
            const h = last.homework[+b.dataset.i];
            h.done = !h.done;
            save();
            renderTherapy();
            checkAchievements();
          })
      );
  } else {
    $('#hwSub').textContent = 'From my last session.';
    $('#hwList').innerHTML = `<li><span class="empty">Log a session to track homework here.</span></li>`;
  }

  const hist = [...S.sessions].sort((a, b) => b.date.localeCompare(a.date));
  $('#sessionHistory').innerHTML = hist.length
    ? hist
        .map(
          s => `<details class="sess"><summary>${fmtLong(s.date)}${s.focus ? ' · ' + esc(s.focus) : ''}</summary>
    ${s.takeaways ? `<p style="white-space:pre-wrap">${esc(s.takeaways)}</p>` : ''}
    ${s.homework && s.homework.length ? `<p><b>Homework:</b></p><ul>${s.homework.map(h => `<li>${h.done ? '✓ ' : ''}${esc(h.text)}</li>`).join('')}</ul>` : ''}
    <button class="btn ghost small" data-edit="${s.id}">Edit</button></details>`
        )
        .join('')
    : `<span class="empty">No sessions logged yet.</span>`;
  $$('[data-edit]').forEach(b => (b.onclick = () => openSession(b.dataset.edit)));
}
$('#topicAdd').onclick = () => {
  addTopic($('#topicInput').value);
  $('#topicInput').value = '';
  renderTherapy();
};
$('#topicInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') $('#topicAdd').click();
});
