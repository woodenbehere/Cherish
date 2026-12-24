/* Reading a day: averages and whether it was logged */
const day = s => S.days[s] || null;
const ensureDay = s => (S.days[s] ||= {});
const sfa = d => {
  if (!d) return null;
  const v = ['seen', 'felt', 'appreciated'].map(k => d[k]).filter(x => x);
  return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
};
const conduct = d => {
  if (!d) return null;
  const v = ['tone', 'patience'].map(k => d[k]).filter(x => x);
  return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
};
const isLogged = d => !!d && ['seen', 'felt', 'appreciated', 'connection', 'tone', 'patience'].some(k => d[k]);
const avg = a => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);
