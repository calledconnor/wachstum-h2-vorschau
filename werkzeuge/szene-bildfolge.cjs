/**
 * Bildfolge der Szenen (Masterprompt Runde 16, Abschnitt 8.2)
 *
 * Faehrt die scroll-gebundenen Szenen vorwaerts und wieder rueckwaerts
 * und legt dabei Einzelbilder ab. So laesst sich nachsehen, ob der
 * Rueckweg sauber laeuft und nichts haengen bleibt.
 *
 * Aufruf: node werkzeuge/szene-bildfolge.cjs [port]
 */
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const fs = require('fs');
const path = require('path');

const port = process.argv[2] || '8097';
const basis = `http://127.0.0.1:${port}`;
const ZIEL = 'pruefung/runde16-szenen';

const SZENEN = [
  { pfad: '/raeume/', anker: 'im-haus', name: 'haus' },
  { pfad: '/hrt/', anker: 'distanzen', name: 'hrt-distanzen' },
];
const BREITEN = [390, 1440];
const SCHRITTE = 9;

(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  let n = 0;
  const fehler = [];

  for (const breite of BREITEN) {
    const ctx = await b.newContext({
      viewport: { width: breite, height: breite < 500 ? 844 : 900 },
      deviceScaleFactor: 1,
    });
    for (const sz of SZENEN) {
      const p = await ctx.newPage();
      p.on('console', (m) => { if (m.type() === 'error') fehler.push(`${sz.pfad}@${breite}: ${m.text()}`); });
      p.on('pageerror', (e) => fehler.push(`${sz.pfad}@${breite}: ${e.message}`));
      await p.goto(basis + sz.pfad, { waitUntil: 'networkidle' });

      const ziel = await p.$(`#${sz.anker}`);
      if (!ziel) { fehler.push(`${sz.pfad}: Anker #${sz.anker} fehlt`); await p.close(); continue; }
      const box = await ziel.boundingBox();
      if (!box) { await p.close(); continue; }
      const start = Math.max(0, box.y - 60);
      const ende = box.y + box.height;
      // Der Szene Zeit geben, sich zu laden (dynamischer Import).
      await p.waitForTimeout(2500);

      const ordner = path.join(ZIEL, sz.name, String(breite));
      fs.mkdirSync(ordner, { recursive: true });

      const folge = [];
      for (let i = 0; i <= SCHRITTE; i++) folge.push(['vor', i, start + ((ende - start) * i) / SCHRITTE]);
      for (let i = SCHRITTE; i >= 0; i--) folge.push(['zurueck', SCHRITTE - i, start + ((ende - start) * i) / SCHRITTE]);

      for (const [richtung, i, y] of folge) {
        await p.evaluate((yy) => window.scrollTo(0, yy), y);
        await p.waitForTimeout(260);
        await p.screenshot({
          path: path.join(ordner, `${richtung}-${String(i).padStart(2, '0')}.jpg`),
          type: 'jpeg', quality: 76,
        });
        n++;
      }
      await p.close();
      process.stdout.write(`  ${sz.name} @${breite} px: ${(SCHRITTE + 1) * 2} Bilder\n`);
    }
    await ctx.close();
  }
  await b.close();

  console.log(`\nBildfolgen: ${n} Bilder in ${ZIEL}/`);
  if (fehler.length) {
    fehler.slice(0, 15).forEach((f) => console.log('  ' + f));
    console.log(`Fehler: ${fehler.length}`);
    process.exit(1);
  }
  console.log('Keine Konsolenfehler.');
})();
