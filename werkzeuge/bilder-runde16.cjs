/**
 * Bildschirmfotos fuer die Abnahme (Masterprompt Runde 16, Abschnitt 8.1)
 *
 * Jede gebaute Seite bei sechs Breiten, abgelegt unter
 *   pruefung/runde16/<seite>/<breite>/seite.jpg
 *
 * Die Einblendungen werden vorher abgeschaltet (data-aus entfernt),
 * sonst steht auf einem Vollbild alles halb durchsichtig da, was beim
 * Laden unter dem Fenster lag. Lazy geladene Bilder werden durch einen
 * Durchlauf der Seite geholt, sonst bleiben leere Rahmen stehen.
 *
 * Aufruf: node werkzeuge/bilder-runde16.cjs [port]
 */
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const fs = require('fs');
const path = require('path');

const port = process.argv[2] || '8097';
const basis = `http://127.0.0.1:${port}`;
const BREITEN = [375, 390, 768, 1024, 1280, 1440];
const ZIEL = 'pruefung/runde16';

function seiten() {
  const out = ['/'];
  for (const e of fs.readdirSync('dist', { withFileTypes: true })) {
    if (e.isDirectory() && fs.existsSync(`dist/${e.name}/index.html`)) out.push(`/${e.name}/`);
  }
  return out.sort();
}

(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const liste = seiten();
  let n = 0;
  const fehler = [];

  for (const breite of BREITEN) {
    const ctx = await b.newContext({
      viewport: { width: breite, height: breite < 500 ? 844 : 900 },
      deviceScaleFactor: 1,
    });
    for (const pfad of liste) {
      const p = await ctx.newPage();
      const konsole = [];
      p.on('console', (m) => { if (m.type() === 'error') konsole.push(m.text()); });
      p.on('pageerror', (e) => konsole.push('pageerror: ' + e.message));
      await p.goto(basis + pfad, { waitUntil: 'networkidle' });

      // Einmal durch die Seite, damit Lazy-Bilder laden.
      await p.evaluate(async () => {
        const schritt = window.innerHeight;
        for (let y = 0; y < document.body.scrollHeight; y += schritt) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 60));
        }
        window.scrollTo(0, 0);
        document.querySelectorAll('[data-aus]').forEach((e) => e.removeAttribute('data-aus'));
      });
      await p.waitForTimeout(350);

      const name = pfad === '/' ? 'start' : pfad.replace(/\//g, '');
      const ordner = path.join(ZIEL, name, String(breite));
      fs.mkdirSync(ordner, { recursive: true });
      // Chromium kann kein Bild ueber rund 16 000 px Hoehe erzeugen.
      // Lange Seiten werden deshalb in Stuecke geschnitten.
      const hoehe = await p.evaluate(() => document.documentElement.scrollHeight);
      const MAX = 12000;
      if (hoehe <= MAX) {
        await p.screenshot({ path: path.join(ordner, 'seite.jpg'), fullPage: true, type: 'jpeg', quality: 72 });
        n++;
      } else {
        const teile = Math.ceil(hoehe / MAX);
        for (let i = 0; i < teile; i++) {
          const y = i * MAX;
          await p.screenshot({
            path: path.join(ordner, `seite-${i + 1}.jpg`),
            fullPage: true, type: 'jpeg', quality: 72,
            clip: { x: 0, y, width: breite, height: Math.min(MAX, hoehe - y) },
          });
          n++;
        }
      }
      if (konsole.length) fehler.push(`${pfad} @${breite}: ${konsole.join(' | ')}`);
      await p.close();
    }
    await ctx.close();
    process.stdout.write(`  ${breite} px fertig\n`);
  }
  await b.close();

  console.log(`\nBildschirmfotos: ${n} Bilder in ${ZIEL}/`);
  if (fehler.length) {
    console.log(`Konsolenfehler: ${fehler.length}`);
    fehler.slice(0, 20).forEach((f) => console.log('  ' + f));
    process.exit(1);
  }
  console.log('Konsolenfehler: keine.');
})();
