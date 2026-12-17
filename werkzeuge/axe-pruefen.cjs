/**
 * Barrierefreiheit (Masterprompt Runde 16, Abschnitt 8.5)
 *
 * Laesst axe-core auf jeder gebauten Seite laufen, bei 390 und 1280 px.
 * Zusaetzlich geprueft: Klickflaechen unter 44 px und Bilder ohne
 * Alternativtext.
 *
 * axe-core liegt ausserhalb des Projekts (Pruefwerkzeug, keine
 * Abhaengigkeit der Seite). Pfad ueber AXE_PFAD setzbar.
 *
 * Aufruf: node werkzeuge/axe-pruefen.cjs [port]
 */
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const fs = require('fs');
const path = require('path');

const port = process.argv[2] || '8097';
const basis = `http://127.0.0.1:${port}`;
const AXE = process.env.AXE_PFAD ||
  '/tmp/claude-0/-home-user-wachstum-h2-vorschau/b119f435-1a56-521d-95ba-73cd5a16c167/scratchpad/pruefwerkzeug/node_modules/axe-core/axe.min.js';
const BREITEN = [390, 1280];

function seiten() {
  const out = ['/'];
  for (const e of fs.readdirSync('dist', { withFileTypes: true })) {
    if (e.isDirectory() && fs.existsSync(`dist/${e.name}/index.html`)) out.push(`/${e.name}/`);
  }
  return out.sort();
}

(async () => {
  if (!fs.existsSync(AXE)) { console.error('axe-core nicht gefunden:', AXE); process.exit(2); }
  const quelle = fs.readFileSync(AXE, 'utf8');
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const befunde = [];
  const klein = [];
  let laeufe = 0;

  for (const breite of BREITEN) {
    const ctx = await b.newContext({ viewport: { width: breite, height: breite < 500 ? 844 : 900 } });
    for (const pfad of seiten()) {
      const p = await ctx.newPage();
      await p.goto(basis + pfad, { waitUntil: 'networkidle' });
      await p.addScriptTag({ content: quelle });
      const e = await p.evaluate(async () =>
        // Nur echte Verstoesse, keine unvollstaendigen Pruefungen.
        (await window.axe.run(document, {
          resultTypes: ['violations'],
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] },
        })).violations.map((v) => ({ id: v.id, wirkung: v.impact, n: v.nodes.length,
                                     wo: v.nodes[0] && v.nodes[0].html.slice(0, 90) })));
      laeufe++;
      for (const v of e) befunde.push(`${pfad} @${breite}: ${v.id} (${v.wirkung}, ${v.n}x) ${v.wo}`);

      // Klickflaechen: alles, was angeklickt wird, braucht 44 x 44 px.
      // Gemessen wird nicht der Kasten des Elements, sondern die Flaeche,
      // die der Finger wirklich trifft: viele Knoepfe vergroessern sie
      // mit einem ::after, und ein Ankreuzfeld wird ueber sein <label>
      // getroffen. Dafuer wird vom Mittelpunkt aus nach aussen getastet.
      const zuKlein = await p.evaluate(() => {
        const MASS = 44;
        const trifft = (el, x, y) => {
          const t = document.elementFromPoint(x, y);
          if (!t) return false;
          if (t === el || el.contains(t) || t.contains(el)) return true;
          // Das Label zaehlt zum Ankreuzfeld.
          if (el.id && t.closest(`label[for="${CSS.escape(el.id)}"]`)) return true;
          const lab = el.closest('label');
          return Boolean(lab && (t === lab || lab.contains(t)));
        };
        const weite = (el, r, achse) => {
          const mx = r.left + r.width / 2, my = r.top + r.height / 2;
          let minus = 0, plus = 0;
          for (let d = 1; d <= MASS; d++) {
            const x = achse === 'x' ? mx - d : mx, y = achse === 'x' ? my : my - d;
            if (!trifft(el, x, y)) break;
            minus = d;
          }
          for (let d = 1; d <= MASS; d++) {
            const x = achse === 'x' ? mx + d : mx, y = achse === 'x' ? my : my + d;
            if (!trifft(el, x, y)) break;
            plus = d;
          }
          return minus + plus;
        };
        return Array.from(document.querySelectorAll('a[href], button, [role="button"], input, select, summary'))
          .filter((el) => {
            const r = el.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) return false;
            if (r.bottom < 0 || r.top > innerHeight) return false;
            const cs = getComputedStyle(el);
            if (cs.visibility === 'hidden' || cs.display === 'none') return false;
            // Was gerade nicht anklickbar ist, hat auch keine Klickflaeche:
            // der Knopf "Nach oben" etwa erscheint erst beim Scrollen.
            if (cs.pointerEvents === 'none' || Number(cs.opacity) === 0) return false;
            // Links im Fliesstext und in Tabellenzellen sind ausgenommen.
            if (el.tagName === 'A' && el.closest('p, li, figcaption, dd, dt, blockquote, td, th')) return false;
            if (r.width >= MASS && r.height >= MASS) return false;
            return weite(el, r, 'x') < MASS || weite(el, r, 'y') < MASS;
          })
          .map((el) => {
            const r = el.getBoundingClientRect();
            return `${el.tagName.toLowerCase()}.${(el.className || '').toString().slice(0, 24)} ${Math.round(r.width)}x${Math.round(r.height)} (treffbar ${weite(el, r, 'x')}x${weite(el, r, 'y')})`;
          });
      });
      for (const k of new Set(zuKlein)) klein.push(`${pfad} @${breite}: ${k}`);
      await p.close();
    }
    await ctx.close();
    process.stdout.write(`  ${breite} px geprueft\n`);
  }
  await b.close();

  console.log(`\naxe-core: ${laeufe} Laeufe.`);
  if (befunde.length) {
    befunde.slice(0, 40).forEach((f) => console.log('  ' + f));
    console.log(`Verstoesse: ${befunde.length}`);
  } else {
    console.log('Verstoesse: keine.');
  }
  if (klein.length) {
    [...new Set(klein)].slice(0, 30).forEach((f) => console.log('  klein: ' + f));
    console.log(`Klickflaechen unter 44 px: ${klein.length}`);
  } else {
    console.log('Klickflaechen: alle mindestens 44 x 44 px.');
  }
  process.exit(befunde.length || klein.length ? 1 : 0);
})();
