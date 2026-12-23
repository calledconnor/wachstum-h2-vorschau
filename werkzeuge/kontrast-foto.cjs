/* Kontrast von Text, der auf einem Foto steht.
 *
 * Eine Rechnung aus den CSS-Farbwerten hilft hier nicht: unter dem Text
 * liegt ein Bild, und wie hell es an genau dieser Stelle ist, weiss nur
 * der gerenderte Bildschirm. Deshalb:
 *   1. Die Stellen suchen, an denen Text ueber einem Bild steht.
 *   2. Die Seite fotografieren.
 *   3. Fuer jede Textzeile die Bildpunkte UNTER den Buchstaben auslesen
 *      und den schlechtesten (hellsten bzw. dunkelsten) Fall nehmen.
 *
 * Damit die Buchstaben selbst das Ergebnis nicht verfaelschen, wird jeder
 * Textknoten vor der Aufnahme in ein <span style="visibility:hidden">
 * gelegt. Das nimmt die Schrift aus dem Bild, laesst das Layout aber
 * unangetastet - die vorher gemessenen Kaesten stimmen also weiter.
 *
 * Der naheliegende Weg, `color:transparent`, funktioniert nicht: er
 * loescht die Glyphen nicht restlos. Gemessen an einem Knopf auf der
 * Startseite trugen 67 von 453 Bildpunkten in Buchstabenform noch einen
 * helleren Ton als die Knopffarbe. Das haette die Schrift gegen sich
 * selbst gemessen.
 *
 * Aufruf: node werkzeuge/kontrast-foto.cjs 8097
 */
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const fs = require('fs');
const zlib = require('zlib');

const BASIS = `http://127.0.0.1:${process.argv[2] || 8097}`;
const routen = fs.readFileSync(__dirname + '/../pruefung/r19/routen.txt', 'utf8')
  .trim().split('\n').filter(Boolean);

/* Ein PNG ohne fremde Bibliothek lesen: Playwright liefert 8-Bit-RGBA. */
function pngLesen(puffer) {
  let i = 8, breite = 0, hoehe = 0, tiefe = 0, art = 0;
  const daten = [];
  while (i < puffer.length) {
    const laenge = puffer.readUInt32BE(i);
    const typ = puffer.toString('ascii', i + 4, i + 8);
    const inhalt = puffer.subarray(i + 8, i + 8 + laenge);
    if (typ === 'IHDR') {
      breite = inhalt.readUInt32BE(0); hoehe = inhalt.readUInt32BE(4);
      tiefe = inhalt[8]; art = inhalt[9];
    } else if (typ === 'IDAT') daten.push(inhalt);
    else if (typ === 'IEND') break;
    i += 12 + laenge;
  }
  if (tiefe !== 8 || (art !== 6 && art !== 2)) throw new Error(`PNG-Form ${tiefe}/${art} nicht unterstuetzt`);
  const kanaele = art === 6 ? 4 : 3;
  const roh = zlib.inflateSync(Buffer.concat(daten));
  const zeile = breite * kanaele;
  const bild = Buffer.alloc(hoehe * zeile);
  let q = 0;
  for (let y = 0; y < hoehe; y++) {
    const filter = roh[q++];
    const ab = y * zeile;
    for (let x = 0; x < zeile; x++) {
      const r = roh[q++];
      const a = x >= kanaele ? bild[ab + x - kanaele] : 0;
      const b = y > 0 ? bild[ab - zeile + x] : 0;
      const c = (x >= kanaele && y > 0) ? bild[ab - zeile + x - kanaele] : 0;
      let v;
      switch (filter) {
        case 0: v = r; break;
        case 1: v = r + a; break;
        case 2: v = r + b; break;
        case 3: v = r + ((a + b) >> 1); break;
        case 4: {
          const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
          v = r + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c); break;
        }
        default: throw new Error('Filter ' + filter);
      }
      bild[ab + x] = v & 0xff;
    }
  }
  return { breite, hoehe, kanaele, bild };
}

