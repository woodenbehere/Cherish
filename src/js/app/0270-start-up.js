/* Start-up */
// ---------- boot ----------
buildRatings();
buildPad();
const sd = new Date();
calY = sd.getFullYear();
calM = sd.getMonth();
renderToday();
lockIfNeeded();
if (unlocked) sessionDayNotify();
