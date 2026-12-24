/* Thumbnails and the full-screen viewer */
const thumbHTML = (p, showDate) =>
  `<button class="t" data-pid="${p.id}"><img src="${p.data}" alt="${esc(p.caption || 'Screenshot')}" loading="lazy">${showDate ? `<span class="dt">${fmtShort(p.date)}</span>` : ''}${p.caption ? `<span class="cap">${esc(p.caption)}</span>` : ''}</button>`;
async function fillThumbs(host, ids, showDate) {
  if (!ids.length) {
    host.innerHTML = showDate ? '<span class="empty">None this week.</span>' : '';
    return;
  }
  const ps = (await Promise.all(ids.map(id => PDB.get(id).catch(() => null)))).filter(Boolean);
  host.innerHTML = ps.map(p => thumbHTML(p, showDate)).join('');
  host.querySelectorAll('[data-pid]').forEach(b => (b.onclick = () => openViewer(b.dataset.pid, showDate)));
}
let vPhoto = null;
async function openViewer(id, fromElsewhere) {
  vPhoto = await PDB.get(id);
  if (!vPhoto) return;
  $('#vImg').src = vPhoto.data;
  $('#vCap').value = vPhoto.caption || '';
  $('#vDate').textContent = fmtLong(vPhoto.date);
  $('#vOpenDay').hidden = !fromElsewhere;
  $('#viewer').classList.add('show');
}
async function closeViewer() {
  if (vPhoto && $('#vCap').value !== (vPhoto.caption || '')) {
    vPhoto.caption = $('#vCap').value.trim();
    await PDB.put(vPhoto);
  }
  $('#viewer').classList.remove('show');
  $('#vImg').src = '';
  vPhoto = null;
  renderAll();
}
