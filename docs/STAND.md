# Stand der Vorschauseite

Stand: 17.12.2026 · Zweig `claude/relaxed-euler-00lcsx` · Runde 16 abgeschlossen, Fixrunde zur unabhaengigen Pruefung gelaufen · PR #1 offen · Cloudflare baut aus diesem Zweig.

---

## 0 · Ausgangslage Runde 16

### Was aus Runde 15 fertig ist

| Paket | Stand |
|---|---|
| P0 Aufraeumen | erledigt (`e71f417`) |
| P1 Startseite | erledigt (`f2167a0`) — Kopfbereich auf Connors Anweisung unveraendert |
| P2 `/raeume/` | erledigt (`1301948`) |
| P3 Ferienprogramm | erledigt (`3b3e43e`) |
| P4 Shop | erledigt (`1655510`) |
| P7 `/ueber-uns/` | weitgehend erledigt, Abgleich mit der Liste steht aus |
| P5 HRT nachschaerfen | **offen** |
| P6 Hausstandard-Seiten | **offen** |
| P8 `/akademie/`, `/probetraining/`, Formularziel | **offen** |
| P9 Navigation, Fuss, Sitemap, strukturierte Daten | **offen** |
| P10 Technische Schulden (`style-src`, ungenutztes CSS) | **offen** |
| P11 Abschluss | **offen** |

Die offenen Pakete aus Runde 15 gehen in Runde 16 ein, soweit der
Masterprompt Runde 16 nichts anderes regelt:

* **P5 HRT** wird von Runde 16 P4 abgeloest und dabei deutlich weiter
  gefuehrt (Kompass, Distanz-Szene, Vergleichstabelle).
* **P6 Hausstandard-Seiten** wird von Runde 16 P7 abgeloest.
* **P8** bleibt offen: `/akademie/` und `/probetraining/` gibt es noch
  nicht. Darum zeigen alle Probetraining-Knoepfe nach Regel B4 auf
  `/kontakt/?thema=probetraining`. Das Formularziel steht weiter in
  `data/kontakt.json`; fehlt es, bleibt die mailto-Weiche.
* **P9** faellt weitgehend in Runde 16 B und C (Kopfzeile, Raster,
  Komponenten); Sitemap und strukturierte Daten uebernimmt Astro.
* **P10** wird vom Astro-Umbau erledigt: Astro buendelt die Stile, und
  `build.inlineStylesheets: 'never'` haelt `style-src` sauber.

### Wo gearbeitet wird

PR #1 (`claude/relaxed-euler-00lcsx` gegen `main`) ist offen. Nach
Regel 2 des Masterprompts Runde 16 wird darum **auf diesem Zweig
weitergearbeitet**, kein zweiter Pull Request.

* Tag `vor-runde-16` zeigt auf `1655510`, den Stand vor dem Umbau.
* Zweig `runde-16-astro` liegt **nur lokal** als Sicherung auf demselben
  Commit und wird nicht gepusht.

### Dieses Dokument

Der Masterprompt spricht von `STAND.md`. Die Datei liegt im Repo unter
`docs/STAND.md` und bleibt dort, damit die Verweise aus CHANGELOG.md
und OFFEN.md weiter stimmen.

Dieses Dokument ist die Bestandsaufnahme vor der naechsten Umbaurunde.
Es sagt, was steht, wie es gestaltet ist, wie es technisch gebaut ist
und was fehlt. Es ersetzt nicht OFFEN.md (dort stehen die Punkte, die
Nils oder Connor liefern muessen) und nicht CHANGELOG.md (dort steht,
was wann geaendert wurde).

---

## 0a · Runde 16, Paket A – Umbau auf Astro

Die Seite wird nicht mehr aus handgeschriebenen HTML-Dateien in `public/`
ausgeliefert, sondern von **Astro** gebaut. Am Aussehen aendert Paket A
nichts; es verschiebt nur, wo die Dateien liegen und wer die Seitenhuelle
zusammensetzt.

### Was wo liegt

| Pfad | Inhalt |
|---|---|
| `src/pages/**/index.astro` | je eine Datei pro bisheriger URL, Rumpf unveraendert aus dem alten `<main>` |
| `src/layouts/Grundlayout.astro` | Kopfangaben, Sprunglink, Sprite, Kopfzeile, mobiles Menue, Seitenfuss, Skripte |
| `src/components/Sprite.astro` | blendet je Seite nur die bisher dort genutzten SVG-Symbole ein |
| `src/components/sprite-symbole.js` | alle 25 Symbole, aus den alten HTML-Dateien erzeugt |
| `src/data/*.json` | die gepflegten Daten, aus `data/` hierher verschoben |
| `src/data/sitemap-rang.js` | `lastmod`, `changefreq` und `priority` der bisherigen Sitemap |
| `public/` | nur noch Schriften, Bilder, CSS, JS, `_headers`, `_redirects`, `robots.txt`, Favicons |
| `dist/` | das Ergebnis des Builds, wird ausgeliefert (nicht im Git) |

Die Python-Werkzeuge lesen die Daten jetzt aus `src/data/`. Die alten
Seitengeneratoren (`start-bauen.py`, `raeume-bauen.py`, `hrt-bauen.py`,
`shop-bauen.py`, `ferien-bauen.py`, `ueber-uns-bauen.py`,
`teaser-bauen.py`, `geruest.py`, `kontakt-einsetzen.py`) schreiben noch in
`public/**/index.html` und sind damit **ausser Betrieb**: Der Inhalt steht
seit Paket A in `src/pages/`. Sie bleiben als Nachschlagewerk liegen,
bis die betroffenen Seiten in den Paketen P1 bis P7 ohnehin neu gebaut
werden; wer sie heute aufruft, legt nur eine verwaiste Datei in `public/`
ab. `werkzeuge/astro-umstellen.py` ist das Skript, das den Umbau gemacht
hat; es nimmt als Argument ein Verzeichnis mit den alten HTML-Dateien
(zum Beispiel einen Auszug aus dem Tag `vor-runde-16`).

### Einstellungen

`astro.config.mjs`: `output: 'static'`, `trailingSlash: 'always'`,
`build.format: 'directory'`, `compressHTML: true`,
`build.inlineStylesheets: 'never'` (damit die CSP mit
`style-src 'self' 'unsafe-inline'` nicht weiter aufgeweicht werden muss;
im Build steht kein einziges `<style>`-Element), `build.assets: 'gebaut'`,
`devToolbar.enabled: false`. Alle Skripte stehen als `is:inline` mit
`src`-Verweis im HTML, also gilt weiter `script-src 'self'`.

**Sitemap:** `@astrojs/sitemap` legt `sitemap-index.xml` und
`sitemap-0.xml` an, nicht `sitemap.xml`. `robots.txt` und die bei Google
eingereichte Adresse nennen aber `/sitemap.xml`. Deshalb liefert
`public/_redirects` diesen Pfad mit Status 200 aus dem Index aus
(Regel 6). Die 29 Eintraege stimmen in Adresse, `lastmod`, `changefreq`
und `priority` mit der bisherigen Sitemap ueberein; `/404.html` bleibt
wie bisher draussen.

### Cloudflare Pages

Stand 17.12.2026, von Connor im Cloudflare-Dashboard gesetzt:

* **Build-Befehl:** `npm run build`
* **Ausgabeverzeichnis:** `dist` (vorher `public`)
* **NODE_VERSION = 22**, gesetzt fuer Production *und* Preview, damit
  Vorschauen anderer Zweige genauso bauen
* **Production-Branch:** `claude/relaxed-euler-00lcsx` — **nicht** `main`

Der Production-Branch ist der entscheidende Punkt:
`wachstum-h2-vorschau.pages.dev` wird aus dem Arbeitszweig gebaut, nicht
aus `main`. Ein Merge von PR #1 nach `main` schaltet darum nichts live.
Live geht die Seite mit einem **Push auf `claude/relaxed-euler-00lcsx`**.

Bis zum 17.12.2026 lieferte Cloudflare `public/` ohne Build aus. Deshalb
zeigte die Vorschau trotz aller gepushten Arbeit weiter den alten,
flachen HTML-Stand. Von hier aus wurden die Cloudflare-Einstellungen
nicht angefasst (Masterprompt Runde 16, Abschnitt 1).

### Nachweis, dass sich nichts veraendert hat

| Pruefung | Ergebnis |
|---|---|
| `npm run build` | gruen, 30 Seiten |
| HTML Zeichen fuer Zeichen (nach Vereinheitlichung von Leerraum, selbstschliessenden Tags und Kommentaren) | 27 von 30 Seiten deckungsgleich, 3 mit den unten genannten gewollten Abweichungen |
| `werkzeuge/seo-erfassen.py --vergleich` (Titel, Beschreibung, Canonical, OG, h1, h2, JSON-LD-Typen, Link- und Bildzahl) | 1 Abweichung, die gewollte Korrektur im Seitenfuss |
| `werkzeuge/pixel-vergleich.py` 390 px und 1280 px, 30 Seiten | 60 von 60 unter 0,5 % abweichenden Pixeln; nur `/zahlungsweisen/` weicht ueberhaupt ab (0,22 % bzw. 0,33 %), wegen der drei nachgetragenen Links im Fuss |
| Konsolenfehler beim Fotografieren aller 30 Seiten | keine |

### Gewollte Abweichungen

1. **`/zahlungsweisen/`** hatte im Seitenfuss drei Links weniger als alle
   anderen Seiten (`/widerruf/`, `/versand__lieferung/`,
   `/zahlungsweisen/`). Der Fuss kommt jetzt aus dem Grundlayout und ist
   ueberall gleich. Dadurch steigt die Linkzahl dieser Seite von 65 auf 68.
2. **`/404.html`** fehlte am Knopf „Kostenloses Probetraining" das
   Merkmal `data-track="cta_header_probetraining"`. Auch der Kopf kommt
   jetzt aus dem Grundlayout, also ist es dort vorhanden.

Beides sind Fehler der alten Dateien, keine Gestaltungsaenderungen.

### Was Paket A bewusst nicht aufgeraeumt hat

Die alten Seiten binden `bausteine.css` und `bewegung.css` **nicht
einheitlich** ein: mal steht `bausteine.css` vor `bewegung.css`, mal
dahinter, auf `/kontakt/` und den Rechtsseiten fehlt `bausteine.css` ganz,
und das Seiten-CSS steht mal davor, mal dahinter. Ebenso steht auf
`/hrt/` das Seitenskript zwischen den Grundskripten, und zwoelf Seiten
tragen ihre Strukturdaten am Ende des Rumpfes statt im Kopf. Das
Grundlayout bekommt deshalb die **vollstaendige Liste** der Stylesheets
und Skripte je Seite und gibt sie in genau dieser Reihenfolge aus, damit
sich die Kaskade nicht verschiebt. Aufgeraeumt wird das in Paket B, wenn
die Stylesheets ohnehin zu `src/styles/global.css` zusammengefasst werden.

### Eine Falle, die beim Vergleich aufgefallen ist

`compressHTML: true` faltet auch das geschuetzte Leerzeichen (U+00A0) wie
normalen Leerraum weg. Auf `/agb/` stehen rund fuenfzig davon als
`<p><span>&nbsp;</span></p>` zwischen den Abschnitten; ohne sie war die
Seite 619 px kuerzer. `werkzeuge/astro-umstellen.py` schreibt das Zeichen
deshalb als Entitaet `&nbsp;`, dann bleibt es stehen. Wer kuenftig Text
mit geschuetzten Leerzeichen einfuegt, schreibt sie ebenfalls als
Entitaet.

---

## 0b · Runde 16, Paket B – Raster, Typografie, Bewegung, Kopfzeile

### Alle Stile in einer Datei

Die zehn Stylesheets aus `public/css/` liegen jetzt unter `src/styles/`
und werden von `global.css` in einer festen Reihenfolge eingebunden:

```
@layer reset, tokens, basis, komponenten, seiten, hilfen;
```

Damit entscheidet die **Schicht**, nicht die Reihenfolge der
`<link>`-Zeilen. Vorher band jede Seite ihre Stylesheets anders ein —
mal `bausteine.css` vor `bewegung.css`, mal dahinter, auf `/kontakt/`
und den Rechtsseiten gar nicht. Es war nie sicher, welche Regel gewinnt.

| Schicht | Inhalt |
|---|---|
| `reset` | `src/styles/reset.css` |
| `tokens` | `src/styles/tokens.css` — Farben, Abstaende, Schrift, Bewegung |
| `basis` | `src/styles/basis.css` — Elemente ohne Klasse, Typo-Leiter, `.wrap` |
| `komponenten` | `komponenten.css` (frueher styles + bausteine + bewegung), `raster.css` |
| `seiten` | `seiten/home.css`, `ueber-uns`, `raeume`, `hrt`, `ferien`, `shop`, `legal` |
| `hilfen` | `hilfen.css` — gilt ueberall und gewinnt immer |

Die Ausgabe ist eine Datei unter `/gebaut/` mit Hash im Namen;
`public/_headers` gibt ihr ein Jahr Cache. `public/css/` enthaelt nur
noch `fonts.css`, weil die Schrift-Vorladungen darauf zeigen.
`werkzeuge/css-zusammenfassen.py` ist die Umzugshilfe und lief einmal;
gepflegt wird ab jetzt `src/styles/`.

### B1 · Raster

* Inhaltsbreite `--max: 1200px`, Seitenrand `--rand: clamp(20px, 5vw, 64px)`
  — eine Kante auf allen Seiten. Behebt den eingerueckten Shop-Kopf.
* `.raster` mit 12, 6 oder 4 Spalten. Gemessen wird die Breite des
  **Feldes** (`.feld`, `container-type: inline-size`), nicht die des
  Bildschirms. Damit steht eine Komponente in einer schmalen Spalte
  nicht mehr dreispaltig da wie die HRT-Module bei 500 px.
* `.raster-erbt` reicht die Spalten per `subgrid` an die naechste Ebene
  weiter — dafuer sind die Zeilen in Paket C gebaut.
* Nach einer Knopfreihe folgen mindestens 48 px.

### B2 · Typografie

Manrope bleibt. Neu ist eine Leiter in `tokens.css`: `--h1`, `--h2`,
`--h3`, `--text` (1.0625rem statt 15,5 px), `--zeile-text` 1.6,
`--zeile-eng` 1.1. Sie liegt in der Schicht `basis` und ist eine
Vorgabe — Komponenten und Seiten ueberschreiben sie weiterhin, das
Startbild der Startseite bleibt deshalb unberuehrt.

