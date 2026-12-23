/* Bildschirmfotos fuer den Vorher-Nachher-Vergleich.
   Aufruf: node werkzeuge/aufnehmen.cjs <port> <zielordner> <route…>
   Ohne Routen: die drei Proben der Phase B. */
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const fs = require('fs');
const path = require('path');

const port = process.argv[2] || 8097;
const ziel = process.argv[3] || 'pruefung/r19/bilder';
const routen = process.argv.slice(4);
const LISTE = routen.length ? routen : ['/hrt/', '/defence/', '/kontakt/'];

(async () => {
  fs.mkdirSync(ziel, { recursive: true });
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  for (const [name, breite, hoehe] of [['mobil', 390, 844], ['breit', 1440, 900]]) {
    const seite = await browser.newPage({ viewport: { width: breite, height: hoehe }, deviceScaleFactor: 1 });
    for (const route of LISTE) {
      await seite.goto(`http://127.0.0.1:${port}${route}`, { waitUntil: 'load' });
      // Alles einblenden lassen, damit nichts durchsichtig aufs Bild kommt
      await seite.evaluate(async () => {
        const h = document.documentElement.scrollHeight;
        for (let y = 0; y < h; y += window.innerHeight * 0.8) {
          window.scrollTo(0, y);
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        }
        window.scrollTo(0, 0);
        await new Promise((r) => setTimeout(r, 250));
      });
      const datei = path.join(ziel, (route.replace(/\//g, '') || 'start') + '-' + name + '.png');
      await seite.screenshot({ path: datei, fullPage: true });
      const kb = Math.round(fs.statSync(datei).size / 1024);
      console.log(`${datei}  ${kb} KB`);
    }
    await seite.close();
  }
  await browser.close();
})();
