/* Prueft das Layout. Runde 16, Abschnitt 8.3.
 *
 *   node werkzeuge/layout-pruefen.cjs <port>
 *
 * - kein waagerechtes Scrollen bei 375 px
 * - kein abgeschnittenes Wort (scrollWidth groesser als clientWidth)
 * - kein Text unter dem Knopf "Zurueck nach oben"
 * - Probetraining-Knopf bei 1280 und 1440 px einzeilig
 */
const { chromium } = require('playwright');
const fs = require('fs');

const port = Number(process.argv[2] || 8097);
const basis = `http://127.0.0.1:${port}`;
const BREITEN = [375, 390, 768, 1024, 1280, 1440];

function seiten() {
  const out = ['/'];
  for (const e of fs.readdirSync('dist', { withFileTypes: true })) {
    if (e.isDirectory() && fs.existsSync(`dist/${e.name}/index.html`)) out.push(`/${e.name}/`);
  }
  return out.sort();
}

(async () => {
  const b = await chromium.launch();
  const befunde = [];
  const liste = seiten();

  for (const breite of BREITEN) {
    const ctx = await b.newContext({ viewport: { width: breite, height: 900 }, reducedMotion: 'reduce' });
    for (const pfad of liste) {
      const p = await ctx.newPage();
      await p.goto(basis + pfad, { waitUntil: 'load' });

      const quer = await p.evaluate(() => {
        window.scrollTo(100, 0);
        const x = window.scrollX;
        window.scrollTo(0, 0);
        return x;
      });
      if (quer > 0) befunde.push(`${breite}px ${pfad}: waagerechtes Scrollen (${quer}px)`);

      const abgeschnitten = await p.evaluate(() =>
        Array.from(document.querySelectorAll('h1,h2,h3,h4,p,li,dt,dd,td,th,a,button,summary'))
          .filter((el) => {
            if (el.children.length) return false;
            const s = getComputedStyle(el);
            if (s.overflow === 'visible' || s.display === 'none') return false;
            if (s.overflowX === 'auto' || s.overflowX === 'scroll') return false;
            return el.scrollWidth > el.clientWidth + 1;
          })
          .map((el) => (el.textContent || '').trim().slice(0, 40)),
      );
      for (const t of abgeschnitten.slice(0, 3)) {
        befunde.push(`${breite}px ${pfad}: abgeschnitten "${t}"`);
      }

      if (breite === 1280 || breite === 1440) {
        const zeilen = await p.evaluate(() => {
          const knopf = document.querySelector('.header-cta .btn-primary');
          if (!knopf) return 0;
          return knopf.getClientRects().length;
        });
        if (zeilen > 1) befunde.push(`${breite}px ${pfad}: Probetraining-Knopf bricht um`);
      }

      if (breite === 390) {
        await p.evaluate(() => window.scrollTo(0, window.innerHeight * 2.5));
        await p.waitForTimeout(200);
        const verdeckt = await p.evaluate(() => {
          const knopf = document.querySelector('.nach-oben.sichtbar');
          if (!knopf) return null;
          const r = knopf.getBoundingClientRect();
          const mitte = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
          if (mitte === knopf || knopf.contains(mitte)) {
            // Was liegt direkt darunter?
            knopf.style.pointerEvents = 'none';
            const drunter = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
            knopf.style.pointerEvents = '';
            if (!drunter) return null;
            const text = (drunter.textContent || '').trim();
            const eigen = drunter.closest('a, button, li, p, h1, h2, h3');
            return eigen && text ? text.slice(0, 40) : null;
          }
          return null;
        });
        if (verdeckt) befunde.push(`390px ${pfad}: "Zurueck nach oben" liegt ueber "${verdeckt}"`);
      }

      await p.close();
    }
    await ctx.close();
  }

  await b.close();
  for (const z of befunde) console.log('  ' + z);
  console.log(`Layoutpruefung: ${liste.length} Seiten x ${BREITEN.length} Breiten, ${befunde.length} Befunde.`);
  process.exit(befunde.length ? 1 : 0);
})();
