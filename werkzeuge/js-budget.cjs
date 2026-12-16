/**
 * JavaScript-Haushalt (Masterprompt Runde 16, Abschnitt 8.4)
 *
 * Zaehlt fuer jede Seite, wie viel JavaScript sie wirklich laedt —
 * gepackt, so wie Cloudflare Pages es ausliefert. Die Grenzen:
 * Seiten ohne 3D unter 150 KB, die Szene selbst unter 400 KB.
 *
 * Aufruf: node werkzeuge/js-budget.cjs [port]
 */
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const fs = require('fs');

const port = process.argv[2] || '8097';
const basis = `http://127.0.0.1:${port}`;

function seiten() {
  const out = ['/'];
  for (const e of fs.readdirSync('dist', { withFileTypes: true })) {
    if (e.isDirectory() && fs.existsSync(`dist/${e.name}/index.html`)) out.push(`/${e.name}/`);
  }
  return out.sort();
}

(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
  const zeilen = [];

  for (const pfad of seiten()) {
    const p = await ctx.newPage();
    let grund = 0;
    let szene = 0;
    // Die Szene besteht aus den Bausteinen, die nur sie braucht. Alles
    // andere ist das Grundgeruest, das jede Seite laedt.
    const istSzene = (u) => /three|gsap|scrolltrigger|haus/i.test(u);
    p.on('response', async (r) => {
      const typ = (r.headers()['content-type'] || '');
      if (!/javascript|ecmascript/.test(typ)) return;
      let n = Number(r.headers()['content-length'] || 0);
      if (!n) { try { n = (await r.body()).length; } catch { n = 0; } }
      if (istSzene(r.url())) szene += n; else grund += n;
    });
    await p.goto(basis + pfad, { waitUntil: 'networkidle' });
    // Durchscrollen: nachgeladene Szenen zaehlen getrennt.
    await p.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 70));
      }
    });
    await p.waitForTimeout(2500);
    await p.close();
    zeilen.push({ seite: pfad, 'Seite': Math.round(grund / 1024) + ' KB',
                  'Szene': szene ? Math.round(szene / 1024) + ' KB' : '–',
                  _l: grund, _s: szene });
  }
  await b.close();

  console.table(zeilen.map(({ _l, _s, ...rest }) => rest));
  const zuViel = zeilen.filter((z) => z._l > 150 * 1024);
  const szeneZuViel = zeilen.filter((z) => z._s > 400 * 1024);
  if (zuViel.length) console.log('Seite ueber 150 KB:', zuViel.map((z) => z.seite).join(', '));
  if (szeneZuViel.length) console.log('Szene ueber 400 KB:', szeneZuViel.map((z) => z.seite).join(', '));
  if (!zuViel.length && !szeneZuViel.length) {
    const groesste = zeilen.reduce((a, z) => (z._l > a._l ? z : a));
    const mitSzene = zeilen.filter((z) => z._s);
    console.log(`Haushalt eingehalten. Groesste Seite ohne Szene: ${groesste.seite} ${groesste.Seite} (Grenze 150 KB).`);
    for (const z of mitSzene) console.log(`Szene auf ${z.seite}: ${z.Szene} (Grenze 400 KB).`);
  }
  process.exit(zuViel.length || szeneZuViel.length ? 1 : 0);
})();