const hell = (r, g, b) => {
  const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const kontrast = (la, lb) => (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);

const SUCHE = `(() => {
  const raus = [];
  for (const el of document.querySelectorAll('body *')) {
    let text = '';
    for (const k of el.childNodes) if (k.nodeType === 3) text += k.nodeValue;
    if (!text.trim()) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none' || cs.opacity === '0') continue;
    // Steht ueber diesem Element irgendwo ein <img> oder ein Hintergrundbild?
    let ueberFoto = false;
    for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
      if (getComputedStyle(n).backgroundImage !== 'none') { ueberFoto = true; break; }
      if (n.querySelector && n.querySelector(':scope > .photo-loop, :scope > .photo-frame')) { ueberFoto = true; break; }
    }
    if (!ueberFoto) continue;
    const kaesten = [];
    for (const k of el.childNodes) {
      if (k.nodeType !== 3 || !k.nodeValue.trim()) continue;
      const r = document.createRange(); r.selectNodeContents(k);
      for (const b of r.getClientRects()) if (b.width > 2 && b.height > 2) kaesten.push({ x: b.x, y: b.y, w: b.width, h: b.height });
    }
    if (!kaesten.length) continue;
    const px = parseFloat(cs.fontSize);
    raus.push({
      text: text.trim().slice(0, 46), kaesten, px,
      farbe: cs.color,
      gross: px >= 24 || (px >= 18.66 && Number(cs.fontWeight) >= 700),
      wo: el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\\s+/)[0] : ''),
    });
  }
  return raus;
})()`;

(async () => {
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const befunde = [];
  let geprueft = 0;
  for (const breite of [390, 1440]) {
    const seite = await browser.newPage({ viewport: { width: breite, height: breite === 390 ? 844 : 900 }, deviceScaleFactor: 1 });
    for (const route of routen) {
      await seite.goto(BASIS + route, { waitUntil: 'load' });
      /* Erst einblenden lassen. Ein Element mitten im Uebergang ist
         halbdurchsichtig; dann scheint das Foto durch und die Messung
         misst einen Zustand, den niemand zu lesen versucht. */
      await seite.evaluate(() => {
        for (const el of document.querySelectorAll('[data-aus]')) el.removeAttribute('data-aus');
      });
      await seite.waitForTimeout(450);
      const stellen = await seite.evaluate(SUCHE);
      if (!stellen.length) continue;
      // Schrift aus dem Bild nehmen, ohne das Layout zu veraendern.
      await seite.evaluate(() => {
        const lauf = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const knoten = [];
        for (let n = lauf.nextNode(); n; n = lauf.nextNode()) if (n.nodeValue.trim()) knoten.push(n);
        for (const n of knoten) {
          const h = document.createElement('span');
          h.style.visibility = 'hidden';
          n.parentNode.insertBefore(h, n);
          h.appendChild(n);
        }
        // Zeichen, die als ::before/::after gesetzt sind, ebenso.
        const s = document.createElement('style');
        s.textContent = '*::before, *::after { color: transparent !important; }';
        document.head.appendChild(s);
      });
      await seite.waitForTimeout(100);
      const png = pngLesen(await seite.screenshot({ type: 'png' }));
      await seite.reload({ waitUntil: 'load' });

      for (const s of stellen) {
        const vg = s.farbe.match(/[\d.]+/g).map(Number);
        const lv = hell(vg[0], vg[1], vg[2]);

        /* Alle Bildpunkte unter der Zeile sammeln, nach Kontrast sortieren
           und den schlechtesten Fall nehmen. */
        const werte = [];
        for (const k of s.kaesten) {
          const x0 = Math.max(0, Math.round(k.x)), x1 = Math.min(png.breite - 1, Math.round(k.x + k.w));
          const y0 = Math.max(0, Math.round(k.y)), y1 = Math.min(png.hoehe - 1, Math.round(k.y + k.h));
          if (y0 >= png.hoehe || x0 >= png.breite) continue;   // unterhalb des Fensters
          for (let y = y0; y <= y1; y += 2) {
            for (let x = x0; x <= x1; x += 2) {
              const o = (y * png.breite + x) * png.kanaele;
              const l = hell(png.bild[o], png.bild[o + 1], png.bild[o + 2]);
              werte.push({ k: kontrast(lv, l), p: [png.bild[o], png.bild[o + 1], png.bild[o + 2]] });
            }
          }
        }
        if (werte.length < 12) continue;
        werte.sort((a, b) => a.k - b.k);
        /* Drei Hundertstel Sicherheitsabstand gegen einzelne Ausreisser
           in der Bildkompression. Ein zu heller Fleck im Foto bedeckt
           immer deutlich mehr als drei Prozent einer Textzeile. */
        const platz = Math.floor(werte.length * 0.03);
        const schlimmste = Math.round(werte[platz].k * 100) / 100;
        const probe = werte[platz].p;
        geprueft++;
        const noetig = s.gross ? 3 : 4.5;
        if (schlimmste + 0.005 < noetig) {
          befunde.push({ route, breite, ...s, k: schlimmste, noetig, probe });
        }
      }
    }
    await seite.close();
  }
  await browser.close();
  console.log(`Kontrast auf Fotos: ${geprueft} Textstellen an echten Bildpunkten gemessen.`);
  if (!befunde.length) { console.log('Unterschreitungen: keine.'); return; }
  console.log(`Unterschreitungen: ${befunde.length}`);
  for (const b of befunde) {
    console.log(`  ${b.route} ${b.breite}px  ${b.k}:1 (noetig ${b.noetig})  ${b.wo}  dunkelster Grund rgb(${b.probe})\n     "${b.text}"`);
  }
  process.exitCode = 1;
})();
