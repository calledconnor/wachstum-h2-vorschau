/* Bildschirmfotos aller Seiten einer laufenden Vorschau.
 *
 *   node werkzeuge/fotos-machen.cjs <port> <zielordner> [breiten]
 *   node werkzeuge/fotos-machen.cjs 8099 pruefung/vorher 390,1280
 *
 * Mit NUR=/agb/,/shop/ werden nur diese Seiten fotografiert.
 *
 * Legt je Seite und Breite ein Foto der ganzen Seite ab. Wartet, bis
 * alle Bilder geladen sind, und schaltet Bewegung ab, damit zwei
 * Durchgaenge vergleichbar sind.
 */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const port = Number(process.argv[2] || 8099);
const ziel = process.argv[3] || 'pruefung/vorher';
const breiten = (process.argv[4] || '390,1280').split(',').map(Number);

function seiten(wurzel, basis = '') {
  const out = [];
  for (const e of fs.readdirSync(wurzel, { withFileTypes: true })) {
    const p = path.join(wurzel, e.name);
    if (e.isDirectory()) out.push(...seiten(p, basis + e.name + '/'));
    else if (e.name.endsWith('.html')) {
      out.push(e.name === 'index.html' ? '/' + basis : '/' + basis + e.name);
    }
  }
  return out;
}

(async () => {
  const quelle = process.env.QUELLE || 'public';
  let liste = seiten(quelle).sort();
  if (process.env.NUR) {
    const nur = new Set(process.env.NUR.split(','));
    liste = liste.filter((p) => nur.has(p));
  }
  fs.mkdirSync(ziel, { recursive: true });
  const b = await chromium.launch();
  let fehler = 0;
  for (const breite of breiten) {
    const ctx = await b.newContext({
      viewport: { width: breite, height: 900 },
      deviceScaleFactor: 1,
      reducedMotion: 'reduce',
    });
    for (const pfad of liste) {
      const p = await ctx.newPage();
      const meldungen = [];
      p.on('pageerror', (e) => meldungen.push(String(e)));
      p.on('console', (m) => { if (m.type() === 'error') meldungen.push(m.text()); });
      try {
        await p.goto(`http://127.0.0.1:${port}${pfad}`, { waitUntil: 'load', timeout: 30000 });
        await p.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += 400) {
            window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60));
          }
          window.scrollTo(0, 0);
        });
        await p.waitForTimeout(2200);
        const name = (pfad === '/' ? 'start' : pfad.replace(/^\/|\/$/g, '').replace(/[/.]/g, '_'));
        await p.screenshot({ path: `${ziel}/${name}-${breite}.png`, fullPage: true });
        if (meldungen.length) { fehler++; console.log('  FEHLER', pfad, meldungen.join(' | ')); }
      } catch (e) {
        fehler++; console.log('  FEHLGESCHLAGEN', pfad, String(e).split('\n')[0]);
      }
      await p.close();
    }
    await ctx.close();
    console.log(`${breite} px: ${liste.length} Seiten`);
  }
  await b.close();
  console.log(fehler ? `${fehler} Seiten mit Fehlern` : 'keine Konsolenfehler');
})();
