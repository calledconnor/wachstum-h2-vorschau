/**
 * Bedienung: Antwortzeit und Tastatur
 * (Masterprompt Runde 16, Abschnitt 8.4 INP und 8.5 Tastatur)
 *
 * Misst fuer jede Bedienhandlung, wie lange es vom Klick bis zum
 * naechsten Bild dauert (INP-naeherung ueber die Event-Timing-API),
 * und prueft danach, ob dieselbe Handlung mit der Tastatur geht.
 *
 * Aufruf: node werkzeuge/bedienung-pruefen.cjs [port]
 */
const { chromium } = require('/opt/node-tools/node_modules/playwright');

const port = process.argv[2] || '8097';
const basis = `http://127.0.0.1:${port}`;

/** @type {{name:string,pfad:string,breite:number,ziel:string,pruefen:string}[]} */
const HANDLUNGEN = [
  { name: 'Menue oeffnen', pfad: '/', breite: 390, ziel: '.nav-toggle',
    pruefen: `document.querySelector('.mobile-menu')?.classList.contains('offen')
              || document.querySelector('.nav-toggle')?.getAttribute('aria-expanded') === 'true'
              || getComputedStyle(document.querySelector('.mobile-menu')).transform !== 'none'` },
  { name: 'Raum in der Liste', pfad: '/raeume/', breite: 1280, ziel: '[data-raum-eintrag] a',
    pruefen: `location.hash.length > 1` },
  // Das erste Modul steht offen da; geprueft wird deshalb das zweite.
  { name: 'Modul aufklappen', pfad: '/aktuelle-kurse/', breite: 1280,
    ziel: '.akkordeon details:nth-of-type(2) summary',
    pruefen: `document.querySelector('.akkordeon details:nth-of-type(2)')?.open === true` },
  { name: 'Angebot aufklappen', pfad: '/ferienprogramm/', breite: 1280, ziel: '.ferien-angebot summary',
    pruefen: `document.querySelector('.ferien-angebot')?.open === true` },
  { name: 'Ferienfilter', pfad: '/ferienprogramm/', breite: 1280,
    ziel: '.ferien-schalter[data-filter="kinder"]',
    pruefen: `document.querySelector('.ferien-schalter[data-filter="kinder"]')?.getAttribute('aria-pressed') === 'true'` },
  { name: 'Video starten', pfad: '/gewaltpraevention/', breite: 1280, ziel: '.video-start',
    pruefen: `Boolean(document.querySelector('.video-rahmen iframe'))` },
];

(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const zeilen = [];
  const befunde = [];

  for (const h of HANDLUNGEN) {
    const p = await b.newPage({ viewport: { width: h.breite, height: h.breite < 500 ? 844 : 900 } });
    await p.goto(basis + h.pfad, { waitUntil: 'networkidle' });
    const el = await p.$(h.ziel);
    if (!el) { befunde.push(`${h.name}: Ziel ${h.ziel} nicht gefunden`); await p.close(); continue; }

    // Antwortzeit ueber die Event-Timing-API.
    await p.evaluate(() => {
      window.__dauern = [];
      new PerformanceObserver((l) => {
        for (const e of l.getEntries()) window.__dauern.push(e.duration);
      }).observe({ type: 'event', durationThreshold: 16, buffered: true });
    });
    await el.scrollIntoViewIfNeeded();
    await el.click();
    await p.waitForTimeout(900);
    const dauern = await p.evaluate(() => window.__dauern || []);
    const inp = dauern.length ? Math.max(...dauern) : 0;
    const gewirkt = await p.evaluate((q) => { try { return Boolean(eval(q)); } catch { return false; } }, h.pruefen);
    if (!gewirkt) befunde.push(`${h.name}: Klick zeigt keine Wirkung`);
    if (inp >= 200) befunde.push(`${h.name}: Antwort ${Math.round(inp)} ms (Grenze 200 ms)`);
    await p.close();

    // Dieselbe Handlung mit der Tastatur.
    const p2 = await b.newPage({ viewport: { width: h.breite, height: h.breite < 500 ? 844 : 900 } });
    await p2.goto(basis + h.pfad, { waitUntil: 'networkidle' });
    const el2 = await p2.$(h.ziel);
    await el2.scrollIntoViewIfNeeded();
    const fokussierbar = await p2.evaluate((q) => {
      const e = document.querySelector(q);
      e.focus();
      return document.activeElement === e || e.contains(document.activeElement);
    }, h.ziel);
    const sichtbarerFokus = await p2.evaluate((q) => {
      const e = document.querySelector(q);
      const cs = getComputedStyle(e, ':focus-visible');
      return cs.outlineStyle !== 'none' || cs.boxShadow !== 'none' || cs.borderColor !== '';
    }, h.ziel);
    await p2.keyboard.press('Enter');
    await p2.waitForTimeout(700);
    let perTaste = await p2.evaluate((q) => { try { return Boolean(eval(q)); } catch { return false; } }, h.pruefen);
    if (!perTaste) { await p2.keyboard.press('Space'); await p2.waitForTimeout(700);
      perTaste = await p2.evaluate((q) => { try { return Boolean(eval(q)); } catch { return false; } }, h.pruefen); }
    if (!fokussierbar) befunde.push(`${h.name}: nicht mit der Tastatur erreichbar`);
    if (!perTaste) befunde.push(`${h.name}: Enter und Leertaste bewirken nichts`);
    await p2.close();

    zeilen.push({ Handlung: h.name, Seite: h.pfad, 'Antwort': Math.round(inp) + ' ms',
                  Maus: gewirkt ? 'ja' : 'NEIN', Tastatur: perTaste ? 'ja' : 'NEIN',
                  Fokus: sichtbarerFokus ? 'sichtbar' : '?' });
  }
  await b.close();

  console.table(zeilen);
  if (befunde.length) { befunde.forEach((f) => console.log('  ' + f)); console.log(`Befunde: ${befunde.length}`); process.exit(1); }
  console.log('Bedienung: alles unter 200 ms, alles mit Maus und Tastatur bedienbar.');
})();
