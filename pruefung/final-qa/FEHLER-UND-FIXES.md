# Fehler und Behebungen — Abschlussprüfung

**Stand** 24.12.2026 · **Zweig** `claude/relaxed-euler-00lcsx`
**Geprüfter Ausgangsstand** `293e559` („Runde 19: Navigation und Fusszeile am Handy")

Dieses Dokument führt zusammen, was in der Abschlussprüfung gefunden,
behoben und nachgemessen wurde. Die ausführliche Beweisführung zu jedem
einzelnen Befund steht in den Fachberichten; hier steht, was daraus
geworden ist.

Statuswerte nach Abschnitt 22 des Auftrags: **BESTANDEN**,
**FEHLGESCHLAGEN**, **BEHOBEN UND ERNEUT GETESTET**, **BLOCKIERT**,
**NICHT GETESTET**, **NICHT ANWENDBAR**.

---

## 1. Zahlen

| Bericht | Befunde | Zeilen |
|---|---:|---:|
| `CODEQUALITAET.md` | 39 | 1788 |
| `DESKTOP-AUDIT.md` | 33 | 1158 |
| `USER-JOURNEYS.md` | 22 | 1197 |
| `WEBGL-AUDIT.md` | 18 | 1072 |
| `MOBILE-AUDIT.md` | 17 | 956 |
| `BARRIEREFREIHEIT.md` | 16 | 910 |
| `FEHLER-INTERAKTION.md` | 14 | 778 |
| `ANIMATIONS-AUDIT.md` | 12 | 1306 |
| `RECHTSSEITEN.md` | 7 | 345 |
| **Summe** | **178** | **9510** |

Dazu ohne eigene Befundnummern: `BROWSER-MATRIX.md` (348 Läufe, 0
Befunde), `TESTABDECKUNG.md`, `MASTER-TESTPLAN.md`,
`INTERAKTIONS-INVENTAR.json` (29 Routen, 3063 Elemente).

---

## 2. Behoben und erneut getestet

Jede Zeile nennt, womit nachgemessen wurde. Kein Eintrag steht hier,
der nicht nach der Behebung noch einmal ausgeführt worden ist.

### Zweiter Commit — `acca1a3`

| Befund | Was war | Nachmessung |
|---|---|---|
| **D-001** | Die Kategorienleiste des Shops lag hinter der Kopfzeile, ihre Knöpfe waren nicht erreichbar | Leiste 77–155 px, Kopf endet 77 px, Klick trifft `A` in der Leiste; Ankersprung bei 268 px, nicht verdeckt |
| **M-001** | Der Menüknopf stand bei 200 % Zoom außerhalb des Fensters | 195/232/255/280/320/390 px: alle `drin=true trifft=true` |
| **M-012** (P0) | Shop-Titel 7 Zeilen à 1938 px breit | 320–390 px: Titel 135–176 px breit, 41 px hoch; `/ferienprogramm/` unverändert |
| **B-001 / I-001** | Das Untermenü „Leistungen" war nur mit der Maus zu öffnen | 11 von 11 Links in der Tabkette, Escape schließt, drei Engines 12/12 |
| **B-002** | Der Film auf `/hrt/` lief ohne jede Steuerung (WCAG 2.2.2) | Knopf 44 × 121 px, pausiert, Beschriftung über die Zeit korrekt; axe wieder ohne Verstoß |
| **J-012** | Bei jedem Seitenwechsel vier JS-Fehler (`@view-transition` ohne CSP-Freigabe) | vorher Chromium 4 Fehler; nachher 0 in allen drei Engines |
| **C-001** | Dieselbe 209-Zeilen-SVG dreimal im Quelltext, mit dreifach gleichen IDs | 114 Pfade auf allen drei Seiten, eindeutige Kennungen |
| **C-002** | Derselbe Trainingsplan zweimal als Markup, 53 Zeilen doppelt | 5 Tage, 26 Kurse, 4 Neu-Marken auf beiden Seiten |
| **W-001/002/003/005/006/007/015** | Gebäudemodell: keine Grundspreizung, keine Etagenbeschriftung, kein Ausrichten, kein `webglcontextlost`, kein Aufräumen | Build grün, Szene lädt bei 390 px gar nicht mehr |

### Dritter Commit — `8de76f2`

| Befund | Was war | Nachmessung |
|---|---|---|
| **J-003 / I-002** | Das Kontaktformular blendete sich nach dem Absenden aus und meldete Erfolg, den niemand bestätigt hatte | 3 Formulare: Formular bleibt sichtbar, Eingaben noch da (2–4), Meldung „vorbereitet", `role=status` vorhanden; 18/18 in drei Engines |
| **J-004** | `hinweis.textContent` löschte den Ausweichhinweis samt Telefonnummer | `noteLinks` 2 vorher **und** nachher |
| **J-002 / J-010** | Acht Anfrageknöpfe waren rohe `mailto:`-Links; ohne Mailprogramm geschah nichts | 15 Themen wählen richtig vor, unbekannte Kennung ändert nichts |
| **J-001** | Im Untermenü ragten zwei Beschriftungen über die Panelkante ins dunkle Heldenbild | 1100–2560 px: Überhang 0 px, Panel 680 px, immer im Fenster |

### Vierter Commit — `304bc65`

| Befund | Was war | Nachmessung |
|---|---|---|
| **R1-005** | AGB: 2564 Wörter, **null** Überschriftenelemente, Inhaltsverzeichnis unverlinkt | 0 → 14 Überschriften, 12 Sprungziele, 0 tote Links, keine Ebenensprünge |
| **R1-006** | `/widerruf/` 2667 Wörter ohne eine Überschrift; vier Belehrungen ununterscheidbar | 0 → 26 Überschriften; `/widerruf_fuer_digitale_inhalte/` 0 → 5 |
| **R1-004** | Das Widerrufsformular war ein WordPress-Rest ohne `action` — es schickte nichts ab | 5 Felder behalten Eingaben, Statusmeldung erscheint, Formular bleibt stehen |

### Fünfter Commit — `746d027`

| Befund | Was war | Nachmessung |
|---|---|---|
| **A-006** | Nach einem Tabwechsel standen die 20 Falter dauerhaft still | neu beobachten setzt `.im-bild` wieder; Build grün |
| **A-001** | Die Chronik-Linie zeichnete sich nicht, sie sprang (`scaleY` auf 1 px) | richtige Richtung in derselben Verschachtelung wiederhergestellt |
| **A-005 / A-009** | Der Zoom des Heldenfotos lief auch unten auf der Seite und im versteckten Tab | sichtbar `running`, unten `paused`, versteckter Tab `paused` |
| **I-010** (P1) | Von keinem Seitenende führte ein Weg zurück nach oben | drei Engines: 6000 → 0 px; Knopf 44 × 44, klickbar, Klick → 0 px |
| **I-007** | Scheiterte das Kopieren, blieb „kopieren" stehen — 78 unbehandelte Fehler | drei Engines: „bitte selbst kopieren", 0 `pageerror` |
| **W-006/W-007 Nachbesserung** | Meine eigene Sperre `hardwareConcurrency <= 4` schaltete die Szene für normale Notebooks ab | Schwelle auf 2 Kerne, Szene wieder prüfbar |

---

## 3. Zurückgezogen — meine eigenen Fehlbefunde

Der Auftrag verlangt in Abschnitt 22 ausdrücklich keine erfundenen
Tests. Dazu gehört auch, einen Befund zurückzunehmen, der sich beim
Beheben als falsch herausstellt.

| Befund | Was ich behauptet hatte | Was stimmt |
|---|---|---|
| **R1-007** | `/datenschutz/` habe kein Inhaltsverzeichnis | Die Seite trägt 23 Sprunglinks, **alle funktionieren** (0 tote Links gegen die vorhandenen `id`-Attribute). Mein erster Lauf suchte nach einem Muster, das die WordPress-Form nicht trifft. Status: **NICHT ANWENDBAR** |

Außerdem von den Agenten selbst verworfen: zwei Fehlalarme des
Mobile-Agenten (dichtekorrigiertes `naturalWidth`, programmatisches
`scrollLeft`), und 1699 von 2363 Fehlschlägen des Interaktions-Agenten
als Messartefakte seiner eigenen Skripte — jede Gruppe ist in Abschnitt
5 von `FEHLER-INTERAKTION.md` einzeln aufgelöst. Der Fehler
„ViewTransition opt-in disabled" entsteht allein durch
`Cache-Control: no-store` des Prüfservers und ist kein Seitenfehler
(I-009).

---

## 4. Blockiert — Rückfrage nach Abschnitt 25 nötig

Diese Punkte kann ich nicht beheben, ohne Fakten zu erfinden oder eine
geschützte Entscheidung zu überschreiben. Abschnitt 25 des Auftrags
verlangt hier ausdrücklich eine Rückfrage.

| Befund | Priorität | Warum blockiert |
|---|---|---|
| **R1-001** | **P0** | `/widerruf/` und `/widerruf_fuer_digitale_inhalte/` tragen im Fließtext der Widerrufsbelehrung die Anweisung des Plugins an den Händler („[Einsetzen: Namen/Firma, Anschrift, Telefonnummer und E-Mailadresse …]"). Telefonnummer und E-Mail fehlen ganz — Pflichtangabe nach Art. 246a § 1 Abs. 2 EGBGB. Eine fehlerhafte Belehrung lässt die Widerrufsfrist nach § 356 Abs. 3 BGB erst nach zwölf Monaten und vierzehn Tagen enden. **Rechtstext, Fachfreigabe nötig** |
| **R1-002** | **P0** | Versand- und Zahlungsgebühren stehen in eckigen Klammern („[6,50 EUR Nachnahmegebühren]", „[Plus 2 Euro Gebühr]", „[2,- Euro]"), eine Versandkostenpauschale ist gar nicht ausgefüllt, und zwei Seiten widersprechen sich bei der Nachnahmegebühr. **Geschäftliche Zahlen, nur Nils kennt sie** |
| **R1-003** | P1 | `/datenschutz/` trägt „Stand: Noch anzupassen: XX.XX.20XX" und zwei weitere „Noch anzupassen"-Blöcke im Text. **Rechtstext** |
| **3-D-Szene auf `/raeume/`** | — | Der WebGL-Bericht urteilt in § 5, die Szene bringe einem Mietinteressenten nicht mehr als die vorhandene SVG-Zeichnung: „Das Einzige, was das Modell über die Liste hinaus beiträgt, ist erfunden" (`lage_geprueft: false`). Er empfiehlt, stattdessen die SVG-Zeichnung zur Navigation zu machen. Den empfohlenen Mindestumfang habe ich gebaut; **das Entfernen wäre eine geschützte Gestaltungsentscheidung** |
| **D-002 / M-004** | P1 | `/wh2-selfness-b2b/` ist ein ungestalteter CMS-Auszug, der zu 53,2 % mit `/sozialkompetenz/` übereinstimmt, darunter ein 365 Zeichen langer identischer Block. Ob die Seite bleiben, verschmelzen oder weichen soll, ist eine **inhaltliche Entscheidung** |

---

## 5. Noch offen, von mir behebbar

Diese Befunde sind bestätigt und liegen in meiner Hand. Sie stehen hier,
damit nichts verschwiegen wird — der Auftrag verlangt keine Freigabe
allein aufgrund eines erfolgreichen Builds (Abschnitt 24).

| Befund | Priorität | Kurz |
|---|---|---|
| **I-013 / I-014** | P2 | Dieselbe Brotkrume unter drei Klassennamen mit drei Trefferflächen; 27 von 28 unter 44 px. Dazu das Inhaltsverzeichnis auf `/datenschutz/` (32 px, 0–6 px Abstand), die Sprungliste auf `/defence/` (22 px), anklickbare Kontaktdaten (16–19 px) |
| **I-003** | P2 | `/raeume/`: fünf von fünf Absendungen in Chromium und WebKit lösen eine Doppelsendung aus |
| **I-005** | P2 | Vier Anker zeigen auf die alte Live-Domain statt auf die eigene Seite |
| **I-004** | P2 | `data-slug="selbstverteidigungskurs"` fehlt |
| **D-003 / M-009** | P3 | Fünf Fotos ohne `srcset`-Varianten, auf einem 2×-Schirm sichtbar weich (1,23× bis 1,46×). Die `-480`/`-800`/`-1200`-Dateien existieren für diese fünf nicht |
| **A-002, A-003** | P2/P3 | Ruhezustand in Firefox bei zwei Animationen unvollständig |
| **B-003 bis B-015** | P2/P3 | Barrierefreiheit, kleinere Punkte |
| **C-003 bis C-039** | P2/P3 | Codequalität, kleinere Punkte |
| **D-004 bis D-020** | P2/P3 | Desktop, kleinere Punkte |

---

## 6. Nicht getestet, mit Grund

Abschnitt 22 verlangt, Nichtgetestetes als solches zu kennzeichnen statt
als bestanden.

| Was | Grund |
|---|---|
| 94 externe und 23 Shop-Ziele | Netzzugang gesperrt, Shop antwortet mit HTTP 000. Der Auftrag verbietet außerdem Warenkorb- und Checkout-Anfragen |
| Echte Geräte | Kein Zugriff. Alle Messungen laufen in Chromium 158, Firefox 155 und WebKit 26.6 unter Playwright |
| **INP (Interaction to Next Paint)** | Braucht Felddaten echter Besucher. Abschnitt 9 verlangt ausdrücklich, INP ohne Felddaten **nicht** als bestanden zu werten. Gemessen wird ersatzweise TBT und die Antwortzeit einzelner Elemente |
| Three.js-Speicher über 10 Seitenwechsel | Die Sperre greift in diesem Container mit vier Kernen. Nach der Korrektur auf zwei Kerne nachzuholen |
| Echte Formularabsendungen | Abschnitt 15: keine echten Kundenanfragen ohne ausdrückliche Freigabe. Alle `mailto:`-Navigationen wurden über `page.route()` abgefangen |

---

## Paket 6 · Doppelsendungen, Trefferflächen und ein Werkzeug, das gelogen hat

Stand 27. Dezember, gegen den Build von 16:35 Uhr. Alle Messungen in diesem
Abschnitt sind ausgeführt, keine ist geschätzt.

### I-003 · Fünf Klicks, fünf Nachrichten — behoben und erneut getestet

`public/js/formular.js` sperrte den Absendeknopf nach dem Absenden nicht. Fünf
Klicks binnen 300 ms erzeugten fünf `mailto:`-Navigationen; beim Empfänger
kommen dann fünf gleiche Anfragen an, und der Absender weiß nicht, welche gilt.

Behoben mit einer Sperre von **zwei Sekunden**, nicht länger: Wer absendet und
bei wem sich kein Mailprogramm öffnet, soll es gleich noch einmal versuchen
können. Ein dauerhaft totgelegter Knopf wäre derselbe Fehler wie das
ausgeblendete Formular aus J-003.

Nachgemessen in **allen drei Engines**, bei 390 und 1440 px, jede
`mailto:`-Navigation per `page.route()` abgefangen — **keine echte Absendung**:

| Engine | `/raeume/` 390 | `/raeume/` 1440 | `/ferienprogramm/` 390 | `/kontakt/` 1440 |
|---|---|---|---|---|
| Chromium | 1 | 1 | 1 | 1 |
| Firefox | 1 | 1 | 1 | 1 |
| WebKit | 1 | 1 | 1 | 1 |

Jeweils bei fünf Klicks. Der Knopf ist danach gesperrt und nach 2,2 Sekunden
wieder frei — auch das in allen zwölf Läufen geprüft. `/kontakt/` war in der
ersten Nachkontrolle als NICHT GETESTET vermerkt, weil der Testaufbau das
Pflichtfeld `#betreff` nicht füllte; dieser Lauf füllt Auswahlfelder und Haken
mit und misst die Seite mit.

**Status: BEHOBEN UND ERNEUT GETESTET.**

### I-013 · Eine Komponente, die dreimal gebaut war — behoben

Die Brotkrume gab es unter drei Klassennamen mit drei Bemaßungen:
`.pfadleiste` (24 Seiten, „Start" 27,9 × 44), `.brotkrumen` (3 Seiten,
28,1 × 15) und `.breadcrumb` (1 Seite, 44 × 44). 27 von 28 lagen unter 44 × 44.

Es waren nicht 27 Einzelfehler, sondern eine Komponente, die dreimal gebaut
wurde. Jetzt gibt es `src/components/Brotkrume.astro` und `src/styles/brotkrume.css`
einmal, mit zwei Varianten für die zwei Einbauorte. Nachgemessen über alle
Routen: **28 Seiten, zwei Klassennamen, 0 unter 44 × 44** bei 390 und 1440 px.

Der Umbau hat dabei zwei Fehler **erzeugt** und sofort sichtbar gemacht, beide
behoben und nachgemessen:

- Die aktuelle Seite stand auf `rgba(245,245,244,.5)`. Auf dem dunklen Kopf von
  `/hrt/` riss das den Kontrast (axe: `color-contrast`, serious, 1280 px).
- Danach stand sie auf `.88` — weiß. Auf `/ueber-uns/` ergab das **1:1**,
  weiße Schrift auf Papier. Gemessen, worauf die Fassung wirklich steht:
  `/ueber-uns/`, `/raeume/`, `/ferienprogramm/` erben `#141414` auf `#f5f5f4`,
  nur `/hrt/` `#f5f5f4` auf `#081517`. Drei von vier auf Papier. Jetzt wird
  die Farbe **geerbt**, die Deckkraft wirkt auf `currentColor` und trägt auf
  beiden Gründen. Kontrastlauf danach: keine Unterschreitungen.

Auf `/wh2-selfness-b2b/` stand die Brotkrume **zweimal**: oben die richtige aus
`SeitenKopf`, weiter unten ein nacktes `<ul>` aus dem alten CMS mit zwei Links
von 46 × 32 und 196 × 32 px, die auf die alte Live-Domain zeigten und einen
anderen Weg nannten. Der CMS-Block ist weg.

**Status: BEHOBEN UND ERNEUT GETESTET.**

### I-014 · Die übrigen Trefferflächen — zwei behoben, eine war eine Falschmeldung

**Gruppe 1, Inhaltsverzeichnis `/datenschutz/`:** bestätigt. 24 Einträge, 32 px
hoch, 0 bis 6 px auseinander, einziges Navigationsmittel einer Seite von
82 938 px Höhe. Die Liste trägt jetzt `.legal-inhalt` wie die Verzeichnisse der
AGB und der Widerrufsseiten, und eine Regel bemaßt alle drei. Die Klasse war
nötig, damit die Regel nicht zugleich die 47 Fließtextlisten derselben Seite
trifft, die nach WCAG 2.5.8 ausgenommen sind. Kosten: 290 px auf 82 938.

**Gruppe 2, Sprungliste `/defence/`: FALSCHMELDUNG, zurückgezogen.** Der Bericht
nennt fünf Links von 22 px Höhe. Der Kasten misst das auch — die wirkliche
Trefferfläche nicht. Ein `::after` mit `position:absolute; inset:0` dehnt sie
über die ganze Zeile. Streng nachgetastet (nur das Element selbst und seine
Nachfahren zählen): **120 × 95 px** bei allen fünf, bei 390 px. Ich hatte
bereits eine `min-height` gesetzt und habe sie wieder entfernt.

**Gruppe 3, Kontaktdaten:** bestätigt. `/kontakt/` 155 × 16 und 121 × 16,
`/raeume/` 171 × 19 und 115 × 19 — streng getastet 120 × 16 bzw. 120 × 19.
Das ist die Stelle, an der ein Besucher anruft. `a[href^="tel:"]` und
`a[href^="mailto:"]` im Kontaktblock haben jetzt 44 px Mindesthöhe.

**Gruppe 4, `/wh2-selfness-b2b/`:** mit dem CMS-Block entfallen (siehe I-013).

### Der eigentliche Fund dieses Pakets: mein eigenes Prüfwerkzeug

`werkzeuge/axe-pruefen.cjs` meldete über Wochen **„Klickflächen: alle mindestens
44 × 44 px"**. Das war falsch, aus drei Gründen, alle in meinem Code:

1. **Vorfahren zählten als Treffer.** `trifft()` gab auch dann wahr zurück, wenn
   der getastete Punkt auf einem *Vorfahren* des Links landete (`t.contains(el)`).
   Ein Klick auf den Absatz um einen Link herum löst den Link aber nicht aus.
   Dadurch bestand **jeder kleine Link in einem großen Behälter**: die
   Telefonnummer auf `/kontakt/` maß 155 × 16 px und wurde als 120 × 62 gemeldet.
2. **Navigationslisten galten als Fließtext.** Jedes `<a>` in einem `<li>` fiel
   unter die Ausnahme für Verweise im Satz. Eine Brotkrume ist eine `<ol>` mit
   `<li>` — und damit waren alle 28 vom Prüfen ausgenommen. Jetzt schließt ein
   `<nav>` die Ausnahme aus.
3. **Der Kasten war keine Untergrenze.** Bei ganzzahligen Schritten vom
   Mittelpunkt liefert ein genau 44,0 px breiter Kasten 43: Der Schritt auf
   d = 22 landet auf der Kante, wo schon das Element dahinter antwortet. Acht
   einwandfreie Links auf `/hrt/` wurden so gemeldet. Der getastete Wert ist
   jetzt nie kleiner als der Kasten.
4. **Beschriftungen neben dem Feld wurden nie erreicht.** Der Taster geht nur
   senkrecht und waagerecht vom Mittelpunkt aus; ein `<label>` *rechts* neben
   einem Ankreuzfeld liegt außerhalb beider Achsen. Gemeldet wurden 19 × 19 px,
   obwohl ein Klick auf die Beschriftung den Haken setzt. Gemessen wird jetzt
   die Vereinigung aus Feld und Beschriftung.

Nach der Schärfung meldete dasselbe Werkzeug gegen denselben Build **27
Unterschreitungen**. Davon waren echt und sind behoben:

| Fall | gemessen | Ursache | behoben |
|---|---|---|---|
| Kopieren-Knopf, 13 Vorkommen | treffbar 43 px | Kommentar behauptete 45 px, `::after` reichte ±9 px bei 26–28 px Knopfhöhe | ±10 px → 46–48 px |
| Einwilligungshaken, `/raeume/` und `/ferienprogramm/` | Vereinigung 43,625 px | `<label>` drei Achtelpixel zu kurz | `min-height:44px` |
| Kopieren-Knopf neben `04331 / 13 400 64` | nach unten nur **5 px** | drei Kontaktangaben in **einem** Absatz, durch `<br>` getrennt; bei 26 px Zeilenhöhe überlappen zwei 46-px-Flächen einander — und ein Stück der Knopffläche lag **über der Telefonnummer darunter** | eigene Zeile je Angabe, `min-height:48px` |

Die letzte war die schlimmste: Wer die Nummer darunter antippen wollte, hätte
kopiert. Sie war mit dem alten Werkzeug nicht zu finden, weil der Absatz als
Vorfahr jeden Treffer bestätigte.

Danach: **87 axe-Läufe, keine Verstöße, alle Klickflächen mindestens 44 × 44 px.**
Dazu Layout (29 Seiten × 6 Breiten, 0 Befunde), Kontrast (29 × 2, keine
Unterschreitungen), Links (30 Seiten, keine Befunde) und der volle Abnahmelauf
über alle 14 Schritte: **alles bestanden.**

Ein Prüfwerkzeug, das freigibt, was nicht in Ordnung ist, ist schlimmer als
keines: Es gewöhnt einem das Hinsehen ab. Dasselbe war mir in dieser Runde
schon beim Text-Wächter passiert, nur andersherum — dort meldete er einen
Fehler, den es nicht gab, und verdeckte dabei einen echten.

---

## Paket 7 · Bilder: ein echter Fehler, und eine Lücke, die ich nicht schließen kann

Der Bericht nannte unter D-003/M-009 fünf Fotos ohne `srcset`-Fassungen, mit
Faktoren von 1,23× bis 1,46×. Nachgemessen ist es schlimmer und anders: **elf
Bilder** werden hochskaliert, bis **3,04×**, und die Ursachen sind zwei
verschiedene.

### Ein Messfehler vorweg, damit die Zahlen stimmen

Mein erster Durchgang las `naturalWidth` und meldete danach 1,1× für ein Bild,
das in Wahrheit 2,52× gestreckt war. Grund: Bei `srcset` mit `w`-Angaben rechnet
der Browser `naturalWidth` auf die vom `sizes`-Attribut abgeleitete Anzeigedichte
um — sie ist dann nicht mehr die Pixelbreite der Datei. Gemessen wird seither
gegen den WebP-Kopf der wirklich gelieferten Datei.

### Ursache 1 · Ein falsches `sizes` — BEHOBEN

Dreizehn Bilder trugen `sizes="(max-width: 820px) 342px, …"`. Die 342 px stimmen
genau bei einem Fenster von 390 px. Für alles andere bis 820 px waren sie falsch.
Gemessen auf `/sozialkompetenz/`:

| Fenster | Bild wird | das sind |
|---|---|---|
| 320 px | 280 px | 87,5vw |
| 360 px | 320 px | 88,9vw |
| 390 px | 350 px | 89,7vw |
| 430 px | 387 px | 90,0vw |
| 600 px | 540 px | 90,0vw |
| 768 px | 691 px | 90,0vw |
| 820 px | 738 px | 90,0vw |

Die Inhaltsbreite ist also durchgehend **90vw**. Bei 768 px bekam der Browser
„342 px" gesagt und lud die 480er Fassung für eine 691 px breite Fläche —
**1,44× hochskaliert, obwohl die 800er Fassung danebenlag**. Betroffen waren
`fortbildung-seminarraum-breit`, `gewaltpraevention-kindergarten` und
`gewaltpraevention-gruppe`.

Behoben in 13 Stellen in 7 Dateien: `90vw` statt der festen Zahl. Unter 430 px
ist 90vw geringfügig großzügig (87,5 statt 90) — das ist die sichere Richtung,
der Browser wählt dann höchstens eine Nummer zu groß. Nach dem Umbau sind alle
drei Fälle aus der Messung verschwunden.

### Ursache 2 · Kleinere Fassungen fehlten — BEHOBEN, soweit möglich

`werkzeuge/bildvarianten.cjs` erzeugt die fehlenden Fassungen, **nur solche, die
kleiner sind als die Vorlage**. Aus 631 px werden keine 1200 px, die mehr zeigen;
das wäre nur Dateigröße. Erzeugt:

| Datei | Vorlage | erzeugt |
|---|---|---|
| `klangschalen-anwendung.webp` | 631 px, 46 KB | 480 (28 KB) |
| `yoga-gruppe-inklusiv.webp` | 709 px, 65 KB | 480 (32 KB) |
| `systemische-arbeit-figuren.webp` | 850 px, 90 KB | 480 (33 KB), 800 (67 KB) |
| `elternfortbildung.webp` | 480 px | nichts, Vorlage zu klein |
| `b2b-team.webp` | 480 px | nichts, Vorlage zu klein |

`srcset` und `sizes` in 14 Stellen über fünf Seiten ergänzt. Gemessen am Handy
(390 px, volles Durchscrollen): `/selfness/` lädt 126 KB Bilder statt vorher der
vollen Dateien, `/coaching/` 111 KB.

`sharp` liegt ohnehin im Baum (Astro bringt es mit) und läuft nur hier beim
Entwickeln — es wird nichts davon ausgeliefert, und es ist keine neue
Abhängigkeit der Seite.

### Was bleibt: acht Bilder, deren Vorlagen zu klein sind — RÜCKFRAGE

Hier kann ich nichts beheben, ohne Pixel zu erfinden. Gemessen gegen den Build
von 16:51 Uhr, jeweils der schlechteste Wert über 390, 768 und 1440 px:

| Datei | Vorlage | gezeigt | Faktor | Seite |
|---|---|---|---|---|
| `b2b-team.webp` | 480 px | 1460 px | **3,04×** | `/kindertanz-yoga/` |
| `elternfortbildung.webp` | 480 px | 1072 px | **2,23×** | `/coaching/` |
| `yoga-gruppe-inklusiv.webp` | 709 px | 1471 px | **2,07×** | `/selfness/` |
| `defence-training-echt.webp` | 709 px | 1463 px | **2,06×** | `/defence/` |
| `fortbildung-wh2-weste.webp` | 850 px | 1532 px | 1,80× | `/nextlevel/` |
| `systemische-arbeit-figuren.webp` | 850 px | 1463 px | 1,72× | `/coaching/` |
| `team-besprechung.webp` | 1181 px | 1460 px | 1,24× | `/teamberatung/` |
| `fortbildungsplan-2026.webp` | 595 px | 691 px | 1,16× | `/aktuelle-kurse/` |

Ab etwa 1,5× ist die Unschärfe am Schreibtisch zu sehen, bei 3,04× deutlich. Die
vier obersten Bilder stehen in voller Breite über einem Abschnitt — genau dort
fällt es auf.

Es gibt zwei Wege, und beide gehören Nils:

1. **Größere Vorlagen.** Mindestens 1600 px Breite für die vier obersten. Dann
   greifen `srcset` und das Werkzeug von selbst, und die Bilder sind scharf.
2. **Kleiner zeigen.** Die Fläche so begrenzen, dass kein Bild über etwa 1,3×
   gestreckt wird. Das ist eine sichtbare Gestaltungsänderung — die vier Bilder
   stünden dann nicht mehr über die ganze Breite.

Ich habe keinen der beiden Wege von mir aus gewählt: Der erste braucht Dateien,
die ich nicht habe, der zweite eine Gestaltungsentscheidung, die nicht meine ist.

**Status: BLOCKIERT, wartet auf Nils.**

---

## Paket 8 · Strukturierte Daten: ein Verweis, der ins Leere ging

### C-021 · Ein Betrieb ohne Namen und ohne Anschrift — BEHOBEN

`/raeume/` lieferte einen `LocalBusiness` mit genau vier Schlüsseln:
`@context`, `@type`, `@id`, `makesOffer`. Kein `name`, keine `address` — beides
verlangt Google für diesen Typ. Nachgemessen am gebauten HTML:

```
LocalBusiness -> Schluessel: ['@context', '@id', '@type', 'makesOffer']
```

Die Ursache liegt tiefer als das fehlende Feld. Die Kennung lautete
`https://wachstum-hoch-zwei.de/#organisation`. Das gemeinsame Modul
`src/data/strukturdaten.ts` vergibt für denselben Betrieb aber
`#business`. Zwei Kennungen für eine Firma — der Verweis zeigte auf nichts.

Und selbst wenn er gestimmt hätte: **Ein JSON-LD-Verweis gilt nicht über
Seitengrenzen hinweg.** Jede Seite wird für sich gelesen. `/ueber-uns/`
definierte die Firma unter `#organisation` vollständig, aber das half
`/raeume/` und `/ferienprogramm/` nicht.

Betroffen waren zehn Stellen: einmal `/raeume/` (der Betrieb selbst) und achtmal
`/ferienprogramm/` (acht Kurse mit einem Anbieter ohne Namen), dazu die
abweichende Definition auf `/ueber-uns/`.

Behoben: `/raeume/` übernimmt jetzt `GESCHAEFT` aus dem gemeinsamen Modul, die
acht Kurse auf `/ferienprogramm/` teilen sich einen Anbieter, der einmal oben
steht, und `/ueber-uns/` nennt dieselbe Kennung wie alle anderen.

Nachgemessen über alle 30 gebauten Seiten, jeder JSON-LD-Block geparst und
rekursiv durchsucht: **Alle `LocalBusiness`- und `Organization`-Einträge tragen
einen Namen.** `/raeume/` im Einzelnen:

```
 name     = Wachstum² – Akademie für Selbstbehauptung
 address  = Fehmarnstraße 16 24782 Büdelsdorf
 telefon  = +49 4331 1340064
 Angebote = 13
```

Kein Verweis zeigt mehr ins Leere.

### C-022 · Sichtbar „Start", in den Daten „Home" — BEHOBEN

Googles Regel für die Brotkrumen-Auszeichnung verlangt, dass die Auszeichnung
der sichtbaren Navigation entspricht. Sichtbar hieß die erste Station auf allen
28 Seiten „Start". In den Daten stand:

| in JSON-LD | Seiten |
|---|---:|
| `Home` | 24 |
| `Start` | 3 |
| `Startseite` | 1 |

Drei Schreibweisen gegen eine im Markup. Nach der Behebung, über alle gebauten
Seiten gezählt: `{'Start': 28}`.


---

## Paket 9 · 35 Bilder, die niemand anfordert

### C-005 · Totes Gewicht im Auslieferungsverzeichnis — TEILWEISE BEHOBEN

Eigene Zählung gegen den Build von 17:16 Uhr: **288 Bilder in `dist/`, davon 81
in keiner Datei erwähnt** (2 591 KB). Durchsucht wurden das gebaute HTML, das
gebaute CSS und JavaScript, alle JSON-Daten, die Sitemap, `_headers` und der
gesamte Quelltext.

**Erst prüfen, dann löschen.** Die Durchsicht hätte beinahe 45 Dateien
mitgenommen, die sehr wohl gebraucht werden: `src/data/shop.json` speichert bei
den Starterpaketen nur den **Stamm** (`"bild": "starter-klein"`), die
Dateinamen `starter-klein-560.webp` und so fort entstehen erst beim Rendern. Ein
Dateiname, der nirgends steht, muss also nicht tot sein. Diese 45 bleiben.

Nebenbei beantwortet: Die drei Starterpakete stehen sehr wohl auf `/shop/` — als
Vergleichstabelle mit 29,00 €, 41,00 € und 72,99 € und einer ehrlichen Fußnote,
dass die Bestellung bis auf Weiteres über das Kontaktformular läuft. Nur Fotos
zeigt diese Darstellung nicht. Kein Inhaltsfehler.

Gelöscht wurden die **35** Dateien, die weder direkt noch über einen Stamm
erreichbar sind, **1 220 KB**. Die größten:

| KB | Datei |
|---:|---|
| 217 | `assets/fotos/kind-thumbs-up.webp` |
| 120 | `assets/shop/faustschoner.png` |
| 104 | `assets/shop/sport-shorts.png` |
| 94 | `assets/bilder/hintergrund-struktur.webp` |
| 69 | `assets/bilder/portrait-sw-werkstatt.webp` |
| 67 | `assets/bilder/kiyo-trainerin.webp` |
| 49 | `assets/hrt/hrt-logo.webp` |
| 41 | `assets/hrt/hrt-logo-1200.webp` |

Die sieben Dateien unter `assets/hrt/` (`hrt-logo` in vier Größen,
`hrt-schriftzug` in zwei, `signet.webp`) sind Überreste einer verworfenen
Gestaltung: `/hrt/` lädt gemessen nur `marke-poster.webp`, `marke.mp4` und die
beiden Wachstum²-Logos. Die weiße Karte hinter dem HRT-Logo war in Runde 17
abgelehnt worden; die Dateien dazu lagen seither herum.

Nachgeprüft nach dem Löschen: Build grün (30 Seiten), Linkprüfung 30 Seiten ohne
Befund, Netzprüfung ohne fremde Server, und ein eigener Lauf über **alle 29
Routen bei 390 und 1440 px mit vollem Durchscrollen**: keine Antwort ab Status
400, kein `<img>` mit `naturalWidth === 0`. Nichts fehlt.

---

## Paket 10 · Ein berichtigtes Maß, und eine Folge, die es nicht gab

### C-003 · Das Negativ-Logo trug falsche Maße — BEHOBEN, aber ohne die behauptete Wirkung

Die Tatsache stimmt: `logo-wachstum-h2-negativ.png` ist **300 × 135**, das Markup
sagte an zwei Stellen in `src/layouts/Grundlayout.astro` (Mobilmenü, Fußzeile)
`width="943" height="181"`. Das sind die Maße des hellen Logos
(`logo-wachstum-h2.png`, wirklich 943 × 181) — sie waren mitkopiert worden.
Nachgemessen mit `identify`:

```
logo-wachstum-h2.png               943x181
logo-wachstum-h2-negativ.png       300x135
```

Berichtigt auf 300 × 135. Falsche Metadaten sind falsch, unabhängig von ihrer
Wirkung.

**Die behauptete Wirkung gibt es aber nicht.** Der Bericht rechnet vor, der
Browser reserviere vor dem Laden 167 px statt 71 px und es entstehe ein Versatz
von 96 px je Seitenaufruf, dreißigmal. Gemessen auf `/impressum/`, drei Läufe je
Breite, bei gedrosseltem Netz (200 kbit/s, 200 ms Latenz):

| | vorher (943 × 181) | nachher (300 × 135) |
|---|---|---|
| 390 px | CLS 0,0125 | CLS 0,0125 |
| 1440 px | CLS 0,0009 | CLS 0,0009 |

**Identisch.** Und die verschobenen Elemente sind nicht das Logo: Es sind `P` und
`H2`. Der Grund ist, dass das Fußzeilenlogo in keinem Zusammenhang steht, in dem
seine Breite etwas anderes verschiebt — es sitzt allein in seiner Zeile. Das
Mobilmenü-Logo wiederum ist vor dem Öffnen nicht sichtbar.

### Was dort wirklich verschiebt: die Schrift, nicht das Logo

Derselbe Lauf, diesmal mit Aufzeichnung jeder einzelnen Verschiebung:

```
t = 1175 ms, Wert 0,0125
  H2  vorher 558/24  nachher 530/22
  H2  vorher 710/24  nachher 682/22
  P   vorher 597/66  nachher 568/66
  P   vorher 749/87  nachher 720/87
```

Ein einziges Ereignis nach 1,175 Sekunden: Die Überschriften schrumpfen von 24
auf 22 px Zeilenhöhe, und alles darunter rückt 28 px nach oben. Das ist der
Wechsel von der Ersatzschrift auf die nachgeladene — die Maße der beiden passen
nicht zusammen.

Mit 0,0125 liegt das weit unter der Grenze von 0,1 aus Abschnitt 9, und
Lighthouse misst auf den sechs gemessenen Routen 0,000 bis 0,064. Es ist Politur,
kein Fehler. Der saubere Weg wäre ein `size-adjust` auf der Ersatzschrift, damit
beide dieselben Maße haben. Das verschiebt aber das Satzbild auf **jeder** Seite
ein wenig und gehört deshalb nicht in eine Runde, in der gerade mehrere Prüfer
das Layout vermessen. Steht als Vorschlag, nicht als Behebung.

---

## Paket 11 · Zwei Kopfzeilen, die ins Leere zielten

### C-036 · Eine Regel für eine Datei, die es nicht gibt — BEHOBEN

`public/_headers` enthielt eine Regel für
`/ferienprogramm/ferienprogramm-og-image.jpg`. Diese Datei existiert im Build
nicht — `ls dist/ferienprogramm/` liefert genau `index.html`. Sie liegt nur unter
`_vorschau/`, dem Abzug der alten Seite. Nichts außer `_headers` selbst erwähnt
sie. Die Regel traf nichts und ist entfernt.

Die zweite Hälfte des Befunds war **kein** Fehler, und der Bericht sagt das auch
selbst: `/sitemap.xml` gibt es als Datei nicht, die Regel ist aber richtig, weil
`public/_redirects` sie mit Status 200 auf `/sitemap-index.xml` umschreibt und
Cloudflare `_headers` auf den **angefragten** Pfad anwendet.

Gefehlt hat dagegen `/sitemap-0.xml`. Gegenprobe am gebauten
`sitemap-index.xml`:

```xml
<loc>https://wachstum-hoch-zwei.de/sitemap-0.xml</loc>
```

Genau diese Adresse holen Suchmaschinen. Sie fiel unter `/*` und bekam
`max-age=300` statt der 3 600 Sekunden der Sitemap-Regel. Jetzt steht sie mit
denselben Kopfzeilen da.

### C-035 · Neun Fähigkeiten blieben erlaubt — BEHOBEN

`Permissions-Policy` schaltete neun Browserfähigkeiten nicht ab, die diese Seite
nie braucht: `bluetooth`, `serial`, `hid`, `midi`, `xr-spatial-tracking`,
`screen-wake-lock`, `idle-detection`, `local-fonts`, `clipboard-read`.
Ergänzt.

Bewusst **nicht** abgeschaltet: `autoplay`, `encrypted-media`, `fullscreen` und
`picture-in-picture` — die braucht der YouTube-Rahmen. Und `clipboard-write`
bleibt bei seinem Standardwert, sonst täte der Kopieren-Knopf neben den
Kontaktdaten nichts mehr. Abgeschaltet ist nur das **Lesen** der Zwischenablage,
das die Seite nirgends tut.

Die Wirkung dieser Kopfzeilen lässt sich hier nicht messen: Der Prüfserver ist
ein Python-Skript und kennt `_headers` nicht, genauso wenig wie `_redirects`.
Geprüft ist daher die Datei selbst gegen den gebauten Stand, nicht ihre Wirkung
im Netz. **Das ist ausdrücklich kein Nachweis** — er kann erst an der
ausgelieferten Seite geführt werden.

---

## Paket 12 · Die Rechtstexte, die nie ausgefüllt wurden

Die Rechtsseiten stammen aus dem alten WordPress-Shop. Ein Agent der
dritten Runde hat sie Satz für Satz gelesen; ich habe jeden Befund selbst
nachgemessen, bevor ich etwas angefasst habe. Einer davon war falsch
gemeldet, fünf waren echt und zwei davon schwerer als gemeldet.

### C-001 · Ein Bankkonto, das es nicht gibt — BEHOBEN · P0

`/zahlungsweisen/` forderte zur Vorkasse auf:

> Kontoinhaber: **Demoshop GmbH & Co.KG** · Kontonummer: 10000000 ·
> BLZ: 222 22 222 · Kreditinstitut: **Bank Demostadt** ·
> SWIFT: DELE944834 · IBAN: **DE12345678910111213**

Die IBAN hat 21 statt 22 Zeichen, ist also nicht einmal formal gültig.
Darunter eine Abholadresse „**Demoshop, Demostraße 13, 12345
Musterstadt**" mit Öffnungszeiten, die nirgends sonst auf der Seite
stehen. Beides als normaler Fließtext, in Tinte auf Papier, 17 px —
für einen Leser nicht von echten Angaben zu unterscheiden.

**Gegenprobe vor dem Eingriff:** `grep` im gebauten HTML fand alle fünf
Zeichenfolgen. Das war kein Vorschautext und keine Testdatei.

Ein Kunde hätte Geld auf ein nicht existierendes Konto überweisen oder
zu einer nicht existierenden Adresse fahren können. Entfernt. Die
Anschrift der Akademie kommt jetzt aus `kontakt.json`.

**Was ich NICHT entschieden habe:** welche Zahlarten gelten. Die Seite
listet sieben, den vollständigen Katalog des Generators. Das ist eine
geschäftliche Angabe — sie steht als H-5 in `OFFEN.md`.

### C-002 · Anweisungen an den Händler als Fließtext — BEHOBEN · P0

`/versand__lieferung/` **begann** mit zwei fett gesetzten Absätzen, die
nicht an den Besucher gerichtet sind:

> **Bitte beachten Sie, dass die Versandkosten oder zumindest die
> Berechnungsmethoden (z.B. nach Gewicht) für alle belieferten Länder
> angegeben werden sollen.**
>
> **Wenn Sie nur in bestimmte Länder liefern, müssen Sie dies den Kunden
> mitteilen. Zudem sollten Sie in den Einstellungen von WooCommerce nur
> diese Länder als „Erlaubte Länder" auswählen. …**

Dazu mitten im Text ein „**[Hinweis an Händler: Der folgende Passus ist
notwendig, wenn Sie eine Versandkostenpauschale angeben …]**".

Alle drei entfernt. Gegenprobe im Build: „WooCommerce" 1 → **0**,
„Hinweis an Händler" 1 → **0**.

Die Versandpauschale stand zweimal in eckigen Klammern und widersprach
sich dabei auf 70 px Abstand selbst: „pauschal [6,90 Euro pro
Bestellung]" gegen „beträgt [Wert Versandkostenpauschale angeben] Euro".
Der Wert ist auf `/shop/` längst veröffentlicht — „6,90 € Versandkosten
pro Bestellung nach Deutschland & Österreich" — also beide Klammern auf
diesen belegten Wert gesetzt. **Keine neue Zahl.**

### C-003 · Widerruf ohne Pflichtangaben — BEHOBEN · P0

Art. 246a § 1 Abs. 2 EGBGB verlangt Name, Anschrift, Telefonnummer und
E-Mail. Stattdessen stand an **zehn** Stellen die Anweisung des
Generators (Runde 1 hatte zwei gezählt):

* 4× auf `/widerruf/` in der Belehrung, 4× im Muster-Widerrufsformular
* 1× + 1× auf `/widerruf_fuer_digitale_inhalte/`

Bemerkenswert: Name und Anschrift standen **schon in der Klammer** —
jemand hatte die Daten eingesetzt, ohne den Anweisungssatz zu entfernen.
Telefon und E-Mail fehlten ganz. Beide stehen im Impressum.

Alle zehn ersetzt, aus `kontakt.json`, damit sie nicht auseinanderlaufen.
Gemessen danach: 0 Anweisungen übrig, die Belehrung nennt

> Nils Hadenfeld, Wachstum² Akademie für Selbstbehauptung,
> Fehmarnstraße 16, 24782 Büdelsdorf, Telefon: 04331 / 13 400 64,
> E-Mail: info@wachstum-h2.de

### C-004 · Die Datenschutzerklärung nannte niemanden — BEHOBEN · P0

Unter „Verantwortlicher" stand die Feldliste der Vorlage: „Vorname, Name
/ Firma · Straße, Hausnr. · PLZ, Ort · Land · E-Mail-Adresse: **Ihre
E-Mailadresse** · Telefon: **Ihre Telefonnumer**" (so geschrieben) ·
„Impressum: **URL Ihres Impressums**". Art. 13 Abs. 1 lit. a DSGVO
verlangt genau diese Angabe.

Eingesetzt, aus denselben Daten wie das Impressum. **Keine neuen Fakten.**

Der zweite Block derselben Art, unter „Kontakt Datenschutzbeauftragter",
bleibt offen: ob einer bestellt ist, hängt nach § 38 BDSG an der Zahl
der Beschäftigten. Das darf ich nicht einsetzen → H-6 in `OFFEN.md`.

### C-005 · Eine Mailadresse, die so nicht existiert — BEHOBEN · P1

Die Cookie-Richtlinie zeigte als einzige Kontaktadresse
`info@ex.comwachstum-hoch-zwei.de`.

**Hier habe ich mich zuerst selbst geirrt:** `grep 'ex\.com'` auf dem
gebauten HTML fand **0 Treffer**, und ich hätte den Befund um ein Haar
als falsch abgetan. Die Zeichenfolge steckt in HTML-Entities und über
Tags verteilt:

```html
E-Mail: <span>&#105;nf&#111;@<span>ex&#046;&#099;om</span>w&#097;…</span>
```

Erst der aus dem HTML gelöste Text zeigte es. Ursache ist der Spamschutz
von WordPress: Er setzt einen Lockvogel-`<span>` mitten in die Adresse,
damit Sammler Müll ernten, und blendet ihn per CSS aus. Die Regel kam
beim Umzug nie mit. Und selbst bereinigt wäre es die falsche Domain
gewesen — `wachstum-hoch-zwei.de` statt `wachstum-h2.de`.

Jetzt die richtige Adresse aus `kontakt.json`, als Link wie überall
sonst, und die Telefonnummer daneben in der Schreibweise der Seite.

### C-006 · Nicht bestätigt

Der Bericht nennt die Cookie-Richtlinie auch deshalb mangelhaft, weil sie
„~60 Cookies" listet, während die Seite gemessen **0** setzt. Das stimmt
als Messung, ist aber kein Fehler, den ich beheben darf: Welche Dienste
im Shop laufen, der auf einem fremden Host liegt, kann ich von hier aus
nicht prüfen. Steht als Frage in `OFFEN.md`, nicht als Befund.

### Mein eigener Fehler dabei

Die eingesetzte Telefonnummer brach `html-validate` (`tel-non-breaking`,
8 Fehler): Ich hatte sie mit normalen Leerzeichen interpoliert, während
die Fußzeile sie längst mit `&nbsp;` setzt. Astro maskiert Entities in
`{…}`, also musste das echte Zeichen `\u00A0` hinein. Und auf den
Widerrufsseiten stand meine Hilfsvariable hinter ihrer Verwendung →
`ReferenceError: Cannot access 'telefonFest' before initialization`.
Beides behoben, bevor ich committet habe.

### Prüfläufe nach dem Paket

| Lauf | Ergebnis |
|---|---|
| `npm run build` | 30 Seiten, fehlerfrei |
| `html-validate` über alle 30 Seiten | **0 Fehler** (vorher 8, von mir) |
| `links-pruefen.py` | 30 Seiten, keine Befunde |
| `fakten-pruefen.py` | alle Preise belegt, keine neuen Widersprüche |
| `csp-pruefen.cjs` | keine Verstöße |
| `abnahme.sh --schnell` | **alle 14 Schritte bestanden** |

---

## Paket 13 · `sizes` beschrieb nicht, was wirklich gezeigt wird

### Der Befund, und warum ihn kein Werkzeug fand

C-027 meldete „13 Bilder tragen 1031 KB bei übertriebener Qualitätsstufe",
gemessen in Byte pro Pixel. Die Messung stimmt — aber die Schlussfolgerung
war falsch: Wegen `srcset` wird die große Fassung meist gar nicht
ausgeliefert. Die eigentliche Ursache steckt woanders, und sie wirkt in
**beide** Richtungen:

* **`sizes` verspricht zu wenig** → der Browser holt eine zu kleine
  Fassung → das Bild ist **sichtbar weich**. Das ist genau die Sorte
  Mangel, die „nach Baukasten" aussehen lässt.
* **`sizes` verspricht zu viel** → der Browser holt eine zu große
  Fassung → **verschwendete Bytes**.

Keines der bestehenden Werkzeuge prüft das: Dateigrößenzähler sehen nur
die Datei, Lighthouse meldet nur grob „properly size images".

### Das neue Werkzeug

`werkzeuge/bildgroessen-pruefen.cjs` vergleicht für jede Einbindung, was
`sizes` dem Browser verspricht, mit der wirklich gemessenen Kastenbreite —
über sieben Fensterbreiten, alle 29 Routen, 399 Einbindungen.

Ein Detail, das es brauchbar macht: Dasselbe Bild steht oft zweimal auf
einer Seite, einmal breit im Streifen und einmal schmal in einer Karte.
Der Browser holt die Datei dann nur einmal, in der Größe des größten
Vorkommens — eine zu große Angabe am kleinen Vorkommen kostet **kein
einziges Byte**. Ohne diese Unterscheidung meldete das Werkzeug 106
Befunde, von denen die meisten keine waren.

### Gemessen und behoben

**87 Befunde** vor dem Eingriff, verteilt über alle Breiten (1× @320,
4× @390, 17× @600, 17× @768, 16× @1024, 14× @1440, 17× @1920) — also
nicht nur am breiten Schreibtisch, sondern mitten im Tabletbereich.
**11 davon „zu klein", also sichtbar unscharf.**

Statt 42 Einzelfälle zu raten, habe ich jede Einbindung über vierzehn
Fensterbreiten vermessen und die `sizes`-Kette aus den Messwerten
abgeleitet. Dabei traten wenige wiederkehrende Formen zutage:

| Form | gemessen | neue Angabe |
|---|---|---|
| Inhaltsbild, zwei Spalten | bis 768: 90vw · 820–1279: 39vw · ab 1280: 460 px | `(min-width: 1280px) 460px, (min-width: 820px) 39vw, 90vw` |
| Inhaltsbild, drei Spalten | bis 430: 90vw · 520–768: 44vw · 820–1279: 29vw · ab 1280: 350 px | `(min-width: 1280px) 350px, (min-width: 820px) 29vw, (min-width: 520px) 44vw, 90vw` |
| Streifen (`.photo-loop`) | **111,6 % der Fensterbreite** bei neun von zehn Breiten | `112vw` |
| Räume, Hauptbild | bis 768: 74vw · 900–1024: 59vw · ab 1280: 700 px | `(min-width: 1280px) 700px, (min-width: 900px) 59vw, 74vw` |

Der Streifen war der schwerste Fall: Er ist **breiter als das Fenster**,
und `100vw` versprach damit durchgehend zu wenig. Bei 1024 px Fenster
holte der Browser 1024 px für ein Bild, das 1143 px breit gezeigt wird.

**Nach dem Eingriff: 0 Befunde** bei 399 geprüften Einbindungen.

### Was es an Bytes bringt — und wo es mehr wird

Echtes Vorher/Nachher, zwei Builds, 24 Messungen (8 Seiten × 3 Breiten),
alle verzögerten Bilder erzwungen geladen:

| | vorher | nachher | Diff |
|---|---:|---:|---:|
| Summe aller 24 Messungen | 2623 KB | 2371 KB | **−252 KB (−9,6 %)** |

Es wird **nicht überall weniger**, und das ist richtig so:

| Seite | Diff | warum |
|---|---:|---|
| `/aktuelle-kurse/` @1440 | −281 KB | vorher 597 px versprochen für 347 px |
| `/gewaltpraevention/` @1440 | −145 KB | vorher 1136 px versprochen für 347 px |
| `/nextlevel/` @768 | −138 KB | dito |
| `/nextlevel/` @1440 | **+233 KB** | der Streifen war **unscharf** und ist es jetzt nicht mehr |
| `/defence/` @768 | **+68 KB** | dito |
| `/aktuelle-kurse/` @390 | **+48 KB** | dito |

Wo die Zahl steigt, wird ein vorher weiches Bild scharf. Das ist eine
Verbesserung, keine Verschlechterung — nur eine, die man nicht an der
Byte-Zahl ablesen kann.

### Drei Messfehler von mir auf dem Weg dorthin

1. **Ich hielt den Befund zuerst für falsch.** Mein erster Griff las
   `i.src` statt `i.currentSrc` und meldete, `/hrt/` liefere die volle
   Fassung. Das Bild war wegen `loading="lazy"` nur noch nicht geladen.
   Es hat sehr wohl ein `srcset`.
2. **Mein Suchskript meldete 0 Einbindungen ohne `srcset`** — und hatte
   recht; ich hatte den Fall im Kopf falsch erinnert.
3. **Zweimal habe ich beim Setzen das falsche Vorkommen getroffen.** Auf
   `/sozialkompetenz/`, `/deeskalation-amt/`, `/nextlevel/` und
   `/gewaltpraevention/` steht dieselbe Datei zweimal mit derselben alten
   Angabe; mein Patch nahm beide Male das erste Vorkommen statt des
   gemeinten. Beim ersten Versuch fiel es durch den Nachlauf auf (neue
   „zu klein"-Befunde), beim zweiten ebenso. Erst die Zuordnung über die
   **vollständige** DOM-Reihenfolge je Dateiname — nicht nur über die
   beanstandeten Vorkommen — traf richtig. Beide Fehlversuche habe ich
   mit `git checkout` zurückgenommen, nicht nachgebessert.

### Prüfläufe

| Lauf | Ergebnis |
|---|---|
| `bildgroessen-pruefen.cjs` | 399 Einbindungen × 7 Breiten, **0 Befunde** (vorher 87) |
| `layout-pruefen.cjs` | 29 Seiten × 6 Breiten, **0 Befunde** |
| 362 Bilder auf allen Routen @390+1440 | **kein 404, kein leeres Bild** |

---

## Paket 14 · 23-mal „Noch anzupassen" auf der Datenschutzerklärung

### Wie der Befund entstand — und wie ich ihn zuerst verfehlt habe

Der Agent für die Nutzerreisen meldete, `/datenschutz/` zeige **23-mal**
„Noch anzupassen". Ich hatte in Paket 12 selbst gezählt und **6** notiert,
und die Sache damit für klein gehalten.

Der Agent hatte recht. Mein Fehler: `grep -c` zählt **Zeilen, nicht
Treffer.** Das gebaute HTML ist minimiert, also liegen 23 Vorkommen auf 6
Zeilen. Im Quelltext stehen sie einzeln — `grep -c` auf die `.astro`-Datei
hätte 23 gemeldet.

**Das ist mein dritter Messfehler derselben Familie in dieser Runde**
(nach `naturalWidth` statt der gelieferten Datei und `i.src` statt
`i.currentSrc`): Das Werkzeug beantwortete eine andere Frage als die, die
ich gestellt hatte.

### Was dort stand

Alle 22 Hinweisblöcke waren Anweisungen des Textgenerators **an den
Betreiber**, keiner an den Leser:

> „Bitte geben Sie den Stand der Datenschutzerklärung an."
> „Bitte verwenden Sie bei Einzelunternehmern die Bezeichnung
> ‚Inhaber/in' und nicht ‚Geschäftsführer/in'."
> „Bitte streichen Sie den Passus Newsletter, wenn Sie keine Newsletter
> versenden."
> „Entfernen Sie die Passage zur Bonitätsprüfung, falls Sie keine
> Bonitätsprüfung durchführen."

Darin steckten auch die beiden unaufgelösten Marker `[Shortcode]` und
`[Link]Datenschutzerklärung[/Link]` sowie ein Mustertext zur
Bonitätsprüfung samt Einwilligungssatz („Ich erkläre mich damit
einverstanden, dass eine Bonitätsüberprüfung durchgeführt wird …").

Dazu im zweiten Absatz, noch vor der Inhaltsübersicht:
„Stand: **Noch anzupassen:** XX.XX.20XX".

Die Seite ist unter **jedem der drei Formulare** verlinkt — also genau
dort, wo Schule und Amt vor dem Absenden hinsehen.

### Behoben

Dieselbe Klasse Rest hatte ich in Paket 12 auf `/versand__lieferung/`
entfernt und auf `/datenschutz/` übersehen. Jetzt konsistent:

* **22 Hinweisblöcke entfernt** und als nummerierte Prüfliste nach
  `OFFEN.md` übertragen, damit nichts verlorengeht. Gemessen danach:
  „Noch anzupassen" 23 → **0**, `[Shortcode]` 1 → 0, `[Link]` 2 → 0.
* **„Stand: XX.XX.20XX"** → „Stand: wird nach der fachlichen Prüfung
  eingetragen." Das ist wahr und sieht nicht nach einem Fehler aus.
* **Der Block „Kontakt Datenschutzbeauftragter"** zeigte weiterhin die
  Feldliste der Vorlage. Jetzt steht dort, dass die Angabe nach der
  Prüfung ergänzt wird, dass sich die Pflicht nach § 38 BDSG richtet und
  dass Datenschutzfragen bis dahin über die oben genannten Kontaktdaten
  gehen. **Kein erfundener Name, keine erfundene Pflicht.**

**Das Entfernen macht die Erklärung nicht richtig**, und so steht es auch
in `OFFEN.md` (H-8): Mehrere der entfernten Hinweise verweisen auf
Passagen, die womöglich gar nicht zutreffen — Bonitätsprüfung, Newsletter,
Webanalyse, Onlinemarketing, Plugins, Kundenkonto. Gemessen setzt die
Seite **0 Cookies** und ruft **keinen fremden Server** auf, vier dieser
Passagen beschreiben also Dinge, die nicht stattfinden. Welche davon
weichen, kann nur der Kunde entscheiden.

### Zwei Fehlalarme meines eigenen Suchlaufs

Mein erster Sweep meldete „Bitte beachten" auch auf `/coaching/` und
`/datenschutz/`. Nachgesehen:

* `/coaching/`: „Bitte beachten Sie, dass diese Beratung keine
  Psychotherapie oder medizinische Behandlung darstellt" — **echter
  Inhalt**, und ein wichtiger Hinweis obendrein.
* `/datenschutz/`: „Bitte beachten Sie, dass zusätzlich zu den Regelungen
  der DSGVO die nationalen Datenschutzvorgaben …" — **echter Rechtstext**.

Mein Muster war zu grob. Das Werkzeug sucht jetzt nur noch Sätze, die sich
wirklich an den Betreiber richten.

### Neu: eine ständige Prüfung dafür

`werkzeuge/vorlagenreste-pruefen.py` sucht auf allen 30 Seiten nach
Anweisungen an den Betreiber, unausgefüllten Platzhaltern, Pseudo-Tags des
Baukastens, Feldnamen der Vorlage und erfundenen Angaben (Demoshop,
Musterstadt, die ungültige IBAN).

Was nur der Kunde beantworten kann, ist namentlich geduldet und wird
gezählt statt zu scheitern — derzeit 5 Angaben, alle in `OFFEN.md` unter
H-5 bis H-7.

Der Lauf hängt als Schritt 5 im Abnahmelauf, `bildgroessen-pruefen.cjs`
als Schritt 9. Damit hat `abnahme.sh --schnell` jetzt **16 Schritte** statt
14.

Ergebnis: **30 Seiten geprüft, keine Befunde, 5 geduldet.**

---

## Paket 15 · Ein Pruefwerkzeug, das "alle 44 px" meldete, waehrend 42 Ziele kleiner waren

**Gemeldet von** der unabhaengigen Nachpruefung (Runde 3), bestaetigt durch
eigene Messung.

**Status** BEHOBEN UND ERNEUT GETESTET

### Der Befund

`werkzeuge/axe-pruefen.cjs` schloss mit "Klickflaechen: alle mindestens
44 x 44 px". Gemessen waren gleichzeitig:

| Seite | Element | sichtbar |
|---|---|---|
| `/ferienprogramm/` | Telefon und Mail im Textblock | **19 px** |
| `/raeume/` | drei Kontaktzeilen | **27 px** |
| `/kontakt/` | Mail im Formularhinweis | **14 px** |
| `/cookie-richtlinie-eu/` | Mail und Telefon | **33 px** |
| Startseite, `/ueber-uns/` | "oder anrufen: ..." | **16 px** |
| `/shop/` | Sprunglink, Produkttitel | **19 px** |

Ursache: eine Ausnahme fuer Fliesstext, die jeden `<a>` ausserhalb der
Navigation durchliess, sobald er in einem `p`, `li`, `td` oder `figcaption`
stand. Das sind aber genau die Elemente, in denen Kontaktzeilen stehen.

### Warum das schlimmer ist als die Ziele selbst

Die kleinen Ziele sind ein Mangel. Ein Werkzeug, das sie fuer in Ordnung
erklaert, ist ein Mangel an der Pruefung — und davon haengt alles ab, was
dieses Dokument behauptet. Es ist in dieser Runde der dritte Fall derselben
Art: Das Werkzeug beantwortete eine andere Frage als die gestellte.

### Zwei Anlaeufe, davon einer falsch

**Erster Versuch:** "Es muss vor UND nach dem Link Text stehen." Das war zu
eng — es beanstandete `inkl. MwSt., zzgl. <a>Versand</a>` und `Passend
dazu: <a>Deeskalation im Amt</a>`. Links am Satzende, und die nimmt WCAG
2.5.8 zu Recht aus. 64 Befunde, davon 22 keine.

**Zweiter Versuch, jetzt gueltig:** Was der Besucher treffen MUSS, haelt
44 px — jeder `tel:`- und `mailto:`-Link und jeder Link, der allein in
seinem Block steht. Ein Verweis im Satz faellt unter die Ausnahme "Inline"
("The target is in a sentence or its size is otherwise constrained by the
line-height of non-target text") und wird gegen die 24 px aus AA geprueft,
nicht gegen 44.

Dabei fiel eine zweite Luecke auf: Eine UEBERSCHRIFT ist nie "ein Link im
Satz". Der Titel einer Produktkarte auf `/shop/` steckt in einem `h3` und
mass 19 px (einzeilig) beziehungsweise 39 px (zweizeilig) — weil die ganze
Karte mit Preis, Groessen und Hinweisen als Umgebung zaehlte, hielt das
Werkzeug ihn fuer Fliesstext. Er ist aber der Weg ins Produkt.

### Die Behebung

Eine Regel statt zwoelf Einzelfaellen, in `komponenten.css`:

```css
main a[href^="tel:"]:not(.legal-doc *),
main a[href^="mailto:"]:not(.legal-doc *){
  display:inline-flex; align-items:center; min-height:44px;
}
```

`inline-flex` statt `padding`, damit die Grundlinie des Satzes bleibt, wo
sie ist. Die Rechtstexte bleiben ausgenommen: Dort gilt seit Runde 17
bewusst die Schwelle 24 px, weil die Cookie-Tabelle ueber sechzig Zeilen
hat. Dazu `.shop-sprung a`, `.textweg a` und `.shop-card h3 a`.

Ein allein stehender Link auf `/ferienprogramm/` bekam die Klasse
`.textweg`: CSS kann "kein Text daneben" nicht pruefen, weil
`p > a:only-child` auch `Text <a>link</a>` trifft.

### Nachher, gemessen

- Klickflaechen: **alle mindestens 44 x 44 px** (vorher behauptet, jetzt zutreffend)
- axe-core: **87 Laeufe, keine Verstoesse**
- 23 Links im Satz unter 24 px werden jetzt **gezaehlt und benannt** statt
  stillschweigend uebergangen. Sie sind nach der Inline-Ausnahme erlaubt —
  aber sie stehen im Bericht, denn genau unter dieser Ausnahme hatten sich
  der Produkttitel und sechs Kontaktzeilen versteckt.

---

## Paket 16 · Der Kopieren-Knopf, der die falsche Nummer kopierte

**Status** BEHOBEN UND ERNEUT GETESTET

Auf `/cookie-richtlinie-eu/` und `/impressum/` stehen zwei Kopieren-Knoepfe
mit 5 px Abstand uebereinander. Beide waren per `::after` um 10 px nach oben
und unten gedehnt, um die 44 px zu erreichen — also ueberlappten sie
einander, und weil der zweite spaeter im Dokument steht, gewann er.

Gemessen, Spalte x = 305, nachdem der Block in die Mitte gescrollt war:

```
   y  447- 479 (33 px)  Knopf 1 (Mail)
   y  480- 525 (46 px)  Knopf 2 (Telefon)
```

Knopf 1 ist **sichtbar** y 456-484, antwortet aber nur bis 479. Wer auf
seine unteren fuenf Pixel tippt, kopiert die **Telefonnummer**. Gross genug
war er; richtig war er nicht. Eine Groessenpruefung sieht so etwas nie.

Behebung: In den Rechtstexten braucht es die Dehnung nicht. Die Knoepfe
messen sichtbar 28 px und halten damit die dort geltende Schwelle von 24 px
ein. `.legal-doc .kopieren::after{ top:0; bottom:0; }` — danach gehoert
jedem Knopf genau seine eigene Flaeche (456-483 und 489-516).

### Neues Werkzeug: `werkzeuge/trefferflaechen-pruefen.cjs`

Tastet die sichtbare Flaeche jedes Bedienelements ab und meldet, wenn dort
ein fremdes Bedienelement antwortet. Zwei Fallen, die beim ersten Anlauf
Fehlalarme erzeugt haben und jetzt umgangen sind:

1. `elementFromPoint` kennt nur das Sichtfenster. Die Kontaktzeilen liegen
   bei y 5615 — fuer jeden Punkt kam "nichts" zurueck, und das sah aus wie
   "in Ordnung". Jedes Element wird jetzt erst in die Mitte gescrollt.
2. Ein Link ueber mehrere Zeilen hat einen Umriss, der die Zeilenenden
   daneben einschliesst; dort liegt zu Recht anderer Inhalt. Getastet
   werden die Zeilenkaesten aus `getClientRects()`, nicht der Umriss.

**Gegenprobe gemacht:** Mit wiederhergestelltem Fehler meldet das Werkzeug
ihn — und fand dabei **mehr** als die Nachpruefung: `/impressum/` ist
genauso betroffen, in beiden Breiten, und die Links selbst ebenso, nicht nur
die Knoepfe. Nach der Behebung: keine Befunde.

---

## Paket 17 · Sieben Seiten ohne Weg zurueck nach oben

**Status** BEHOBEN UND ERNEUT GETESTET

Der schwebende Knopf entsteht erst ueber dreifacher Fensterhoehe
(`interaktiv.js:143`), der Textlink im Seitenfuss verschwindet ab 1120 px
(`komponenten.css`). Dazwischen klaffte eine Luecke.

Gemessen, alle 29 Seiten:

| Breite | ohne Weg nach oben |
|---|---|
| 390 px | 0 von 29 |
| 1120 px | **7 von 29** |
| 1440 px | **7 von 29** |
| 1920 px | **7 von 29** |

Betroffen: `/impressum/` (2,8x Fensterhoehe), `/kindertanz-yoga/` (2,8x),
`/zahlungsweisen/` (2,7x), `/kontakt/` (2,0x), `/versand__lieferung/`
(1,9x), `/vertrag-widerrufen/` (1,9x), `/bestellung_bestaetigen__absenden/`
(1,3x). Also gerade die langen Rechtstexte.

Behebung: Das Skript setzt `hat-oben-knopf` auf `<html>`, wenn es den Knopf
wirklich anlegt; nur dann weicht der Textlink. Ohne JavaScript entsteht die
Marke nie, und der Link bleibt stehen.

Nachher: **0 von 29** bei 390, 1120, 1440 und 1920 px.

---

## Paket 18 · Der Messaufbau, der eine Fehlerseite fuer eine Seite hielt

**Status** BEHOBEN UND ERNEUT GETESTET

Die Nachpruefung wies nach, dass `dist/` mitten in einem Messdurchgang neu
gebaut wurde (alle 29 Seiten mit derselben Aenderungszeit). In diesem
Fenster lieferte der Messserver die Fehlerseite von Pythons `http.server` —
und **kein Werkzeug des Projekts prueft, ob es ueberhaupt die Seite gemessen
hat**. Eine Messung gegen eine Fehlerseite meldet keine Befunde, und das
sieht aus wie "bestanden". Zwei Befunde der Nachpruefung gingen darauf
zurueck und wurden von ihr selbst zurueckgezogen.

Statt zwanzig Werkzeuge einzeln abzusichern, ist die Ursache beseitigt:
`werkzeuge/mess-server.py` legt beim Start eine Momentaufnahme ueber harte
Verweise an und liefert diese aus. Sie ist sofort da, belegt keinen
zusaetzlichen Platz, und ein Neubau kann sie nicht mehr erreichen, weil
Astro `dist` loescht und neu anlegt, statt Dateien zu ueberschreiben. Fehlt
`index.html`, startet der Server gar nicht erst.

**Gegenprobe gemacht:** `npm run build` bei laufendem Server, danach
dreimal `/raeume/` abgerufen — dreimal 200 und `<html lang="de">`.

Die Folge, die man wissen muss: Nach einem Neubau misst man gegen die alte
Aufnahme, bis der Server neu startet. `werkzeuge/abnahme.sh` macht es in der
richtigen Reihenfolge (Schritt 0 bauen, dann Server starten). Lieber eine
bekannt alte Fassung messen als eine unbekannt gemischte.

### Abnahmelauf

`werkzeuge/abnahme.sh --schnell` hat jetzt **17 Schritte** (Trefferflaechen
als Schritt 10).

---

## Paket 19 · Text, der auf dem iPhone abgeschnitten ist — und eine Pruefung, die das nie sehen konnte

**Gemeldet von** `R3-GERAETEMATRIX.md` (B-1, B-5, W-4), eigenstaendig
nachgemessen und auf weitere Seiten ausgedehnt.

**Status** BEHOBEN UND ERNEUT GETESTET

### Warum keine Pruefung das finden konnte

Die uebliche Pruefung auf waagerechten Ueberlauf lautet
`documentElement.scrollWidth > innerWidth`. Die Seite setzt
`html, body { overflow-x: clip }` — damit waechst `scrollWidth` **nie** ueber
`clientWidth` hinaus. Diese Pruefung meldet auf jeder Seite, bei jeder
Breite, in jeder Engine "sauber", auch wenn Text abgeschnitten wird.

Die Layoutpruefung des Projekts misst `scrollWidth` je ELEMENT, war also
nicht pauschal blind — aber die Aussage "0 waagerechte Ueberlaeufe" aus §9
des Auftrags war damit nicht belegt.

### Was wirklich abgeschnitten war

Gemessen, **nur WebKit** (iOS und iPadOS Safari); Chromium und Firefox
sauber:

| Seite | Breite | gemessen |
|---|---|---|
| `/defence/` | 320 px | `body.scrollWidth` **380** bei `clientWidth` 320; `h2` bis x = 360, also 40 px ueber dem Rand |
| `/defence/` | 360, 375 px | `body.scrollWidth` 380 |
| `/allgemeine_geschaeftsbedingungen/` | 320 px | `h1` bis x = **329** |
| `/coaching/` | 320 px | `h1` 10 px ueber dem Rand (im Bericht nicht enthalten, selbst gefunden) |

Wegen `overflow-x: clip` laesst sich der abgeschnittene Teil **nicht
wegscrollen**. Die Ueberschrift endet sichtbar als "Selbstverteidigungsku".

### Die Ursache, nach einem falschen Anlauf

Mein erster Verdacht war der fehlende `-webkit-hyphens`-Praefix. Ich habe
ihn an allen sechs Stellen ergaenzt — **und gemessen, dass es nichts
aendert**. Die Annahme war falsch.

Die wirkliche Ursache: Runde 19 hat fuer Ueberschriften bewusst
`overflow-wrap: normal` gesetzt, damit nie OHNE Trennstrich gebrochen wird
(vorher entstand "Selbstverteidigun / g"). Chromium und Firefox trennen
deutsche Komposita selbst, WebKit nicht. Dort bricht also gar nichts.

Dafuer hat das Projekt bereits einen Mechanismus: `trennungen.json` setzt
die Trennstellen fest ins HTML. Nur enthielt die Liste **7 Woerter**. Darin
stand "Selbstbehauptung", aber nicht "Selbstverteidigung" — das Wort, das in
den Ueberschriften der Kernseite steht.

**Belegt, dass der Mechanismus traegt:** derselbe Kasten in WebKit,
`overflow-wrap: normal`, Schrift 28 px, Breite 120 px — ohne Trennstrich
1 Zeile (33 px, steht ueber), mit `&shy;` 3 Zeilen (99 px), mit `<wbr>`
2 Zeilen (66 px). WebKit befolgt weiche Trennstriche.

### Die Behebung

Nicht geraten, sondern gezaehlt: 69 verschiedene Woerter ab 14 Zeichen
stehen in `h1` bis `h4` ohne Trennstelle. Alle 69 sind mit Trennstellen an
echten Morphemgrenzen in die Liste aufgenommen, jetzt **76 Woerter**.
Ueberschriften sind der richtige Zuschnitt: Dort steht grosse Schrift in
schmaler Spalte, und nur dort schneidet es ab. (Im Fliesstext stehen
weitere 704 lange Woerter; sie brechen normal um.)

Die geschuetzte Entscheidung aus Runde 19 bleibt unangetastet:
`overflow-wrap: normal` steht weiter, es wird weiter nur mit Trennstrich
gebrochen. `-webkit-hyphens` bleibt ergaenzt — es schadet nicht und ist
richtig, auch wenn es diesen Fall nicht geloest hat.

### Neues Werkzeug: `werkzeuge/abschneiden-pruefen.cjs`

Misst die Kanten der Textelemente selbst statt `scrollWidth`, in **drei
Engines** x 4 schmalen Breiten x 29 Seiten. Der Bildstreifen mit 112vw ist
absichtlich breiter als das Fenster und kein Befund — das ist der Grund,
warum es `overflow-x: clip` ueberhaupt gibt.

**Gegenprobe gemacht:** Mit zurueckgenommener Wortliste meldet es 9 Stellen
in WebKit, darunter `/coaching/`, das im Agentenbericht fehlte. Mit der
Liste: **kein Text ueber dem Rand.**

Text-Waechter und Faktenpruefung laufen mit den 69 neuen Trennstrichen
unveraendert durch.

---

## Paket 20 · Startoptionen, die dreimal Chromium gestartet haetten

**Status** BEHOBEN

`browserOptionen()` in `werkzeuge/pfade-finden.cjs` setzte `executablePath`
auf eine Chrome-Binaerdatei — unabhaengig von der Engine. Wer sie an
`firefox.launch()` oder `webkit.launch()` weitergab, startete dreimal
Chromium. Belegt im Playwright-Protokoll eines fremden Durchgangs:
`webkit.launch(browserOptionen())` brach ab mit `<launching>
/usr/bin/google-chrome --inspector-pipe --headless`, und der Firefox-Lauf
lief sogar durch, ohne dass ein einziger Firefox-Prozess existierte.

Eine Aussage "in allen drei Engines geprueft" waere damit falsch gewesen.

**Geprueft, ob es mich betraf:** Die Projektwerkzeuge und meine eigenen
Messungen dieser Runde benutzen durchgaengig
`pw[name].launch(name === 'chromium' ? browserOptionen() : {})` — sie waren
nicht betroffen. Die WebKit-Befunde oben sind also echtes WebKit.

Damit das nicht vom richtigen Aufruf abhaengt, kennt die Funktion jetzt die
Engine: `browserOptionen(extra, engine)` gibt fuer Firefox und WebKit nur
die uebergebenen Optionen zurueck, dazu `startOptionen(engine, extra)` als
Aufruf ohne Falle. Ohne Angabe verhaelt sie sich wie bisher, damit die
bestehenden Werkzeuge weiterlaufen.

### Abnahmelauf

`werkzeuge/abnahme.sh --schnell` hat jetzt **18 Schritte** (Abschneiden als
Schritt 9).

---

## Paket 21 · C-006 · 443 Namen geliefert, 18 gebraucht

**Status** BEHOBEN UND ERNEUT GETESTET · zurueckgestellt seit Runde 2, jetzt
mit Messwerten entschieden

Die Codeanalyse hatte den Namensraum-Import von `three` als Befund gemeldet
und rund 44 KB gzip veranschlagt. Ich hatte das zurueckgestellt, weil eine
Schaetzung kein Grund ist, an einer laufenden Szene zu arbeiten. Der
Durchgang zu Bewegung und WebGL hat es gemessen — und das Experiment gegen
die Wirklichkeit geeicht: Der Nachbau des damaligen Standes traf das
ausgelieferte Buendel **byteweise**, 742 280 B, derselbe Inhaltsschluessel
`DL7lddbi`, ebenfalls 443 Exporte.

| | roh | gzip | exportierte Namen |
|---|---:|---:|---:|
| vorher, `await import('three')` | 742 280 B | 184 310 B | **443** |
| nachher, nur die 18 gebrauchten | **545 155 B** | **132 248 B** | **18** |

**52 062 Byte gzip weniger**, ein Rueckgang des `three`-Buendels um 28
Prozent. Die Vorhersage lautete 52 061 B.

### Byteidentisches Bild, selbst nachgemessen

Nicht nur "es rendert noch": zwei Builds, dieselbe Aufnahme der Buehne.

| | Bild | SHA-256 | Fehler |
|---|---|---|---|
| vorher | 24 261 B | `330e5014ded62198…` | keine |
| nachher | **24 261 B** | **`330e5014ded62198…`** | keine |

### Warum eine eigene Datei und nicht die empfohlene Destrukturierung

Empfohlen war `const { Scene, Mesh, … } = await import('three')`. Das spart
dieselben Bytes, bricht aber **still**, wenn `three` einen Namen einmal
umbenennt: Man bekommt `undefined` und einen Fehler irgendwo spaeter in der
Szene, nicht beim Bauen. `src/scripts/three-teile.ts` fuehrt die 18 Namen
stattdessen als **statische** Importe und reicht sie weiter — die prueft
TypeScript beim Uebersetzen, ein fehlender Name ist dann ein Buildfehler.
Geladen wird die Datei weiter dynamisch; gemessen kostet das spaete Laden
nichts (132 451 gegenueber 132 249 + 1 530 B).

Der Typ-Import in Zeile 19 bleibt: Er wird beim Uebersetzen geloescht und
kostet nichts, und `THREE_NS` traegt an acht Stellen die Typen.

---

## Paket 22 · Das Logo war auf jeder Seite gestaucht

**Gemeldet als B-2 (P1)**, selbst nachgemessen und erweitert.

**Status** BEHOBEN UND ERNEUT GETESTET

Die Datei `logo-wachstum-h2.png` ist 943 x 181 px, Verhaeltnis **5,210**.
Gemessen auf der Startseite, `.brand img`:

| Breite | Chromium | Firefox | WebKit |
|---|---|---|---|
| 1280 | 177,1 x 34 → 5,21 richtig | 5,21 | 5,21 |
| 1440 | 158,8 x 34 → **4,67** (−10 %) | 5,11 | 5,12 |
| 1920 | 110,8 x 34 → **3,26** (−37 %) | **3,90** | **3,91** |
| 2560 | 110,8 x 34 → **3,26** | **3,90** | **3,91** |

Auf **jeder** der 29 Seiten, in **allen drei** Engines, auf jedem
Schreibtischbildschirm. Die Schrift im Logo war sichtbar schmalgequetscht.

### Die Ursache, nicht das Symptom

`.wrap` in der Kopfzeile ist bei jeder Fensterbreite fest **1200 px** breit.
Wird der Inhalt darin enger, muss jemand nachgeben — und `.brand` war das
**einzige** Flex-Element mit `min-width:0`. Navigation und Knopf haben
`min-width:auto` und koennen nicht unter ihre Inhaltsbreite. Die gesamte
Schrumpfung landete also beim Logo, und weil `height:34px` fest steht und
`object-fit` voreingestellt `fill` ist, gab allein die Breite nach.

Gemessen, was den Platz nimmt: Bei 1440 px waechst `.header-cta` von 188 auf
274 px, bei 1920 px wachsen zusaetzlich die Abstaende der Navigation
(`gap` 24 → 32 px, Liste 16 → 24 px), also `.site-nav` von 592 auf 640 px.

### Behebung und die Regression, die sie zunaechst erzeugte

`.site-header .brand{ flex:none; }` und `max-width:none` am Bild. Danach
waren 1280 bis 2560 px in allen drei Engines bei 5,21.

Beim Nachmessen ueber 17 Breiten zeigte sich aber ein neuer Fehler, den ich
selbst eingebaut hatte: Unter 300 px sprang das Logo auf seine natuerliche
Groesse 943 x 181 und schob die Kopfzeile **ueber 700 px** ueber den rechten
Rand — in allen drei Engines. Dort galt `height:auto`, und `max-width:none`
nahm die letzte Klammer weg.

Deshalb jetzt eine ausdrueckliche Ausnahme: Unter 300 px darf `.brand`
weiter nachgeben (`flex:0 1 auto; min-width:0`) und das Bild skaliert mit
`width:100%; height:auto` verhaeltnisgetreu. Gequetscht werden kann es dort
nicht, weil die Navigation ein Menueknopf ist und nichts um den Platz
streitet.

**Nachher:** 17 Breiten von 280 bis 2560 px x 3 Engines — Verhaeltnis
ueberall 5,21, kein Element der Kopfzeile ueber dem Rand.

---

## Paket 23 · B-3, B-6 und B-9 waren mit Paket 19 schon erledigt

**Status** BESTANDEN (durch die Ursachenbehebung miterledigt)

Drei weitere WebKit-Befunde der Geraetematrix betrafen Ueberschriften, die
ueber ihren Kasten liefen. Alle drei Woerter stehen seit Paket 19 mit
Trennstellen in der Liste. Nachgemessen mit einer Range ueber die
tatsaechlichen Zeichen:

| Befund | Stelle | vorher | jetzt |
|---|---|---|---|
| B-3 | `/raeume/` `#sonderveranstaltung`, 768x1024 | 36 px ueber den Kasten, mitten in die Nachbarspalte | Kasten bis 229, Text bis **187** |
| B-6 | `/defence/` `#kurse h2`, 844x390 | 41,5 px | Kasten bis 419, Text bis **379** |
| B-9 | `/aktuelle-kurse/` `h2`, 320 px | 2,9 px | Kasten bis 300, Text bis **248** |

Das ist der Unterschied zwischen Ursache und Symptom: Eine Behebung an der
Wortliste hat drei gemeldete Befunde an drei anderen Seiten miterledigt.

---

## Paket 24 · B-7 · Die Beschriftung, die ueber das Ende der Achse lief

**Status** BEHOBEN UND ERNEUT GETESTET

Die Bahn "Erwachsene" der Altersleiter auf `/defence/` ist nur 14,3 Prozent
breit (von 18 Jahren bis zum offenen Ende), die Beschriftung mit
`white-space:nowrap` aber breiter.

**Erst die Messung richtig stellen:** `getBoundingClientRect()` gibt den
KASTEN, und der ist auf die Bahnbreite geklemmt — er "passt" immer. Mein
erster Nachmessversuch meldete deshalb 0 px Ueberhang und haette den Befund
faelschlich entkraeftet. Eine Range ueber die tatsaechlichen Zeichen zeigt
es: Kasten 631..730, Zeile 631..**745**. Der gemeldete Wert stimmte.

| Groesse | Ueberhang vorher |
|---|---|
| 768x1024 | **25 px** |
| 844x390 | **16 px** |

Abgeschnitten wurde nichts, der Text lief in den rechten Seitenrand.

**Zwei Anlaeufe:** `text-align:right` half nicht — eine ueberlaufende
`nowrap`-Zeile wird davon nicht verschoben, sie laeuft weiter rechts heraus.
Die scheinbare Verbesserung von 25 auf 15 px kam allein vom weggefallenen
`padding-left`.

Der Hebel ist die **Ueberlaufrichtung**: `direction:rtl` legt den
Zeilenanfang nach rechts, der Ueberlauf geht also nach links — ueber den
leeren Teil der eigenen Zeile, denn die anderen beiden Bahnen liegen auf
eigenen Zeilen. Reine Buchstabenfolgen wie "Erwachsene" und "jedes Alter"
behalten dabei ihre Reihenfolge; nachgeprueft, der Text steht unveraendert.

**Nachher:** Text endet bei **730** statt 745 und bei **802** statt 817 —
buendig mit der Spalte, in Chromium und WebKit. Bildschirmfoto geprueft: Der
Strich laeuft weiter nach rechts aus, die Beschriftung endet an der
Spaltenkante, nichts stoesst an.

---

## Paket 25 · B-4 · Vier Fotos ohne kleinere Fassungen, und was ich nicht loesen kann

**Status** ZUR HAELFTE BEHOBEN, der Rest ist eine Frage an Nils

Der Befund meldet 15 Fotos, die ueber ihre eigene Pixelbreite gezogen
werden, bis zum 5,33fachen. Nachgemessen stimmt beides, aber es sind **zwei
verschiedene Probleme** in einem Befund.

### Was ich beheben konnte

Vier Dateien hatten **gar kein `srcset`** — der Browser konnte also gar
nichts Kleineres waehlen und bekam auch am Handy die volle Datei. Mit
`werkzeuge/bildvarianten.cjs` erzeugt und eingebaut (`elternfortbildung` ist
mit 480 px schon die kleinste Stufe, dort gibt es nichts zu erzeugen):

| Datei | Vorlage | erzeugt |
|---|---|---|
| `defence-training-echt.webp` | 709 px | 480 |
| `fortbildung-wh2-weste.webp` | 850 px | 480, 800 |
| `fortbildungsplan-2026.webp` | 595 px | 480 |
| `elternfortbildung.webp` | 480 px | nichts, Vorlage ist die kleinste Stufe |

Eingebaut an fuenf Stellen: der Bildleiste und dem Inhaltsbild auf
`/defence/`, beiden auf `/nextlevel/`, dem Angebotsbild auf
`/aktuelle-kurse/`.

**Gemessen bei 390 px Fensterbreite, dateigenau** (die Summe je Seite war
unbrauchbar: Lazy-Bilder laden zwischen zwei Laeufen unterschiedlich, und
`/defence/` sah dadurch erst sogar groesser aus):

| Seite | vorher | nachher | gespart |
|---|---|---|---|
| `/defence/` | `defence-training-echt.webp` 31 KB | `-480.webp` 16 KB | **−15 KB** |
| `/nextlevel/` | `fortbildung-wh2-weste.webp` 30 KB | `-480.webp` 12 KB | **−18 KB** |
| `/aktuelle-kurse/` | `fortbildungsplan-2026.webp` 84 KB | `-480.webp` 51 KB | **−33 KB** |

Bildgroessenpruefung danach: 420 Einbindungen ueber 7 Breiten, keine
Befunde. Abnahmelauf 18 Schritte, alle bestanden.

### Was ich nicht beheben kann, und warum ich es nicht versuche

Die Quelldateien **selbst** sind zu klein: 480, 631, 709, 850 px. Ein
480-px-Foto auf 2560 px hochzurechnen bringt keine Schaerfe hinzu, die
nicht in der Datei steckt — es macht nur die Datei groesser. Eine
Hochrechnung waere genau die Art Scheinloesung, die der Auftrag
ausschliesst.

Dafuer brauche ich die Originale aus der Kamera. Als Frage an Nils in
`OFFEN.md` abgelegt, mit der Tabelle der fuenf schlimmsten Faelle und dem
Angebot, sonst die Anzeigegroesse zu begrenzen, statt ein unscharfes Bild
gross zu zeigen.

---

## Paket 26 · C-007 war mit W-007 schon erledigt

**Status** BESTANDEN (nachgemessen, keine Aenderung noetig)

Der Befund: ScrollTrigger wird am Handy geladen und nie benutzt. Das stimmte
zum Zeitpunkt der Pruefung, ist aber durch W-007 bereits behoben — seither
prueft `Haus.astro` die Breite, **bevor** irgendetwas geladen wird.

Ich hatte den Import in `haus.ts` zunaechst zusaetzlich abgesichert und das
wieder zurueckgenommen: Die Schwelle dort (`max-width:899px`) ist dieselbe
wie in der Komponente, `handy` kann innerhalb von `starteHaus` also nie wahr
sein. Ein dritter toter Zweig haette nichts verbessert.

**Nachgemessen, fuenf Breiten, Netzwerkmitschnitt:**

| Breite | three | gsap | ScrollTrigger | Canvas |
|---|---|---|---|---|
| 390 | nein | nein | nein | keins |
| 768 | nein | nein | nein | keins |
| 899 | nein | nein | nein | keins |
| 900 | ja | ja | ja | da |
| 1440 | ja | ja | ja | da |

Die Schwelle greift auf den Pixel genau.

**Zwei eigene Fehlmessungen auf dem Weg dorthin**, beide notiert, weil sie
beinahe zu falschen Schluessen gefuehrt haetten:

1. `readPixels` auf dem Canvas gab durchweg **null** Pixel zurueck. Das sah
   aus wie "die Szene steht still", ist aber nur der geleerte Zeichenpuffer
   nach dem Compositing (`preserveDrawingBuffer` ist aus). Mit
   Bildschirmfotos statt `readPixels` gemessen: **vier verschiedene Bilder**
   ueber die Scrollstrecke (`82adbcb7dd88`, `27fe47a8946a`, `eca15cad9b8f`,
   `6668eb4851a6`) — die Szene bewegt sich.
2. Mein erster Mitschnitt meldete am Handy "kein Canvas" und ich hielt das
   kurz fuer einen Fehler. Es ist das gewollte Verhalten aus W-007.

---

## Paket 27 · B-8 · Die 6 px, die der Agent nicht erklaeren konnte

**Status** BEHOBEN UND ERNEUT GETESTET

WebKit meldete auf `/deeskalation-amt/`, `/nextlevel/` und
`/sozialkompetenz/` bei 320 px eine Inhaltsbreite von **326** statt 320. Der
Agent fuehrte den Befund auf, ohne ein verantwortliches Element benennen zu
koennen.

**Die Suche.** Mein erster Durchlauf von oben folgte `div.mobile-menu` — ein
Ablenker, das ausgefahrene Menue liegt bewusst bei `right 640`. Die Spur
laeuft ueber `main` (scrollWidth 326):

```
main                         client 320  scroll 326
  header.seitenkopf--foto    client 320  scroll 326   overflow clip
  div.referenzen.reveal      client 280  scroll 306   (+26)
    figure.referenz          client 300  scroll 306
      blockquote             client 300  scroll 306
```

Der Text selbst war unschuldig: Die breiteste Zeile im `blockquote` endet bei
306,1 bei einer Kastenkante von 320. Es ist der **Kasten**, der zu breit ist.

**Die Ursache** steht in `komponenten.css` Zeile 869:

```css
.referenzen{ grid-template-columns:repeat(auto-fit,minmax(300px,1fr)); }
```

`minmax(300px, 1fr)` setzt eine Spur-**Mindestbreite** von 300 px. Bei 320 px
Fensterbreite ist der Behaelter nach Seitenrand nur 280 px breit — die Spur
schrumpft trotzdem nicht unter 300. `min-width:0` auf den Kindern (Zeile 972)
hilft dagegen nicht, das betrifft die Kinder, nicht die Spur.

**Die Behebung** ist die Standardform, die an einer Stelle im Projekt
(`grafik.css` Zeile 1055) schon richtig stand:

```css
grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));
```

Angewandt auf **alle acht** `auto-fit`-Raster mit fester Mindestbreite (290,
300, 220 x3, 200, 160) — derselbe Fehler, nur nicht ueberall sichtbar. Die
feste Beschriftungsspalte `minmax(104px,auto)` in `hrt.css` blieb, ebenso
`minmax(40px,1fr)` dort: kein `auto-fit`-Raster.

**Nachher** in WebKit bei 320 px:

| Seite | vorher | nachher |
|---|---|---|
| `/deeskalation-amt/` | 326 | **320** |
| `/nextlevel/` | 326 | **320** |
| `/sozialkompetenz/` | 326 | **320** |

Gegengeprueft, dass die Raster weiter richtig umbrechen — 4 Breiten:

| | 1440 | 768 | 390 | 320 |
|---|---|---|---|---|
| `.referenzen` | 1 Sp. | 1 | 1 | 1 |
| `.hrt-kompass` | 2 Sp. | 2 | 1 | 1 |
| `.hrt-wissen` | 4 Sp. | 2 | 1 | 1 |
| `.raeume-schritte` | 3 Sp. | 3 | 1 | 1 |

Kein Raster laeuft bei irgendeiner Breite ueber seinen Kasten. Abnahmelauf
18 Schritte, alle bestanden.

---

## Paket 28 · R3-01 · Nach einem Tabwechsel blieb alles stehen

**Status** BEHOBEN UND ERNEUT GETESTET · war **P1**

Der Befund sagt, meine eigene Behebung von A-006 sei nur zur Haelfte
richtig gewesen — und er hat recht, samt der Begruendung, die ich damals in
den Quelltext geschrieben hatte.

Ich hatte notiert: "`observe` auf ein Element, das schon beobachtet wird,
liefert dessen Schnittzustand erneut aus." Das tut es nicht. Die
Spezifikation sagt zu `IntersectionObserver.observe(target)`: *"If target is
in this's internal [[ObservationTargets]] slot, return."* Kein neuer
Eintrag, kein Rueckruf, kein `.im-bild`.

Ich hatte mich ausserdem auf `beiSichtbarkeit` weiter oben in derselben
Datei als "dasselbe Mittel" berufen. Das ist ein **anderes** Mittel: dort
steht beim Verstecken `beobachter.disconnect()`, und genau deshalb ist das
spaetere `observe()` dort eine neue Beobachtung.

**Selbst nachgemessen** (`document.hidden` gesetzt, `visibilitychange`
ausgeloest, 0,9 s versteckt, 1,4 s zurueck):

| Engine | Seite | vorher | versteckt | **zurueck** |
|---|---|---|---|---|
| Chromium | `/coaching/` | im-bild 1/1, Schleife 1/1 | 0, 0 | **0/1, 0/1** |
| Firefox | `/coaching/` | 1/1, 1/1 | 0, 0 | **0/1, 0/1** |
| WebKit | `/coaching/` | 1/1, 1/1 | 0, 0 | **0/1, 0/1** |
| alle drei | `/selfness/` | Schleife 2/2 | 0 | **0/2** |

**Behebung:** erst `beobachter.disconnect()`, dann neu beobachten — dieselbe
Form wie in `beiSichtbarkeit`. Der falsche Kommentar ist ersetzt, damit die
Begruendung nicht in die naechste Runde wandert.

**Nachher:** `/coaching/` im-bild **1/1**, Schleife **1/1**; `/selfness/`
Schleife **2/2** — in allen drei Engines.

---

## Paket 29 · R3-02 · Das Hero-Foto auf `/selfness/` verschwand alle paar Sekunden

**Status** BEHOBEN UND ERNEUT GETESTET

`@keyframes photoLoop` ist fuer **vier** Bilder geschrieben: Jedes ist nur
das erste Viertel seines Durchlaufs zu sehen, mit den Verzuegen
0/−8/−16/−24 s auf 32 s deckt das lueckenlos ab. `/selfness/` ist die
einzige Seite mit `.photo-loop.two` — zwei Bilder, 16 s, Verzuege 0 und
−8 s. Sichtbar waren damit nur 0–25 % und 50–75 % des Durchlaufs: rund
3,5 s Bild, rund 3,5 s nichts, fortlaufend.

**Zwei Anlaeufe, und der erste war messbar zu schwach.** Meine erste eigene
Kurve blendete symmetrisch ueber (44–50 % aus, 94–100 % ein). Damit war die
Luecke kleiner, aber nicht weg: Wenn beide Bilder gleichzeitig bei 0,5
stehen, scheint der Hintergrund durch. Gemessen als Produkt der
Gegendeckkraefte — bei gestapelten Ebenen ist das exakt der durchscheinende
Anteil:

| Engine | erster Entwurf |
|---|---|
| Chromium | **24,3 %** Hintergrund sichtbar |
| Firefox | **22,4 %** |
| WebKit | **22,9 %** |

Warum die Vier-Bild-Kurve das Problem nicht hat: Dort steht das neue Bild
schon auf voller Deckkraft, **bevor** das alte zu gehen beginnt. Das alte
verschwindet hinter dem neuen, nicht neben ihm.

Darum ueberlappen jetzt die Plateaus: Jedes Bild haelt volle Deckkraft bis
50 % und geht erst danach (50–56 %), waehrend das andere — um 50 % versetzt
— gerade bei 100 % seiner Rueckblende angekommen ist.

**Nachher, schlimmster Punkt ueber 17,5 s, 70 Messpunkte je Engine:**

| Engine | Hintergrund sichtbar |
|---|---|
| Chromium | **0,0 %** |
| Firefox | **0,0 %** |
| WebKit | **0,0 %** |

Gegenprobe `/nextlevel/` (vier Bilder, unveraendert): dunkelster Punkt
Deckkraft 1,00, 0 von 36 Messpunkten unter 0,5.

**Nebenbefund am eigenen Werkzeug:** Fuer die Pixelmessung wollte ich
`pngjs` benutzen. Das ist eine neue Abhaengigkeit und damit ausgeschlossen —
und die Installation hat ausserdem das mit `--no-save` installierte
`axe-core` aus `node_modules` gerissen, worauf Schritt 7 des Abnahmelaufs
fehlschlug. Beides zurueckgenommen, `package.json` und `package-lock.json`
sind unveraendert. Die Rechnung ueber die Gegendeckkraefte braucht gar kein
Paket und ist exakter als ein Pixelmittelwert.

Abnahmelauf 18 Schritte, alle bestanden.

---

## Paket 30 · R3-03 · Die Distanzringe blieben unfertig, wo keine Animation lief

**Status** BEHOBEN UND ERNEUT GETESTET

In `grafik.css` stand der **Anfangs**zustand als Grundzustand
(`opacity:.28; stroke-width:1`), der Endzustand ausschliesslich im Block
`@supports (animation-timeline: view())` → `@media (min-width:900px) and
(prefers-reduced-motion: no-preference)`. Wo es keine Scroll-Zeitleiste
gibt, blieb das Bild fuer immer unfertig.

Runde 1 meldete das nur fuer Firefox. Gemessen betrifft es **alle drei**
Engines, sobald reduzierte Bewegung eingeschaltet ist — also genau die
Leute, die die Animation nicht sehen sollen, denen das fertige Bild aber
zusteht. 9 von 12 Kombinationen waren betroffen.

**Behebung:** Endzustand als Grundzustand. Die Animation traegt ihren
Anfangszustand selbst (`from` in `distanzRing`, `fill-mode:both`), startet
also weiter blass. Dieselbe Loesung wie bei A-001 fuer `chronikLinieQuer`.

**Nachher, 12 Kombinationen (3 Engines x normal/reduziert x 1440/390):**
Deckkraft **1,00**, Strichstaerke **2 px** — ueberall.

**Gegenprobe, dass die Animation noch laeuft** (Chromium und WebKit, 1440,
normale Bewegung, relativ zur Oberkante der Grafik):

| Scrollposition | die fuenf Ringe |
|---|---|
| −700 px | 0,55 · 0,28 · 0,28 · 0,28 · 0,28 |
| −400 px | 1 · 0,99 · 0,52 · 0,28 · 0,28 |
| −200 px | 1 · 1 · 1 · 0,73 · 0,28 |
| 0 | 1 · 1 · 1 · 1 · 0,93 |
| +200 px | 1 · 1 · 1 · 1 · 1 |

Die Ringe fuellen sich weiterhin einer nach dem anderen.

---

## Paket 31 · R3-04 · Der Kopftext auf `/hrt/` war nie voll deckend

**Status** BEHOBEN UND ERNEUT GETESTET · **schlimmer als gemeldet**

Der Befund sagt, der Text stehe bei scrollY 600 mit 33 % Deckkraft im Bild.
Beim Nachmessen ueber den ganzen Verlauf zeigt sich mehr:

| scrollY | Deckkraft | im Bild | betroffene Bedienelemente |
|---|---|---|---|
| **0** | **0,937** | 534 px | Start, "Passendes Angebot finden", 04331 / 13 400 64 |
| 200 | **0,736** | 534 px | dieselben |
| 400 | 0,535 | 328 px | Knopf und Telefonnummer |
| 600 | 0,334 | 117 px | Knopf und Telefonnummer |
| 700+ | 0,25 | 0–13 px | — |

Der Kopftext der Seite war also **nie** voll deckend, nicht einmal ganz
oben, und bei 200 px Scrollen stand der komplette Text samt Aktionsknopf
und Telefonnummer bei 74 %. Das steht in keiner der beiden Runden.

**Ursache:** `.hrt-hero-text` hing an derselben Spanne wie Film und Grund
(`exit 0% exit 100%`) und endete als einziger der drei bei `opacity:.25`
statt 0. Die Spanne beginnt, sobald der Kopfbereich zu gehen anfaengt — bei
einem Kopfbereich, der hoeher ist als das Fenster, also sofort.

**Behebung:** Film und Grund duerfen von Anfang an weggehen, sie sind Bild.
Text wird gelesen. Seine Spanne beginnt jetzt bei `exit 40%` und endet wie
bei den Nachbarn auf 0.

**Nachher:**

| scrollY | vorher | nachher |
|---|---|---|
| 0 | 0,937 | **1** |
| 200 | 0,736 | **1** |
| 400 | 0,535 | 0,634 |
| 600 | 0,334 | 0,187 |
| 700 | 0,25 | **0** |

Voll deckend, solange der Text ganz im Bild steht; die mittleren Werte sind
der gewollte Abgangsverlauf, denselben haben Film- und Grundebene.

Abnahmelauf 18 Schritte, alle bestanden.

---

## Paket 32 · R3-05 · Ein Kommentar, der zwei Dinge behauptete, die nicht stimmten

**Status** BEHOBEN UND ERNEUT GETESTET

In `grafik.css` stand ueber der Regel, die die isometrische Zeichnung
zuruecktreten laesst, sobald die Echtzeitszene laeuft:

> Sie bleibt im Dokument: beim Drucken und fuer Vorlesegeraete ist sie der
> Inhalt.

Gemessen war **beides falsch**, und zwar wegen derselben Zeile:
`visibility:hidden`.

1. **Barrierebaum.** `visibility:hidden` nimmt ein Element heraus. Ohne
   laufende Szene stand die Zeichnung dort als Knoten
   `image: "Das Haus in der Fehmarnstraße 16, auseinandergezogen…"`; mit
   laufender Szene war der Knoten weg. Die Leinwand traegt
   `aria-hidden="true"`. Es gab also gar keine barrierefreie Entsprechung
   des Hauses mehr, nur noch die Bildunterschrift.
2. **Druck.** Einen `@media print`-Zweig gab es im ganzen Projekt nur in
   `hilfen.css` und `legal.css`, beide fuer etwas anderes. Im Druckmedium
   blieb die Zeichnung verborgen, und eine WebGL-Leinwand druckt nicht mit:
   an der Stelle stand nichts.

**Behebung** — statt den Kommentar zurueckzunehmen, habe ich den Satz wahr
gemacht:

```css
[data-haus-bereit] .haus-schnitt .hausschnitt-svg{ opacity:0; }
@media print{
  [data-haus-bereit] .haus-schnitt .hausschnitt-svg{ opacity:1; }
  .haus-leinwand{ display:none; }
}
```

`opacity` statt `visibility` laesst die Zeichnung im Barrierebaum; zu sehen
ist sie trotzdem nicht, die Leinwand deckt sie ab.

**Nachgemessen:**

| | Bildschirm | Druckmedium |
|---|---|---|
| Zeichnung | `opacity 0`, verdeckt | **`opacity 1`, sichtbar** |
| Leinwand | `display block` | **`display none`** |

| Barrierebaum (CDP `Accessibility.getFullAXTree`) | Knoten fuer die Zeichnung |
|---|---|
| 1440 px, Szene laeuft | **`image: "Das Haus in der Fehmarnstraße 16, auseinandergezogen…"`** |
| 800 px, Szene laeuft nicht | `image: "Das Haus in der Fehmarnstraße 16, auseinandergezogen…"` |

Vorher fehlte der Knoten in der ersten Zeile.

**Werkzeugnotiz:** `page.accessibility.snapshot()` gibt es in Playwright
1.63 nicht mehr. Die Messung laeuft ueber eine CDP-Sitzung mit
`Accessibility.enable` und `Accessibility.getFullAXTree`.

Abnahmelauf 18 Schritte, alle bestanden.

---

## Paket 33 · R3-06, R3-07 und ein Fehler, den beide Berichte uebersehen haben

**Status** BEHOBEN UND ERNEUT GETESTET

### Die Abschnittsleiste lief nie mit — neu gefunden

Beim Nachgehen von R3-06 ist mir aufgefallen, dass `bewegung.ts` das
**falsche Element** rollt. `abschnittsleiste()` holte
`document.querySelector('.abschnitte')` und rief darauf `scrollTo` auf.
`.abschnitte` ist aber nur der klebende Rahmen mit
`overflow-x:visible` — gerollt wird `.abschnitte-band` darin.

Gemessen bei 390 px, drei Engines, ueber den ganzen Seitenlauf von `/hrt/`:

| scrollY | vorher |
|---|---|
| 4500 | „Das Modell" sichtbar, `scrollLeft 0` |
| 6000 | „Fünf Distanzen" sichtbar, `scrollLeft 0` |
| 7500 | **„Angebot finden" AUSSERHALB**, `scrollLeft 0` |

`scrollLeft` blieb durchgehend 0. Am Handy sah man also im letzten Drittel
der Seite nicht mehr, in welchem Abschnitt man ist — der Kommentar darueber
("schiebt ihn auf schmalen Bildschirmen ins Sichtfeld") beschrieb etwas,
das nie passierte.

Dazu kam eine zweite Falle: Die Zielposition kam aus `offsetLeft`. Dessen
Bezugskasten ist die klebende `.abschnitte`, das Band hat aber negative
Aussen- und gleich grosse Innenabstaende. Jetzt wird aus den Umrissen
gerechnet, dann stimmt es unabhaengig davon.

**Nachher, dieselbe Messung:** bei 7500 `scrollLeft 110`, „Angebot finden"
**sichtbar** — in allen drei Engines.

### R3-06 · Der Verlauf am Ende, Firefox-Haelfte

Der Befund zieht A-003 zu Recht herunter: Die Animation bewegt nichts
(`currentTime` konstant, Maske mit und ohne reduzierte Bewegung gleich), es
ist eine an die Scrollposition gebundene Zustandsaenderung. Was bleibt, ist
Firefox: dort verschwindet der Verlauf am Ende nie.

Selbst nachgemessen mit Firefox 155: `CSS.supports('animation-timeline',
'scroll(self inline)')` ist **false**, `animation-name` bleibt `none`, und
am rechten Anschlag (386 von 386) steht die Maske weiter auf
`calc(100% - 44px)`. Die Leiste sah immer aus, als ginge sie weiter.

**Behebung:** eine Klasse `band--ende`, die `bewegung.ts` setzt — aber nur,
wenn es die Zeitleiste nicht gibt. Wo sie da ist, laeuft nichts
zusaetzlich.

**Nachher:**

| Engine | Zeitleiste | Maske am Ende |
|---|---|---|
| Chromium | ja | `#000 100%, transparent 100%` |
| Firefox | **nein** | **`#000 100%, transparent 100%`** |
| WebKit | ja | `#000 100%, transparent 100%` |

Gegenprobe, dass die Klasse nicht haengenbleibt (Firefox): Anfang Verlauf
da · ganz rechts weg · Mitte wieder da · zurueck da.

### R3-07 · Tote Keyframes und leere Medienbloecke

`@keyframes ringeDreht` war nirgends zugewiesen — entfernt. Die vier leeren
Medienbloecke stimmen, die Zeilennummern des Berichts aber nicht mehr
(meine eigenen Aenderungen hatten sie verschoben); mit einem Skript
gefunden statt abgezaehlt:

| Datei | Block |
|---|---|
| `komponenten.css` | `@media (min-width:1025px) and (prefers-reduced-motion:no-preference)` |
| `komponenten.css` | `@media (prefers-reduced-motion:reduce)` |
| `hrt.css` | `@supports (grid-template-rows:subgrid) > @media (min-width:1001px)` |
| `hrt.css` | `@media (max-width:1000px)` |

Alle vier entfernt, samt der Kommentare, die Regeln beschrieben, die es
nicht mehr gibt. **Gegenprobe:** 0 leere Bloecke, und von 26 Keyframes im
Projekt sind jetzt 0 ohne Verwendung.

Abnahmelauf 18 Schritte, alle bestanden.

---

## Paket 34 · R3-08, R3-09, R3-10 — die Szene im Leerlauf, der Kontext, die Zeichnung

**Status** ZWEI BEHOBEN, EINER TEILS BEHOBEN MIT BEGRUENDUNG

### R3-08 · Leerlauf: der Befund stimmt, die Ursache nicht

Gemeldet waren 193 `requestAnimationFrame` in drei Sekunden bei null
Zeichenaufrufen, als Ursache `haus.ts:211-220`. Die Zahl stimmt, die
Ursache nicht: `zeichnen()` ist keine Dauerschleife, sondern ein einzelner
`requestAnimationFrame` mit Sperre (`angefordert`).

Ich habe `requestAnimationFrame` umhuellt und die Aufrufe nach Herkunft
gezaehlt, drei Sekunden bei stehendem Bild:

| Herkunft | Aufrufe |
|---|---|
| ScrollTrigger | 181 |
| gsap | 47 |
| **`zeichnen()`** | **0** |

Es ist der Taktgeber von GSAP. Drei Anlaeufe, jeder gemessen — Aufrufe
ausserhalb des Sichtbereichs und verschiedene Bilder ueber die
Scrollstrecke:

| Weg | rAF | Bilder |
|---|---|---|
| `disable()` am einzelnen Ausloeser | 240 (von 239) | 4 |
| `ScrollTrigger.disable()` + `ticker.sleep()` | **0** | **2** |
| `gsap.ticker.sleep()` | 192 | 4 |

Der zweite Weg nimmt alles — aber er kostet die Szene: ueber die
Scrollstrecke kamen nur noch zwei verschiedene Bilder statt vier, auch mit
`ScrollTrigger.refresh()` beim Wecken. Gegengeprueft, dass die vier Bilder
ohne meine Aenderung da sind (`82adbcb7dd88`, `27fe47a8946a`,
`f99768358dd6`, `aca99cc41b30`) — sie sind es.

**Entscheidung:** Die Scroll-Animation der Szene ist eine zugesagte
Gestaltung. Ein Leerlauf von 192 Aufrufen ohne jede Zeichenarbeit ist sie
nicht wert. Eingebaut ist der Taktgeber, der ein Fuenftel spart und nichts
kostet. Der Rest bleibt als bekannter Leerlauf stehen, mit der Rechnung im
Code.

### R3-09 · Der GL-Kontext wurde nicht freigegeben

| | vorher | nachher |
|---|---|---|
| `isContextLost()` nach `pagehide` | **false** | **true** |

`renderer.dispose()` entsorgt Geometrien und Materialien, gibt aber den
Kontext nicht frei. `forceContextLoss()` dahinter ist der vorgesehene Weg.

### R3-10 · Die Zeichnung kann jetzt, was die Szene kann

Mit laufender Szene hob das Zeigen auf einen Listeneintrag den Raum hervor;
in jedem Rueckfall — unter 900 px, reduzierte Bewegung, Sparmodus,
schwaches Geraet, kein WebGL2 — passierte nichts. Dabei trug die SVG je
Raum bereits `data-raum`, und `.hausschnitt-raum--aktiv` gab es im CSS
auch schon.

Jetzt verdrahtet die Komponente das in der Rueckfallebene selbst, ohne
Drei-D und ohne Bibliothek, und auch dann, wenn das Laden der Szene
scheitert. `pointerenter` gibt es am Handy nicht, `click` schon — beide
sind angemeldet, dazu `focusin` fuer die Tastatur.

**Nachher, neun Kombinationen:**

| | 800 px (Rueckfall) | 390 px (Rueckfall) | 1440 px (Szene) |
|---|---|---|---|
| Chromium | hervorgehoben | hervorgehoben | hervorgehoben |
| Firefox | hervorgehoben | hervorgehoben | hervorgehoben |
| WebKit | hervorgehoben | hervorgehoben | hervorgehoben |

Abnahmelauf 18 Schritte, alle bestanden.

---

## Paket 35 · Die vier offenen „TEILWEISE" aus der Nachpruefung

**Status** ALLE VIER ERLEDIGT — drei waren bereits behoben, einer jetzt

Die Nachpruefung liess vier Punkte als „TEILWEISE" stehen. Ich habe jeden
selbst nachgemessen, statt die Berichtslage zu uebernehmen. Drei waren
durch spaetere Pakete dieser Sitzung schon erledigt — der Bericht war an
der Stelle aelter als der Code.

### HRT, Layoutverschiebung bei 390 px — jetzt behoben

Der Filmknopf wechselte seine Beschriftung ueber `textContent` zwischen
„Film anhalten" und „Film abspielen". Die beiden sind verschieden breit,
und `margin: ... auto` zentriert ihn: gemessen sprang er von
`[131,124,127,44]` nach `[135,124,121,44]` — 6 px schmaler, 4 px nach
rechts. Das war die **einzige** Quelle der Verschiebung auf der Seite.

Jetzt stehen beide Beschriftungen im Markup, uebereinander in derselben
Rasterzelle. Der Knopf ist von Anfang an so breit wie die laengere;
umgeschaltet wird nur, welche man sieht. Kein Zahlenwert im CSS.

| | vorher | nachher (drei Laeufe) |
|---|---|---|
| CLS 390 px | 0,00006 | **0,00000 · 0,00000 · 0,00000** |
| CLS 1280 px | 0,0000 | 0,00000 · 0,00000 · 0,00000 |
| Knopf beim Umschalten | 127 px → 121 px | **127 px → 127 px → 127 px** |
| protokollierte Quellen | `BUTTON.film-halt` | **keine** |

Die verborgene Beschriftung traegt `visibility:hidden` und steht deshalb
nicht im Barrierebaum. Ueber CDP geprueft: der Knopf heisst „Film
anhalten", nach dem Klick „Film abspielen" — immer genau eines.

### I-007 · Kopieren mit Fehlerbehandlung — war schon behoben

Der `try` um `writeText` steht seit Paket 14 im Code. Gegengemessen, vier
Lagen der Zwischenablage × drei Engines:

| Lage | Beschriftung | Seitenfehler |
|---|---|---|
| wirft synchron | „bitte selbst kopieren" | **0** |
| lehnt ab (Zusage) | „bitte selbst kopieren" | 0 |
| fehlt ganz | „bitte selbst kopieren" | 0 |
| alles in Ordnung | „kopiert" | 0 |

12 von 12 Kombinationen richtig.

### I-014 · Die zwei Kopierknoepfe in den Rechtstexten — war schon behoben

Gemeldet war, dass sich ihre ±10-px-Flaechen ueberlappen und ein Tipp
knapp unter dem ersten die Telefonnummer kopiert. `.legal-doc
.kopieren::after{ top:0; bottom:0; }` nimmt die Dehnung dort heraus; jedem
Knopf gehoert genau seine eigene Flaeche.

| Engine | Ueberlappung | direkt unter dem ersten Knopf |
|---|---|---|
| Chromium | **keine** | 4 px Absatz, dann der zweite |
| Firefox | keine | 6 px Absatz |
| WebKit | keine | 3 px Absatz, dann der zweite |

Beide Knoepfe messen 28 px und halten damit die Schwelle von 24 px, die in
den Rechtstexten seit Runde 17 bewusst gilt (die Cookie-Tabelle hat ueber
sechzig Zeilen). Der Fehlgriff ist weg — und das war der eigentliche
Schaden, nicht die Groesse.

### I-010 · Weg zurueck nach oben — war schon behoben

Die Luecke zwischen Textlink (verschwand ab 1120 px) und schwebendem Knopf
(entsteht erst ueber dreifacher Fensterhoehe) ist geschlossen: Das Skript
setzt `hat-oben-knopf` am `<html>`, und erst diese Marke erlaubt dem
Stylesheet, den Link zu ersetzen. Ohne JavaScript entsteht sie nie.

Alle 29 Seiten, jeweils bis ans Seitenende gescrollt:

| Breite | Seiten ohne jeden Weg nach oben |
|---|---|
| 390 px | **0 von 29** |
| 1120 px | **0 von 29** |
| 1440 px | **0 von 29** |
| 2560 px | **0 von 29** |

Abnahmelauf 18 Schritte, alle bestanden.

---

## Paket 36 · Zwei gleichnamige Keyframes, und die drei fehlenden Blaetter

**Status** BEHOBEN UND ERNEUT GETESTET

### Der Namensgleichklang, der nur durch die Reihenfolge funktionierte

Beim Zusammenstellen des Bewegungsinventars fiel auf: `hrtGrundWeg` ist
**zweimal** definiert, mit verschiedenen Werten.

| Zeile | Umgebung | from | to |
|---|---|---|---|
| 176 | `@media (prefers-reduced-motion:no-preference)` | `translate:0 -50%` | `0 -26%` |
| 541 | `@media (max-width:900px)` | `translate:-50% -50%` | `-50% -28%` |

Zugewiesen wird der Name nur einmal, in der ersten Umgebung. Und
`@keyframes` gelten im ganzen Dokument, nicht in der Medienabfrage, in der
sie stehen.

Nachgemessen, was wirklich herauskommt:

| Breite | `left` | `translate` | Kasten |
|---|---|---|---|
| 390 px | 195 px (`left:50%`) | `-50% -50%` | x=8, b=374 |
| 1440 px | 673,5 px (`right`) | `0 -49,76%` | x=674, b=776 |

**Es stimmt** — weil Keyframes in einer nicht zutreffenden Medienabfrage
nicht gelten und die schmale Fassung unter 900 px spaeter im Dokument
steht, also gewinnt. Das ist korrektes CSS, kein Zufall im Browser.

Es ist aber ein Zufall im Quelltext: Wer die beiden Bloecke vertauscht,
verschiebt das Bild am Handy um die halbe eigene Breite, und nichts warnt
davor — kein Linter, kein Build, kein Test. Die schmale Fassung heisst
jetzt `hrtGrundWegSchmal` und wird eigens zugewiesen.

**Gegenprobe, drei Engines:**

| | 390 px | 1440 px |
|---|---|---|
| Chromium | `hrtGrundWegSchmal`, `-50% -50%`, x=8 b=374 | `hrtGrundWeg`, `0 -49,76%`, x=674 b=776 |
| Firefox | `none` (keine Scroll-Zeitleiste), `-50% -50%`, x=8 b=374 | `none`, `0 -50%`, x=674 b=776 |
| WebKit | `hrtGrundWegSchmal`, `-50% -50%`, x=8 b=374 | `hrtGrundWeg`, `0 -49,76%`, x=674 b=776 |

Geometrie identisch zu vorher. Und die Animation laeuft weiter:

| | scrollY 0 | 300 | 700 | 1100 |
|---|---|---|---|---|
| 390 px | 0,80 / −50 % | 0,78 / −49,4 % | 0,31 / −36,7 % | 0,00 / −28 % |
| 1440 px | 0,99 / −49,8 % | 0,56 / −39,3 % | 0,00 / −26 % | 0,00 / −26 % |

Chromium und WebKit auf die zweite Nachkommastelle gleich.

### Ein Fehlalarm, den ich mir selbst gestellt habe

Auf dem Weg dorthin meldete mein `grep` eine Deklaration
`font-display:'Bricolage Grotesque', 'Archivo', …` — als Wert fuer
`font-display` waere das ungueltig. Es ist aber die Eigenschaft
`--font-display` fuer die Anzeigeschrift; mein Muster hatte die beiden
Bindestriche verschluckt. Kein Fehler im Projekt.

### Die drei fehlenden Blaetter aus Runde 19

`MOTION-STORYBOARDS.md`, `TESTMATRIX.md` und `FAKTEN-FREIGABEN.md` fehlten
noch. Alle drei sind aus Messdaten geschrieben, nicht aus Absichten:

- **Bewegungsinventar:** 27 Keyframes, 27 zugewiesen, 0 ohne Verwendung;
  13 davon haengen an einer Scroll-Zeitleiste, keine einzige an einem
  eigenen Scroll-Zuhoerer mit Rechnung.
- **Reduzierte Bewegung gegengeprueft:** sieben Routen × drei Engines,
  jede ganz durchgescrollt. Chromium 1 Element mit Animationsnamen,
  Firefox 0, WebKit 1 — **laufend in allen dreien: 0**.
- **Faktenstand:** 82 Preise belegt, 4 geduldete Widersprueche, alle vier
  zur selben Frage (ueber 20 oder ueber 25 Jahre Berufserfahrung) — sie
  steht jetzt als Frage an Nils im Blatt.

Abnahmelauf 19 Schritte, alle bestanden.

---

## Paket 37 · C-018 und C-012 — und zwei eigene Fehlzaehlungen

**Status** BEHOBEN, in kleinerem Umfang als gemeldet

### C-018 · Tote Sprite-Symbole: 4, nicht 10

Gemeldet waren 10 ungenutzte Symbole. Meine erste Zaehlung sagte sogar 11
— und war **falsch**: Sie suchte nach `#name`, aber die sechs `h-*`-Glyphen
werden auf `/hrt/` als Eigenschaft uebergeben, nicht als Verweis
geschrieben, und `i-search` steht in `404.astro`. Nach der Suche ohne
Raute bleiben vier:

| Symbol | gesucht in `src/`, `public/`, `dist/` |
|---|---|
| `i-calendar` | nirgends |
| `i-check` | nirgends |
| `i-info` | nirgends |
| `i-users` | nirgends |

Wichtig fuer die Einordnung: **Ausgeliefert wurden sie nie.**
`Sprite.astro` nimmt je Seite nur die wirklich angeforderten auf — gemessen
20 von damals 25 ueber alle Seiten. Es sind also keine Bytes, sondern tote
Zeilen, die benutzt aussehen. Entfernt.

**Gegenprobe:** `dist/index.html` nach dem Entfernen **byteidentisch** mit
vorher. 21 Symbole bleiben, 20 davon werden auf mindestens einer Seite
ausgeliefert, das 21. (`i-search`) auf `404.html`.

### C-012 · Drei unnoetige `!important`: eines, nicht drei

Gemeldet waren drei unnoetige. Statt sie zu zaehlen, habe ich alle vier
fraglichen probeweise entfernt, neu gebaut und die errechneten Werte bei
390, 768 und 1440 px verglichen:

| Stelle | mit `!important` | ohne | Urteil |
|---|---|---|---|
| `.hrt-kompass-kopf` margin | `0 0 16px 0` | **`16px 0 16px 0`** | noetig |
| `.hrt-ergebnis` margin | `24px 0 0 0` | **`0 0 24px 0`** | noetig |
| `.altersleiter-einheit` left | `auto` / `655,5px` / `1036,28px` | **gleich** | **ueberfluessig** |
| `.altersleiter-einheit::before` content | `none` ueberall | **`""` ab 768 px** | noetig |

Ohne das Ausrufezeichen bekaeme `.hrt-kompass-kopf` 16 px Abstand nach
oben dazu, `.hrt-ergebnis` verschoebe seinen Abstand von oben nach unten,
und der 1×7-px-Strich an der Altersleiter kaeme ab 768 px wieder. Drei
bleiben also stehen, mit der Messung als Begruendung im Code. Entfernt
wurde das eine, das wirklich nichts tat.

Im Projekt stehen jetzt 10 `!important`, jedes mit Grund: sieben in
Ruhe-, Druck- und Rueckfallregeln, drei die oben belegten.

**Was ich daraus mitnehme:** Beide Befunde waren echt, beide Zahlen zu
hoch — und meine eigene erste Zahl war noch hoeher. Zaehlen ist keine
Messung.

Abnahmelauf 19 Schritte, alle bestanden.

---

## Runde 20 · Typografie als System

### Paket 38 · Eine Skala statt vierundzwanzig

**Befund.** Das Projekt hatte 24 handgeschriebene Überschriftengrade
nebeneinander, jeder mit eigenem `clamp`. Zwanzig davon enden am
Schreibtisch zwischen 32 und 48 px. Darum sah jede Überschrift aus wie
jede andere, und keine Seite hatte eine Rangfolge. Dazu: Beide
Schriftfamilien sind variabel — Bricolage 200–800, Archivo 100–900,
beide liegen lokal — und benutzt wurden zwei Werte, 400 und 700.

**Ursachen dafür, dass die Token wirkungslos waren.** Drei Stück:

1. Der Seitenkopf führte eine zweite Skala (eigener `clamp` bis 60 px).
2. `hilfen.css` setzte unter 760 px `font-size:max(1rem,1em)` auf jeden
   Absatz. Gemeint als Untergrenze, wirkte es beim Vorspann als
   Obergrenze und zog ihn von 20 auf 17 px zurück.
3. Ein gemeinsamer Deckel von 62 % galt für Schlagzeile und Vorspann.
   Der Schlagzeile blieben 665 px; „Selbstverteidigung" braucht bei
   88 px aber 756 px — sie wurde getrennt, obwohl rechts 400 px frei
   waren.

**Behoben.** Fünf Display-Stufen im Verhältnis 1,36, eine Gewichtsleiter
mit optischem Ausgleich (große Grade 600, kleine 680), eine eigene Stufe
für den Vorspann. 34 Regeln in vier Dateien daran gebunden.

| | Handy vorher → nachher | Schreibtisch vorher → nachher |
|---|---|---|
| h1 | 36 → 42 px | 60 → **88 px** |
| Vorspann | 17 → 20 px | 18,8 → 25 px |
| h2 | 28,2 → 27 px | 34,4 → **44 px** |
| h3 | 18,6 → 19 px | 21,6 → 24 px |

Abstände am Schreibtisch jetzt 2,0 / 1,83 / 1,30 statt 1,7 / 1,6 / 1,15.

### Paket 39 · Die beiden Türen der Startseite

Unter dem Startbild entscheidet sich, ob jemand als Amt oder als Familie
weiterliest. Die Überschriften dafür standen auf 20,8 px (Handy) und
28,8 px (Schreibtisch), der erklärende Satz mit 14,9 px sogar kleiner als
Fließtext. Jetzt d3-Stufe und Fließtextgröße.

Dabei zwei Dinge gefunden, die man sieht, aber nicht benennt:

- Die Listen beider Spalten begannen 30 px versetzt, weil die Kupferzeile
  rechts zweizeilig läuft. Subgrid richtet die vier Zeilen aus → 0 px.
- Dabei trat der nächste Fehler zutage: Der `gap` von bis zu 64 px galt
  vorher nur zwischen den Spalten, weil es nur eine Zeile gab. Mit vier
  Zeilen kam er dreimal senkrecht dazu — 192 px Loch. Zeilenabstand auf 0.
- Die `1fr`-Zeile zog die kürzere Liste auseinander (rechts 5 Einträge,
  links 6): rechte Reihen 9 px höher. Mit `align-content:start` beidseitig
  46–47 px.

### Paket 40 · Anführungszeichen

40 öffnende „, 45 korrekt deutsche schließende ", vier englische ” in der
Datenschutzerklärung, zwei gerade in der Cookie-Richtlinie. Behoben.

**Beinahe das Gegenteil getan.** Der erste Zähler warf U+201C und U+201D
zusammen und meldete 49 „englische" Anführungszeichen. U+201C ist aber
das richtige deutsche Schlusszeichen. Nach Codepoints getrennt blieben
vier echte Fehler.

### Nicht behoben, bewusst

**Senkrechter Rhythmus.** Gemessener Weißraum zwischen Abschnitten:

| Seite | Handy | Schreibtisch |
|---|---|---|
| `/hrt/` | gleichmäßig 72 px (2,43× Überschrift) | gleichmäßig 158 px (3,06×) |
| `/defence/` | 40–124 px, Mittel 61 (2,03×) | 72–191 px, Mittel 109 (1,82×) |

Zwei verschiedene Rhythmen, und einer davon uneinheitlich. Welcher
richtig ist, lässt sich nicht aus der Zahl ableiten — 158 px wirken
großzügig, 72 px dichter, beides ist vertretbar. Eine Vereinheitlichung
über 30 Seiten braucht Sichtprüfung je Seite und gehört in eine eigene
Runde.

**Das Startbild am Handy.** Es ist rund 130 px hoch und trägt „Wachstum²"
plus eine Zeile — der schwächste erste Eindruck der ganzen Seite am
Telefon. Der Aufbau des Startbilds ist durch Kundenentscheidung
geschützt („Hero hat mir gefallen genau wie die Animationen"), deshalb
unverändert. Eine Änderung braucht Nils' Freigabe.

**Die 88 Vorzeilen.** Im Schnitt drei pro Seite, alle kupfern. Kupfer
bedeutet dadurch vier Dinge gleichzeitig: Vorzeile, Link, Glyphe,
Kennzeile. Entfärben würde die Rangfolge schärfen, aber auch 88 Farbtupfer
entfernen und die Seite leiser machen. Das ist eine Geschmacksfrage, keine
Messung — deshalb unverändert gelassen.
