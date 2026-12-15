/* Prueft das Bewegungssystem. Runde 16, Abschnitt 8.2.
 *
 *   node werkzeuge/bewegung-pruefen.cjs <port>
 *
 * 1. Ankersprung auf jede Abschnitts-Kennung: nach 100 ms darf im
 *    sichtbaren Bereich nichts mehr halb durchsichtig sein.
 * 2. Schnell hinunter und wieder hinauf: nichts bleibt haengen.
 * 3. prefers-reduced-motion: reduce - alles ist sofort fertig.
 * 4. Ohne JavaScript - alles ist lesbar.
 */
const { chromium } = require('playwright');
const fs = require('fs');

const port = Number(process.argv[2] || 8097);
const basis = `http://127.0.0.1:${port}`;

function seiten() {
  const out = ['/'];
  for (const e of fs.readdirSync('dist', { withFileTypes: true })) {
    if (e.isDirectory() && fs.existsSync(`dist/${e.name}/index.html`)) out.push(`/${e.name}/`);
  }
  return out.sort();
}

/** Elemente im Bild, die nicht voll sichtbar sind. */
const HALB = () =>
  Array.from(document.querySelectorAll('.reveal, .staffel, .staffel > *'))
    .filter((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight || r.height === 0) return false;
      const s = getComputedStyle(el);
      return Number(s.opacity) < 0.99 || (s.transform !== 'none' && s.transform !== 'matrix(1, 0, 0, 1, 0, 0)');
    })
    .map((el) => el.tagName + '.' + (el.className || '').toString().slice(0, 40));

(async () => {
  const b = await chromium.launch();
  const befunde = [];
  const liste = seiten();

  // --- 1 und 2: mit JavaScript, Bewegung erlaubt ---------------------
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
  for (const pfad of liste) {
    const p = await ctx.newPage();
    await p.goto(basis + pfad, { waitUntil: 'load' });
    const ids = await p.$$eval('[id]', (els) =>
      els.map((e) => e.id).filter((id) => id && id !== 'inhalt' && id !== 'mobilmenue'),
    );
    for (const id of ids.slice(0, 12)) {
      await p.goto(`${basis}${pfad}#${id}`, { waitUntil: 'load' });
      await p.waitForTimeout(100);
      const halb = await p.evaluate(HALB);
      if (halb.length) befunde.push(`Ankersprung ${pfad}#${id}: ${halb.length} halb sichtbar (${halb[0]})`);
    }

    await p.goto(basis + pfad, { waitUntil: 'load' });
    await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await p.waitForTimeout(80);
    await p.evaluate(() => window.scrollTo(0, 0));
    await p.waitForTimeout(500);
    const haengt = await p.evaluate(HALB);
    if (haengt.length) befunde.push(`Schnelles Scrollen ${pfad}: ${haengt.length} haengen (${haengt[0]})`);
    await p.close();
  }
  await ctx.close();

  // --- 3: reduzierte Bewegung ---------------------------------------
  const ruhig = await b.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
  for (const pfad of liste) {
    const p = await ruhig.newPage();
    await p.goto(basis + pfad, { waitUntil: 'load' });
    await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
    await p.waitForTimeout(60);
    const offen = await p.evaluate(() => document.querySelectorAll('[data-aus]').length);
    if (offen) befunde.push(`Reduzierte Bewegung ${pfad}: ${offen} Elemente warten noch`);
    await p.close();
  }
  await ruhig.close();

  // --- 4: ohne JavaScript -------------------------------------------
  const ohne = await b.newContext({ viewport: { width: 1280, height: 900 }, javaScriptEnabled: false });
  for (const pfad of liste) {
    const p = await ohne.newPage();
    await p.goto(basis + pfad, { waitUntil: 'load' });
    await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2)).catch(() => {});
    const unsichtbar = await p.$$eval('.reveal, .staffel > *', (els) =>
      els.filter((el) => Number(getComputedStyle(el).opacity) < 0.99).length,
    );
    if (unsichtbar) befunde.push(`Ohne JavaScript ${pfad}: ${unsichtbar} Elemente unsichtbar`);
    await p.close();
  }
  await ohne.close();

  await b.close();
  for (const z of befunde) console.log('  ' + z);
  console.log(`Bewegungspruefung: ${liste.length} Seiten, ${befunde.length} Befunde.`);
  process.exit(befunde.length ? 1 : 0);
})();
