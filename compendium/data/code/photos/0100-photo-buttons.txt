/* Add, paste, caption and delete screenshots */
$('#addPhotoBtn').onclick = () => $('#photoInput').click();
$('#photoInput').onchange = async e => {
  const fs = Array.from(e.target.files || []);
  e.target.value = '';
  if (fs.length) await addPhotos(fs, cur);
};
document.addEventListener('paste', e => {
  if (view !== 'today' || !e.clipboardData) return;
  const fs = Array.from(e.clipboardData.files || []).filter(f => f.type.startsWith('image/'));
  if (fs.length) {
    e.preventDefault();
    addPhotos(fs, cur);
  }
});
$('#vClose').onclick = closeViewer;
$('#vOpenDay').onclick = async () => {
  const d = vPhoto && vPhoto.date;
  await closeViewer();
  if (d) {
    cur = d;
    go('today');
  }
};
$('#vDel').onclick = async () => {
  if (!vPhoto || !confirm('Delete this screenshot?')) return;
  const d = day(vPhoto.date);
  if (d && d.photos) d.photos = d.photos.filter(x => x !== vPhoto.id);
  await PDB.del(vPhoto.id);
  save();
  vPhoto = null;
  $('#viewer').classList.remove('show');
  renderAll();
};
