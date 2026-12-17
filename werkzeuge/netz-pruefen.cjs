/**
 * Netzwerkpruefung (Masterprompt Runde 16, Abschnitt 8.6)
 *
 * Laedt jede gebaute Seite und protokolliert alle Anfragen. Gemeldet
 * wird alles, was nicht an den eigenen Server geht, und jeder
 * Konsolenfehler. Erlaubt sind nur die Ziele, die der Masterprompt in
 * Abschnitt 1 nennt: Shop-Links und Web3Forms beim Absenden — beide
 * werden erst durch einen Klick ausgeloest, nicht beim Laden.
 *
 * Aufruf: node werkzeuge/netz-pruefen.cjs [port]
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
  const befunde = [];
  const fremde = new Map();

  for (const pfad of seiten()) {
    const p = await ctx.newPage();
    p.on('request', (r) => {
      const u = r.url();
      if (u.startsWith(basis) || u.startsWith('data:') || u.startsWith('blob:')) return;
      const host = (() => { try { return new URL(u).host; } catch { return u.slice(0, 40); } })();
      if (!fremde.has(host)) fremde.set(host, []);
      fremde.get(host).push(pfad);
    });
    p.on('console', (m) => { if (m.type() === 'error') befunde.push(`${pfad}: Konsole ${m.text()}`); });
    p.on('pageerror', (e) => befunde.push(`${pfad}: Skriptfehler ${e.message}`));
    await p.goto(basis + pfad, { waitUntil: 'networkidle' });
    // Einmal durchscrollen: Lazy-Bilder und Beobachter ausloesen.
    await p.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 50));
      }
    });
    await p.waitForTimeout(300);
    await p.close();
  }
  await b.close();

  for (const [host, seiten] of fremde) {
    befunde.push(`fremder Server: ${host} (${seiten.length}x, zuerst ${seiten[0]})`);
  }
  if (befunde.length) {
    befunde.forEach((f) => console.log('  ' + f));
    console.log(`\nNetzpruefung: ${befunde.length} Befunde.`);
    process.exit(1);
  }
  console.log('Netzpruefung: keine fremden Server, keine Konsolenfehler.');
})();
