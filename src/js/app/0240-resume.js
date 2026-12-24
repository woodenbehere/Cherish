/* Coming back to the app */
let hiddenAt = 0,
  lastDay = todayStr();
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    hiddenAt = Date.now();
    return;
  }
  if (S.settings.pinHash && hiddenAt && (Date.now() - hiddenAt) / 1000 >= S.settings.relock) lockIfNeeded();
  const t = todayStr();
  if (t !== lastDay) {
    if (cur === lastDay) cur = t;
    lastDay = t;
  }
  if (!document.activeElement || !/TEXTAREA|INPUT/.test(document.activeElement.tagName)) renderAll();
  if (unlocked) sessionDayNotify();
});
