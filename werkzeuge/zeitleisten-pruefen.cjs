/* Prueft scroll-gebundene Animationen auf eingefrorene Zeitleisten.
 *
 * Hintergrund: `animation-timeline: view()` misst die Lage des Elements
 * gegen den naechsten scrollbaren Vorfahren. Hat irgendein Vorfahre
 * `overflow` ungleich `visible`, wird dieser Kasten zum Bezug. Er
 * scrollt selbst nie, also steht der Fortschritt fest und die Animation
 * klebt stumm an ihrem Endzustand. Im Bild sieht das aus wie "gar keine
 * Animation" — die bisherigen Pruefer melden nichts, weil Markup, CSS
 * und Inhalt in Ordnung sind.
 *
 * Aufruf: node werkzeuge/zeitleisten-pruefen.cjs [port]
 */
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const fs = require('fs');
const path = require('path');

const PORT = process.argv[2] || '8097';
const BASIS = `http://127.0.0.1:${PORT}`;
const DIST = path.join(__dirname, '..', 'dist');

function seiten(dir = DIST, vor = '/') {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) out = out.concat(seiten(path.join(dir, e.name), vor + e.name + '/'));
    else if (e.name === 'index.html') out.push(vor);
  }
  return out.sort();
}

(async () => {
  const browser = await chromium.launch();
  const befunde = [];
  let geprueft = 0;

  for (const pfad of seiten()) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
    await page.goto(BASIS + pfad, { waitUntil: 'networkidle' });

    // Alle Elemente mit einer fortschrittsgebundenen Zeitleiste einsammeln
    const anzahl = await page.evaluate(() => {
      window.__zl = [];
      for (const el of document.querySelectorAll('*')) {
        const tl = getComputedStyle(el).animationTimeline;
        if (!tl || tl === 'auto' || tl === 'none') continue;
        const a = el.getAnimations().find((x) => x.timeline && x.timeline.constructor.name !== 'DocumentTimeline');
        // scroll(self ...) haengt am eigenen Scrollbalken des Elements,
        // nicht am Seitenscrollen. Solche Zeitleisten bekommen unten
        // ihre eigene Probe.
        if (a) window.__zl.push({ el, a, selbst: /\bself\b/.test(tl) });
      }
      return window.__zl.length;
    });
    if (!anzahl) { await page.close(); continue; }

    // Fortschritt an mehreren Scrollstellen ablesen
    const hoehe = await page.evaluate(() => document.body.scrollHeight);
    const proben = [];
    for (let i = 0; i <= 10; i++) {
      await page.evaluate((y) => window.scrollTo(0, y), Math.round((hoehe - 800) * (i / 10)));
      await page.waitForTimeout(90);
      proben.push(await page.evaluate(() =>
        window.__zl.map(({ a }) => (a.currentTime == null ? 'null' : String(a.currentTime)))));
    }

    const namen = await page.evaluate(() =>
      window.__zl.map(({ el, a }) => `${el.tagName.toLowerCase()}.${(el.getAttribute('class') || '?').split(' ')[0]} (${a.animationName})`));

    // Zeitleisten am eigenen Scrollbalken gesondert pruefen: das
    // Element selbst waagerecht und senkrecht durchschieben.
    const selbstOk = await page.evaluate(async () => {
      const ergebnis = [];
      for (const eintrag of window.__zl) {
        if (!eintrag.selbst) { ergebnis.push(null); continue; }
        const { el, a } = eintrag;
        const gesehen = new Set();
        const xMax = el.scrollWidth - el.clientWidth;
        const yMax = el.scrollHeight - el.clientHeight;
        for (const f of [0, 0.5, 1]) {
          el.scrollTo({ left: xMax * f, top: yMax * f, behavior: 'instant' });
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
          gesehen.add(a.currentTime == null ? 'null' : String(a.currentTime));
        }
        ergebnis.push({ bewegt: gesehen.size > 1, scrollbar: xMax > 0 || yMax > 0 });
      }
      return ergebnis;
    });

    // Je Animation: hat sich der Fortschritt ueberhaupt je geaendert?
    const starr = new Map();
    for (let k = 0; k < namen.length; k++) {
      const werte = new Set(proben.map((p) => p[k]));
      const s = selbstOk[k];
      // Eigener Scrollbalken: laeuft sie dort mit, ist alles gut. Laesst
      // sich das Element gar nicht scrollen, gibt es nichts zu zeigen.
      if (s && (s.bewegt || !s.scrollbar)) continue;
      if (werte.size <= 1) {
        const schluessel = namen[k];
        starr.set(schluessel, (starr.get(schluessel) || 0) + 1);
      }
      geprueft++;
    }
    for (const [name, n] of starr) {
      // Welcher Vorfahre schneidet ab?
      const schuld = await page.evaluate((nm) => {
        const treffer = window.__zl.find(({ el, a }) =>
          `${el.tagName.toLowerCase()}.${(el.getAttribute('class') || '?').split(' ')[0]} (${a.animationName})` === nm);
        if (!treffer) return '?';
        let el = treffer.el.parentElement;
        while (el && el !== document.documentElement) {
          const cs = getComputedStyle(el);
          if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible') {
            return `${el.tagName.toLowerCase()}.${(el.getAttribute('class') || '?')} (overflow ${cs.overflowX}/${cs.overflowY})`;
          }
          el = el.parentElement;
        }
        return 'kein abschneidender Vorfahre gefunden';
      }, name);
      befunde.push(`${pfad}  ${name} x${n}  -> ${schuld}`);
    }
    await page.close();
  }

  await browser.close();
  console.log(`Zeitleisten geprueft: ${geprueft}`);
  if (!befunde.length) { console.log('0 Befunde — jede scroll-gebundene Animation laeuft mit.'); process.exit(0); }
  console.log(`\n${befunde.length} eingefrorene Zeitleiste(n):`);
  for (const b of befunde) console.log('  ' + b);
  process.exit(1);
})();
