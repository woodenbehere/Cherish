/* Screenshot storage in IndexedDB, resizing and adding */
// ---------- photos (IndexedDB) ----------
const PDB = (() => {
  let dbp;
  const open = () =>
    (dbp ||= new Promise((res, rej) => {
      const r = indexedDB.open('cherish-media', 1);
      r.onupgradeneeded = () => {
        const st = r.result.createObjectStore('photos', { keyPath: 'id' });
        st.createIndex('date', 'date');
      };
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    }));
  const tx = async (mode, fn) => {
    const db = await open();
    return new Promise((res, rej) => {
      const t = db.transaction('photos', mode);
      const st = t.objectStore('photos');
      let out;
      Promise.resolve(fn(st, v => (out = v))).catch(rej);
      t.oncomplete = () => res(out);
      t.onerror = () => rej(t.error);
    });
  };
  return {
    put: p =>
      tx('readwrite', st => {
        st.put(p);
      }),
    get: id =>
      tx('readonly', (st, set) => {
        const r = st.get(id);
        r.onsuccess = () => set(r.result);
      }),
    del: id =>
      tx('readwrite', st => {
        st.delete(id);
      }),
    all: () =>
      tx('readonly', (st, set) => {
        const r = st.getAll();
        r.onsuccess = () => set(r.result);
      }),
    clear: () =>
      tx('readwrite', st => {
        st.clear();
      }),
    wipe: () =>
      new Promise(res => {
        try {
          const r = indexedDB.deleteDatabase('cherish-media');
          r.onsuccess = r.onerror = r.onblocked = () => res();
        } catch {
          res();
        }
      }),
  };
})();
function shrink(file) {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(file),
      img = new Image();
    img.onload = () => {
      const sc = Math.min(1, 1200 / img.width, 2800 / img.height);
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * sc);
      c.height = Math.round(img.height * sc);
      const g = c.getContext('2d');
      g.fillStyle = '#fff';
      g.fillRect(0, 0, c.width, c.height);
      g.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      res(c.toDataURL('image/jpeg', 0.85));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      rej(new Error('bad image'));
    };
    img.src = url;
  });
}
async function addPhotos(files, date) {
  let n = 0;
  for (const f of files) {
    if (!f.type.startsWith('image/')) continue;
    try {
      const data = await shrink(f);
      const id = uid();
      await PDB.put({ id, date, data, caption: '', created: Date.now() });
      const d = ensureDay(date);
      (d.photos ||= []).push(id);
      n++;
    } catch {
      alert('Could not read one of those images.');
    }
  }
  if (n) {
    save();
    flashSaved();
    toast(n === 1 ? 'Screenshot added' : n + ' screenshots added');
  }
  renderAll();
}