Dazu: `hyphens: auto` fuer Fliesstext und ab `h3`, `text-wrap: balance`
fuer h1 und h2, `text-wrap: pretty` fuer Absaetze, Tabellenziffern fuer
Preise, Zeiten und Kennzahlen.

Lange Woerter bekommen beim Bauen feste Trennstellen. Die Liste steht in
`src/data/trennungen.json`, die Integration in
`src/integrationen/trennungen.js` setzt sie nach dem Bauen ein — nur in
Text zwischen den Tags, nie in Attributen, `<title>`, `<script>` oder
`<style>`. „Schleswig-Holstein" bekommt ein `<wbr>` statt eines weichen
Trennstrichs, damit beim Umbruch kein zweiter Bindestrich erscheint.

### B3 · Bewegung

Eine Datei steuert alles: `src/scripts/bewegung.ts`.

* Der Ausgangszustand im CSS ist **sichtbar**. Erst das Skript markiert
  Elemente, die beim Laden unterhalb des Fensters stehen, mit
  `data-aus`. Ohne JavaScript, bei reduzierter Bewegung, bei
  `saveData`, nach einem Ankersprung und beim Ausdrucken steht alles
  sofort da.
* 320 ms, hoechstens 12 px Weg, Kurve `cubic-bezier(.2,.7,.2,1)`,
  Staffel ueber hoechstens vier Elemente zu je 60 ms. Start bei 10 % im
  Bild. Nur `opacity` und `transform`.
* Ein Ankersprung beendet jede Einblendung oberhalb und im Ziel sofort.
* Im Hintergrund-Tab wird nicht beobachtet.
* `@view-transition { navigation: auto; }`, ohne Router.

Entfallen sind: `scroll-behavior: smooth` (Verbot 3.13), die
Zaehlanimation der Kennzahlen auf `/defence/` (die Zahlen stehen jetzt
einfach da — vorher fehlten sie ohne JavaScript ganz), das Aufziehen der
Bilder mit Saettigungswechsel, der Schlagschatten beim Zeigen auf
Karten (Verbot 3.7) und die Wort-fuer-Wort-Animation der Unterzeile im
Startbild. Die Unterzeile erscheint jetzt als ganze Zeile in 400 ms.
Zeigen und Fokussieren dauern hoechstens 180 ms und bewegen sich
hoechstens 2 px.

### B4 · Kopfzeile und „Zurueck nach oben"

