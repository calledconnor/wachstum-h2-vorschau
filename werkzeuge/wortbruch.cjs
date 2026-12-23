/* Sucht Ueberschriften, die mitten im Wort umbrechen.
 *
 * Ein Wortbruch OHNE Trennstrich ("Selbstverteidigun / g") ist kein
 * Schoenheitsfehler, sondern ein Lesefehler: das Auge sucht die
 * Fortsetzung und findet einen Buchstaben. Dazu kommt es, wenn ein Wort
 * breiter ist als seine Spalte und overflow-wrap:break-word greift.
 *
 * Ein Wortbruch MIT Trennstrich ist dagegen richtiges Deutsch. Deshalb
 * trennt dieses Werkzeug zwei Faelle:
 *
 *   Befund   hyphens ist nicht auto -> der Bruch kommt ohne Strich
 *   Hinweis  hyphens ist auto       -> der Browser setzt einen Strich
 *
 * Ein Wort, das auch getrennt nicht passt, laeuft bei overflow-wrap:
 * normal ueber den Rand - das faengt werkzeuge/layout-pruefen.cjs ab.
 *
 * Aufruf: node werkzeuge/wortbruch.cjs 8097
 */
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const fs = require('fs');
const BASIS = `http://127.0.0.1:${process.argv[2] || 8097}`;
const routen = fs.readFileSync(__dirname + '/../pruefung/r19/routen.txt', 'utf8').trim().split('\n');

const MESS = `(() => {
  const raus = [];
  for (const el of document.querySelectorAll('h1,h2,h3,.eyebrow,.seitenkopf-lead,.preis strong')) {
    const text = el.textContent.trim();
    if (!text) continue;
    const r = document.createRange(); r.selectNodeContents(el);
    const kaesten = [...r.getClientRects()].filter((b) => b.width > 1);
    if (kaesten.length < 2) continue;
    // Das laengste Wort einzeln messen
    const mess = document.createElement('span');
    const cs = getComputedStyle(el);
    mess.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;left:-9999px;'
      + 'font:' + cs.font + ';letter-spacing:' + cs.letterSpacing;
    document.body.appendChild(mess);
    let laengstes = '', breiteste = 0;
    for (const w of text.split(/[\\s\\u00ad\\u2010-]+/)) {
      if (!w) continue;
      mess.textContent = w;
      const b = mess.getBoundingClientRect().width;
      if (b > breiteste) { breiteste = b; laengstes = w; }
    }
    mess.remove();
    const platz = el.getBoundingClientRect().width;
    if (breiteste > platz + 0.5) {
      raus.push({
        wo: el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\\s+/)[0] : ''),
        text: text.slice(0, 44), wort: laengstes,
        wortBreite: Math.round(breiteste), platz: Math.round(platz),
        px: Math.round(parseFloat(cs.fontSize) * 10) / 10,
        trennung: cs.hyphens,
      });
    }
  }
  return raus;
})()`;

(async () => {
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const seite = await browser.newPage();
  const befunde = [];
  for (const breite of [320, 390, 768, 1024, 1440, 1920]) {
    await seite.setViewportSize({ width: breite, height: 900 });
    for (const route of routen) {
      await seite.goto(BASIS + route, { waitUntil: 'load' });
      await seite.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true; }));
      for (const b of await seite.evaluate(MESS)) befunde.push({ route, breite, ...b });
    }
  }
  await browser.close();
  const echt = befunde.filter((b) => b.trennung !== 'auto');
  const mitStrich = befunde.filter((b) => b.trennung === 'auto');
  console.log(`Wortbruch: ${routen.length} Seiten x 6 Breiten.`);
  console.log(`Bruch ohne Trennstrich: ${echt.length}`);
  for (const b of echt) {
    console.log(`  ${b.route} ${b.breite}px  ${b.wo} ${b.px}px  "${b.wort}" braucht ${b.wortBreite}px, hat ${b.platz}px (hyphens:${b.trennung})`);
  }
  console.log(`Mit Trennstrich getrennt (in Ordnung): ${mitStrich.length}`);
  for (const b of mitStrich) console.log(`  ${b.route} ${b.breite}px ${b.wo} "${b.wort}"`);
  if (echt.length) process.exitCode = 1;
})();
