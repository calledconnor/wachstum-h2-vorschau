/* Bildrate der bewegten Stellen messen (Fixrunde F5).
 *
 * Ziel laut Fixprompt: 60 FPS anstreben, im definierten Test nie unter
 * 30. Gemessen wird mit gedrosselter CPU (Standard 4x, wie ein
 * Mittelklasse-Handy), weil eine ungedrosselte Maschine jede Animation
 * flott aussehen laesst.
 *
 * Je Seite zwei Lagen:
 *   ruhig    die Animation laeuft, es wird nicht gescrollt
 *   scrollen die Seite wird gleichmaessig durchgescrollt
 *
 * Gezaehlt wird mit requestAnimationFrame im Browser. Die Werte landen
 * in pruefung/fps.json, damit sie belegt sind und nicht geschaetzt.
 *
 * Aufruf: node werkzeuge/fps-pruefen.cjs [port] [drossel]
 */
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const fs = require('fs');
const path = require('path');

const PORT = process.argv[2] || '8097';
const DROSSEL = Number(process.argv[3] || 4);
const BASIS = `http://127.0.0.1:${PORT}`;
const GRENZE = 30;
const SEITEN = ['/', '/coaching/', '/hrt/', '/raeume/', '/ferienprogramm/'];

async function zaehle(page, dauerMs) {
  return page.evaluate((ms) => new Promise((fertig) => {
    const zeiten = [];
    let letzte = performance.now();
    const start = letzte;
    function tick(jetzt) {
      zeiten.push(jetzt - letzte);
      letzte = jetzt;
      if (jetzt - start < ms) requestAnimationFrame(tick);
      else {
        // Das erste Bild nach dem Start ist unbrauchbar.
        const l = zeiten.slice(1).sort((a, b) => a - b);
        if (!l.length) return fertig({ mittel: 0, schlechtestes: 0, bilder: 0 });
        const p95 = l[Math.min(l.length - 1, Math.floor(l.length * 0.95))];
        const summe = l.reduce((a, b) => a + b, 0);
        fertig({
          mittel: Math.round(1000 / (summe / l.length)),
          schlechtestes: Math.round(1000 / p95),
          bilder: l.length,
        });
      }
    }
    requestAnimationFrame(tick);
  }), dauerMs);
}

(async () => {
  const browser = await chromium.launch();
  const zeilen = [];
  let schlimmstes = 999;

  for (const pfad of SEITEN) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: DROSSEL });
    await page.goto(BASIS + pfad, { waitUntil: 'networkidle' });

    // Zur ersten bewegten Stelle scrollen, damit sie wirklich laeuft.
    const bewegt = page.locator('.szene-wachstum, .hrt-film, [data-haus], .jahresband').first();
    if (await bewegt.count()) { await bewegt.scrollIntoViewIfNeeded().catch(() => {}); }
    await page.waitForTimeout(1200);

    const ruhig = await zaehle(page, 3000);

    const scrollen = await (async () => {
      const hoehe = await page.evaluate(() => document.body.scrollHeight - innerHeight);
      const laufen = page.evaluate((h) => new Promise((f) => {
        const start = performance.now();
        (function s() {
          const a = Math.min(1, (performance.now() - start) / 3000);
          scrollTo(0, h * a);
          if (a < 1) requestAnimationFrame(s); else f(null);
        })();
      }), hoehe);
      const m = await zaehle(page, 3000);
      await laufen;
      return m;
    })();

    schlimmstes = Math.min(schlimmstes, ruhig.schlechtestes, scrollen.schlechtestes);
    zeilen.push({
      seite: pfad,
      'ruhig Ø': ruhig.mittel, 'ruhig 5% schlechteste': ruhig.schlechtestes,
      'scrollen Ø': scrollen.mittel, 'scrollen 5% schlechteste': scrollen.schlechtestes,
    });
    await page.close();
  }

  await browser.close();
  console.table(zeilen);
  const ziel = path.join(__dirname, '..', 'pruefung');
  fs.mkdirSync(ziel, { recursive: true });
  fs.writeFileSync(path.join(ziel, 'fps.json'),
    JSON.stringify({ gemessen: new Date().toISOString(), drossel: DROSSEL + 'x', grenze: GRENZE, zeilen }, null, 2));
  console.log(`CPU-Drossel ${DROSSEL}x · Messwerte in pruefung/fps.json`);
  if (schlimmstes < GRENZE) { console.log(`UNTER DER GRENZE: ${schlimmstes} FPS (mindestens ${GRENZE}).`); process.exit(1); }
  console.log(`Schlechtester Wert ueber alle Seiten und Lagen: ${schlimmstes} FPS (Grenze ${GRENZE}).`);
})();
