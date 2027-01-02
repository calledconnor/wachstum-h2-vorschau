/**
 * Verspricht `sizes`, was das Bild wirklich misst?
 *
 * Abschlusspruefung: Zweimal hat dieselbe Fehlerart zugeschlagen.
 *   - 13 Bilder sagten `(max-width: 820px) 342px`. Die 342 stimmen bei
 *     390 px Fenster; bei 768 px war das Bild 691 px breit und der
 *     Browser lud die 480er Fassung. Zu klein, also unscharf.
 *   - /hrt/ sagte `(max-width: 820px) 100vw`. Bei 768 px ist das Bild
 *     aber nur 338 px breit, und der Browser lud 137 KB statt 47 KB.
 *     Zu gross, also verschwendet.
 *
 * Beides faellt keinem Werkzeug auf, das nur Dateigroessen zaehlt. Hier
 * wird deshalb gemessen: die versprochene Breite (was der Browser aus
 * `sizes` ableitet) gegen die wirkliche Breite des Kastens.
 *
 * Meldewuerdig ist
 *   - zu klein: versprochen < wirklich x 0,9  -> unscharf
 *   - zu gross: versprochen > wirklich x 1,5  -> verschwendete Bytes
 *
 * Aufruf: node werkzeuge/bildgroessen-pruefen.cjs [port]
 */
const { chromium } = require('./playwright-finden.cjs');
const { browserOptionen } = require('./pfade-finden.cjs');
const fs = require('fs');

const port = process.argv[2] || '8097';
const BREITEN = [320, 390, 600, 768, 1024, 1440, 1920];

function seiten() {
  const out = ['/'];
  for (const e of fs.readdirSync('dist', { withFileTypes: true })) {
    if (e.isDirectory() && fs.existsSync(`dist/${e.name}/index.html`)) out.push(`/${e.name}/`);
  }
  return out.sort();
}

(async () => {
  const br = await chromium.launch(browserOptionen());
  const befunde = [];
  let geprueft = 0;
  let unschaedlich = 0;
  for (const breite of BREITEN) {
    const p = await br.newPage({ viewport: { width: breite, height: 900 }, deviceScaleFactor: 1 });
    for (const weg of seiten()) {
      await p.goto(`http://127.0.0.1:${port}${weg}`, { waitUntil: 'domcontentloaded' });
      const r = await p.evaluate(() => {
        const aus = [];
        for (const i of document.images) {
          if (!i.sizes) continue;
          i.scrollIntoView({ block: 'center' });
          const w = i.getBoundingClientRect().width;
          if (w < 2) continue;
          /* Was der Browser aus `sizes` ableitet, steht nirgends direkt.
             Ein leeres Bild mit demselben `sizes` und einem srcset aus
             genau einer 1w-Angabe bekommt als Breite genau den Wert, den
             der Browser fuer `sizes` haelt: Bei `srcset="x 1w"` ist die
             gewaehlte Dichte 1/versprochene Breite, und naturalWidth
             wird entsprechend geteilt. Einfacher und zuverlaessiger ist
             ein Messelement, das `width:<sizes>` gesetzt bekommt. */
          const mess = document.createElement('div');
          mess.style.cssText = 'position:absolute;visibility:hidden;height:0;';
          /* sizes kann mehrere Bedingungen tragen; der Browser nimmt die
             erste zutreffende. Genau das macht auch CSS mit einer Kette
             aus Medienabfragen - deshalb wird hier dieselbe Kette
             nachgebaut. */
          const teile = i.sizes.split(',').map((s) => s.trim());
          let versprochen = null;
          for (const t of teile) {
            const m = t.match(/^(\(.+\))\s+(.+)$/);
            if (m) { if (window.matchMedia(m[1]).matches) { versprochen = m[2]; break; } }
            else { versprochen = t; break; }
          }
          if (!versprochen) continue;
          mess.style.width = versprochen;
          document.body.appendChild(mess);
          const v = mess.getBoundingClientRect().width;
          mess.remove();
          if (!v) continue;
          aus.push({ quelle: (i.getAttribute('src') || '').split('/').pop(),
                     datei: (i.currentSrc || i.src).split('/').pop(), sizes: i.sizes,
                     versprochen: Math.round(v), wirklich: Math.round(w) });
        }
        return aus;
      });

      /* Dasselbe Bild steht oft zweimal auf einer Seite: einmal in voller
         Breite im Kopf, einmal schmal in einer Karte. Der Browser holt
         die Datei dann nur einmal, in der Groesse, die das groesste
         Vorkommen braucht. Eine zu grosse Angabe am kleinen Vorkommen
         kostet dann KEIN einziges Byte.

         Ohne diese Unterscheidung meldete dieses Werkzeug 106 Befunde,
         von denen die meisten keine waren - genau die Sorte Werkzeug,
         die einem das Hinsehen abgewoehnt. */
      const groesstes = new Map();
      for (const x of r) groesstes.set(x.quelle, Math.max(groesstes.get(x.quelle) || 0, x.wirklich));

      for (const x of r) {
        geprueft++;
        if (x.versprochen < x.wirklich * 0.9) {
          befunde.push(`zu klein  ${weg} @${breite}: ${x.datei} verspricht ${x.versprochen} px, misst ${x.wirklich} px  [${x.sizes}]`);
        } else if (x.versprochen > x.wirklich * 1.5) {
          const gross = groesstes.get(x.quelle) || x.wirklich;
          if (x.versprochen > gross * 1.5)
            befunde.push(`zu gross  ${weg} @${breite}: ${x.datei} verspricht ${x.versprochen} px, groesstes Vorkommen misst ${gross} px  [${x.sizes}]`);
          else
            unschaedlich++;
        }
      }
    }
    await p.close();
  }
  await br.close();
  console.log(`Bildgroessen: ${geprueft} Einbindungen geprueft, ${BREITEN.length} Breiten.`);
  if (unschaedlich) console.log(`  ${unschaedlich}x zu grosse Angabe ohne Folge: dieselbe Datei wird auf derselben Seite groesser gebraucht.`);
  const einmalig = [...new Set(befunde)];
  if (einmalig.length) { einmalig.forEach((b) => console.log('  ' + b)); console.log(`Befunde: ${einmalig.length}`); process.exitCode = 1; }
  else console.log('Befunde: keine.');
})();
