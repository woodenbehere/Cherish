#!/usr/bin/env node
/* Smoke test: opens the built index.html in headless Chrome at the three phone widths (Samsung folded 344,
   iPhone 390, Samsung unfolded 884), in light and dark, checks the version on the More screen, and walks through
   the app the way it's used: a check-in, a screenshot, a therapy topic and session, every screen, the PIN lock.
   Then it fills the app with made-up sample history (never real entries) and photographs every screen again;
   the Code Compendium uses those pictures. Fails on any script error.
   Usage:  node tools/smoke.mjs [--out=DIR]   (screenshots go to DIR, default smoke-out/)
   Needs Chrome (CHROME=/path/to/chrome to choose) and playwright-core. */
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
import { ROOT, version } from './build.mjs';

const require = createRequire(import.meta.url);
let pw;
for (const p of ['playwright-core', 'playwright', '/opt/npm-tools/node_modules/playwright-core'])
  try {
    pw = require(p);
    break;
  } catch (e) {}
if (!pw) throw new Error('playwright-core not found: npm i --no-save playwright-core');
const CHROME =
  process.env.CHROME ||
  ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium'].find(p => fs.existsSync(p));
const OUT = path.resolve(
  (process.argv.find(a => a.startsWith('--out=')) || '').slice(6) || path.join(ROOT, 'smoke-out')
);
fs.mkdirSync(OUT, { recursive: true });

/* a tiny static server for the repo, so the service worker and manifest load as they do on GitHub Pages */
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.css': 'text/css' };
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  const f = p.endsWith('/') ? p + 'index.html' : p;
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const URL0 = `http://localhost:${server.address().port}/index.html`;

/* a made-up screenshot of a text conversation (grey and blue bubbles, no words) */
const SAMPLE_SHOT = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAHgAAADwCAIAAABE5TcwAAAEEUlEQVR4Xu3cMY4UMRBA0V5EQELAwbgLR+EunIaQlICVIIAMhCyhkVB3ebY9v8ru/2LE2F+FZ6dn8dPnL183Pd6rx7+E/jI0xNAQQ0MMDTE0xNAQQ0MMDTE0xNAQQ0MMDTE0xNAQQ0MMDTE05Onb95/QS12bEw0xNMTQEENDDA0xNMTQEENDXve/zru3b/r/cAXPP35VWEbTFXq6xE1bdpHc8dExaeV/iqw/CF1klSdV2MVR6ArrGyV9L/HRoSF2Q6ePwHC5O3KiIYaGGBpiaIihIYaGGBpiaIihIYaG7IYu8hh3oNwdOdGQo9C5IzBW+l6CiU5f3xAVdhEfHRVWeUaR9Xd9OdvWmvs89wWKJG66Qjel1j2d+OjQEIaGGBpiaIihIYaGGBpiaIihIYaG3PERnPH+42/mhUb59OGp568q9H/Bp0t8K8xd5eiYuvK2xesvEXr2ys3xLvJDr1E5bJ0f+iKSQ680zsdDnRz6OgwNMTTE0BBDQwwNMTTE0BBDQwwNSQ4dPsadzt6OkkNfR37olYb6YC/5obdtkdbHE1Mi9AKtw3+Xhb6cDb+kqClM3JQLvaoqR8fyDA0xNMTQEENDDA0xNMTQEENDDA254zf+vd3gjK7Q0yVuvOMfVWRKgjO6yCpPqrCLo9AV1jdK+l78qQOyGzp9BIbL3ZETDTE0xNAQQ0MMDTE0xNAQQ0MMDTE0ZDf0enfr5u7IiYYchc4dgbHS9xJMdPr6hqiwi/joqLDKM4qsv+vLWe/4P68rdFNkNCYVHx0awtAQQ0MMDTE0xNAQQ0MMDTE0xNCQOz6CM6a7f3e+2w2mS3wrzF3l6Ji6cnjv/LbVCD175cY7/jkHrascHctLDr3GoXFrb0fJoa/D0BBDQwwNMTTE0BBDQwwNMTTE0JDk0OFj3Ol4x3+y5Ile4C70W97xT/COf0L4ZlPu6vnpnlCHiZtyoVeV/2Z4EYaGGBpiaIihIYaGGBpiaIihIYaG3PEb/7m31b5AqVsCukJPl7jxjn9UkSkJzugiqzypwi6OQldY3yjpe/GnDshu6PQRGC53R040xNAQQ0MMDTE0xNAQQ0MMDTE0xNCQ3dClnpoPkbsjJxpyFDp3BMZK30sw0enrG6LCLuKjo8Iqzyiy/q4vZ73j/7yu0E2R0ZhUfHRoCENDDA0xNMTQEENDDA0xNMTQEEND7vgIzvB2g4ebLvGt8DKJKkfH1JXDe+e9438k7/jneMd/vuQzevaj+X/e8Z8seaKvw9AQQ0MMDTE0xNAQQ0MMDTE0JDl0+Bh3Ot7xnyx5or3jH7XGAeId/4RwVspdPT/dE+owcVMu9Kry3wwvwtAQQ0MMDTE0xNAQQ0MMDTE0xNAQQ0MMDTE0xNAQQ0MMDTE0xNCQP3xI+IwqzCgYAAAAAElFTkSuQmCC', 'base64');

