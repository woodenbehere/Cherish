/* Daily scores chart and intentions-kept bars */
function drawLine() {
  const t = todayStr(),
    keys = [];
  for (let i = range - 1; i >= 0; i--) keys.push(addDays(t, -i));
  const W = 640,
    H = 260,
    L = 30,
    R = 12,
    T = 14,
    B = 28,
    pw = W - L - R,
    ph = H - T - B;
  const x = i => L + (i * pw) / (keys.length - 1);
  const y = v => T + ph - ((v - 1) / 4) * ph;
  let g = '';
  for (let v = 1; v <= 5; v++)
    g += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="var(--grid)" stroke-width="1"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="var(--ink2)">${v}</text>`;
  const ticks = 6;
  for (let j = 0; j < ticks; j++) {
    const i = Math.round((j * (keys.length - 1)) / (ticks - 1));
    const d = parse(keys[i]);
    g += `<text x="${x(i)}" y="${H - 8}" text-anchor="${j === 0 ? 'start' : j === ticks - 1 ? 'end' : 'middle'}" font-size="11" fill="var(--ink2)">${MON[d.getMonth()].slice(0, 3)} ${d.getDate()}</text>`;
  }
  let paths = '',
    any = false;
  SERIES.forEach(s => {
    let dstr = '',
      pen = false,
      dots = '';
    keys.forEach((k, i) => {
      const v = s.fn(day(k));
      if (v == null) {
        pen = false;
        return;
      }
      any = true;
      dstr += (pen ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1);
      pen = true;
      if (range <= 30)
        dots += `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="4" fill="${s.color}" stroke="var(--card)" stroke-width="2"/>`;
    });
    paths += `<path d="${dstr}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>${dots}`;
  });
  const host = $('#chart1');
  host.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Daily scores chart">${g}${paths}<line id="xh" y1="${T}" y2="${T + ph}" stroke="#1b2633" stroke-width="1" stroke-dasharray="3 3" visibility="hidden"/><rect x="${L}" y="${T}" width="${pw}" height="${ph}" fill="transparent"/></svg><div class="tip" id="tip1"></div>${any ? '' : '<p class="empty" style="text-align:center">Log a few days to see your trends.</p>'}`;
  $('#chart1Legend').innerHTML = SERIES.map(
    s =>
      `<span><i class="sw" style="background:${s.color};border:none;height:4px;width:16px;vertical-align:3px"></i>${s.name}</span>`
  ).join('');
  const svg = host.querySelector('svg'),
    tip = $('#tip1'),
    xh = svg.querySelector('#xh');
  const move = e => {
    const r = svg.getBoundingClientRect(),
      px = ((e.clientX - r.left) * W) / r.width;
    const i = Math.max(0, Math.min(keys.length - 1, Math.round(((px - L) / pw) * (keys.length - 1))));
    xh.setAttribute('x1', x(i));
    xh.setAttribute('x2', x(i));
    xh.setAttribute('visibility', 'visible');
    const d = day(keys[i]);
    tip.innerHTML =
      `<b>${fmtLong(keys[i])}</b>` +
      SERIES.map(
        s =>
          `<div class="r"><span><i style="background:${s.color}"></i>${s.name}</span><span style="font-weight:700">${fx(s.fn(d))}</span></div>`
      ).join('');
    tip.style.display = 'block';
    const left = (x(i) * r.width) / W;
    tip.style.left = Math.min(r.width - tip.offsetWidth, Math.max(0, left - tip.offsetWidth / 2)) + 'px';
    tip.style.top = '-6px';
  };
  const out = () => {
    tip.style.display = 'none';
    xh.setAttribute('visibility', 'hidden');
  };
  svg.addEventListener('pointermove', move);
  svg.addEventListener('pointerdown', move);
  svg.addEventListener('pointerleave', out);
  const rows = keys.filter(k => isLogged(day(k))).reverse();
  $('#chartTable').innerHTML = rows.length
    ? `<table class="cmp"><thead><tr><th>Date</th>${SERIES.map(s => `<th class="num">${s.name}</th>`).join('')}</tr></thead><tbody>${rows.map(k => `<tr><td>${fmtShort(k)}</td>${SERIES.map(s => `<td class="num">${fx(s.fn(day(k)))}</td>`).join('')}</tr>`).join('')}</tbody></table>`
    : '<p class="empty">No logged days in this range.</p>';
}
function drawBars() {
  const weeks = Math.max(4, Math.min(26, Math.round(range / 7)));
  const p = prevSession() || todayStr();
  const data = [];
  for (let w = weeks - 1; w >= 0; w--) {
    const start = addDays(p, -7 * w),
      ks = [];
    for (let i = 0; i < 7; i++) ks.push(addDays(start, i - 1));
    data.push({ start, ...intentionStats(ks) });
  }
  const W = 640,
    H = 200,
    L = 40,
    R = 8,
    T = 12,
    B = 26,
    pw = W - L - R,
    ph = H - T - B,
    bw = pw / data.length;
  let g = '';
  [0, 50, 100].forEach(v => {
    const yy = T + ph - (v / 100) * ph;
    g += `<line x1="${L}" x2="${W - R}" y1="${yy}" y2="${yy}" stroke="var(--grid)"/><text x="${L - 6}" y="${yy + 4}" text-anchor="end" font-size="11" fill="var(--ink2)">${v}%</text>`;
  });
  data.forEach((d, i) => {
    const bx = L + i * bw + 1,
      w = Math.max(4, bw - 2);
    if (d.pct != null) {
      const h = Math.max(2, (d.pct / 100) * ph),
        yy = T + ph - h,
        r = Math.min(4, w / 2, h);
      g += `<path d="M${bx} ${T + ph} V${yy + r} Q${bx} ${yy} ${bx + r} ${yy} H${bx + w - r} Q${bx + w} ${yy} ${bx + w} ${yy + r} V${T + ph} Z" fill="var(--accent2)"><title>Week of ${fmtShort(d.start)}: ${d.pct}% (${d.pts} of ${d.n})</title></path>`;
    }
    if (i % Math.ceil(data.length / 6) === 0) {
      const dd = parse(d.start);
      g += `<text x="${bx + w / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--ink2)">${MON[dd.getMonth()].slice(0, 3)} ${dd.getDate()}</text>`;
    }
  });
  $('#chart2').innerHTML =
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Intentions kept by week">${g}</svg>` +
    (data.some(d => d.n)
      ? ''
      : '<p class="empty" style="text-align:center">Set an intention tonight, check it off tomorrow.</p>');
}
