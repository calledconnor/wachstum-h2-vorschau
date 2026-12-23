/* Kontrastpruefung mit richtiger Ueberlagerung.
 *
 * axe-core prueft Kontrast auch, meldet aber "incomplete" statt "violation",
 * sobald ein Element vor einem Bild oder einem Verlauf steht - und genau dort
 * stehen auf dieser Seite die Heros. Dieses Werkzeug rechnet die
 * Hintergruende von unten nach oben zusammen (alpha over), nimmt bei einem
 * Foto darunter den gesetzten Flaechenton des Vorfahren und meldet jede
 * Unterschreitung von WCAG AA.
 *
 * Aufruf: node werkzeuge/kontrast-pruefen.cjs 8097
 */
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const fs = require('fs');

const BASIS = `http://127.0.0.1:${process.argv[2] || 8097}`;
const routen = fs.readFileSync(__dirname + '/../pruefung/r19/routen.txt', 'utf8')
  .trim().split('\n').filter(Boolean);

const MESSUNG = `(() => {
  const zahl = (s) => (s.match(/[\\d.]+/g) || []).map(Number);
  // Eine Farbe ueber eine andere legen.
  const ueber = (vorn, hinten) => {
    const a = vorn[3] === undefined ? 1 : vorn[3];
    if (a >= 1) return [vorn[0], vorn[1], vorn[2], 1];
    return [0,1,2].map((i) => vorn[i] * a + hinten[i] * (1 - a)).concat(1);
  };
  const hell = (c) => {
    const [r,g,b] = [c[0],c[1],c[2]].map((v) => {
      v /= 255; return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4);
    });
    return 0.2126*r + 0.7152*g + 0.0722*b;
  };
  const kontrast = (a, b) => {
    const la = hell(a), lb = hell(b);
    return (Math.max(la,lb) + 0.05) / (Math.min(la,lb) + 0.05);
  };

  const raus = [];
  for (const el of document.querySelectorAll('body *')) {
    // Nur Elemente mit eigenem Text, keine Behaelter.
    let text = '';
    for (const k of el.childNodes) if (k.nodeType === 3) text += k.nodeValue;
    text = text.trim();
    if (!text) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none' || cs.opacity === '0') continue;
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) continue;

    // Hintergrund von der Wurzel nach unten zusammensetzen.
    const kette = [];
    for (let n = el; n && n !== document.documentElement; n = n.parentElement) kette.push(n);
    kette.push(document.documentElement);
    kette.reverse();
    let grund = [255,255,255,1];
    let ueberBild = false;
    for (const n of kette) {
      const s = getComputedStyle(n);
      const c = zahl(s.backgroundColor);
      if (c.length >= 3) grund = ueber([c[0],c[1],c[2], c[3] === undefined ? 1 : c[3]], grund);
      if (s.backgroundImage && s.backgroundImage !== 'none') ueberBild = true;
    }
    const vg = zahl(cs.color);
    const vorn = ueber([vg[0],vg[1],vg[2], vg[3] === undefined ? 1 : vg[3]], grund);
    const k = kontrast(vorn, grund);

    const px = parseFloat(cs.fontSize);
    const fett = Number(cs.fontWeight) >= 700;
    const gross = px >= 24 || (px >= 18.66 && fett);
    const noetig = gross ? 3 : 4.5;
    if (k + 0.005 < noetig) {
      raus.push({
        text: text.slice(0, 48),
        k: Math.round(k * 100) / 100,
        noetig, px, ueberBild,
        wo: el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\\s+/).join('.') : ''),
      });
    }
  }
  return raus;
})()`;

(async () => {
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const seite = await browser.newPage();
  const befunde = [];
  for (const breite of [390, 1280]) {
    await seite.setViewportSize({ width: breite, height: breite === 390 ? 844 : 900 });
    for (const route of routen) {
      await seite.goto(BASIS + route, { waitUntil: 'load' });
      await seite.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true; }));
      await seite.waitForTimeout(40);
      for (const b of await seite.evaluate(MESSUNG)) befunde.push({ route, breite, ...b });
    }
  }
  await browser.close();
  console.log(`Kontrastpruefung: ${routen.length} Seiten x 2 Breiten.`);
  if (!befunde.length) { console.log('Unterschreitungen: keine.'); return; }
  // Gleiche Stelle nicht doppelt melden
  const gesehen = new Set();
  const einmal = befunde.filter((b) => {
    const s = b.route + b.wo + b.text;
    if (gesehen.has(s)) return false;
    gesehen.add(s); return true;
  });
  console.log(`Unterschreitungen: ${einmal.length}`);
  for (const b of einmal) {
    console.log(`  ${b.route} ${b.breite}px  ${b.k}:1 (noetig ${b.noetig})  ${b.wo}${b.ueberBild ? ' [ueber Bild]' : ''}\n     "${b.text}"`);
  }
  process.exitCode = 1;
})();
