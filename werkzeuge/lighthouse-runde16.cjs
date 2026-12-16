/**
 * Leistungsmessung (Masterprompt Runde 16, Abschnitt 8.4)
 *
 * Lighthouse mobil auf Startseite, Raeume und HRT. Gemessen wird gegen
 * mess-server.py, der wie Cloudflare Pages komprimiert ausliefert.
 *
 * Lighthouse liegt ausserhalb des Projekts (Pruefwerkzeug, keine
 * Abhaengigkeit der Seite). Pfad ueber LH_PFAD setzbar.
 *
 * Aufruf: node werkzeuge/lighthouse-runde16.cjs [port]
 */
const path = require('path');
const { chromium } = require('/opt/node-tools/node_modules/playwright');

const WERK = process.env.LH_PFAD ||
  '/tmp/claude-0/-home-user-wachstum-h2-vorschau/b119f435-1a56-521d-95ba-73cd5a16c167/scratchpad/pruefwerkzeug/node_modules';
const port = process.argv[2] || '8097';
const basis = `http://127.0.0.1:${port}`;
const SEITEN = ['/', '/raeume/', '/hrt/'];

(async () => {
  const lighthouse = (await import(path.join(WERK, 'lighthouse/core/index.js'))).default;
  const browser = await chromium.launch({
    args: ['--no-sandbox', '--remote-debugging-port=9222'],
  });
  const zeilen = [];
  for (const pfad of SEITEN) {
    const e = await lighthouse(basis + pfad, {
      port: 9222,
      output: 'json',
      logLevel: 'error',
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
      formFactor: 'mobile',
      screenEmulation: { mobile: true, width: 390, height: 844, deviceScaleFactor: 2, disabled: false },
    });
    const r = e.lhr;
    const w = (id) => r.audits[id] && r.audits[id].numericValue;
    zeilen.push({
      seite: pfad,
      leistung: Math.round(r.categories.performance.score * 100),
      barrierefrei: Math.round(r.categories.accessibility.score * 100),
      praxis: Math.round(r.categories['best-practices'].score * 100),
      seo: Math.round(r.categories.seo.score * 100),
      LCP: (w('largest-contentful-paint') / 1000).toFixed(2) + ' s',
      CLS: (w('cumulative-layout-shift') || 0).toFixed(3),
      TBT: Math.round(w('total-blocking-time')) + ' ms',
    });
  }
  await browser.close();
  console.table(zeilen);
  const schwach = zeilen.filter((z) => z.leistung < 90);
  if (schwach.length) {
    console.log('Unter 90 Punkten:', schwach.map((z) => `${z.seite} ${z.leistung}`).join(', '));
    process.exit(1);
  }
  console.log('Alle drei Seiten bei mindestens 90 Punkten Leistung.');
})();
