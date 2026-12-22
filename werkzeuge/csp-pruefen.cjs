/* Prueft die Inhaltssicherheitsrichtlinie aus public/_headers gegen die
 * gebaute Seite.
 *
 * Der Messserver liefert keine Kopfzeilen aus. Deshalb wird die Regel
 * hier beim Laden an jede Antwort angehaengt - der Browser setzt sie
 * dann genauso durch wie spaeter Cloudflare. Gemeldet wird jeder
 * Verstoss (securitypolicyviolation) und jeder Konsolenfehler.
 *
 * Aufruf: node werkzeuge/csp-pruefen.cjs [port]
 */
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const fs = require('fs');

const PORT = process.argv[2] || '8097';
const BASIS = `http://127.0.0.1:${PORT}`;

/** Holt die CSP-Zeile aus public/_headers. */
function regelAusHeaders() {
  const text = fs.readFileSync('public/_headers', 'utf8');
  const zeile = text.split('\n').find((z) => z.trim().startsWith('Content-Security-Policy:'));
  if (!zeile) throw new Error('Keine Content-Security-Policy in public/_headers gefunden.');
  return zeile.trim().replace(/^Content-Security-Policy:\s*/, '');
}

function routen() {
  const xml = fs.readFileSync('dist/sitemap-0.xml', 'utf8');
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/https?:\/\/[^/]+/, ''));
}

(async () => {
  const regel = regelAusHeaders();
  const browser = await chromium.launch();
  const befunde = [];

  for (const breite of [390, 1280]) {
    const kontext = await browser.newContext({ viewport: { width: breite, height: 900 } });
    await kontext.route('**/*', async (route) => {
      if (!route.request().url().startsWith(BASIS)) return route.continue();
      const antwort = await route.fetch();
      const kopf = { ...antwort.headers() };
      if ((kopf['content-type'] || '').includes('text/html')) kopf['content-security-policy'] = regel;
      route.fulfill({ response: antwort, headers: kopf });
    });

    for (const pfad of routen()) {
      const seite = await kontext.newPage();
      seite.setDefaultTimeout(20000);
      seite.on('console', (m) => {
        if (m.type() === 'error') befunde.push(`${breite}px ${pfad}: Konsole: ${m.text()}`);
      });
      await seite.addInitScript(() => {
        document.addEventListener('securitypolicyviolation', (e) => {
          (window.__cspVerstoesse ||= []).push(`${e.violatedDirective} <- ${e.blockedURI}`);
        });
      });
      await seite.goto(BASIS + pfad, { waitUntil: 'load' });
      await seite.waitForTimeout(700);
      // Bedienen: Menue auf, Filter, Klappen - dabei faellt auf, was erst
      // beim Anfassen gegen die Regel verstoesst.
      await seite.evaluate(() => {
        document.querySelector('.nav-toggle')?.click();
        document.querySelectorAll('details').forEach((d) => (d.open = true));
        document.querySelector('[data-filter]')?.click();
      });
      await seite.waitForTimeout(500);
      const verstoesse = await seite.evaluate(() => window.__cspVerstoesse || []);
      verstoesse.forEach((v) => befunde.push(`${breite}px ${pfad}: ${v}`));
      await seite.close();
    }
    await kontext.close();
  }

  await browser.close();
  console.log(`CSP-Pruefung: ${routen().length} Seiten x 2 Breiten.`);
  console.log(`Regel: ${regel.slice(0, 120)}...`);
  if (befunde.length === 0) {
    console.log('Verstoesse: keine.');
  } else {
    console.log(`Verstoesse: ${befunde.length}`);
    [...new Set(befunde)].slice(0, 40).forEach((b) => console.log('  ' + b));
    process.exitCode = 1;
  }
})();