Der Knopf „Kostenloses Probetraining" bricht nie um (`white-space: nowrap`).
Wird es eng, ruecken erst die Navigationspunkte zusammen (ab 1440 px),
dann faellt „Kontakt" weg und der Knopf heisst nur noch „Probetraining"
(ab 1360 px; vorgelesen wird weiter „Kostenloses Probetraining
vereinbaren"), ab 1100 px uebernimmt das Menue.

Alle Probetraining-Links zeigen auf `/kontakt/?thema=probetraining`.
Das Formular waehlt daraus den Betreff vor; es gibt noch keine Seite
`/probetraining/`. Sobald es sie gibt, wird hier umgestellt.

„Zurueck nach oben" ist 40 x 40 px, sitzt 16 px vom Rand, erscheint erst
nach zwei Bildschirmhoehen und verschwindet wieder, sobald der
Seitenfuss im Bild ist.

Er schwebt aber nur dort, wo neben der Inhaltsspalte Platz fuer ihn ist.
40 px Knopf plus 16 px Abstand brauchen 56 px freien Rand; den gibt es
ab 1120 px Fensterbreite, weil `--rand` dort 5vw = 56 px erreicht.
Darunter — also auf Handy und Tablet — gaebe es keinen freien Rand: ein
schwebender Knopf liegt da zwangslaeufig irgendwann ueber dem Text, und
genau das war Befund 2.1 („liegt ueber Text und Links"). Dort gibt es
ihn deshalb nicht. Stattdessen steht im Seitenfuss der Textlink „Nach
oben" (`.foot-oben`, Ziel `#oben` am Seitenkopf). Der liegt ueber gar
nichts und ist mit dem Daumen zu treffen.

Das ist die eine bewusste Abweichung vom Masterprompt: dort steht „16 px
Abstand am Handy" **und** „verdeckt nie Text". Beides gleichzeitig geht
bei 390 px nicht, weil ein fest stehender Knopf keinen eigenen Streifen
im Fenster bekommen kann. „Verdeckt nie Text" hat Vorrang, weil es der
gemeldete Fehler war. Steht in `OFFEN.md`.

### Nacharbeit: keine Inline-Stile mehr

Die Layoutpruefung hat zwei echte Fehler gefunden, beide behoben:

| Befund | Ursache | Behoben durch |
|---|---|---|
| /shop/ scrollt bei 375 und 390 px waagerecht (94–100 px) | Die Vergleichstabelle hat `min-width: 520px`. Ihr Rahmen scrollt zwar (`overflow-x: auto`), der Browser rechnet die Tabellenbreite trotzdem in die Scrollflaeche der ganzen Seite ein. | `contain: paint` am Rahmen |
| /shop/ steht 4 px ueber | Der wischbare Streifen der Starterpakete zog sich mit `margin-right: -24px` an den Fensterrand, der Seitenrand ist seit B1 aber 20 px. | `margin-right: calc(var(--rand) * -1)` |

Dabei fiel auf, dass `html-validate` 87 Inline-Stile aus Runde 15
anmahnt, sobald man die Regel `no-inline-style` einschaltet — in
`werkzeuge/htmlvalidate.json` war sie seit Runde 15 abgeschaltet, und
deshalb standen die Laeufe der Pakete A und B auf „0 Fehler". Ein `style`-Attribut gewinnt gegen jede Regel, auch gegen die
neuen Schichten — damit war nie zu sehen, woher ein Abstand kommt. Alle
95 sind weg:

| Was | Anzahl | Jetzt |
|---|---|---|
| `width:.7em;height:.7em` an den Chevrons im Brotkrumenpfad | 24 | stand schon seit Runde 15 wortgleich in `komponenten.css`, Attribut ersatzlos entfernt |
| Abstaende `margin-top: var(--sN)` und Verwandte | 64 | Hilfsklassen `.abstand-3/4/5/6`, `.sec-grau`, `.zwei-spalten`, `.verborgen` usw. in der Schicht `hilfen` |
| Lage der fuenf Schmetterlinge (`--x`, `--y`, `--dauer` …) | 15 | `data-falter="1"` bis `"5"`, Werte in `komponenten.css` |
| Umfang der fuenf HRT-Ringe (`--umfang`) | 5 | `data-ring="0"` bis `"4"`, Werte in `seiten/hrt.css` |

Die Regel ist jetzt eingeschaltet. Gegengeprueft: an allen 34 Stellen
mit `.abstand-*` steht derselbe Abstand in Pixeln wie vorher,
`html-validate` meldet mit der strengeren Einstellung ueber alle 30
Seiten 0 Fehler, im Build kommt kein `style`-Attribut mehr vor.

## 0c · Runde 16, Paket C – eigene Bausteine statt Kacheln

Sieben Bausteine in `src/components/grafik/`. Jeder ersetzt ein Muster,
an dem man eine Vorlage erkennt. Alle erzeugen ihr SVG beim Bauen, alle
funktionieren ohne JavaScript, keiner laedt etwas nach.

| Baustein | Ersetzt | Wo er hinkommt |
|---|---|---|
| `Glyphe` | die Zeichen ✓ ✗ → » • im Text | ueberall, wo ein Haken oder Pfeil gebraucht wird; mehr als fuenf Zeichen gibt es nicht |
| `Chronik` | das Vier-Kasten-Raster „seit 2001 / ueber 20 Jahre / 2023 / Schleswig-Holstein" | Startseite, Ueber uns |
| `Kennzeile` | die Vier-Kasten-Raster auf Raeume, Ferienprogramm, Shop | dieselben Seiten |
| `Index` | Kartenraster mit drei und mehr gleichen Karten | Startseite, Raeume, HRT, Ferienprogramm, Shop, Ueber uns |
| `Bereiche` | die 2x2-Karten „Wofuer Wachstum² steht" | Startseite |
| `Preisleiste` | die lange Preisliste | Raeume, HRT |
| `Abschnittsnavigation` | die am Handy abgeschnittene Leiste | HRT, Shop |

**Die Zeitlinie zeichnet sich beim Scrollen**, aber nicht mit
`stroke-dashoffset`, wie im Masterprompt vorgeschlagen. Eine SVG-Linie
muss ueber die volle Breite gestreckt werden, und dann rechnet der
Browser das Strichmuster in Bildschirmpixeln statt in den Einheiten der
Zeichnung: aus der Linie wird eine Reihe von Strichen. Jetzt zieht jeder
Punkt einen Haarstrich zum naechsten und dieser waechst per
`transform: scaleX()` — erlaubt nach B3, und die Linie endet genau am
letzten Ring statt irgendwo darunter.

**Container-Abfragen gelten nur fuer Kinder.** Ein Element kann sich
nicht nach seiner eigenen Breite richten. `Kennzeile` und `Preisleiste`
haben deshalb eine Huelle, die die Abfrage traegt.

**Kurzschreibweise bei Animationen vermeiden.** `animation: name linear
both` zusammen mit `animation-timeline` faltet der Minifizierer zu einer
Zeile, die der Browser nicht mehr versteht — die Bewegung faellt dann
stillschweigend aus. Alle scroll-gebundenen Animationen stehen deshalb
als Einzeleigenschaften.

### `src/data/fakten.json` – eine Quelle fuer strittige Zahlen

Masterprompt 2.8. Zahlen, die auf mehr als einer Seite vorkommen, stehen
jetzt an einer Stelle: die Punkte der Zeitlinie, die drei Kennzeilen und
zwoelf Einzelwerte. Zu jedem strittigen Wert steht dort, wie die
verworfene Fassung lautet (`widerspruch`) und welche Frage in `OFFEN.md`
dazugehoert.

`werkzeuge/fakten-pruefen.py` sucht diese verworfenen Fassungen auf den
gebauten Seiten. Was Nils selbst geschrieben hat und noch bei ihm liegt,
steht unter `_geduldet` und faellt nur als Hinweis auf; jede neue Stelle
ist ein Fehler. Heute: 5 geduldet, 3 offen — und diese drei sind die
Vier-Kasten-Raster, die P1 und P2 ohnehin ersetzen.

### Der Text-Waechter kennt jetzt die Verbote aus Abschnitt 3

Dazugekommen: Zeichen als Grafik, dekorative Nummerierung 01/02/03,
Zaehlanimationen, Bildplatzhalter, Kachelraster (`<dl>` mit drei und
mehr `<dt>`), Plaketten, fremde Schriften (Inter, Poppins, Montserrat,
Roboto, Open Sans), Unschaerfe, Schatten am Text, Verlauf im Text,
Schatten unter Flaechen, Schlagschatten, Parallax und weiches Scrollen.
Haekchenlisten sind ab vier Punkten zu lang, bisher ab sechs.

Ein Schatten mit drei Laengen ist ein Schatten; `0 0 0 4px` ist ein
Rahmen und bleibt erlaubt. Menues, die ueber der Seite schweben, duerfen
sich absetzen — gemeint ist der Schatten unter einer Karte.

**In den Stilen ist seitdem nichts mehr zu finden.** Entfernt: das
Milchglas unter Kopfzeile und HRT-Ankerleiste (deckend statt
`backdrop-filter`, das spart auf dem Handy bei jedem Scrollschritt
Rechenzeit), drei Schatten unter HRT-Karten, das Zeichen › im
Brotkrumenpfad von drei Seiten.

**Im Markup stehen noch 35 Befunde.** Das ist die Arbeitsliste fuer P1
bis P7: lange Haekchenlisten (aktuelle-kurse, nextlevel, defence), die
Nummern 01–06 und die Plakette „Empfohlen zum Einstieg" auf HRT, die
Haken ✓ in der Shop-Vergleichstabelle, zwei Bildplatzhalter, sechs
Kachelraster.

### Neue Pruefwerkzeuge

| Werkzeug | Was es prueft |
|---|---|
| `werkzeuge/bewegung-pruefen.cjs` | Ankersprung auf jede Kennung, schnelles Scrollen hin und zurueck, reduzierte Bewegung, Seite ohne JavaScript |
| `werkzeuge/layout-pruefen.cjs` | waagerechtes Scrollen, abgeschnittene Woerter, Probetraining-Knopf einzeilig, Text unter „Zurueck nach oben" |

---

## 0d · Runde 16, P1 und P2 – Startseite und Ueber uns

Die ersten beiden Seiten, die die Bausteine aus Paket C wirklich
benutzen. Das Startbild selbst ist unberuehrt geblieben.

### Startseite

| Vorher | Jetzt |
|---|---|
| vier umrandete Kaesten „2023 / seit 2001 / ueber 20 Jahre / 5 Bereiche" | `Chronik`: drei Punkte auf einer Linie, 2023 in Kupfer hervorgehoben |
| drei Verweiszeilen in der alten Index-Fassung, bei denen sich Beschreibung und Preis ueberlappten (Befund 2.1) | `Index` mit fester rechter Spalte, Preis aus `fakten.json` |
| vier gleich grosse Markenkarten mit Rahmen, eine wirkte abgeschaltet | `Bereiche`: Zeilen mit Haarlinie, Logo links, Text und Verweis rechts |
| Baum-Illustration in einem grauen Kasten, Schmetterlinge in Dauerschleife aus dem Bild heraus | Baum frei auf dem Seitengrund, die fuenf Falter steigen scroll-gebunden genau einmal 24 px auf |

Der graue Kasten war ein `<rect>` mit Verlaufsfuellung im SVG; er ist
samt Verlaufsdefinition weg. Der Dunst dahinter ist von 75 % auf 34 %
zurueckgenommen, damit er ohne Kasten nicht als grauer Fleck wirkt.

Die Zeigerverschiebung der drei Ebenen (`--px`, `--py`) ist entfallen:
Zeigereffekte stehen auf der Verbotsliste (3.13). Das Skript dazu gab es
seit Runde 15 ohnehin nicht mehr, nur noch die Regeln.

### Ueber uns

| Vorher | Jetzt |
|---|---|
| 2x2-Kastenraster rechts neben dem Haltungstext, darin die Widersprueche „ueber 20 Jahre" und „5 Bereiche" | `Chronik` ueber die volle Breite, darunter der Text in einer Lesespalte von 65 Zeichen |
| Qualifikationen als Punktlisten bei jeder Person | bis sechs Eintraege ein Satz (Nils, Barbara), darueber eine aufklappbare Liste (Henrik, 10) |
| Kim Schulz und Michele Morell als Akten mit leerer Bildspalte | kompakte `Index`-Zeilen unter „Ausserdem im Trainerteam" |
| Netzwerk als dreispaltige Liste mit acht Eintraegen | ein Satz |
| drei Stimmen zweispaltig, die laengste gestaucht | drei Stimmen untereinander, die laengste gross |

### Ein Fehler, der dabei auffiel

Die neue `Index`-Fassung und die alte aus Runde 15 benutzen denselben
Klassennamen `index-zeile` – in der alten traegt ihn das `<a>`, in der
neuen das `<li>`. Die alte Regel legt damit auch das `<li>` als
dreispaltiges Raster an, und das ganze neue Feld landete in der ersten
Spalte. Ergebnis war genau die Ueberlappung von Beschreibung und Preis,
die Befund 2.1 beschreibt. In `grafik.css` setzt jetzt eine Regel das
`<li>` zurueck. Sie faellt weg, sobald in P7 die letzten alten
Index-Listen umgebaut sind.

Die rechte Spalte ist dabei von `minmax(18ch, 2fr)` auf
`minmax(22ch, 3fr)` gewachsen und darf umbrechen; „Kursraum ab 39 € je
60 Minuten" passte sonst nicht hinein.

### Gemessen nach P1/P2

| Pruefung | Ergebnis |
|---|---|
| `npm run build` | gruen, 30 Seiten |
| html-validate | 0 Fehler |
| `layout-pruefen.cjs` (29 Seiten x 6 Breiten) | 0 Befunde |
| `bewegung-pruefen.cjs` | 0 Befunde |
| `fakten-pruefen.py` | keine neuen Widersprueche, 5 geduldet (Fliesstext, Antwort auf F-1 steht aus) |
| `text-waechter.py` | 33 Befunde, keiner mehr auf `/` oder `/ueber-uns/` – alle auf Seiten, die P4 bis P7 noch anfassen |

---

## 0e · Runde 16, P4 – die HRT-Seite

Die Seite mit den meisten Vorlagen-Mustern. Vier neue Bausteine sind
dafuer entstanden, alle in `src/components/grafik/`.

### Neue Bausteine

| Baustein | Was er zeigt |
|---|---|
| `Eskalation` | die drei Saetze „Ein Gespraech wird lauter / Jemand kommt zu nah / Und keiner weiss, wer eingreift" als Szene: die Saetze treten nacheinander ein, eine gesichtslose Strichfigur rueckt naeher, die Linie dazwischen wird kurz und kupfern |
| `HrtKompass` | die sechs Module als Ring aus sechs Boegen, in der Mitte die Vitruv-Figur als Linie; beim Scrollen fuellt sich der Bogen des Moduls, das gerade gelesen wird |
| `Distanzringe` | die fuenf Selbstschutz-Distanzen; das Gegenueber kommt von aussen herein, durchquert die Ringe und geht wieder hinaus – der Grundsatz des Moduls als Bewegung |
| `Zeitbalken` | der Ablauf eines Vertiefungsmoduls: oben ein Balken, dessen Abschnitte so breit sind, wie sie dauern (15/40/90/20/15), darunter dieselben Abschnitte als Liste |

### Was ersetzt wurde

| Vorher | Jetzt |
|---|---|
| sechs Modulkarten mit Symbol im Kasten, Nummer 01–06 und blassem Hintergrundsymbol | `HrtKompass` |
| „Arbeitsschutz" und „Sicherheit" als Kaesten mit farbigem Strich oben | zweispaltiger Text, h3 mit Haarlinie darueber |
| „Fuer wen ist HRT?" als Raster mit fuenf Feldern und einer Luecke | fuenf `Index`-Zeilen |
| „Verstehen / Ausprobieren / Uebertragen" mit Nummernkreisen | ein Satz mit drei fetten Woertern |
| drei Preiskarten mit Haekchenlisten und dem Banner „Empfohlen zum Einstieg" | eine Vergleichstabelle mit den Zeilen Fuer wen, Ort, Umfang, Gruppengroesse, Preis, naechster Schritt |
| „Weg 1/2/3" als Pille mit Ziffer | Dachzeile „Weg 1 · Fuer Ihr Team · online" |
| Eckdaten als Kastenraster (6 / 1 / 590 €, 225 € / 125 € / 12) | `Kennzeile` |
| sechs Videos als Kartenraster mit Symbolen | `Index` mit Dauer rechts, Nummer als Dachzeile „Modul 1" |
| Preiskasten im Tagesseminar | `Preisleiste` im Kasten, Pausen in der Zeitleiste jetzt als Luecke statt als hohler Punkt |
| sechs Vertiefungskarten mit Nummer und Punktlisten | sechs `<details>` |
| „So laufen die drei Stunden" als Liste mit Minutenangaben | `Zeitbalken` |
| Dozentenblock mit grauer Flaeche „Portraetfoto folgt" | Text ueber die volle Breite (Frage F-7 bleibt offen) |
| Ankerleiste, am Handy abgeschnitten | `Abschnittsnavigation` aus Paket C |
| Kreis-Hintergrund im Kopf bei 7 bis 25 Prozent Deckkraft | durchgehend 1 px in Kupfer bei 25 Prozent, wie der Masterprompt es verlangt |

Der Dialog „Vertiefungsmodul" ist weggefallen: seine Knoepfe sassen in
den Modulkarten, und der Abschnitt Vertiefungsmodule sagt dasselbe
ausfuehrlicher. Die Dauerdrehung der Teilstriche im Kopfbereich ist
ebenfalls weg – Bewegung ohne Zweck.

### Zwei Fehler, die dabei auffielen

**`.on-dark` gab es nicht.** Die Bausteine aus Paket C brachten Regeln
fuer dunkle Flaechen unter dem Namen `.on-dark` mit. Das Projekt heisst
die Klasse `auf-dunkel`, die HRT-Seite `hrt-dunkel`. Achtzehn Regeln
liefen damit ins Leere, und auf dem Petrol waren die Haarlinien
unsichtbar. Beide Namen stehen jetzt in den Selektoren.

**Die Abschnittsnavigation hatte kein `z-index`.** Ein dunkler
Abschnitt macht einen eigenen Stapelzusammenhang auf und schrieb seinen
Text mitten durch die klebende Leiste.

### Gemessen nach P4

| Pruefung | Ergebnis |
|---|---|
| `npm run build` | gruen, 30 Seiten |
| html-validate | 0 Fehler |
| `layout-pruefen.cjs` | 0 Befunde |
| `bewegung-pruefen.cjs` | 0 Befunde |
| `links-pruefen.py` | 0 Befunde |
| `fakten-pruefen.py` | keine neuen Widersprueche, 4 geduldet |
| `text-waechter.py` | 26 Befunde, keiner mehr auf `/hrt/` |

---

## 0f · Runde 16, P3 – Raeume mit Gebaeudemodell

Die alte Seite beantwortete die Frage nicht, die jeder Mieter zuerst
stellt: **wo im Haus liegt dieser Raum?** Sie stand nirgends. Das ist
jetzt der starke Moment der Seite.

### Das Haus

Drei Bausteine arbeiten zusammen, alle aus denselben Zahlen in
`src/data/raeume.json` (Felder `etage`, `flaeche_m2`, `lage`):

| Baustein | Was er tut |
|---|---|
| `HausSchnitt.astro` | zeichnet das Haus beim Bauen als isometrisches SVG: drei Geschossplatten uebereinander, die Raeume als Koerper darauf, Etagenschild links. Nichts wird im Browser gerechnet. |
| `Haus.astro` | die Huelle: links die Buehne mit der Zeichnung, rechts die Raumliste. Ein kurzes Stueck Code prueft WebGL2, Speicher, Datensparmodus und reduzierte Bewegung und laedt die Szene erst nach dem ersten Bildaufbau nach. |
| `src/scripts/haus.ts` | die Echtzeitszene: Three.js, alle Koerper sind Quader aus denselben Zahlen, ein Licht, flache Schattierung, Kanten als Haarlinie. |

Die Szene haengt an einer einzigen Zeitleiste von 0 bis 1, genau wie im
Masterprompt beschrieben: 0,00–0,25 Drehung um 15 Grad · 0,25–0,55 die
Etagen fahren auseinander · 0,55–0,85 jeder Raum leuchtet einmal in
Kupfer, und sein Eintrag in der Liste leuchtet mit · 0,85–1,00 das Haus
setzt sich zusammen. Rueckwaerts laeuft es genauso.

**Die Zeichnung ist nicht die Notloesung, sondern der Normalfall.** Sie
steht im HTML, bevor irgendetwas geladen ist, und sie bleibt stehen,
wenn JavaScript aus ist, WebGL2 fehlt, das Geraet wenig Speicher hat,
der Datensparmodus an ist oder jemand reduzierte Bewegung eingestellt
hat. Geprueft: in allen diesen Faellen wird nicht ein Byte Three.js
geladen.

Am Handy klebt nichts. Dort steht das Haus offen als Bild ueber der
Liste, und der erste Tipp auf einen Eintrag hebt den Raum 400 ms lang
hervor, bevor die Seite zum Eintrag springt.

### Was ersetzt wurde

| Vorher | Jetzt |
|---|---|
| Vier-Kasten-Raster im Kopf (66 m² / 6 Raeume / Fussbodenheizung / Parkplaetze), ohne Abstand unter den Knoepfen | `Kennzeile` mit 48 px Abstand |
| rechte Kopfhaelfte auf Desktop leer | das Haus als Standbild, der grosse Kursraum darin hervorgehoben |
| drei Merkmale als umrandete Plaketten | ein Satz: „66 m² im Erdgeschoss, mit Fussbodenheizung." |
| Preise des grossen Raums als Liste untereinander | `Preisleiste` |
| drei gleich hohe Fotos untereinander | Bildreihe: auf Desktop eines gross und zwei klein, am Handy wischbar mit `scroll-snap`, Bildhoehe hoechstens 60 % des Bildschirms |
| Raumliste in der alten Fassung aus Runde 15 | `Index` mit der Etage als Dachzeile und allen Preisen in der rechten Spalte |
| „Drei Schritte" als Felder mit Nummern | eine Zeile „Anfragen — Besichtigen — Loslegen", darunter je ein Satz an einer Haarlinie |

Das Anfrageformular ist unveraendert geblieben, einschliesslich der
Vorwahl: ein Klick auf eine Raumzeile waehlt den Raum im Formular vor.
Dafuer kennt `Index` jetzt `vorwahl` und `vorwahlFeld`.

### Vier Dinge, die beim Bauen schiefgingen

**Die Leinwand lief am Handy aus ihrem Rahmen.** Die Buehne stand dort
auf `position:static`, also hat sich die absolut gesetzte Leinwand am
Fenster ausgerichtet statt an der Buehne – 390 statt 350 px breit, das
Bild verzerrt. Jetzt `position:relative`.

**Die Etagen verdeckten einander.** In dieser Ansicht schiebt sich eine
Platte beim Steigen um das 1,1-Fache ihrer Hoehe nach rechts oben. War
der Abstand kleiner als die Grundflaeche breit ist, lag jeder Raum im
Schatten der Platte darueber – man sah nur den vordersten. Der Abstand
ist jetzt so gross, dass die obere Platte im Bild ganz von der unteren
heruntergerutscht ist, und das Haus waechst nach oben und unten
zugleich, damit es dabei in der Mitte stehen bleibt.

**Fokus in der Liste hob nichts hervor.** Ein Fokuswechsel scrollt, und
jeder Scrollschritt gab die Hervorhebung sofort an die Zeitleiste
zurueck. Solange jemand mit Maus oder Tastatur in der Liste ist, fuehrt
jetzt die Liste.

**Jedes Glyphenzeichen stand auf einer eigenen Zeile.** `basis.css`
stellt jedes `svg` auf `display:block`; im Brotkrumenpfad brach die
Zeile deshalb vor und nach dem Pfeil um – „Start", Pfeil und „Raeume
mieten" untereinander, auf allen Seiten mit Brotkrumen. `.glyphe` ist
jetzt `inline-block`.

### Groesse der Szene

| Datei | roh | gepackt |
|---|---|---|
| three.module | 742 KB | 184 KB |
| gsap | 70 KB | 27 KB |
| ScrollTrigger | 43 KB | 17 KB |
| haus.js | 5 KB | 2 KB |
| **Szene zusammen** | **860 KB** | **230 KB** |

Die Grenze aus dem Masterprompt sind 400 KB gepackt. Vor dem ersten
Scrollen laedt davon nichts: die Seite selbst kommt mit 2,4 KB
eigenem JavaScript aus.

### Gemessen nach P3

| Pruefung | Ergebnis |
|---|---|
| `npm run build` | gruen, 30 Seiten |
| html-validate | 0 Fehler |
| `layout-pruefen.cjs` (29 Seiten x 6 Breiten) | 0 Befunde |
| `bewegung-pruefen.cjs` | 0 Befunde |
| `links-pruefen.py` | 0 Befunde |
| `fakten-pruefen.py` | keine neuen Widersprueche, 4 geduldet |
| `text-waechter.py` | 25 Befunde, keiner mehr auf `/raeume/` |
| Szene bei 1280 und 390 px | laedt, laeuft, keine Konsolenfehler |
| reduzierte Bewegung, JavaScript aus | Zeichnung steht, Szene wird nicht geladen |

Der Text-Waechter kennt jetzt auch `Preisleiste` als erlaubten Ersatz;
vier Preise nebeneinander sind kein Kastenraster, sondern Haarlinien.

---

## 0g · Runde 16, P5 und P6 – Ferienprogramm und Shop

Stand 16.12.2026. Beide Seiten liegen in getrennten Commits.

### P5 · Ferienprogramm: Ferientermine als Jahresband

Neuer Baustein `src/components/grafik/Jahresband.astro`. Er zeichnet zur
Bauzeit ein SVG ueber zwoelf Monate, beginnend mit dem laufenden Monat.
Die Ferienzeiten aus `src/data/ferien.json` werden als gefuellte
Abschnitte in Kupfer eingetragen, das Datum steht daneben. Eine duenne
Marke zeigt den heutigen Tag; sie wird beim Bauen berechnet, nicht im
Browser.

| Breite | Form |
| --- | --- |
| ab 700 px | waagerechtes Band, Monatsnamen darunter |
| unter 700 px | senkrechtes Band, Monatsnamen links |

Beide SVG tragen `aria-hidden`. Darunter steht dieselbe Angabe noch
einmal als Liste mit Name, Zeitraum und Stand – das ist die Fassung, die
Vorleseprogramme, der Ausdruck und ein Browser ohne CSS zeigen.

Die Abschnitte wachsen einmal von links (bzw. von oben) ein, 400 ms,
gestaffelt. Das laeuft ueber `animation-timeline: view()` und nur, wenn
`html.bewegt` gesetzt ist – also nicht bei reduzierter Bewegung und
nicht ohne JavaScript.

Weiter ersetzt auf der Seite:

| vorher | jetzt |
| --- | --- |
| Vier umrandete Kaesten unter der Ueberschrift | `Kennzeile` (Haarlinien, keine Rahmen) |
| Rechte Kopfhaelfte leer | Foto „Ringen und Raufen“ in Graustufen, 4:5, ab 900 px |
| „Wann die Ferien liegen“ als zwei Listeneintraege | Jahresband |
| Angebote als Karten | aufklappbare Liste im `Index`-Stil mit Filter |
| „Was erwartet dein Kind?“ als Aufzaehlung | drei grosse Saetze neben dem Foto |

### P6 · Shop: Ringe statt Haken, Zeilen statt Platzhalter

| vorher | jetzt |
| --- | --- |
| Kopftext bei rund 285 px eingerueckt | 104 px, gleich wie `/raeume/` und `/ferienprogramm/` |
| Vier umrandete Kaesten | `Kennzeile` |
| Vergleichstabelle mit ✓ und – | gefuellter Ring = enthalten, leerer Ring = nicht enthalten, beides mit unsichtbarem Text |
| Drei Paketkarten unter der Tabelle | ein Knopf „Paket anfragen“ |
| Zwei Karten „Produktfoto folgt“ | `Index`-Liste „Weitere Artikel“ mit Preis |
| „Angekuendigt“ im gestrichelten Kasten | Haarlinie und Ueberschrift, darunter eine zweispaltige Liste |
| Versandkosten im Fliesstext | zweispaltige Liste, alle Zahlen aus `fakten.json` |

Der Hinweis „nur persoenlich im Training, kein Versand“ steht jetzt an
den beiden Artikeln, die das betrifft, statt nur im Fliesstext.

Die Einrueckung des Kopftextes kam aus `komponenten.css`: `.hero-sub
.hero-inner` hatte `max-width:760px`, womit der mittig stehende
`.wrap`-Kasten selbst schmaler wurde. Jetzt begrenzt die Regel nur noch
die Kinder, der Kasten behaelt `var(--max)`.

### Gemessen nach P5 und P6

| Pruefung | Ergebnis |
| --- | --- |
| `npm run build` | gruen, 30 Seiten |
| html-validate ueber alle Seiten | 0 Fehler |
| `layout-pruefen.cjs` (29 Seiten x 6 Breiten) | 0 Befunde |
| `bewegung-pruefen.cjs` | 0 Befunde |
| `links-pruefen.py` | 30 Seiten, 0 Befunde |
| `fakten-pruefen.py` | 95 Werte belegt, 4 geduldete Widersprueche (Fragen in `OFFEN.md`) |
| `text-waechter.py` | 8 Befunde, alle auf `/aktuelle-kurse/`, `/defence/`, `/nextlevel/` – das ist P7 |
| `Produktfoto folgt` / `Portraetfoto folgt` im Build | 0 Treffer |

Der Text-Waechter meldete die neuen Definitionslisten zuerst als
Kastenraster. Die Regel greift jetzt nur noch, wenn in der Liste
tatsaechlich `<div>`-Kaesten stehen.

---

## 0h · Runde 16, P7 – die uebrigen Seiten

Stand 16.12.2026. Der Masterprompt nennt in P7 dreizehn Seiten. Zwei
davon, `/probetraining/` und `/akademie/`, gibt es im Projekt nicht —
der Knopf „Probetraining“ in der Kopfzeile fuehrt auf `/kontakt/`.
Dafuer kam `/wh2-selfness-b2b/` dazu, das in der Liste fehlt. Die
Aenderungen liegen fast alle in den gemeinsamen Bausteinen und gelten
deshalb fuer alle 30 Seiten, nicht nur fuer die genannten.

### Was ersetzt wurde

| Muster | Verbot | jetzt |
| --- | --- | --- |
| Haken-Symbol vor jedem Listenpunkt (90 Stueck) | 3, 9 | Zeilen mit Haarlinie, ohne Zeichen |
| Info-Symbol vor der Hinweiszeile (7 Stueck) | 2 | Hinweis als Fliesstext unter einer Haarlinie |
| Drei gleich gebaute Themenkarten nebeneinander | 1, 10 | Zeilen: links der Name, rechts die Erklaerung |
| „Auf einen Blick“ im umrandeten Kasten | 1 | dieselbe Liste ohne Kasten |
| Kupferner Seitenstrich am Zitat (`.referenz`, `.quote-card`, Rechtstexte) | 6 | Haarlinie darueber, das Zitat traegt die Schrift |
| Orte als Plaketten | 4 | ruhige Aufzaehlung |
| Karten heben sich beim Zeigen an | — | nur noch die Produktkarten im Shop, die wirklich Karten sind |

### Vier Fehler, die dabei auffielen

1. **`.hinweis` zerriss Saetze.** Die Regel war `display:flex`. Jedes
   `<strong>` im Satz wurde dadurch zu einer eigenen Spalte: auf
   `/sozialkompetenz/` stand „5 Mo-dule“ senkrecht untereinander. Eine
   Hinweiszeile ist Fliesstext und wieder `display:block`.
2. **Der Videoblock auf `/gewaltpraevention/` stand ausserhalb des
   Rasters.** Er hing direkt unter `<main>`, ohne `<section>` und ohne
   `.wrap`, und lief deshalb bis an den Fensterrand. Jetzt steht er auf
   demselben Raster wie der Rest; die Ueberschrift ist ein `h2`, kein
   `h3` unter einer fremden `h2`.
3. **Nach einem Ankersprung blendeten Listenzeilen noch einmal
   herein.** `sofortFertig()` schaltete den Uebergang am Behaelter ab,
   der Uebergang laeuft aber an dessen Kindern (`.staffel > *`). Jetzt
   werden beide stillgelegt. Die Bewegungspruefung hatte das auf
   `/defence/`, `/nextlevel/` und `/selfness/` gemeldet.
4. **Der Alternativtext des Teamberatungsfotos sagte nichts ueber das
   Bild.** Er lautete „Team-Coaching bei Wachstum²“, zu sehen sind
   Tierfiguren einer systemischen Aufstellung. Jetzt steht das da.

### Brotkrumen und Pfeile

Vier Seiten hatten schon die neue Brotkrume, 24 noch die alte: ein
`<div>` ohne `nav`, ohne Kennzeichnung der aktuellen Seite, mit dem
Chevron aus der Symbolbibliothek. Alle 30 Seiten tragen jetzt dieselbe:

```html
<nav class="breadcrumb" aria-label="Sie sind hier">
  <a href="/">Start</a> <Glyphe art="pfeil" klasse="brot-pfeil" />
  <span aria-current="page">…</span>
</nav>
```

Ebenso die Pfeile in den Knoepfen: 36 Vorkommen des Sprite-Pfeils sind
jetzt `Glyphe art="pfeil"`. Damit kommen alle Haken und Pfeile aus
`Glyphe.astro`, wie Verbot 3 es verlangt.

### Sprite ausgemistet

Jede Seite lud bis zu 14 Symbole, von denen sie oft nur sieben
benutzte. Die Listen stehen jetzt auf dem, was die gebaute Seite
wirklich aufruft, plus die zwei, die erst das Skript einsetzt
(`i-chevron` fuers Menue, `i-close`). Zusammen 130 Eintraege weniger.
`i-check` kommt in keiner Seite mehr vor.

### Gemessen nach P7

| Pruefung | Ergebnis |
| --- | --- |
| `npm run build` | gruen, 30 Seiten |
| html-validate ueber alle Seiten | 0 Fehler |
| `layout-pruefen.cjs` (29 Seiten x 6 Breiten) | 0 Befunde |
| `bewegung-pruefen.cjs` | 0 Befunde (vorher 4, siehe Fehler 3) |
| `links-pruefen.py` | 30 Seiten, 0 Befunde |
| `fakten-pruefen.py` | 95 Werte belegt, 4 geduldete Widersprueche |
| `text-waechter.py` | **0 Befunde** — zum ersten Mal in Runde 16 |
| kein Symbol fehlt nach dem Ausmisten | 0 Seiten mit fehlendem Symbol |

Zwei neue Fragen stehen in `OFFEN.md`: F-11 (das Foto bei „Muay Thai
fuer Frauen“ zeigt etwas anderes als der Text sagt) und F-12 (Herkunft
des Teamberatungsfotos).

---

## 0i · Runde 16, Abschnitt 8 – die Pruefung vor der Abgabe

Stand 16.12.2026, gemessen gegen `dist/` und `werkzeuge/mess-server.py`
auf Port 8097. Der Messserver packt Textantworten so, wie Cloudflare
Pages es tut; ohne ihn faellt Lighthouse um rund zehn Punkte zu
niedrig aus.

### 8.1 Bildschirmfotos

`node werkzeuge/bilder-runde16.cjs` legt jede der 29 Seiten bei 375,
390, 768, 1024, 1280 und 1440 px unter `pruefung/runde16/<seite>/<breite>/`
ab — 213 Bilder. Seiten ueber 12 000 px Hoehe werden geschnitten
(`seite-1.jpg`, `seite-2.jpg`), weil Chromium kein groesseres Bild
erzeugen kann. Vor jeder Aufnahme laeuft die Seite einmal durch, damit
die nachgeladenen Fotos da sind und keine leeren Rahmen stehen bleiben.
`pruefung/` steht in `.gitignore`.

### 8.2 Bewegung

| Test | Ergebnis |
| --- | --- |
| Ankersprung auf jede Kennung, 29 Seiten | nichts halb durchsichtig |
| schnelles Scrollen hin und zurueck | nichts bleibt stehen |
| reduzierte Bewegung | Inhalt steht, keine Szene wird geladen |
| ohne JavaScript | Inhalt vollstaendig, Zeichnungen sichtbar |
| Szenen vorwaerts und rueckwaerts, 390 und 1440 px | 80 Bilder in `pruefung/runde16-szenen/`, keine Konsolenfehler |

Die Bildfolge zeigt fuer das Gebaeudemodell: zusammen, auseinander,
Raum fuer Raum hervorgehoben, wieder zusammen — und rueckwaerts
dasselbe in umgekehrter Reihenfolge.

### 8.3 Layout

`node werkzeuge/layout-pruefen.cjs` prueft 29 Seiten bei sechs Breiten:
waagerechtes Scrollen, abgeschnittene Woerter, Text unter dem Knopf
„Nach oben“, Knoepfe ueber zwei Zeilen. **0 Befunde.** Der Knopf
„Kostenloses Probetraining“ ist bei 1280 und 1440 px 44 px hoch, also
einzeilig.

### 8.4 Leistung

Lighthouse mobil (`node werkzeuge/lighthouse-runde16.cjs`):

| Seite | Leistung | Barrierefreiheit | Praxis | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Startseite | **100** | 100 | 100 | 100 | 1,73 s | 0,000 | 0 ms |
| Raeume | **97** | 100 | 100 | 100 | 1,05 s | 0,000 | 201 ms |
| HRT | **100** | 100 | 100 | 100 | 1,20 s | 0,007 | 0 ms |

Die 97 auf `/raeume/` kommen von der Three.js-Szene; sie laedt nach dem
ersten Bild und kostet 201 ms Blockierzeit.

JavaScript-Haushalt (`node werkzeuge/js-budget.cjs`):

| | gemessen | Grenze |
| --- | --- | --- |
| groesste Seite ohne Szene (`/ferienprogramm/`) | **9 KB** | 150 KB |
| Szene auf `/raeume/` (three, gsap, ScrollTrigger, haus) | **228 KB** | 400 KB |

Alle uebrigen Seiten laden 6 bis 8 KB JavaScript.

Antwortzeiten (`node werkzeuge/bedienung-pruefen.cjs`), gemessen ueber
die Event-Timing-API:

| Handlung | Antwort |
| --- | --- |
| Menue oeffnen (390 px) | 32 ms |
| Raum in der Liste waehlen | 32 ms |
| Modul aufklappen | 16 ms |
| Ferienangebot aufklappen | 24 ms |
| Ferienfilter umschalten | 16 ms |
| Video starten | 24 ms |

Alle unter der Grenze von 200 ms.

### 8.5 Barrierefreiheit

`node werkzeuge/axe-pruefen.cjs` laesst axe-core auf jeder Seite bei
390 und 1280 px laufen, mit den Regelsaetzen wcag2a, wcag2aa, wcag21a,
wcag21aa und best-practice: **58 Laeufe, keine Verstoesse.** Der
Kontrast steckt darin (Regel `color-contrast`, Mindestwert 4,5:1).

Klickflaechen: **alle mindestens 44 x 44 px.** Gemessen wird nicht der
Kasten des Elements, sondern die Flaeche, die der Finger wirklich
trifft. Viele Knoepfe vergroessern sie mit einem `::after`, ein
Ankreuzfeld wird ueber sein `<label>` getroffen — der erste, naive
Pruefer meldete deshalb 87 angebliche Fehler, von denen genau einer
echt war: der Knopf „Nach oben“ war 40 x 40 px und ist jetzt 44 x 44.

Tastatur: jede der sechs Bedienhandlungen laesst sich anspringen, der
Fokus ist sichtbar, und Enter oder Leertaste loesen dasselbe aus wie
der Klick.

### 8.6 Netzwerk

`node werkzeuge/netz-pruefen.cjs` protokolliert jede Anfrage jeder
Seite, einmal durchgescrollt: **keine fremden Server, keine
Konsolenfehler.** Kein Google Fonts, kein CDN, keine Zaehlpixel. Das
YouTube-Video auf `/gewaltpraevention/` laedt erst nach dem Klick, und
dann ueber youtube-nocookie.com.

### 8.7 Waechter

| Pruefung | Ergebnis |
| --- | --- |
| html-validate, 30 Seiten | **0 Fehler** |
| `text-waechter.py` (13 Verbote aus Abschnitt 3) | **0 Befunde** |
| `links-pruefen.py` | 30 Seiten, 0 Befunde |
| `fakten-pruefen.py` | 95 Werte belegt, 4 geduldete Widersprueche — die Fragen F-1 bis F-5 in `OFFEN.md` |

### Alles auf einmal pruefen

```
nohup python3 werkzeuge/mess-server.py dist 8097 &
npm run build
npx html-validate --config werkzeuge/htmlvalidate.json "dist/**/*.html"
python3 werkzeuge/text-waechter.py
python3 werkzeuge/links-pruefen.py
python3 werkzeuge/fakten-pruefen.py
node werkzeuge/layout-pruefen.cjs 8097
node werkzeuge/bewegung-pruefen.cjs 8097
node werkzeuge/netz-pruefen.cjs 8097
node werkzeuge/axe-pruefen.cjs 8097
node werkzeuge/bedienung-pruefen.cjs 8097
node werkzeuge/js-budget.cjs 8097
node werkzeuge/lighthouse-runde16.cjs 8097
node werkzeuge/bilder-runde16.cjs 8097
node werkzeuge/szene-bildfolge.cjs 8097
```

axe-core und Lighthouse gehoeren nicht zum Projekt. Sie liegen in einem
eigenen Ordner ausserhalb und werden mit
`npm install lighthouse axe-core` dort installiert; die Pfade stehen in
den beiden Skripten und lassen sich ueber `AXE_PFAD` und `LH_PFAD`
setzen. Die Seite selbst hat dadurch keine neue Abhaengigkeit.

---

## 0j · Runde 16, Abschnitt 8.8 – die unabhaengige Pruefung und die Nacharbeit

Ein Unter-Agent, der die Seite **nur ueber Bildschirmfotos** kannte, hat
sie in drei Rollen durchgesehen: Nils Hadenfeld selbst, eine Mutter auf
der Suche nach einem Ferienangebot, eine Teamleiterin im Jobcenter.
Auftrag: die zehn groessten Huerden vor einer Anfrage, nach Wirkung
sortiert, kein Lob.

### Was daraufhin geaendert wurde

| Befund | Aenderung |
|---|---|
| Das HRT-Zitat war eine gekuerzte Fassung ohne Person. Eine Behoerde kauft nicht auf ein anonymes Lob hin. | Wortgetreuer Auszug mit Zuschreibung: Carola Herzberg, Hauptamtliche Gleichstellungsbeauftragte, Amt Mittelholstein (`src/pages/hrt/index.astro`, `src/styles/seiten/hrt.css`). |
| Der Hinweis unter den drei Formularen las sich wie eine Entwicklernotiz („Es wird kein Formulardienst eingeschaltet"). | Besuchertext: was der Knopf tut, und zwei Wege, falls nichts aufgeht — Mailadresse und Telefonnummer als Links (`raeume`, `ferienprogramm`, `kontakt`). |
| `wh2-defence` stand klein geschrieben als Rolle im Team. | `Wh2-defence`, wie die Marke sonst geschrieben wird (`src/data/team.json`, `src/pages/ueber-uns/index.astro`). |
| „Bereits geschult: Ordnungsamt Rendsburg · Jobcenter Flensburg" — der staerkste Beleg fuer eine Behoerde stand klein und blass unter dem Zitat. | Zweigeteilt: die Dachzeile bleibt leise (.78rem, 60 %), die beiden Namen tragen (1,05rem, 600, volle Helligkeit). Kein Kasten, nur Typografie. Klassen `.geschult-wort` / `.geschult-namen` in `komponenten.css`, auf Start- und Ueber-uns-Seite. |

### Was bewusst stehen blieb

* `WH2-Coach`, `Wh² Akademie`, `Wh² Defence System` und die `WH²`-Namen
  der Shop-Artikel sind **Produktnamen von Nils**, keine Schreibfehler.
* Die beiden `WH2` im Startbild bleiben — das Startbild ist nach Ansage
  eingefroren.
* Sechs der neun `WH2` stehen im **IBAF-Zitat** und sind daher nicht
  anzutasten.

### Was als Frage an Nils ging

In `OFFEN.md` als **F-13 bis F-19**: fehlende Altersangaben im
Ferienprogramm · Dauer, Umfang und Preis fuer „Deeskalation im Amt" ·
die uneinheitliche Markenschreibweise (479× `Wh2`, 57× `Wachstum²`,
9× `WH2`, 4× `WH²`, 2× `Wh²`) · „Aktuelle Seminare" ohne Datum ·
„zzgl. USt., falls anfallend" · Telefonnummer in der Handy-Kopfzeile ·
Ferienprogramm fehlt im Startbild.

### Ein Fehler, der bei der Schlusspruefung auffiel

Die drei neuen Formularhinweise enthielten die Telefonnummer mit
gewoehnlichen Leerzeichen. `html-validate` meldete zwoelf Verstoesse
gegen `tel-non-breaking`: eine Rufnummer darf nicht umbrechen. Jetzt
steht dort `04331&nbsp;/&nbsp;13&nbsp;400&nbsp;64`, wie ueberall sonst
im Projekt auch.

### Gemessen zum Abschluss von Runde 16

| Pruefung | Ergebnis |
|---|---|
| `npm run build` | gruen, 30 Seiten |
| `html-validate dist/**/*.html` | **0 Fehler** |
| `werkzeuge/text-waechter.py` | **0 Befunde** |
| `werkzeuge/links-pruefen.py` | 30 Seiten, 0 Befunde |
| `werkzeuge/fakten-pruefen.py` | 95 Werte belegt, 4 geduldete Widersprueche (`trainer_seit`, Antwort steht aus) |
| `werkzeuge/layout-pruefen.cjs` | 29 Seiten x 6 Breiten, **0 Befunde** |
| `werkzeuge/bewegung-pruefen.cjs` | 29 Seiten, **0 Befunde** |
| `werkzeuge/netz-pruefen.cjs` | keine fremden Server, keine Konsolenfehler |
| `werkzeuge/axe-pruefen.cjs` | 58 Laeufe, **keine Verstoesse**; Klickflaechen alle >= 44 x 44 px |
| `werkzeuge/bedienung-pruefen.cjs` | 6 Handlungen, 16–48 ms (Grenze 200 ms), alle mit Maus **und** Tastatur, Fokus sichtbar |
| `werkzeuge/js-budget.cjs` | groesste Seite ohne Szene `/ferienprogramm/` 9 KB (Grenze 150), Szene `/raeume/` 228 KB (Grenze 400) |
| Lighthouse mobil | `/` 100/100/100/100, LCP 1,81 s, CLS 0,000, TBT 0 ms · `/raeume/` **98**/100/100/100, LCP 1,06 s, CLS 0,000, TBT 172 ms · `/hrt/` 100/100/100/100, LCP 1,20 s, CLS 0,007, TBT 0 ms |

Zwei Dinge dazu, damit die Zahlen spaeter nicht falsch gelesen werden:

* **Der lokale Server muss laufen.** Faellt er aus, meldet Lighthouse
  stillschweigend 0 Punkte und `NaN s` statt eines Fehlers. Vor jedem
  Lauf pruefen:
  `curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:8097/`
* **`www.youtube-nocookie.com` ist aus dieser Umgebung gesperrt.** Beim
  Bedienungstest „Video starten" schlaegt deshalb der Abruf des
  eingebetteten Videos fehl. Auf der ausgelieferten Seite ist das kein
  Problem — es ist eine Regel dieser Entwicklungsumgebung, keine der
  Seite.

---

### 0k · Die eingefrorene Zeitleiste — warum die Pflanze stillstand

Connor meldete am 17.12.2026, die Wachstums-Szene auf der Startseite sei
"nicht mehr animiert wie frueher". Das war kein Geschmacksurteil,
sondern ein echter Fehler.

**Befund.** Die fuenf Falter standen bei *jeder* Scrollposition schon am
Endpunkt. Der Browser meldete `playState: finished` und einen
`currentTime`, der sich nie aenderte: fest auf 46,8 %.

**Ursache.** `animation-timeline: view()` misst die Lage des Elements
gegen den naechsten *scrollbaren* Vorfahren. Hat irgendein Vorfahre
`overflow` ungleich `visible`, wird dieser Kasten zum Bezug. Er scrollt
selbst nie, also steht der Fortschritt fest und die Animation klebt
stumm an ihrem Endzustand.

Der Vorfahre war `.bild-auf{ overflow:hidden }`. Die Ausnahmeliste
daneben nennt `.ueberuns-bild` und `.angebot-bild` — der Bildkasten der
Startseite heisst aber `.start-ueberuns-bild`. Und selbst auf
`/coaching/` haette die Ausnahme nicht gereicht: `.bild-auf` steht
weiter unten im Stylesheet und gewinnt bei gleicher Spezifitaet.
Betroffen waren alle drei Seiten mit der Szene.

**Behoben** mit `.bild-auf:has(.szene-wachstum){ overflow:visible; }` —
`:has()` sticht `.bild-auf` unabhaengig von der Reihenfolge.

**Was dabei ausgeschlossen wurde** (jeweils im Browser gemessen, nicht
vermutet): `animation-duration:1ms` ist unschuldig, dasselbe Muster
laeuft in einer Minimalseite einwandfrei. `view()` auf einem SVG-`<g>`
ist ebenfalls in Ordnung. Beides war naheliegend und beides war falsch.

**Die Bahn** laeuft jetzt von `--von-x/--von-y` nach null, also *zum*
Standort hin: die Falter steigen beim Scrollen aus der Krone auf und
kommen an ihrem Platz an. Dadurch ist der Ruhezustand die fertige
Zeichnung — ohne Bewegung, ohne JavaScript, bei reduzierter Bewegung
und im Ausdruck steht sie vollstaendig da. Andersherum (vom Standort
weg nach oben) flogen die Falter aus dem Bild und ueberdeckten den Text
daneben; das war der erste Versuch und ist verworfen. Alle Bahnen sind
bis `cover 62%` fertig, also waehrend die Szene gut im Bild steht.

**Neues Werkzeug: `werkzeuge/zeitleisten-pruefen.cjs`.** Es sammelt auf
jeder Seite alle Elemente mit fortschrittsgebundener Zeitleiste, liest
ihren Fortschritt an elf Scrollstellen ab und meldet jede, die sich nie
aendert — mitsamt dem Vorfahren, der abschneidet. Zeitleisten an einem
eigenen Scrollbalken (`scroll(self inline)`, die Wischleiste auf
`/hrt/`) bekommen eine eigene Probe, sonst gaebe es dort einen
Fehlalarm. Ergebnis nach der Reparatur: **43 Zeitleisten, 0 Befunde.**

**Lehre.** Text-Waechter, Layout-, Bewegungs- und axe-Pruefung waren
gruen, waehrend die Animation stillstand: Markup, CSS und Inhalt waren
ja in Ordnung. Eine Animation gilt erst als geprueft, wenn gemessen
ist, dass ihr Fortschritt sich beim Scrollen *aendert*.

**Nachtrag: aeltere Browser.** Nach der Reparatur bewegte sich die
Szene bei Connor immer noch nicht, obwohl der Cloudflare-Build
erfolgreich war (per `gh api .../check-runs` nachgesehen: "Cloudflare
Pages", completed, success). Grund: `animation-timeline: view()` kann
**Safari erst ab Version 26** (September 2025) und **Firefox erst ab
Version 159** (27. Oktober 2026). Aelteres zeigt die Zeichnung
vollstaendig, aber reglos — was fuer Nils' Publikum (Aemter, Schulen,
Jugendhilfe mit teils alten Geraeten) ein grosser Teil sein kann.

Deshalb hat `src/scripts/bewegung.ts` jetzt `szenenErsatz()`: laeuft
nur, wenn `CSS.supports('animation-timeline','view()')` falsch ist,
nie bei reduzierter Bewegung oder Sparmodus (steht im selben Zweig wie
die uebrige Bewegung), und rechnet denselben Ablauf von Hand.

Zwei Fallen dabei, beide gemessen statt vermutet:

1. **Der Bezug ist der einzelne Falter, nicht die Szene.** `view()`
   gehoert dem Element, das die Animation traegt. Ein Falter ist rund
   25 px hoch und sitzt oben in der Krone, tritt also viel frueher ins
   Bild als der 517 px hohe Behaelter. Mit dem Behaelter als Bezug lief
   der Ersatzweg sichtbar hinterher.
2. **Die Lage wird einmal im Ruhezustand gemessen** und als Abstand zur
   Szene gemerkt. Direkt messen ginge nicht: die Verschiebung, die das
   Skript schreibt, wanderte sonst in die naechste Messung zurueck.

Gegengeprueft mit einem Browser, dem `CSS.supports` abgeschaltet wurde:
Anfangs- und Endzustand stimmen auf das Pixel, unterwegs weichen beide
Wege um hoechstens 8 px ab — bei 52 bis 68 px Weg nicht wahrnehmbar.
JS-Haushalt und Lighthouse unveraendert: Startseite 100, LCP 1,73 s.

## 1 · Seitenbestand

28 HTML-Dateien in `/public`, 250 Dateien insgesamt, 12 MB, davon 171
Bild-, Video- und SVG-Dateien. 27 Adressen in der `sitemap.xml`
(die 404-Seite gehoert nicht hinein). 35 Weiterleitungen in
`_redirects` fuer die alten Live-Adressen.

### 1.1 Inhaltsseiten

| Adresse | Groesse | Herkunft | Gestaltungsstand |
|---|---|---|---|
| `/` | 51 KB | live, 1:1 | **fertig** — eigenes `home.css`, Hero mit Bildwechsel, Markenabschnitt, Schmetterlingsszene, Zaehler |
| `/nextlevel/` | 30 KB | live, 1:1 | fertig — Hausstandard |
| `/gewaltpraevention/` | 20 KB | live, 1:1 | fertig — Hausstandard |
| `/sozialkompetenz/` | 19 KB | live, 1:1 | fertig — Hausstandard |
| `/deeskalation-amt/` | 18 KB | live, 1:1 | fertig — Hausstandard |
| `/teamberatung/` | 17 KB | live, 1:1 | fertig — Hausstandard |
| `/hrt/` | 60 KB | **Entwurf von Nils**, nicht live | **neu gebaut, Runde 14** — eigenes `hrt.css` (46 KB), Logo-Film im Kopf, Distanzringe, Preiskarten |
| `/defence/` | 28 KB | live, 1:1 | fertig — Hausstandard |
| `/selfness/` | 24 KB | live, 1:1 | fertig — Hausstandard |
| `/wh2-selfness-b2b/` | 16 KB | live, 1:1 | fertig — Hausstandard |
| `/kindertanz-yoga/` | 16 KB | **live 404**, Inhalt aus Menue + Shop rekonstruiert | fertig — Hausstandard, Foto getauscht |
| `/coaching/` | 36 KB | live, 1:1 | fertig — Hausstandard |
| `/ferienprogramm/` | 91 KB | **Entwurf von Nils**, live 404 | **Fremdkoerper** — siehe 1.4 |
| `/aktuelle-kurse/` | 45 KB | live, 1:1 | fertig — Hausstandard, Trainingsplan-Filter |
| `/shop/` | 45 KB | live, erweitert | **Schaufenster** — eigenes `shop.css`, 18 Produkte, Filter, Dialoge |
| `/kontakt/` | 18 KB | live, 1:1 | fertig — Formular ohne Ziel (B-1) |
| `/404.html` | 15 KB | neu | fertig |

### 1.2 Rechtsseiten (12, alle Text 1:1 von live, nicht umgeschrieben)

`/impressum/`, `/datenschutz/` (126 KB), `/agb/`, `/allgemeine_geschaeftsbedingungen/`,
`/widerruf/`, `/widerruf_fuer_digitale_inhalte/`, `/vertrag-widerrufen/`,
`/versand__lieferung/`, `/zahlungsweisen/`, `/cookie-richtlinie-eu/`,
`/bestellung_bestaetigen__absenden/`.
Gestaltung: gemeinsames `legal.css`, schmale Lesespalte, kein Schmuck.
Textdeckung gegen live gemessen: 94–99,9 %.

### 1.3 Navigation

Hauptmenue, zwei Gruppen:
* **Fuer Einrichtungen, Schule & Unternehmen** — Next Level, Gewaltpraevention,
  Sozialkompetenz, Deeskalation im Amt, Teamberatung, HRT
* **Fuer Privatpersonen** — defence, selfness, Kindertanz & Kinderyoga,
  coaching, Ferienprogramm

Daneben: Home, Ueber uns, Shop, Aktuelle Seminare, Kontakt.

### 1.4 Die eine Seite, die aus der Reihe faellt

`/ferienprogramm/` ist nicht ins Haussystem eingebunden:

* laedt **nur** `css/fonts.css`, kein `styles.css`, kein `bausteine.css`
* traegt **41 KB CSS inline** im `<style>`-Block
* hat einen **eigenen Seitenkopf** (`.ferien-kopf`) statt des Hausmenues
* hat einen **eigenen Bilderordner** `public/ferienprogramm/fotos/`
* Favicon-Pfade sind **relativ** (`fotos/wachstum-icon.png`) statt wurzelrelativ

Das ist so entstanden, weil die Seite aus Nils' fertigem Entwurf
uebernommen wurde. Sie funktioniert, sie ist barrierefrei und sie
besteht die Pruefungen — aber sie teilt kein Token, keine Klasse und
keine Datei mit dem Rest. Jede Designaenderung am Haus geht an ihr
vorbei. **Das ist der groesste strukturelle Posten fuer die naechste
Runde.**

---

## 2 · Designsystem

Alles in `public/css/styles.css`, `:root`. `DESIGN.md` haelt es
redaktionell fest.

### 2.1 Farben

| Token | Wert | Verwendung |
|---|---|---|
| `--ink` | `#141414` | Fliesstext, Ueberschriften |
| `--ink-soft` | `#1F1F1F` | Nebentext |
| `--ink-deep` | `#0A0A0A` | dunkle Flaechen |
| `--paper` | `#F5F5F4` | Grundflaeche |
| `--paper-soft` | `#EDEDEB` | abgesetzte Flaeche |
| `--copper` | `#E8631F` | **nur Flaeche und Linie, nie Text** |
| `--copper-light` | `#F0854A` | Akzent auf Dunkel |
| `--copper-dim` | `#A84413` | **jeder Text und jeder Knopf in Kupfer** |

Grund fuer die Trennung: Weiss auf `#E8631F` erreicht nur **3,08:1** und
faellt durch WCAG AA. Auf `#A84413` sind es **6,00:1**, auf `--paper-soft`
**5,12:1**. Darum traegt kein Text und kein Knopf den hellen Kupferton.

Nur auf der HRT-Seite zusaetzlich ein Petrol-Scope, aus dem Logo-Video
gemessen: `--petrol: #081517`, `--petrol-soft: #0E2124`, gesetzt auf
`.hrt-hero, #modell, #distanzen, #auswahl, #referenzen, #beratung`.

Linien: `--line` `rgba(20,20,20,.12)`, `--line-2` `.08`, auf Dunkel
`--line-dark` `rgba(245,245,244,.16)`, `--line-dark-2` `.1`.

### 2.2 Schrift

**Manrope**, Schnitte 400/500/600/700/800 als WOFF2, zusammen 92 KB,
lokal in `/public/fonts/`, `font-display: swap`. **Kein Google-Abruf.**
Display und Body sind dieselbe Familie.

| Rolle | Groesse |
|---|---|
| Hero-H1 | `clamp(2.2rem, min(7vw,8vh), 4.1rem)` |
| Seiten-H1 | `clamp(2rem, 5vw, 3.1rem)` |
| H2 | `clamp(1.3rem, 2.4vw, 1.8rem)` |
| Fliesstext | `.92–1rem`, Zeilenhoehe 1.5–1.65 |
| Kleintext | `.74–.88rem` |

Die frueheren **Kupfer-Kleinzeilen in gesperrten Versalien** sind auf
deinen Wunsch raus. Wo eine Vorzeile bleibt, steht sie in normaler
Schreibweise ohne Strich.

Preise: `font-variant-numeric: tabular-nums lining-nums`,
`letter-spacing: -.025em`, `2.35rem`.

### 2.3 Raster, Abstaende, Form

* Spaltenbreite `--max: 1200px`, `.wrap` mit `padding-inline: var(--s4)`
* Abstandsleiter `--s1`…`--s9`: 8, 16, 24, 32, 48, 64, 96, 128, 160 px
* Abschnittsrand `section { padding: clamp(44px,5.5vw,80px) 0 }`,
  unter 640 px `clamp(36px,8vw,52px)`
* Eckenradius `--radius: 2px` — praktisch Kante. **Keine runden Knoepfe.**
* `--kopfhoehe: 76px` fuer alles, was `sticky` klebt
* Beschleunigung `--ease: cubic-bezier(.16,1,.3,1)`

### 2.4 Knoepfe

Zwei Sorten, mehr nicht:
* `.btn-primary` — Flaeche `--copper-dim`, Schrift weiss
* `.btn-outline` — durchsichtig, Rand `--ink`; beim Zeigen dreht es um

### 2.5 Bewegung

* `bewegung.js` + `bewegung.css`: einmaliges Einblenden ueber
  `IntersectionObserver` (`reveal`, `staffel`, `bild-auf`)
* HRT-Kopf: Film klappt beim Laden auf (`clip-path`), beim Scrollen
  wandern Film, Grund und Text auf einer Achse weg — ueber
  `view-timeline-name` + `animation-timeline`, also vom Browser
  gerechnet, nicht per Skript
* Distanzringe: Baender reagieren auf Zeiger, Klick und Tastatur
* Schmetterlinge: 4 Falter, nur `transform`, keine Weichzeichner
* **Ueberall `prefers-reduced-motion` respektiert** — bei
  `reduce` startet der Film gar nicht erst

### 2.6 Was bewusst nicht vorkommt

Kursive Versalueberschriften, schiefe Farbbalken, nummerierte
Abschnittslabels, Glanz-, Glow- und Zoom-Effekte, Glasmorphismus,
Neonverlaeufe, Emoji als Gestaltung, erfundene Bestseller-Abzeichen,
Countdowns, kuenstliche Knappheit, Stock- und KI-Bilder. Szenen sind
selbst gezeichnete SVG.

---

## 3 · Technischer Stand

> **Veraltet seit Runde 16.** Dieser Abschnitt beschreibt den Stand aus
> Runde 15: reines HTML in `public/`, Seiten aus Python-Skripten
> erzeugt. Seit Paket A liegt alles in Astro unter `src/pages/`, der
> Build schreibt nach `dist/`, und die CSS-Dateien sind die unter 0a
> und 0b genannten. Insbesondere gilt **nicht** mehr, dass
> `/hrt/index.html` erzeugt wird und Aenderungen in `hrt-bauen.py`
> gehoeren — die HRT-Seite ist `src/pages/hrt/index.astro`. Die
> Messwerte unter 3.8 sind durch 0i ersetzt. Der Abschnitt bleibt
> stehen, weil die Beschreibung der Datenquellen und der
> Python-Werkzeuge weiter stimmt.

### 3.1 Architektur

Reines HTML, CSS und JavaScript. **Kein Framework, kein Bauschritt,
keine npm-Abhaengigkeit im Ergebnis.** Alles Ausgelieferte liegt in
`/public`, Doku und Werkzeuge daneben. Jede Seite ist
`ordner/index.html`, interne Links sind wurzelrelativ, Adressen mit
Schraegstrich am Ende wie live.

### 3.2 CSS

| Datei | Groesse | Regeln | Geltung |
|---|---|---|---|
| `styles.css` | 37 KB | 314 | alle Seiten — Token, Grundlage, Kopf, Fuss |
| `bausteine.css` | 13 KB | 116 | Inhaltsseiten — Karten, Listen, Abschnitte |
| `bewegung.css` | 7,9 KB | 66 | alle Seiten — Einblenden |
| `fonts.css` | 1,9 KB | 5 | alle Seiten — `@font-face` |
| `home.css` | 18 KB | 128 | nur `/` |
| `hrt.css` | 46 KB | 354 | nur `/hrt/` |
| `shop.css` | 9,9 KB | 92 | nur `/shop/` |
| `legal.css` | 5,3 KB | 43 | die 12 Rechtsseiten |

`hrt.css` ist mit 46 KB inzwischen die groesste Datei — groesser als die
gemeinsame Grundlage. Das ist ein Zeichen dafuer, dass einiges daraus
ins Hausinventar gehoert.

### 3.3 JavaScript

| Datei | Groesse | Aufgabe |
|---|---|---|
| `script.js` | 3,4 KB | Menue, Zurueck-nach-oben |
| `bewegung.js` | 4,3 KB | Einblenden beim Scrollen |
| `interaktiv.js` | 9,9 KB | Zaehler, Lupe, Kopieren-Knopf, Filter |
| `hrt.js` | 6,6 KB | Film starten, Distanzringe, Dialoge |
| `shop.js` | 3,6 KB | Produktfilter, Dialoge |
| `ferienprogramm.js` | 7,9 KB | Programm-Filter |
| `formular.js` | 2,9 KB | Kontaktformular |

Alles einfaches ES5-nahes JavaScript, kein Modulsystem, `defer`.
**Kein einziges Inline-Skript** — darum kommt die CSP ohne
`script-src 'unsafe-inline'` aus.

### 3.4 Auslieferung

Cloudflare Pages, Ausgabeverzeichnis `/public`.

* `_headers`: CSP mit `default-src 'self'`, `script-src 'self'`,
  `object-src 'none'`, `frame-src` nur `youtube-nocookie.com`;
  dazu `nosniff`, `Referrer-Policy`, `X-Frame-Options`,
  `Permissions-Policy`, HSTS zwei Jahre, COOP, CORP.
  Cache: Schriften und Bilder ein Jahr `immutable`, CSS/JS eine Woche
  mit `stale-while-revalidate`, HTML 5 Minuten.
  `X-Robots-Tag: noindex` fuer `*.pages.dev`.
* `_redirects`: 35 Regeln fuer die alten Live-Adressen.
* `style-src` braucht noch `'unsafe-inline'` wegen `style`-Attributen
  im HTML. Das ist der letzte Rest, der sich noch raeumen liesse.

### 3.5 SEO

Je Seite eigener Titel und eigene Beschreibung von live, genau eine H1,
`lang="de"`, ein `<main>`, Canonical und `og:url` auf die echte Domain
(auf allen 26 geprueften Seiten korrekt), `sitemap.xml`, `robots.txt`,
404-Seite. JSON-LD: LocalBusiness, BreadcrumbList, Course, Service (2×),
Event, FAQPage.

### 3.6 Datenablage

* `data/hrt-termine.json` — 152 B, **leer**, keine Termine eingetragen
* `data/teaser.json` — 1,6 KB
* `public/assets/shop/products.json` — die 18 Produkte
* Ein `data/shop.json` nach Nils' Entwurf gibt es **noch nicht**

### 3.7 Generatoren in `werkzeuge/`

Seitenbauer: `hrt-bauen.py` (≈900 Zeilen, baut `/hrt/index.html`
komplett), `start-bauen.py`, `ueber-uns-bauen.py`, `raeume-bauen.py`,
`ferien-bauen.py`, `shop-bauen.py`, `teaser-bauen.py`,
`seite-bauen.py`, `geruest.py`.

Datenaufbereitung: `shop-daten-lesen.py` (Live-Shop + Nils' Entwurf →
`data/shop.json`), `shop-fotos.py` und `raeume-fotos.py` (Bildstufen),
`hrt-medien.py`, `kontakt-einsetzen.py`.

Marke und Zubehoer: `hrt-marke-bauen.py`, `marken-grund-bauen.py`,
`szene-bauen.py`, `navigation-aktualisieren.py`, `vorschau-bauen.py`.

Pruefen und Messen: `pruefen.sh` (html-validate, Links, Text-Waechter,
Faktenpruefung), `links-pruefen.py`, `text-waechter.py`,
`fakten-pruefen.py`, `mess-server.py` (Lighthouse mit Kompression).

Wichtig fuer die naechste Runde: `/hrt/index.html` ist **erzeugt**.
Haendische Aenderungen daran werden beim naechsten Lauf
ueberschrieben — Aenderungen gehoeren in `hrt-bauen.py`.

### 3.8 Messwerte, zuletzt gepruefte Runde

**Veraltet seit Runde 16.** Die gueltigen Zahlen stehen in **0j**, am
Ende unter „Gemessen zum Abschluss von Runde 16". Die Tabelle hier
stammt aus Runde 15 (28 Seiten, `/hrt/` noch als erzeugte Datei) und
bleibt nur als Vergleich stehen.

| Pruefung (Runde 15) | Ergebnis |
|---|---|
| html-validate, alle 28 Seiten | **0 Fehler** |
| axe-core, 26 Seiten bei 390 und 1280 px | **keine Verstoesse** |
| Lighthouse PC (`/hrt/`) | 100 / 100 / 100 / 100 — LCP 0,6 s, CLS 0,004, TBT 0 ms |
| Lighthouse Handy (`/hrt/`) | 98 / 100 / 100 / 100 — LCP 2,0 s, CLS 0,007, TBT 50 ms |
| Kontrast | Fliesstext 16,9:1, Knoepfe 4,65:1, Fuss 5,8:1 |
| Tap-Flaechen bei 375 px | alle >= 44 x 44 px |
| Horizontales Scrollen bei 375/768/1280 | keines |
| Externe Aufrufe | **keine** — kein Google Fonts, kein Tracking, kein CDN |
| Interne Links | kein kaputter auf 27 Seiten |
| Bilder | alle lokal, alle mit Alt-Text |

### 3.9 Auslieferungsstand

* Zweig `claude/relaxed-euler-00lcsx`, Stand Runde 16 abgeschlossen, gepusht
* PR #1 offen gegen `main` — **kein zweiter PR**, ein Push aktualisiert ihn
* 30 Seiten, gebaut nach `dist/` (steht in `.gitignore`)
* Cloudflare Pages baut aus **diesem Zweig**, nicht aus `main`: der
  Production-Branch ist `claude/relaxed-euler-00lcsx`. Build-Befehl
  `npm run build`, Ausgabeverzeichnis `dist`, `NODE_VERSION = 22` —
  seit dem 17.12.2026 richtig gesetzt, Einzelheiten in **0a**,
  Abschnitt „Cloudflare Pages". Von hier aus wurde nichts daran
  geaendert.
* Soll spaeter `main` die Live-Fassung tragen, dann in dieser
  Reihenfolge: erst PR #1 zusammenfuehren, danach den Production-Branch
  unter „Branch control" auf `main` umstellen. Andersherum baut
  Cloudflare einen `main`-Stand ohne `package.json`, der Build schlaegt
  fehl und die letzte erfolgreiche Auslieferung bleibt stehen.

---

## 5 · Runde 15 – Fortschritt

Stand: 13.12.2026 · Commit siehe Git-Verlauf

| Paket | Status | Notiz |
|---|---|---|
| P0 Aufraeumen | **erledigt** | Interne Notizen, Streifenbalken, doppelte Pfeile, gesperrte Versalien, Tippfehler, `data/kontakt.json`; zwei echte Fehler gefunden (fehlendes `#i-info`-Symbol, 23 tote Sprungmarken im Datenschutz) |
| P1 Startseite | **erledigt** | Kopfbereich bleibt auf Anweisung unveraendert (Abweichung von P1.1, siehe CHANGELOG); Faktenleiste, „Im Fokus", Stimmen, vier Bereiche, Ueber-uns-Anriss, Schluss neu; Team von der Startseite genommen |
| P2 `/raeume/` | **erledigt** | Aus Nils' Entwurf und der Preisliste; fuenf echte Fotos aus dem Base64 des Entwurfs geloest (AVIF + WebP); Formular mit Raumvorwahl, Honigtopf und Einwilligung; Lighthouse mobil 99 |
| P3 Ferienprogramm | **erledigt** | 87 auf 43 KB, 41 KB Inline-CSS raus, Hauskopf und Hausfuss,  speist Liste und Formular, fuenf Stockfotos geloescht, Lighthouse mobil 100 |
| P4 Shop | **erledigt** | Aus `data/shop.json`, zusammengefuehrt aus Live-Shop und Nils' Entwurf; acht angekuendigte Artikel ohne Kauf-Link; Waschtipps und Versand als Text statt Dialogfenster; Produktfotos 4:5 als AVIF + WebP; Lighthouse mobil 99 mit Kompression|
| P5 HRT nachschaerfen | offen | |
| P6 Hausstandard-Seiten | offen | |
| P7 `/ueber-uns/` | **weitgehend erledigt** | Seite steht mit Team, Netzwerk, Stimmen, `AboutPage`+`Organization`-JSON-LD und Sitemap-Eintrag; offen ist nur der Abgleich mit der P7-Liste am Stueck |
| P8 `/akademie/` + `/probetraining/` | offen | |
| P9 Navigation, Fuss, Sitemap | offen | |
| P10 Technische Schulden | offen | |
| P11 Abschluss | offen | |

Naechster Schritt: P5 — HRT nachschaerfen. Nur
`werkzeuge/hrt-bauen.py` und `public/css/hrt.css` anfassen: Film
groesser, „Bereits geschult" in normaler Schreibweise, Modulraster als
Tafel mit Haarlinien statt Icon-Kaesten, drei Schritte einzeilig ohne
Kreise, Hinweiskaesten als `.stimme`, echtes Portraetfoto statt
„Portraetfoto folgt", Link auf `/kontakt/?thema=hrt`, `hrt.css` unter
30 KB.

`public/index.html` ist **erzeugt** und darf nicht mehr von Hand
geaendert werden: `python3 werkzeuge/start-bauen.py`. Der Kopfbereich
liegt unveraendert in `werkzeuge/start-hero.html` und wird nur
eingesetzt. `/ueber-uns/` entsteht aus `werkzeuge/ueber-uns-bauen.py`
und `data/team.json`, `/raeume/` aus `werkzeuge/raeume-bauen.py` und
`data/raeume.json`, `/ferienprogramm/` aus `werkzeuge/ferien-bauen.py`
und `data/ferien.json`, `/shop/` aus `werkzeuge/shop-bauen.py` und
`data/shop.json` (davor `werkzeuge/shop-daten-lesen.py`, bei neuen
Fotos `werkzeuge/shop-fotos.py`).

Gemessen wird ab P4 gegen `werkzeuge/mess-server.py`, einen
Server, der Textantworten packt wie Cloudflare Pages. `python3 -m
http.server` sendet unkomprimiert und laesst jede Seite um drei bis
vier Punkte zu schlecht aussehen (OFFEN E-21).

Offene Entscheidungen: siehe `OFFEN.md` E-1 bis E-21.

---

## 4 · Was fehlt

### 4.1 Nils muss liefern (OFFEN.md A-1 bis A-16)

| | Punkt | Dringlichkeit |
|---|---|---|
| A-1 | German Market auf Bruttopreise umstellen | **dringend** |
| A-2 | Datenschutzerklaerung enthaelt unausgefuellte Mustertext-Hinweise | **dringend** |
| A-3 | Starterpakete in WooCommerce anlegen | |
| A-4 | Produkt-Slugs beim Umzug unveraendert lassen | |
| A-5 | Zwei Produktfotos fehlen | |
| A-6 | W²-Freizeitlinie | |
| A-7 | Schriften auf der Shop-Subdomain | |
| A-8 | Shop-Vorlage lag nicht im Repo | |
| A-9 | Echte Fotos fuer drei Ferienprogramm-Angebote | |
| A-10 | Personenfotos | **erledigt** |
| A-11 | PDF-Konzepte fehlen | |
| A-12 | Link zum Kursportal SH | |
| A-13 | Versandkosten: 5,90 € oder 6,90 €, Freigrenze ja oder nein | **dringend** |
| A-14 | Acht Ausruestungsartikel in WooCommerce anlegen | |
| A-15 | Starterpaket-Grafiken tragen den Preis im Bild | |
| A-16 | Polo-Shirt: Foto oder Entwurfsansicht? | |

### 4.2 Connor muss entscheiden (OFFEN.md B-1 bis B-9)

| | Punkt | Stand |
|---|---|---|
| B-1 | Kontaktformular braucht ein Ziel | Zwischenloesung steht (mailto) |
| B-2 | Cookie-Banner: ja oder nein | offen |
| B-3 | Datenschutzerklaerung an Cloudflare anpassen | offen |
| B-4 | Zwei AGB-Seiten — welche gilt | offen |
| B-5 | `/kindertanz-yoga/` und `/ferienprogramm/` sind live 404 | offen |
| B-6 | Live-`/shop/` zeigt nur 10 von 18 Produkten | offen |
| B-7 | Google Search Console einrichten | offen |
| B-8 | Sicherheit ausserhalb dieser Seite (WordPress, Shop) | offen |
| B-9 | Drei Angaben fuer Google, die ich nicht erfinden darf | offen |

### 4.3 HRT-Seite (OFFEN.md D-1 bis D-6)

| | Punkt |
|---|---|
| D-1 | Keine Termine — `data/hrt-termine.json` ist leer, Abschnitt zeigt Leerzustand |
| D-2 | Mailadresse `info@wachstum-h2.de` noch zu klaeren |
| D-3 | Preise sind Startpreise aus Nils' Entwurf, nicht bestaetigt |
| D-4 | Zitat im Referenzabschnitt ohne Quelle |
| D-5 | Fotos stammen aus dem Entwurf, nicht aus eigener Produktion |
| D-6 | Kein Portraet von Nils Hadenfeld — sichtbarer Platzhalter steht |

Dazu: Logo liegt nur als WebP und MP4 vor, nicht als SVG.

### 4.4 Noch nicht gebaut

| Vorhaben | Stand |
|---|---|
| **Phase 2 · Shop-Uebersicht nach Nils' Entwurf** | `/shop/` steht als eigenes Schaufenster (45 KB, 18 Produkte, Filter). Nils' Entwurf mit `data/shop.json` ist **nicht** umgesetzt. |
| **Phase 3 · WooCommerce-Child-Theme `wh2-shop-theme/`** | **nicht begonnen.** Hier auch nicht testbar — kein WordPress in dieser Umgebung. |
| **Ferienprogramm ins Hausystem holen** | siehe 1.4 — 41 KB Inline-CSS, eigener Kopf, eigene Bilder, relative Pfade |
| **`style-src 'unsafe-inline'` raeumen** | `style`-Attribute im HTML muessten in Klassen wandern |
| **`hrt.css` entflechten** | 46 KB, groesser als die gemeinsame Grundlage; Wiederverwendbares gehoert nach `bausteine.css` |

### 4.5 Nicht geprueft

* Screenshot-Vergleich neben der Live-Seite wurde **nicht** Seite fuer
  Seite gemacht.
* Satz-fuer-Satz-Textabgleich gegen live liegt nur fuer die zwoelf neuen
  Rechtsseiten vor (94–99,9 % Deckung). Fuer die aelteren Seiten gibt es
  keinen.
* Die PR-Vorschau auf `*.pages.dev` ist aus dieser Umgebung nicht
  erreichbar (Netzregel). Gemessen wird gegen den lokalen Server.
* `skalwerk.de` und `21st.dev` sind von hier aus nicht erreichbar.
  Referenzen von dort muessen als Screenshot oder CSS geliefert werden.

---

## 0l · Fixrunde zur unabhaengigen Pruefung vom 17.12.2026

Am 17.12.2026 kam eine unabhaengige Pruefung mit 30 Befunden (B-001 bis
B-030) auf dem Zweig `audit-2026-12-17`. Wichtig zur Einordnung: Diese
Pruefung lief **rein statisch** — kein Build, keine Browser-Engine, keine
Screenshots, kein axe, kein Lighthouse, kein Nachweis, welcher Commit
ausgeliefert ist. Ihre Befunde waren damit Hypothesen aus dem Quelltext,
und der zugehoerige Fixprompt verlangte ausdruecklich, jeden Befund gegen
den tatsaechlichen Stand nachzupruefen und bei bereits Erledigtem einen
Beleg statt einer Aenderung zu liefern.

Das Ergebnis steht vollstaendig in `NACHPRUEFUNG.md` im
Wurzelverzeichnis, mit Commit und Messwert je Befund. Kurz:

* **11 erledigt**, darunter die HRT-Termine aus der Datendatei, die
  festen Themen-Kennungen der Kontaktknoepfe, der stillgelegte
  Hintergrund hinter dem offenen Mobilmenue, die Tabellen am Handy, neun
  Seitentitel und die Schriftgroessen.
* **5 teils erledigt**, darunter `npm audit` (4 moderate, 0 high, 0
  critical) und die Formularfelder.
* **12 warten auf Nils oder eine Fachperson** — Rechtstexte, Preise,
  Termine, Freigaben.
* **2 bleiben offen**: die Navigation (B-018, teils Geschmacksfrage) und
  die Cache-Regeln (B-024, echte Kopfzeilen erst nach dem Deploy
  messbar).

### Drei Dinge, die dabei gelernt wurden

**Schichten schlagen Spezifitaet.** Der erste Versuch, die zu kleinen
Schriftgroessen zu beheben, stand in `komponenten.css` und aenderte fast
nichts. Grund: `@layer reset, tokens, basis, komponenten, seiten, hilfen`
— die Seitenstile liegen eine Schicht darueber und gewinnen unabhaengig
von der Spezifitaet. Der Block steht jetzt in `hilfen.css`, der letzten
Schicht. Wer hier etwas ueberschreiben will, muss die Schicht beachten,
nicht die Anzahl der Klassen.

**rem rechnet gegen 16 px, nicht gegen den Fliesstext.** Die Grundschrift
ist `--text: 1.0625rem`, also 17 px. Eine Regel mit `.82rem` ergibt
trotzdem 13 px, weil rem immer gegen die Browsergrundschrift rechnet.
Darum standen 117 echte Absaetze unter 16 px. Wer eine Groesse relativ zum
Fliesstext meint, schreibt `em` oder `max(1rem, 1em)`.

**Ein Versprechen in der Doku ist eine Zusage.** `docs/HRT-PFLEGE.md`
versprach, dass ein Eintrag in `src/data/hrt-termine.json` auf der Seite
erscheint. Die Astro-Seite las diese Datei gar nicht — das Versprechen
stammte aus der Zeit des alten Bauskripts. Beim Umbau auf Astro muss man
die Pflegedokumente mitlesen, nicht nur den Code.

### Neue Werkzeuge

| Werkzeug | Was es misst |
|---|---|
| `werkzeuge/schrift-pruefen.cjs` | Schriftgroesse jedes Elements mit eigenem Text bei 390 px. Absaetze unter 16 px sind ein Befund, benannte Beschriftungen werden geduldet. |
| `werkzeuge/doku-bilder.cjs` | Bildschirmaufnahmen jeder Route in drei Groessen, dazu interaktive Zustaende und Animationsfolgen. Aendert keine Datei und sendet kein Formular ab. |
| `werkzeuge/doku-liesmich.cjs` | Begleitdatei zur Bildersammlung, Zahlen aus dem Bericht und dem Dateibaum. |

`werkzeuge/links-pruefen.py` prueft zusaetzlich jede Adresse der Form
`/kontakt/?thema=...` gegen die Punkte im Auswahlfeld.

---

## 0m · Runde 17 vom 22.12.2026 — Durchsicht am Handy

Auftrag von Connor: Die Seite auf dem Handy ansehen, nicht nur im Code.
„Ganz viele Elemente funktionieren einfach nicht, sind langgezogen,
nicht richtig formatiert. Die Seite sieht langweilig aus und nach KI."
Verlangt: professioneller am Handy, bessere Schriften, mehr Elemente,
die zeigen, dass sich jemand Gedanken gemacht hat. Dazu Sicherheit,
Suchmaschinen, Indexierung, Textbausteine, Impressum.

### Wie gemessen wurde

Alle 29 Seiten bei 390 x 844 px mit doppelter Pixeldichte fotografiert,
Abschnitt fuer Abschnitt durchgescrollt, dazu ein Messlauf ueber jedes
Element: Breite gegen Bildschirmbreite, Seitenhoehe, Schriftgroessen,
Klickflaechen. Danach eine Bedienprobe mit Finger statt Maus
(Geraeteprofil Pixel 7, Touch, kein Hover): Mobilmenue auf und zu,
Untermenue, Shop-Filter, Klappen auf /hrt/, Formular ausfuellen und
absenden (Anfrage abgefangen, nichts rausgegangen), waagerechtes
Wischen. Ergebnis der Bedienprobe: alles reagiert. Was Connor als
„funktioniert nicht" gesehen hat, waren Darstellungsfehler, keine
toten Knoepfe.

### A — Satzbild am Handy

Befund: An fast jedem Zeilenende stand ein Trennstrich („an-deren",
„Unter-nehmen", „Fortbil-dungsangebot", „Konfliktma-nagement",
„Arbeits-schutzgesetz"). Deutsche Texte in schmalen Spalten brauchen
Trennung, aber nicht in jeder Zeile.

Gemacht: Grenzen fuer die Silbentrennung (`hyphenate-limit-chars`,
`-webkit-hyphenate-limit-lines:2`) — getrennt wird erst ab zehn
Buchstaben, mindestens vier vor und nach dem Strich, nie in mehr als
zwei Zeilen hintereinander. Ueberschriften, Knoepfe, Navigation,
Zitate, Tabellenkoepfe und Beschriftungen werden gar nicht getrennt.
`text-wrap:pretty` fuer Absaetze und Listenpunkte.

### B — Querlaufende Leisten

Befund: Sechs Elemente liefen ueber den Bildschirmrand hinaus, ohne
dass man das sah: die Abschnittsleisten auf /shop/ (212 px zu breit),
/aktuelle-kurse/ (119), /nextlevel/ (37), das Band auf /hrt/ (401),
die Vergleichstabelle /hrt/ (330), die Raumbilder (559), zwei
Tabellenrahmen im Shop (172 und 112). Ohne Maske und ohne Schnappen
wirkte das wie abgeschnittener Text.

Gemacht: Die Leisten laufen jetzt bis an den echten Bildschirmrand
(negativer Aussenabstand plus Innenabstand in gleicher Hoehe), blenden
rechts ueber 40 bis 44 px weich aus und schnappen beim Wischen an den
Anfang des naechsten Eintrags.

### C — Rhythmus und Dichte

Befund: Auf der Startseite teilten sich Titel und Preis einer
Teaserzeile bei 390 px eine Zeile, „Raeume mieten" brach dabei um. Auf
/shop/ lagen 120 px leere Flaeche zwischen Bereichsleiste und erstem
Abschnitt. Der Wischhinweis im Tabellenrahmen stand an der Kante,
die Ueberschrift darueber eingerueckt.

Gemacht: `.index-feld` stapelt am Handy Titel, Satz und Angabe
untereinander (ab 640 px Containerbreite wieder nebeneinander, Preis
rechtsbuendig). Abstaende im Shop unter 760 px gekuerzt, Wischhinweis
buendig zur Ueberschrift. /raeume/ ist dadurch von 15.022 auf 12.909 px
Hoehe geschrumpft.

### D — Zwei Schriften statt einer

Befund: Die ganze Seite lief in Manrope, einer Groteske, auch der
Fliesstext. Das ist die Schriftwahl, die jede zweite Baukastenseite
trifft.

Gemacht: **Archivo** fuer Ueberschriften, Navigation, Knoepfe,
Beschriftungen, Preise und Kennzahlen. **Literata** fuer den
Fliesstext. Beide als variable Schnitte lokal ausgeliefert (35 KB und
52 KB, zusammen 87 KB gegen vorher 70 KB in fuenf festen Schnitten),
beide unter der SIL Open Font License, kein fremder Server. Die
Trennlinie ist inhaltlich: Was man liest, steht in der Serifenschrift;
was man bedient oder ablesen soll, in der Groteske. Rueckbau waere eine
Aenderung von drei Zeilen in `src/styles/tokens.css`.

### E — Handschrift statt Baukasten

- Startbild am Handy: Die Kundenzeile lag genau auf dem Gesicht im
  Foto; die aufgehellte Flaeche machte es schlimmer. Sie dunkelt jetzt
  ab. Aufbau und Inhalt des Startbilds bleiben unveraendert.
- Mobilmenue und Seitenfuss zeigten das dunkle Logo auf schwarzem
  Grund. Jetzt die negative Fassung.
- Formularfelder standen auf 15 px — Safari auf dem iPhone zoomt beim
  Tippen in alles unter 16 px hinein. Jetzt 1 rem. Beschriftungen von
  12,5 auf 14 px.
- Warenkorbzeile im Mobilmenue: Zeichen links, Text rechts, eine halbe
  Bildschirmbreite dazwischen. Jetzt zusammen.
- Der erste Absatz eines Textblocks steht eine Spur groesser und
  dunkler und wird nicht getrennt. Vorher: vier bis fuenf gleich grosse
  Absaetze ohne Anfang.
- Linklisten im Seitenfuss standen in der Leseschrift, obwohl sie
  Navigation sind — sie stehen in keinem `nav`-Element und fielen durch
  die Regel.
- Feinheiten: markierter Text und Schreibbalken in der Hausfarbe,
  haengende Anfuehrungszeichen bei Zitaten (Safari), Verweise im
  Fliesstext mit unterlaengenschonender Unterstreichung, Navigation
  ohne. Die Unterstreichungsregel steht in der Schicht `hilfen`, weil
  `.seiten-inhalt a` spezifischer ist als `.brotkrumen a` und Schichten
  Spezifitaet schlagen.

### F — Sicherheit

Gemessen statt vermutet:

| Geprueft | Ergebnis |
|---|---|
| Cookies / localStorage | 0 / leer |
| Fremde Server beim Laden | keine |
| `target="_blank"` ohne `noopener` | keine |
| Inline-`<style>` und `style=` im gebauten HTML | 0 |
| `npm audit` | 4 moderate (`css-what` ueber `css-select`/`svgo` in Astro), 0 hoch, 0 kritisch |

Gemacht: `style-src` in `public/_headers` kommt jetzt ohne
`'unsafe-inline'` aus. Dafuer wanderte die letzte Inline-Regel in
`public/css/ohne-js.css`. Geprueft mit dem neuen Werkzeug
`werkzeuge/csp-pruefen.cjs`, das die Richtlinie aus `_headers` liest,
sie an jede Antwort haengt und 29 Seiten bei zwei Breiten mit
geoeffnetem Menue, geoeffneten Klappen und geklicktem Filter durchgeht:
**keine Verstoesse**. Die 3D-Szene auf /raeume/ laeuft damit ebenfalls
(14 Scrollschritte, `Verstoesse: []`, `Fehler: []`, `Szene da: true`).

### G — Suchmaschinen und Indexierung

Neues Werkzeug `werkzeuge/seo-pruefen.cjs`: prueft Titellaenge,
Beschreibungslaenge, Canonical, genau eine `h1`, `alt` an jedem Bild,
`og:title`, doppelte Titel und Beschreibungen und gleicht gegen
`sitemap-0.xml` ab. Ergebnis: 30 Seiten, 29 Adressen in der Sitemap,
**keine Befunde**. Ein Titel war zu lang (`/raeume/`, 69 Zeichen) und
wurde auf 56 gekuerzt. 28 von 30 Seiten tragen bereits eine
BreadcrumbList; eine geplante Integration dafuer war ueberfluessig und
wurde wieder entfernt.

### H — Textbausteine und Impressum

- Zehn Zitate oeffneten mit `„` und schlossen mit dem geraden
  Schreibmaschinenzeichen. Jetzt ueberall die deutschen Zeichen, das
  Zitat im Zitat mit den einfachen.
- Dasselbe Kundenzitat stand auf /nextlevel/ mit grossem P mitten im
  Satz und zwei Punkten am Ende, auf /ueber-uns/ richtig. Beide Stellen
  stimmen jetzt mit `team.json` ueberein.
- Unter der Ueberschrift „Impressum" stand noch einmal das Wort
  Impressum als erster Absatz, auf /agb/ genauso „AGB". Rest aus dem
  WordPress-Export, beides raus.
- Telefonnummer und Mailadresse im Impressum sind antippbar.
- Vier Befunde aus den Rechtstexten stehen in `OFFEN.md` Abschnitt H
  und brauchen eine Antwort von Nils: die zwoelfstellige Nummer unter
  „Umsatzsteuer-Identifikationsnummer" (Muster einer Steuernummer, nicht
  einer USt-IdNr.), eine Datenschutzerklaerung ueber 18 Dienste, von
  denen keiner laeuft, vier nicht verlinkte Doppelseiten zu AGB und
  Widerruf, und zwei Schreibweisen von „Wh2-defence" und „Wh2-Shop".

### Stand der Pruefungen am 22.12.2026

| Pruefung | Ergebnis |
|---|---|
| `npm run build` | 30 Seiten, fehlerfrei |
| `npx html-validate "dist/**/*.html"` | 0 Fehler |
| `werkzeuge/layout-pruefen.cjs` | 29 Seiten x 6 Breiten, 0 Befunde |
| `werkzeuge/axe-pruefen.cjs` | 58 Laeufe, keine Verstoesse, alle Klickflaechen >= 44 px |
| `werkzeuge/schrift-pruefen.cjs` | 688 Fliesstext-Elemente, 0 unter 16 px |
| `werkzeuge/netz-pruefen.cjs` | keine fremden Server, keine Konsolenfehler |
| `werkzeuge/csp-pruefen.cjs` | 29 Seiten x 2 Breiten, keine Verstoesse |
| `werkzeuge/seo-pruefen.cjs` | 30 Seiten, keine Befunde |
| `werkzeuge/bewegung-pruefen.cjs` | 29 Seiten, 0 Befunde |
| `werkzeuge/links-pruefen.py` | 30 Seiten, keine Befunde |
| `werkzeuge/text-waechter.py` | keine Befunde |
| `werkzeuge/fakten-pruefen.py` | alle Preise belegt, 4 geduldete Widersprueche |
| `werkzeuge/zeitleisten-pruefen.cjs` | 28 Zeitleisten, 0 eingefroren |

---

## 0n · Runde 18 vom 23.12.2026 — Bewegung und Schrift

Connor: „Die Animationen sind auf dem Handy manchmal falsch,
funktionieren gar nicht oder überlappen sich." Dazu: „Die Schrift
sieht mir jetzt zu doll nach Word aus."

### A — Hängende Einblendungen gefunden und behoben

Der Fehler war nicht mit normalen Mitteln zu sehen. Er zeigt sich erst
unter Last. Gemessen mit **vierfach gedrosselter Rechenleistung**,
**schnellen Wischern** (vier Sprünge à 60 ms) und **160 ms
Betrachtungszeit** — so, wie man ein Handy wirklich bedient:

| Seite | Befund vorher |
|---|---|
| `/aktuelle-kurse/` | Listenpunkte und eine Fußspalte bei `opacity 0` im sichtbaren Bild |
| `/nextlevel/` | eine Fußspalte bei `opacity 0` |
| `/hrt/`, `/agb/` | Fußspalten blieben beim Durchscrollen eine Weile leer |

Drei Ursachen:

1. Der `IntersectionObserver` startete bei `threshold: 0.1` — zehn
   Prozent der **eigenen** Höhe. Bei einem hohen Block kam der
   Rückruf dadurch spät. Jetzt `threshold: 0` mit
   `rootMargin: '0px 0px -6%'`: Start, sobald die Oberkante hereinkommt.
2. Der Beobachter meldet nur zurück, wenn der Hauptfaden Zeit hat. Auf
   einem beschäftigten Handy dauert das. Neu ist ein **Fangnetz**: bei
   jedem Scrollen einmal pro Bild wird alles sofort fertig gestellt,
   was wirklich im Fenster steht. Im Normalfall kommt der Beobachter
   zuerst, und man sieht die Einblendung wie bisher.
3. Der Inhalt einer Klappe stand auf `display:none`, hatte also nie im
   Bild gestanden. Nach dem Antippen blieb er einen Moment leer. Jetzt
   wird er beim Aufklappen sofort fertig gestellt.

Nachmessung: sechs Seiten, vierfache Drosselung, schnelle Wischer —
**kein einziges unsichtbares Element mehr im Bild**. Klappe antippen,
60 ms später gemessen: 0 wartende Elemente. Bei
`prefers-reduced-motion`: 0 wartende Elemente.

### Was nicht bestätigt werden konnte

Überlappungen. Ein Lauf über alle 29 Seiten, jeweils in Schritten
durchgescrollt, hat keine echte Überlappung gefunden — die Treffer
waren durchweg nebeneinanderliegende Inline-Elemente (`span`, `b`,
`em`) auf derselben Textzeile und SVG-Gruppen, die übereinanderliegen
sollen. Auch die Ankersprünge sind sauber: auf `/hrt/`,
`/aktuelle-kurse/`, `/nextlevel/` und `/defence/` landet jeder Sprung
68 bis 156 px **unterhalb** von Kopfzeile und Bereichsleiste.

Was Connor als Überlappung gesehen hat, war mit großer
Wahrscheinlichkeit das unter A beschriebene Problem: ein Block steht
unsichtbar da, der nächste steht sichtbar daneben.

### B — Schrift

Literata ist raus. Es ist die Buchschrift aus Google Docs und Play
Books; eine Serife im Fließtext liest sich am Handy wie ein Dokument.

| Marke | neu | vorher (Runde 17) |
|---|---|---|
| `--font-display` | **Bricolage Grotesque** | Archivo |
| `--font-ui` | Archivo | Archivo |
| `--font-body` | **Archivo** | Literata |

Beide variabel, beide lokal, beide SIL OFL, zusammen 76 KB statt 87.
Die ungenutzten Manrope- und Literata-Dateien sind gelöscht.

### C — Paket für die unabhängige Prüfung

`pruefung/chatgpt/wachstum2-pruefpaket.zip` (20 MB, 275 Dateien) und
`pruefung/chatgpt/WACHSTUM2_PRUEFPAKET.md` (alles in einer Datei).
Inhalt: neun Dokumente (Briefing, Seitenbestand, Designsystem,
Technik, Bewegung, Messwerte, Selbstkritik, Regeln, Fragen), 252
Bildschirmfotos der tatsächlich gerenderten Seite bei 390, 768 und
1440 px, elf Aufnahmen von Zuständen (Menü, Filter, Klappe, Formular,
3D-Szene) und fünf Quelltextdateien als Beleg.
