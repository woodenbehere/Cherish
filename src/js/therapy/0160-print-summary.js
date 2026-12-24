/* Print / PDF summary */
$('#printBtn').onclick = async () => {
  const W = weekData(),
    nx = nextSession(),
    last = lastSessionLog();
  const pids = W.w.keys.flatMap(k => (day(k) && day(k).photos) || []);
  const shots = (await Promise.all(pids.map(id => PDB.get(id).catch(() => null)))).filter(Boolean);
  const ul = (arr, f) => (arr.length ? `<ul>${arr.map(f).join('')}</ul>` : '<p><i>Nothing logged.</i></p>');
  $('#printArea').innerHTML = `
    <h1>Weekly reflection · ${fmtLong(nx)}</h1>
    <p>Prepared for my session${S.settings.therapist ? ' with ' + esc(S.settings.therapist) : ''} · covering ${fmtShort(W.w.start)} – ${fmtShort(todayStr())} · ${W.logged} of ${W.w.keys.length} days logged</p>
    <h2>Agenda</h2>${ul(
      S.topics.filter(t => !t.done),
      t => `<li>${esc(t.text)}</li>`
    )}
    <h2>Scores (1–5)</h2><table><tr><th>Score</th><th>This week</th><th>Prior week</th></tr>
    ${W.metrics.map(m => `<tr><td>${m.name}</td><td>${fx(m.now)}</td><td>${fx(m.prev)}</td></tr>`).join('')}
    <tr><td>Intentions kept</td><td>${W.it.n ? W.it.pts + ' / ' + W.it.n : '—'}</td><td></td></tr></table>
    ${last && last.homework.length ? `<h2>Homework from ${fmtShort(last.date)}</h2>${ul(last.homework, h => `<li>${h.done ? '☑' : '☐'} ${esc(h.text)}</li>`)}` : ''}
    <h2>Wins</h2>${ul(W.wins, x => `<li><b>${fmtShort(x.k)}:</b> ${esc(x.text)}</li>`)}
    <h2>Struggles</h2>${ul(W.struggles, x => `<li><b>${fmtShort(x.k)}:</b> ${esc(x.text)}</li>`)}
    <h2>Triggers &amp; how I handled them</h2>${ul(W.triggers, x => `<li><b>${fmtShort(x.k)}:</b> ${esc(x.text)}${x.handled ? ' → ' + esc(x.handled) : ''}</li>`)}
    <h2>Her world</h2>${ul(W.her, x => `<li><b>${fmtShort(x.k)}:</b> ${esc(x.text)}</li>`)}
    ${
      W.flagged.length
        ? `<h2>Flagged days</h2>${W.flagged
            .map(k => {
              const d = day(k);
              return `<p><b>${fmtLong(k)}</b>${d.journal ? ': ' + esc(d.journal) : ''}</p>`;
            })
            .join('')}`
        : ''
    }
    ${shots.length ? `<h2 class="shots-h">Screenshots</h2><div class="pshots">${shots.map(p => `<figure><img src="${p.data}" alt=""><figcaption><b>${fmtShort(p.date)}</b>${p.caption ? ' · ' + esc(p.caption) : ''}</figcaption></figure>`).join('')}</div>` : ''}`;
  await Promise.all(
    Array.from($('#printArea').querySelectorAll('img')).map(i =>
      i.complete
        ? 0
        : new Promise(r => {
            i.onload = i.onerror = r;
          })
    )
  );
  window.print();
};