const browser = await pw.chromium.launch({ executablePath: CHROME });
const problems = [];
const want = 'Version ' + version();
let n = 0;
for (const width of [344, 390, 884])
  for (const scheme of ['light', 'dark']) {
    const tag = `${width}-${scheme}`;
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme, deviceScaleFactor: 1 });
    await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    const pg = await ctx.newPage();
    pg.on('pageerror', e => problems.push(`${tag}: ${e.message}`));
    pg.on('console', m => {
      if (m.type() === 'error' && !/Failed to load resource|ERR_FAILED|fonts\.g/.test(m.text()))
        problems.push(`${tag}: console: ${m.text()}`);
    });
    const step = async (what, fn) => {
      try {
        await fn();
      } catch (e) {
        problems.push(`${tag}: ${what}: ${e.message.split('\n')[0]}`);
      }
    };
    /* a full-page shot grows the window to the page's height first, so the fixed tab bar sits at the bottom of the
       picture instead of floating in the middle of it */
    const shot = async (name, full) => {
      const file = path.join(OUT, `${tag}-${name}.png`);
      if (!full) return pg.screenshot({ path: file });
      const h = await pg.evaluate(() => Math.ceil(document.documentElement.scrollHeight));
      await pg.setViewportSize({ width, height: Math.max(900, h) });
      await pg.waitForTimeout(80);
      await pg.screenshot({ path: file });
      await pg.setViewportSize({ width, height: 900 });
    };
    const tap = sel => pg.evaluate(s => document.querySelector(s).click(), sel);
    await pg.goto(URL0);
    await pg.waitForTimeout(300);

    const hasPin = await pg.evaluate(() => !!document.getElementById('keypad') && !document.getElementById('lockScreen')?.hidden);
    if (hasPin) await shot('0-pin');
    if (hasPin) await step('create a PIN', async () => {
      for (let k = 0; k < 2; k++) {
        for (const d of '1234') await tap(`#keypad [data-k="${d}"]`);
        await pg.waitForTimeout(300); // the app checks the PIN 140 ms after the fourth digit
      }
      await pg.waitForTimeout(300);
      if (!(await pg.evaluate(() => $('lockScreen').hidden))) throw new Error('still locked after creating a PIN');
    });
    await step('footer version', async () => {
      await tap('#tabs button[data-v=more]');
      const v = await pg.evaluate(() => document.getElementById('appVersion').textContent);
      if (!v.includes(want)) throw new Error(`the More screen shows "${v}", not ${want} (the version in sw.js)`);
      await tap('#tabs button[data-v=today]');
    });
    await pg.waitForTimeout(hasPin ? 1800 : 300); // let any 'PIN saved' message fade
    await shot('1-home', true);

    /* ---- Cherish's own walk-through ---- */
    const S = () => pg.evaluate(() => JSON.parse(localStorage.getItem('cherish-v1') || '{}'));
    /* the app's code runs inside (() => { … })(), so its names can't be reached from here: work dates out locally */
    const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const today = ymd(new Date());
    await step('score the day and write in the journal', async () => {
      await tap('.chip[data-k=seen][data-n="4"]');
      await tap('.chip[data-k=felt][data-n="3"]');
      await pg.fill('#f-wins', 'Long walk after dinner');
      await pg.fill('#f-intention', 'Make her coffee before work');
      await pg.waitForTimeout(700); // the journal saves half a second after typing stops
      const d = (await S()).days[today];
      if (!d || d.seen !== 4 || d.felt !== 3 || d.wins !== 'Long walk after dinner') throw new Error('the day was not saved');
    });
    await step('flag the day and add a therapy topic', async () => {
      await tap('#flagRow');
      await pg.fill('#quickTopic', 'How I react when I feel criticised');
      await tap('#quickTopicBtn');
      const s = await S();
      if (!s.days[today].flagged || s.topics.length !== 1) throw new Error('flag or topic not saved');
    });
    await step('add a screenshot', async () => {
      const png = SAMPLE_SHOT;
      await pg.setInputFiles('#photoInput', { name: 'shot.png', mimeType: 'image/png', buffer: png });
      await pg.waitForTimeout(600);
      if ((await pg.locator('#dayThumbs .t').count()) !== 1) throw new Error('no thumbnail after adding a screenshot');
    });
    await pg.waitForTimeout(3300); // let the 'Screenshot added' toast go before the picture
    await shot('2-today', true);
    await step('yesterday\'s intention comes back the next day', async () => {
      await tap('#nextDay'); // can't go past today
      await tap('#prevDay');
      await tap('#goToday');
      if (await pg.evaluate(() => !document.getElementById('yIntentCard').hidden)) throw new Error('an intention card showed with no intention set yesterday');
    });
    for (const v of ['cal', 'therapy', 'progress', 'more']) {
      await step(`open ${v}`, async () => {
        await tap(`#tabs button[data-v=${v}]`);
        await pg.waitForTimeout(200);
        if (!(await pg.evaluate(x => document.getElementById('v-' + x).classList.contains('active'), v))) throw new Error('screen not shown');
      });
      await shot(`3-${v}`, true);
    }
    await step('log a therapy session', async () => {
      await tap('#tabs button[data-v=therapy]');
      await tap('#logSessionBtn');
      await pg.fill('#m-take', 'Pause before answering');
      await pg.fill('#m-hw', 'Ask one open question each evening');
      await tap('#m-save');
      await pg.waitForTimeout(200);
      if ((await S()).sessions.length !== 1) throw new Error('session not saved');
    });
    await step('set a PIN, lock and unlock', async () => {
      await tap('#tabs button[data-v=more]');
      await tap('#pinSet');
      await pg.fill('#pin1', '1234');
      await pg.fill('#pin2', '1234');
      await tap('#pinSave');
      await pg.waitForTimeout(300);
      await pg.reload();
      await pg.waitForTimeout(400);
      if (!(await pg.evaluate(() => document.getElementById('lock').classList.contains('show')))) throw new Error('not locked after reopening');
      await shot('4-pin');
      for (const d of '1234') await tap(`#lockPad button[data-k="${d}"]`);
      await pg.waitForTimeout(400);
      if (await pg.evaluate(() => document.getElementById('lock').classList.contains('show'))) throw new Error('still locked after the right PIN');
    });

    /* ---- made-up sample history for the compendium's pictures (generic text only, nothing real) ---- */
    await pg.evaluate(() => {
      const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const todayStr = () => ymd(new Date());
      const addDays = (k, n) => { const d = new Date(k + 'T12:00'); d.setDate(d.getDate() + n); return ymd(d); };
      const lastMonday = () => { const d = new Date(); d.setDate(d.getDate() - ((d.getDay() + 6) % 7 || 7)); return ymd(d); };
      const wins = ['Long walk after dinner', 'Cooked together', 'She laughed at my joke', 'Watched a movie on the couch', 'Fixed the porch light she asked about'];
      const her = ['Busy week at work, seems tired', 'Excited about a trip with friends', 'Quiet today; gave her space', 'Worried about a family member'];
      const s = { days: {}, topics: [], sessions: [], achievements: {}, settings: { sessionDay: 1, sessionTime: '18:30', therapist: 'Dr. Sample', pinHash: null, relock: 60, theme: 'auto' } };
      let seed = 7;
      const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
      for (let i = 45; i >= 1; i--) {
        if (i % 11 === 0) continue;
        const k = addDays(todayStr(), -i), lift = (45 - i) / 30;
        const r = () => Math.max(1, Math.min(5, Math.round(2.3 + lift + rnd() * 1.6 - 0.6)));
        s.days[k] = { seen: r(), felt: r(), appreciated: r(), connection: r(), tone: r(), patience: r(),
          showed: 'Thanked her for dinner', wins: wins[i % wins.length], her: her[i % her.length], journal: 'A steady day.',
          intention: 'Ask about her day and just listen', kept: ['yes', 'yes', 'partly', 'no'][i % 4] };
        if (i % 9 === 0) { s.days[k].triggers = 'Running late and the kitchen was a mess'; s.days[k].handled = 'Took a breath, helped clean up, apologised for my tone'; }
        if (i % 13 === 0) s.days[k].flagged = true;
      }
      s.topics = [{ id: 'a', text: 'How I react when I feel criticised', created: addDays(todayStr(), -3), from: null, done: false },
        { id: 'b', text: 'Planning a date night that she would enjoy', created: addDays(todayStr(), -2), from: null, done: false }];
      s.sessions = [{ id: 's1', date: lastMonday(), takeaways: 'Pause before answering. Ask, then listen.', focus: 'Softer start-ups',
        homework: [{ text: 'Pause five seconds before responding', done: true }, { text: 'Say one specific thank-you out loud each day', done: false }] }];
      localStorage.setItem('cherish-v1', JSON.stringify(s));
    });
    await pg.reload();
    await pg.waitForTimeout(500);
    await step('sample history: checks and pictures', async () => {
      await pg.setInputFiles('#photoInput', { name: 'sample.png', mimeType: 'image/png', buffer: SAMPLE_SHOT });
      await pg.waitForTimeout(600);
      await tap('#dayThumbs .t');
      await pg.waitForTimeout(300);
      await pg.fill('#vCap', 'Sample: a text thread');
      await shot('5-sample-viewer');
      await tap('#vClose');
      await pg.waitForTimeout(3300); // the toast fades after 3.2 s
      await shot('5-sample-today', true);
      for (const v of ['cal', 'therapy', 'progress', 'more']) {
        await tap(`#tabs button[data-v=${v}]`);
        await pg.waitForTimeout(250);
        await shot(`5-sample-${v}`, true);
      }
      await tap('#tabs button[data-v=cal]');
      const best = await pg.evaluate(() => +document.querySelectorAll('#calStats .n')[1].textContent);
      if (!(best > 5)) throw new Error(`sample history should give a best streak, got ${best}`);
    });
    await ctx.close();
    n++;
  }
await browser.close();
server.close();
if (problems.length) {
  console.error(`smoke test: ${problems.length} problem(s)\n  ` + problems.join('\n  '));
  process.exit(1);
}
console.log(`smoke test passed: ${n} widths × themes, screenshots in ${path.relative(ROOT, OUT) || OUT}`);
