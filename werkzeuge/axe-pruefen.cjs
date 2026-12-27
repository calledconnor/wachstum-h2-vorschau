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
const { chromium } = require('./playwright-finden.cjs');
const fs = require('fs');
const path = require('path');
const { browserOptionen, axeDatei } = require('./pfade-finden.cjs');

const port = process.argv[2] || '8097';
const basis = `http://127.0.0.1:${port}`;
/* Abschlusspruefung: Hier stand ein Pfad in den Scratchpad EINER
   Sitzung. Der verschwindet mit der Sitzung, und auf einem
   GitHub-Runner gab es ihn nie - der CI-Durchgang scheiterte daran,
   obwohl mit der Seite nichts war. axeDatei() sucht die Datei jetzt der
   Reihe nach und bricht mit einer brauchbaren Meldung ab, wenn sie
   nirgends liegt. Stillschweigend ohne axe weiterlaufen waere
   schlimmer: dann waeren 87 Laeufe "ohne Verstoesse", weil gar nichts
   geprueft wurde. */
const AXE = process.env.AXE_PFAD || axeDatei();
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
  const b = await chromium.launch(browserOptionen());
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
          // Abschlusspruefung: wcag22a und wcag22aa fehlten hier. Der
          // Auftrag verlangt WCAG 2.2 AA; geprueft wurde bis dahin nur
          // bis 2.1. Damit lief jeder "keine Verstoesse"-Befund dieses
          // Werkzeugs auf schmalerem Grund als angenommen - unter
          // anderem fehlten target-size und focus-not-obscured.
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa',
                                           'wcag22a', 'wcag22aa', 'best-practice'] },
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
          /* Ein Treffer zaehlt nur auf dem Element selbst oder auf
             einem seiner NACHFAHREN - ein ::after, das die Flaeche
             dehnt, gehoert dazu.

             Abschlusspruefung: Hier stand zusaetzlich "t.contains(el)",
             also galt auch ein VORFAHR als Treffer. Ein Klick auf den
             Absatz um einen Link herum loest den Link aber nicht aus.
             Dadurch bestand jeder kleine Link in einem grossen Behaelter:
             die Telefonnummer auf /kontakt/ mass 155 x 16 px und wurde
             als 120 x 62 gemeldet. Das Werkzeug hat 24 Seiten lang
             "alle mindestens 44 x 44 px" gesagt und dabei echte Faelle
             verdeckt. */
          if (t === el || el.contains(t)) return true;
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
        /* Runde 19: Vorher wurde nur geprueft, was gerade im Fenster
           stand, und dort an der Stelle, an der es gerade stand. Ein
           Knopf, der genau auf der unteren Bildschirmkante lag, hatte
           seinen Mittelpunkt ausserhalb - document.elementFromPoint gab
           dort null zurueck und das Werkzeug meldete "treffbar 0x0",
           obwohl mit dem Knopf alles in Ordnung war. Genau das passierte
           auf /kontakt/, nachdem der Brotkrumenpfad die Seite um 45 px
           nach unten geschoben hatte.

           Jetzt wird jeder Knopf erst in die Mitte gescrollt und dann
           gemessen. Das prueft ihn so, wie man ihn antippt. */
        const kandidaten = Array.from(document.querySelectorAll('a[href], button, [role="button"], input, select, summary'))
          .filter((el) => {
            const r = el.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) return false;
            const cs = getComputedStyle(el);
            if (cs.visibility === 'hidden' || cs.display === 'none') return false;
            // Was gerade nicht anklickbar ist, hat auch keine Klickflaeche:
            // der Knopf "Nach oben" etwa erscheint erst beim Scrollen.
            if (cs.pointerEvents === 'none' || Number(cs.opacity) === 0) return false;
            /* Links im Fliesstext und in Tabellenzellen sind ausgenommen -
               WCAG 2.5.8 nimmt Verweise in einem Satz ausdruecklich aus.

               Abschlusspruefung, I-013: Dieses Werkzeug meldete 24 Seiten
               lang "alle mindestens 44 x 44 px", obwohl der erste Link der
               Brotkrume 27,9 x 44 mass. Der Grund stand genau hier: Die
               Brotkrume ist eine <ol> mit <li>, also fiel jeder ihrer Links
               unter diese Ausnahme. Eine Navigationsliste ist aber kein
               Satz. Ein <nav> schliesst die Ausnahme deshalb jetzt aus.

               Ein Pruefwerkzeug, das freigibt, was nicht in Ordnung ist,
               ist schlimmer als keines: Es gewoehnt einem das Hinsehen ab.
               Dasselbe war mir beim Text-Waechter passiert, nur
               andersherum. */
            if (el.tagName === 'A' && !el.closest('nav') &&
                el.closest('p, li, figcaption, dd, dt, blockquote, td, th')) return false;
            /* Rechtstexte: Die Cookie-Tabelle hat ueber sechzig Zeilen und
               kommt 1:1 von der Live-Seite. 44 px je Zeile waeren dort
               acht Bildschirme Luft. Diese Links halten die Schwelle aus
               WCAG 2.5.8 (24 px) ein - das ist eine bewusste Entscheidung
               aus Runde 17 und steht so in komponenten.css. Geprueft wird
               sie weiter unten trotzdem, nur gegen 24 statt gegen 44. */
            if (el.closest('.legal-doc')) {
              const rr = el.getBoundingClientRect();
              if (rr.height >= 24 && rr.width >= 24) return false;
            }
            return true;
          });
        const raus = [];
        for (const el of kandidaten) {
          let r = el.getBoundingClientRect();
          /* Ein Ankreuzfeld wird ueber sein <label> getroffen, und das
             steht hier RECHTS daneben, nicht darum herum. Der Taster
             geht nur senkrecht und waagerecht vom Mittelpunkt aus und
             erreicht es deshalb nie: Er meldete fuer die Einwilligung
             auf /raeume/ und /ferienprogramm/ 19 x 19 px, obwohl ein
             Klick auf die Beschriftung den Haken setzt - in allen drei
             Engines mit Maus, Touch und Leertaste geprueft.

             Das Ziel ist also Feld UND Beschriftung zusammen. Gemessen
             wird ihre Vereinigung. */
          const beschriftung = el.id
            ? document.querySelector(`label[for="${CSS.escape(el.id)}"]`)
            : el.closest('label');
          if (beschriftung && beschriftung !== el) {
            const lr = beschriftung.getBoundingClientRect();
            if (lr.width > 0 && lr.height > 0) {
              r = new DOMRect(
                Math.min(r.left, lr.left), Math.min(r.top, lr.top),
                Math.max(r.right, lr.right) - Math.min(r.left, lr.left),
                Math.max(r.bottom, lr.bottom) - Math.min(r.top, lr.top));
            }
          }
          if (r.width >= MASS && r.height >= MASS) continue;
          if (r.top < MASS || r.bottom > innerHeight - MASS) {
            /* Nur das Fenster bewegen, nicht die Vorfahren:
               el.scrollIntoView() scrollt auch Wischleisten mit und
               verschiebt damit die noch nicht geprueften Knoepfe. */
            window.scrollTo(0, Math.max(0, window.scrollY + r.top + r.height / 2 - innerHeight / 2));
            r = el.getBoundingClientRect();
          }
          // Ist er immer noch nicht im Fenster, steht er in einer
          // Wischleiste ausserhalb - der faellt in die Layoutpruefung.
          if (r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) continue;
          if (r.width === 0 || r.height === 0) continue;
          /* Der getastete Wert darf nie UNTER dem Kasten liegen: Der
             Kasten ist in jedem Fall Teil des Ziels, der Taster kann nur
             etwas hinzufuegen. Bei ganzzahligen Schritten vom Mittelpunkt
             aus liefert ein genau 44,0 px breiter Kasten sonst 43 - der
             Schritt auf d=22 landet auf der Kante, und dort antwortet
             schon das Element dahinter. Genau das meldete das Werkzeug
             fuer acht Links auf /hrt/, die alle einwandfrei 44 x 44
             messen. */
          const wx = Math.max(r.width, weite(el, r, 'x'));
          const wy = Math.max(r.height, weite(el, r, 'y'));
          if (wx >= MASS && wy >= MASS) continue;
          raus.push(`${el.tagName.toLowerCase()}.${(el.className || '').toString().slice(0, 24)} ${Math.round(r.width)}x${Math.round(r.height)} (treffbar ${wx}x${wy})`);
        }
        window.scrollTo(0, 0);
        return raus;
      });
      for (const k of new Set(zuKlein)) klein.push(`${pfad} @${breite}: ${k}`);

      /* Zweiter Durchgang: das offene Mobilmenue.
         Bis Runde 19 wurde nur die geschlossene Seite gemessen. Darum
         blieben elf Untermenue-Links mit 32 px und der Schliessknopf
         des Menues mit 29 x 19 px unentdeckt - der meistbenutzte Knopf
         des Menues und der kleinste der ganzen Seite.

         Das muss ein eigener Durchgang sein: Das offene Menue deckt
         die Seite zu, und der Durchgang oben wuerde dann jedes
         Element darunter als unerreichbar melden. Hier zaehlt deshalb
         nur, was im Menue selbst steht.

         Die Grenze ist 1100 px, dort schaltet komponenten.css von der
         Hauptnavigation auf den Menueknopf um. */
      if (breite < 1100) {
        const knopf = await p.$('.nav-toggle');
        if (knopf) {
          await knopf.click();
          await p.waitForTimeout(450);
          await p.evaluate(() => document.querySelectorAll('.mobile-menu-cat').forEach((d) => { d.open = true; }));
          await p.waitForTimeout(250);
          const imMenue = await p.evaluate((MASS) => {
            const raus = [];
            const ziele = document.querySelectorAll('.mobile-menu a[href], .mobile-menu button, .mobile-menu summary');
            for (const el of ziele) {
              const r = el.getBoundingClientRect();
              if (r.width === 0 || r.height === 0) continue;
              if (r.width >= MASS && r.height >= MASS) continue;
              raus.push(`${el.tagName.toLowerCase()}.${(el.className || '').toString().slice(0, 24)} `
                + `"${(el.getAttribute('aria-label') || el.textContent.trim()).slice(0, 22)}" `
                + `${Math.round(r.width)}x${Math.round(r.height)}`);
            }
            return raus;
          }, 44);
          for (const k of new Set(imMenue)) klein.push(`${pfad} @${breite} (Menue offen): ${k}`);
          laeufe++;
        }
      }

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
