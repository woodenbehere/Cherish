/* Install button and offline updates */
// ---------- install ----------
let deferred = null;
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const isIOS =
  /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferred = e;
  $('#installBtn').hidden = false;
});
window.addEventListener('appinstalled', () => {
  $('#installBtn').hidden = true;
});
if (!standalone && isIOS) $('#installBtn').hidden = false;
$('#installBtn').onclick = async () => {
  if (deferred) {
    deferred.prompt();
    await deferred.userChoice;
    deferred = null;
    $('#installBtn').hidden = true;
  } else if (isIOS) $('#iosModal').classList.add('show');
};
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  const hadController = !!navigator.serviceWorker.controller;
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    // A new version just took over: reload once, unless he's mid-typing.
    if (!hadController || reloaded) return;
    const typing = document.activeElement && /TEXTAREA|INPUT/.test(document.activeElement.tagName);
    if (!typing) {
      reloaded = true;
      location.reload();
    }
  });
  navigator.serviceWorker
    .register('sw.js', { updateViaCache: 'none' })
    .then(r => {
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) r.update().catch(() => {});
      });
    })
    .catch(() => {});
}
