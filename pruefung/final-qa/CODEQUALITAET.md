# Astro- und Codequalität — Abschnitt 18

Prüfer: Senior Astro Engineer · Runde „Final QA"
Stand: 24.12.2026 · Zweig `claude/relaxed-euler-00lcsx` · Commit `293e559`
Geprüfter Build: `dist/` vom 24.12.2026 09:41 (**nicht** neu gebaut)

**Keine Datei dieses Projekts wurde verändert.** `werkzeuge/css-tot.cjs`
schreibt seine Ergebnisse nach `pruefung/r19/css-tot.json`; um das Projekt
nicht anzufassen, lief eine unveränderte Kopie des Werkzeugs aus dem
Kratzverzeichnis mit umgelenktem Ausgabepfad. Methode und Ergebnis sind
identisch.

Alle Messskripte liegen unter
`/tmp/claude-0/-home-user-wachstum-h2-vorschau/b119f435-1a56-521d-95ba-73cd5a16c167/scratchpad/code/`.

---

## Was gut ist (damit es nicht untergeht)

Diese Punkte wurden geprüft und sind in Ordnung — sie sind **keine**
Befunde, stehen aber hier, weil ein Audit sonst ein falsches Bild gibt:

| Geprüft | Ergebnis |
|---|---|
| `client:*`-Direktiven | **0** in ganz `src/` — die Seite ist vollständig statisch |
| Inline-`<script>` mit Code | **0** in allen 30 gebauten Seiten (nur 5 `ld+json`-Datenblöcke) |
| `style=`-Attribute in `dist/` | **0** |
| `<style>`-Blöcke in `dist/` | **0** |
| Inline-Event-Handler (`onclick=` usw.) | **0** |
| `javascript:`-URLs | **0** |
| `target="_blank"` ohne `rel="noopener"` | **0** von 194 |
| `<iframe>` im ausgelieferten HTML | **0** (YouTube entsteht erst nach Klick) |
| Geheimnisse in `src/`, `public/`, `dist/` | keine |
| `<img>` ohne `width`/`height` | **0** von 190 |
| `srcset` ohne `sizes` | **0** |
| `<use href="#…">` ohne passendes `<symbol>` | **0** |
| Doppelte `<title>` über Seiten hinweg | **0** |
| Doppelte `meta description` über Seiten hinweg | **0** |
| `canonical` je Seite | auf allen 29 indexierten Seiten, `/404.html` korrekt ohne |
| Direkte Abhängigkeiten | genau `astro`, `@astrojs/sitemap`, `gsap`, `three` — nichts darüber hinaus, keine devDependencies |
| `three` | nur auf `/raeume/`, nur per dynamischem Import, nie auf einer anderen Seite |
| `gsap` | lokal ausgeliefert, kein CDN; **0** CDN-Verweise in ganz `dist/` |
| Schichtentreue der CSS-Dateien | 17 von 18 Dateien liegen vollständig in ihrer Schicht (Ausnahme siehe C-015) |
| Ungenutzte JS-Funktionen | keine gefunden (51 Funktionen in 8 Dateien einzeln nachgeprüft) |
| Fehlerbehandlung der 3D-Szene | vorbildlich: WebGL2-Prüfung in `try/catch`, `JSON.parse` in `try/catch`, `import().catch()`, Rückfall auf die SVG-Zeichnung (`src/components/grafik/Haus.astro:84–123`) |
| `robots.txt` → `/sitemap.xml` | kein toter Verweis: `public/_redirects:57` schreibt ihn mit Status 200 auf `/sitemap-index.xml` um |

---

## Befunde

### C-001 · Die Wachstums-Szene steht dreimal als Kopie im Quelltext

| | |
|---|---|
| Priorität | P1 hoch |
| Seite | `/`, `/aktuelle-kurse/`, `/coaching/` |
| Komponente | `src/pages/index.astro:196–405`, `src/pages/aktuelle-kurse/index.astro:217–426`, `src/pages/coaching/index.astro:43–252` |
| Browser | n. z. (Quelltextanalyse) |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `grep -n 'szene-wachstum' src/pages/*/index.astro src/pages/index.astro`
2. Die drei Blöcke zeilenweise vergleichen.

**Erwartet** Eine Komponente `src/components/grafik/SzeneWachstum.astro`,
dreimal eingebunden. Die Seite hat bereits 20 Komponenten; für genau
diesen Fall sind sie da.

**Tatsächlich** Derselbe SVG-Block ist dreimal vollständig einkopiert.

**Gemessen**
- 210 Zeilen je Kopie, zusammen 630 Zeilen Quelltext
- 17 938 B + 16 314 B + 16 341 B = **50 593 B**; zwei der drei Kopien
  (**32 655 B / 420 Zeilen**) sind reine Verdopplung
- Die 209 SVG-Zeilen sind in allen drei Kopien **bytegleich**. Es
  unterscheidet sich **genau eine** Zeile: das umgebende Element
  (`<div class="szene-wachstum">` / `<figure><div …>` /
  `<div class="angebot-bild bild-auf"><div …>`)
- Anteil an der jeweiligen Datei: `/coaching/` 210 von 294 Zeilen = **71 %**,
  `/aktuelle-kurse/` 210 von 435 = 48 %, `/` 210 von 432 = 49 %

**Vermutete Ursache** Es gibt einen Generator (`werkzeuge/szene-wachstum.html`,
`werkzeuge/szene-bauen.py`), dessen Ausgabe per Hand in die Seiten kopiert
wurde, statt sie in eine Komponente zu legen. Dass sich die Wrapper schon
unterscheiden, zeigt die Gefahr: eine Korrektur am SVG erreicht zwei von
drei Stellen nicht.

---

### C-002 · Der Trainingsplan steht zweimal bytegleich im Quelltext

| | |
|---|---|
| Priorität | P1 hoch |
| Seite | `/defence/`, `/selfness/` |
| Komponente | `src/pages/defence/index.astro:281–323`, `src/pages/selfness/index.astro:68–110` |
| Browser | n. z. (Quelltextanalyse) |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. Die fünf `<ul class="plan-liste">`-Blöcke aus beiden Dateien ziehen.
2. Vergleichen.

**Erwartet** Kurszeiten stehen in `src/data/` (dort liegen bereits
`hrt-termine.json`, `ferien.json`, `shop.json`, `raeume.json`) und werden
von einer Komponente ausgegeben.

**Tatsächlich** 26 Kurszeilen mit Ort, Tag und Uhrzeit sind in beiden
Seiten von Hand geschrieben.

**Gemessen** 5 Listen je Seite, **5 087 B** je Seite, **Ähnlichkeit 100,0 %**,
alle 5 Listen bytegleich (`difflib.SequenceMatcher`).

**Vermutete Ursache** Gewachsen aus der alten Live-Seite. Folge: ändert
sich eine Trainingszeit, muss sie an zwei Stellen geändert werden. Das ist
die Art Fehler, die erst ein Elternteil vor verschlossener Halle bemerkt.

---

### C-003 · Das Negativ-Logo trägt auf jeder Seite falsche Maße

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | alle 30 |
| Komponente | `src/layouts/Grundlayout.astro:143` (Mobilmenü) und `:197` (Fußzeile) |
| Browser | Chromium (Attributauswertung ist browserübergreifend) |
| Bildschirm | alle |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `identify -format '%wx%h' public/assets/logo/logo-wachstum-h2-negativ.png`
2. `grep -o '<img[^>]*negativ[^>]*>' dist/impressum/index.html`

**Erwartet** `width`/`height` geben das wahre Seitenverhältnis an; sie
sind dafür da, dem Browser vor dem Laden den richtigen Kasten zu
reservieren.

**Tatsächlich** Die Datei ist **300 × 135** (Verhältnis 2,22 : 1), das
Markup sagt `width="943" height="181"` (Verhältnis **5,21 : 1**). Die
Attribute stammen vom hellen Logo (`logo-wachstum-h2.png`, das wirklich
943 × 181 ist) und wurden mitkopiert.

**Gemessen**
- Fußzeile: CSS `height:32px; width:auto` (`src/styles/komponenten.css:459`)
  → vor dem Laden reserviert der Browser 32 × 5,21 = **167 px** Breite,
  danach stehen **71 px**. Differenz **96 px** je Seitenaufruf, 30 Seiten.
- Mobilmenü: `height:30px` (`komponenten.css:149`) → 156 px gegen 67 px.
- Das Kopflogo (`:95`) trägt korrekte Maße.

**Vermutete Ursache** Copy-Paste der Attribute zwischen hellem und
negativem Logo.

---

### C-004 · Der Klickzuhörer auf der 3D-Leinwand kann nie auslösen

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/raeume/` |
| Komponente | `src/scripts/haus.ts:322–339` gegen `src/styles/grafik.css:901` |
| Browser | Chromium 1243 (SwiftShader) |
| Bildschirm | 1440 × 900 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/raeume/` laden, 4 s warten, bis die Szene steht.
2. `getComputedStyle(document.querySelector('.haus-leinwand')).pointerEvents`
3. Mitte der Leinwand anklicken, danach `document.querySelectorAll('[data-aktiv]').length`.

**Erwartet** Entweder der Zuhörer feuert (dann wäre
`pointer-events:none` falsch), oder der Zuhörer und der Raycaster sind
nicht da.

**Tatsächlich** `pointer-events: none`. Der Klick geht durch die Leinwand
hindurch; `leinwand.addEventListener('click', …)` wird nie gerufen.

**Gemessen**
- `pointerEvents: "none"`, Leinwandkasten **420 × 525 px**
- `document.elementFromPoint()` auf die Leinwandmitte liefert `null`
- `[data-aktiv]`-Elemente: **0 vor** dem Klick, **0 danach**
- `data-haus-bereit` ist gesetzt, die Szene läuft also; es liegt nicht am
  fehlenden WebGL
- Dadurch sind `THREE.Raycaster`, `THREE.Vector2` und 18 Zeilen
  Trefferrechnung (`haus.ts:322–339`) toter Code

**Vermutete Ursache** Der Kommentar bei `grafik.css:897–900` begründet
`pointer-events:none` damit, dass der Kasten der Leinwand sonst über der
Bildunterschrift liegt. Beides zugleich geht nicht. Der Kommentar bei
`haus.ts:266–270` nennt das Modell „nur eine Zugabe für die Maus" — dann
sollte der Zuhörer samt Raycaster weg, oder die Leinwand bekommt
`pointer-events:auto` und die Bildunterschrift einen eigenen
Stapelkontext.

---

### C-005 · 83 Bilder werden ausgeliefert, auf die nichts verweist

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | keine — das ist der Befund |
| Komponente | `public/assets/shop/` (18 Dateien), `public/assets/shop-fotos/starter-*` (21), `public/assets/hrt/hrt-logo*`, `hrt-schriftzug*`, `signet.webp`, `wachstum-logo*` (8), `public/assets/bilder/` (9), `public/assets/fotos/` (5) |
| Browser | n. z. |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. Jede Datei unter `dist/assets` mit Bildendung einsammeln.
2. Ihren Pfad in allen `*.html`, `*.css`, `*.js`, `*.json`, `*.xml`,
   `*.txt`, `*.webmanifest` unter `dist/` suchen.
3. Stichproben von Hand nachprüfen (siehe unten).

**Erwartet** Was unter `public/` liegt, wird ausgeliefert. Also liegt dort
nur, was gebraucht wird.

**Tatsächlich** 83 von 285 Bilddateien werden von keiner Zeile
referenziert und sind trotzdem öffentlich abrufbar.

**Gemessen**
- **83 Dateien, 2 716,3 KB** (2,65 MB) von insgesamt 285 Dateien / 11 282,9 KB
- Die zehn größten Blindgänger:

| KB | Maße | Datei |
|---:|---|---|
| 218,0 | 1600 × 1067 | `/assets/fotos/kind-thumbs-up.webp` |
| 121,0 | 300 × 300 | `/assets/shop/faustschoner.png` |
| 104,9 | 300 × 300 | `/assets/shop/sport-shorts.png` |
| 94,9 | 1080 × 810 | `/assets/bilder/hintergrund-struktur.webp` |
| 93,8 | 720 × 960 | `/assets/shop-fotos/starter-mittel.webp` |
| 92,7 | 720 × 960 | `/assets/shop-fotos/starter-mittel-720.webp` |
| 91,1 | 720 × 960 | `/assets/shop-fotos/starter-gross.webp` |
| 90,4 | 720 × 960 | `/assets/shop-fotos/starter-klein.webp` |
| 90,1 | 720 × 960 | `/assets/shop-fotos/starter-klein-720.webp` |
| 89,8 | 720 × 960 | `/assets/shop-fotos/starter-gross-720.webp` |

**Nachprüfung von Hand** (gegen Fehlalarm)
- `/assets/shop/faustschoner.png`: Die Shop-Seite liefert
  `/assets/shop-fotos/wh2-faustschoner-lat-sao-800.webp`. Der ganze
  Ordner `public/assets/shop/` (18 Dateien, 332 KB) ist der alte
  300-×-300-Satz und wird nirgends verwendet.
- `starter-*`: nur in `src/data/teaser.json` genannt — und diese Datei
  wird von keiner Zeile importiert (siehe C-016).
- `kind-thumbs-up.webp`: nur in `src/data/ferien.json` genannt; die
  Ferienseite gibt das Feld nicht aus.
- `hrt-logo*`, `hrt-schriftzug*`: in keiner Datei des Projekts.
- Jede der oben genannten Klassen wurde mit
  `grep -rl --include='*.html' <name> dist/` einzeln gegengeprüft:
  **0 Treffer**.

**Vermutete Ursache** Bilder aus früheren Runden und von der Live-Seite
wurden nie entfernt. Für Besucher kostet es nichts (nichts lädt sie),
aber 2,65 MB gehen bei jedem Deploy mit, und ein Stockfoto, das niemand
mehr sieht, bleibt abrufbar.

---

### C-006 · `three.js` wird als ganzer Namensraum importiert — 58 KB gzip zu viel

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/raeume/` |
| Komponente | `src/scripts/haus.ts:51` |
| Browser | n. z. (Bündelmessung) |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `grep -oE 'THREE\.[A-Za-z0-9_]+' src/scripts/haus.ts | sort -u`
2. Zwei Testbündel mit demselben Bundler (Vite 7 / rolldown, `minify:'oxc'`)
   bauen: eines mit `import * as THREE from 'three'`, eines mit den 15
   benannten Symbolen.

**Erwartet** Nur die benutzten Teile der Bibliothek werden ausgeliefert.

**Tatsächlich** `const THREE = (await import('three'))` holt den ganzen
Namensraum. Ein Namensraumimport lässt sich nicht ausschütteln — der
Bundler muss annehmen, dass jedes Symbol gebraucht wird.

**Gemessen**
- Benutzt werden **15** Symbole: `WebGLRenderer`, `Scene`,
  `OrthographicCamera`, `Group`, `Mesh` (2×), `LineSegments` (2×),
  `EdgesGeometry` (2×), `BoxGeometry` (2×), `MeshLambertMaterial`,
  `LineBasicMaterial`, `HemisphereLight`, `DirectionalLight`,
  `Raycaster`, `Vector2`, `MathUtils`
- Namensraumimport: 892 984 B / **198 757 B gzip**
- Benannte Importe, ausgeschüttelt: 634 044 B / **140 541 B gzip**
- Unterschied bei gleichem Bundler: **58 216 B gzip (29,3 %)**
- Gegen die tatsächlich ausgelieferte Datei
  (`dist/gebaut/three.module.DL7lddbi.js`, 742 280 B / 184 310 B gzip):
  **rund 43 769 B gzip weniger**

**Vermutete Ursache** Der Namensraumimport ist bequem, weil `THREE.X` im
Code so bleibt wie in der Three.js-Dokumentation. Der Preis ist bei einer
Bibliothek dieser Größe messbar.

---

### C-007 · ScrollTrigger wird am Handy geladen und dort nie benutzt

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/raeume/` |
| Komponente | `src/scripts/haus.ts:52–54` und `:248–264` |
| Browser | n. z. (Codepfadanalyse + Dateigrößen) |
| Bildschirm | < 900 px |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `haus.ts:70`: `const handy = window.matchMedia('(max-width: 899px)').matches;`
2. `haus.ts:248`: `const zeitleiste = handy ? null : gsap.timeline({ scrollTrigger: … })`
3. Die beiden `await import` in Zeile 52/53 stehen **vor** dieser
   Abfrage und laufen immer.

**Erwartet** Was am Handy nicht läuft, wird am Handy nicht geladen.

**Tatsächlich** `gsap` und `gsap/ScrollTrigger` werden unbedingt geladen,
bevor feststeht, ob eine Zeitleiste überhaupt entsteht. Auf einem Gerät
unter 900 px ist `zeitleiste` `null`; ScrollTrigger wird dann nur noch
`registerPlugin` übergeben und macht nichts.

**Gemessen**
- `ScrollTrigger.CJwmeukk.js`: 42 830 B / **17 380 B gzip** — am Handy
  vollständig ungenutzt
- `gsap.BB-jB0zI.js`: 69 989 B / 27 045 B gzip — am Handy nur noch für die
  drei `gsap.to()` in `:280` und `:287`, die an `mouseenter`/`focusin`
  hängen
- Betroffen ist jedes Handy mit WebGL2, ≥ 4 GB Speicher und ohne
  Datensparmodus — die Prüfkette in `Haus.astro:101` lässt es sonst gar
  nicht erst laden

**Vermutete Ursache** Die drei Importe stehen am Anfang der Funktion, die
Fallunterscheidung 200 Zeilen später.

---

### C-008 · 164 tote CSS-Regeln, 11,0 KB

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | alle |
| Komponente | `src/styles/komponenten.css` (71 Regeln), `grafik.css` (43), `seiten/hrt.css` (15), `seiten/legal.css` (9), `raster.css` (9), `basis.css` (6), `abschnitte.css` (3), `hilfen.css` (4), `seiten/ferien.css` (3), `seiten/ueber-uns.css` (1) |
| Browser | Chromium 1243 |
| Bildschirm | 390 × 844 und 1440 × 900 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. Kopie von `werkzeuge/css-tot.cjs` mit umgelenktem Ausgabepfad laufen
   lassen (Originalmethode).
2. Eine strengere Fassung laufen lassen: `waitUntil:'load'` statt
   `domcontentloaded`, einmal durchscrollen (damit jeder
   IntersectionObserver feuert), Mobilmenü + alle `<details>` + alle
   `<dialog>` öffnen, Filterknöpfe durchklicken.
3. Die Differenz sind die Fehlalarme des Originalwerkzeugs.
4. Jeden verbliebenen Selektor danach einordnen, ob seine Klassen/Attribute
   überhaupt irgendwo im gebauten HTML oder in JS vorkommen.

**Erwartet** Nur Regeln im Blatt, die irgendwo greifen.

**Tatsächlich**

| Lauf | geprüfte Selektoren | gemeldet tot |
|---|---:|---:|
| `werkzeuge/css-tot.cjs`, Originalmethode | 1 739 | 236 |
| strenge Fassung (voller Zustandsraum) | 1 739 | **231** |
| nach Abzug von 18 handgeprüften Fehlalarmen | 1 739 | **213 Selektoren in 164 Regeln** |

**Gemessen**
- **164 Regeln** (138 vollständig + 26 teilweise) = **11,0 KB** von 126,7 KB
  normalisierter Quelle = **8,7 %**
- Nach Datei: `komponenten.css` 4,25 KB · `grafik.css` 3,23 KB ·
  `seiten/hrt.css` 1,39 KB · `seiten/legal.css` 0,62 KB · `raster.css` 0,44 KB
- **33 davon sind zweifelsfrei tot**: ihre Klassennamen kommen in keiner
  einzigen gebauten Seite und in keiner JS-Datei vor. Jeder Name wurde
  einzeln mit `grep -rl --include='*.html' <name> dist/` **und**
  `grep -rl src/ public/js/` geprüft, beide **0 Treffer**:
  `.kennzahl`, `.tabellenziffern`, `.icon-lg`, `.sec-ohne-oben`,
  `.team-card`, `.content-grid-2`, `.content-grid-3`, `.team-grid`,
  `.audience-split`, `.shop-grid`, `.seminar-item`, `.hero-legal` (6 Regeln),
  `.seiten-inhalt` (2), `.ueberuns-grid`, `.split--8-4`, `.serie--hoch`,
  `.serie--breit`, `.serie--farbe`, `.spaltenliste--3` (2), `.raster-erbt`,
  `.lesespalte`, `.scroll-x`, `.muster-hinweis`
- Weitere sichere Fälle: `.einblenden` (nur noch in Kommentaren von
  `bewegung.ts` erwähnt, nichts setzt sie), `.hero h1 .accent`,
  `[data-rev]` samt `[data-rev="links"|"rechts"|"ruhig"]` (4 Regeln —
  `data-rev` wird von keiner Zeile gesetzt)
- Der große Rest (174 Selektoren) sind Regeln, deren Klassen zwar alle
  existieren, deren **Kombination** aber nirgends auftritt — vor allem
  `.auf-dunkel .X` / `.hrt-dunkel .X`-Paare für Grafikbausteine, die nie
  in einem dunklen Abschnitt stehen, und
  `.zeitbalken-strich[data-einheiten="N"]` für 21 nie benutzte Werte von N

**Vermutete Ursache** Vorrat aus früheren Runden (`.hero-legal` ist durch
`SeitenKopf.astro` abgelöst, `.team-grid`/`.shop-grid`/`.content-grid-*`
durch `raster.css`), plus vorsorgliche Dunkelvarianten, die nie gebraucht
wurden.

---

### C-009 · Das Werkzeug `css-tot.cjs` meldet falsche Zeilennummern

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | n. z. |
| Komponente | `werkzeuge/css-tot.cjs:31` |
| Browser | n. z. |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. Das Werkzeug meldet `seiten/home.css:128  .hero-home .photo-loop .hero-wechsel.sichtbar`.
2. `sed -n '128p' src/styles/seiten/home.css` → dort steht `.kunden-list{…}`.
3. Der echte Ort ist Zeile **193**.

**Erwartet** Eine gemeldete Zeilennummer führt zur Regel.

**Tatsächlich** Zeile 31 entfernt Kommentare mit
`text.replace(/\/\*[\s\S]*?\*\//g, '')` — **ohne** die Zeilenumbrüche
darin zu erhalten. Jeder mehrzeilige Kommentar verschiebt alle folgenden
Zeilennummern nach oben. Da die Dateien dieses Projekts sehr ausführlich
kommentiert sind, ist die Abweichung groß.

**Gemessen** Beispiele aus demselben Lauf:
`grafik.css` meldet `.haus-leinwand` bei Zeile 753 und 761, tatsächlich
890 und 901 (Abweichung 137/140). `grafik.css` meldet
`.haus-eintrag[data-aktiv]` bei 795, tatsächlich 937 (Abweichung 142).

**Vermutete Ursache** `.replace(/…/g, '')` statt
`.replace(/…/g, m => m.replace(/[^\n]/g, ' '))`. Jede Auswertung, die
sich auf diese Zeilennummern stützt — auch `pruefung/r19/css-tot.json` —
zeigt auf falsche Stellen.

---

### C-010 · Das Werkzeug `css-tot.cjs` hat 18 Fehlalarme

| | |
|---|---|
| Priorität | P3 klein |
| Seite | n. z. |
| Komponente | `werkzeuge/css-tot.cjs:78` (`waitUntil:'domcontentloaded'`), `:80–86` (Zustände) |
| Browser | Chromium 1243 |
| Bildschirm | 390 und 1440 |
| Status | FEHLGESCHLAGEN |

**Erwartet** Ein Selektor, der in einem erreichbaren Zustand greift, wird
nicht als tot gemeldet.

**Tatsächlich** Das Werkzeug prüft bei `domcontentloaded` — die
Modulskripte sind dann noch nicht gelaufen — und scrollt nicht, sodass
kein IntersectionObserver feuert.

**Gemessen** 5 Fehlalarme beseitigt allein das Warten auf `load` plus
Durchscrollen:
`.haus-leinwand` (2×), `[data-haus-bereit] .haus-schnitt .hausschnitt-svg`,
`.nach-oben.sichtbar`, `.shop-catnav a[aria-current="true"]`.
13 weitere wurden von Hand als lebendig bestätigt, weil ihr Zustand nur
durch eine Eingabe entsteht, die kein Skript nachstellt:
`.haus-eintrag[data-aktiv]` (3 Regeln, `haus.ts:191`),
`dialog.lupe .lupe-flaeche img` (das `<img>` entsteht erst beim Öffnen,
`interaktiv.js:108–111`),
`.hero-home .photo-loop .hero-wechsel.sichtbar` (`interaktiv.js:224`),
`.shop-products li.is-hidden` (`shop.js:26`),
`.beleg-zitat` / `.beleg-wer` / `.beleg-rolle` (6 Regeln — `Beleg.astro:60–64`
gibt sie aus, sobald die Eigenschaft `zitat` übergeben wird; keine Seite
übergibt sie heute),
`.erklaerbild--breit .erklaerbild-flaeche` (2 Regeln — `Erklaerbild.astro:34`,
Eigenschaft `breit` wird nie gesetzt).

**Vermutete Ursache** Das Werkzeug ist auf Geschwindigkeit ausgelegt. Es
unterschätzt, wie viel vom Stilblatt erst nach dem ersten Bildaufbau
erreichbar wird.

---

### C-011 · Acht Selektoren sind zweimal mit widersprüchlichen Werten belegt

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | alle / `/hrt/` / `/` |
| Komponente | siehe Tabelle |
| Browser | n. z. (Kaskadenanalyse) |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen** Alle 1 489 Regelblöcke nach
Datei + Schicht + Selektor gruppieren und je Eigenschaft prüfen, ob
dieselbe Eigenschaft mit verschiedenen Werten doppelt gesetzt wird.

**Erwartet** Ein Selektor steht einmal in seiner Datei. Was später
gewinnt, ist dann kein Zufall der Reihenfolge.

**Tatsächlich** Acht Selektoren sind in **derselben Datei und derselben
Schicht** doppelt belegt. Die frühere Deklaration ist in jedem Fall toter
Text — aber nur deshalb, weil die spätere weiter unten steht.

| Datei | Selektor | Eigenschaft | zuerst (tot) | gewinnt |
|---|---|---|---|---|
| `komponenten.css` | `.btn .icon` (Z. 34 / 1425) | `transition` | `transform .25s var(--ease)` | `transform .18s var(--bew-kurve)` |
| `komponenten.css` | `.btn:hover .icon` (Z. 35 / 1426) | `transform` | `translate(3px,-3px)` | `translateX(2px)` |
| `komponenten.css` | `.site-nav .has-sub > a` (Z. 79 / 620) | `display` | `flex` | `inline-flex` |
| `komponenten.css` | `.skip-link` (Z. 592 / 651) | `padding` | `14px 20px` | `16px 20px` |
| `basis.css` | `h1,h2,h3,h4` (Z. 33 / 56) | `letter-spacing` | `-.01em` | `-.02em` |
| `basis.css` | `h1,h2,h3,h4` (Z. 33 / 56) | `overflow-wrap` | `break-word` | `normal` |
| `seiten/home.css` | `.kunden-list a:hover` (Z. 146 / 148) | `padding-left` | `20px` | `10px` |
| `seiten/hrt.css` | `.hrt-ergebnis` (Z. 391 / 737) | `font-size` | `.88rem` | `.92rem` |
| `seiten/hrt.css` | `.hrt-dozent-fuss` (Z. 459 / 745) | `margin-top` | `var(--s4)` | `var(--s5)` |
| `grafik.css` | `.kompass-bild` (Z. 688 / 694, beide im selben `@media (min-width:900px)`) | `top` | `calc(var(--kopfhoehe) + var(--s2))` | `calc(var(--kopfhoehe) + var(--s5))` |

**Gemessen** 1 489 Regelblöcke geprüft, **0** doppelte Eigenschaften
*innerhalb* eines Blocks, **10 Treffer** über zwei Blöcke desselben
Selektors (8 verschiedene Selektoren, `h1,h2,h3,h4` mit zwei
Eigenschaften).

**Vermutete Ursache** Nachträge wurden ans Dateiende gehängt, statt die
bestehende Regel zu ändern. Der Pfeil im Knopf zum Beispiel wandert
tatsächlich 2 px nach rechts — der Kommentar bei Zeile 34 beschreibt eine
diagonale Bewegung, die seit dem Nachtrag bei Zeile 1425 nicht mehr
stattfindet.

---

### C-012 · Drei `!important` sind überflüssig, zwei zweifelhaft

| | |
|---|---|
| Priorität | P3 klein |
| Seite | `/hrt/`, `/defence/` |
| Komponente | `src/styles/seiten/hrt.css:270`, `:389`, `src/styles/seiten/defence.css:166`, `:168` |
| Browser | n. z. (Kaskadenanalyse) |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Erwartet** Jedes `!important` hat einen benennbaren Gegner.

**Tatsächlich** 19 `!important`-Vorkommen in 11 Zeilen. Davon sind
14 begründet, 5 nicht:

| Ort | Deklaration | Urteil |
|---|---|---|
| `reset.css:9` | `*{animation-duration:.001ms !important; …}` in `@media (prefers-reduced-motion:reduce)` | **begründet** — in Schicht `reset`, der ersten Schicht; bei `!important` gewinnt die früheste Schicht, also schlägt sie jedes andere `!important` |
| `hilfen.css:57`, `:58` | `@media print` | **begründet** — muss jede Einblendung sicher ausschalten |
| `global.css:35` | `::view-transition-*{animation:none !important}` | **begründet** — schlägt eine Browservorgabe, steht absichtlich außerhalb jeder Schicht |
| `home.css:162`, `komponenten.css:318`, `komponenten.css:1436` | `@media (prefers-reduced-motion:reduce)` | **begründet** |
| `hrt.css:270` | `.hrt-kompass-kopf{ margin:0 0 var(--s2) !important; }` | **überflüssig** |
| `hrt.css:389` | `.hrt-ergebnis{ margin:var(--s3) 0 0 !important; }` | **überflüssig** |
| `defence.css:166` | `.altersleiter-einheit{ left:auto !important; }` | **zweifelhaft** |
| `defence.css:168` | `.altersleiter-einheit::before{ content:none !important; }` | **zweifelhaft** |

**Gemessen**
- `.hrt-kompass-kopf` ist ein `<p>` (`src/pages/hrt/index.astro:506`). Sein
  einziger Gegner ist `p{ margin:0; }` in `src/styles/basis.css:85` —
  Schicht `basis`. `hrt.css` liegt in Schicht `seiten` und gewinnt
  ohnehin. `grep -rn 'hrt-kompass-kopf' src/styles/` findet **keine**
  andere Regel, die `margin` setzt.
- Dasselbe für `.hrt-ergebnis` (`src/pages/hrt/index.astro:609`, `:617`,
  ebenfalls ein `<p>`).
- Für `.altersleiter-einheit` setzt **keine** andere Regel in `src/styles/`
  `left` oder `::before{content}` (`grep -rn 'altersleiter-einheit' src/styles/`
  liefert nur diese beiden Zeilen). Wenn der Gegner im Browser liegt,
  gehört er in den Kommentar.

**Vermutete Ursache** `!important` als erster Griff statt als letzter.
Die Schichten in `global.css:7` wurden gerade deshalb eingeführt.

---

### C-013 · Spezifitätskampf im Mobilmenü wurde mit einem längeren Selektor gewonnen

| | |
|---|---|
| Priorität | P3 klein |
| Seite | alle (Mobilmenü) |
| Komponente | `src/styles/komponenten.css:150–163` |
| Browser | n. z. |
| Bildschirm | < 900 px |
| Status | FEHLGESCHLAGEN |

**Erwartet** Ursache beheben, nicht Spezifität hochziehen.

**Tatsächlich** Die Lösung aus Runde 19 lautet
`.mobile-menu > .wrap > ul > li > a.mobile-cart` — derselbe Pfad wie die
allgemeine Regel, nur mit einer Klasse mehr. Der Kommentar bei
`:157–162` schreibt das offen hin.

**Gemessen** Systematische Suche über alle 1 489 Regeln nach Selektoren
mit mehr als 3 Klassen oder mehr als 4 Kombinatoren ergab **10 Treffer**,
alle bekannt oder harmlos:

| Datei:Zeile | Klassen | Kombinatoren | Selektor |
|---|---:|---:|---|
| `komponenten.css:153` | 3 | **8** | `.mobile-menu > .wrap > ul > li > a.mobile-cart` |
| `komponenten.css:152` | 2 | **8** | `.mobile-menu > .wrap > ul > li > a` |
| `komponenten.css:150` | 2 | 6 | `.mobile-menu > .wrap > ul > li` |
| `komponenten.css:151` | 2 | 6 | `.mobile-menu > .wrap > ul > li:last-child` |
| `komponenten.css:612` | 1 | 6 | `.site-nav > ul > li > a` |
| `komponenten.css:645` | 1 | 6 | `.site-nav > ul > li > a` |
| `komponenten.css:1103` | 2 | 5 | `.auf-dunkel .kopf > h2 + p` |
| `seiten/hrt.css:570` | 2 | 5 | `.hrt-dunkel .hrt-zweispalt > div > h3` |
| `seiten/ferien.css:148` | 1 | 5 | `.ferien-neben h3 + p + h3` |
| `seiten/home.css:193` | **4** | 2 | `.hero-home .photo-loop .hero-wechsel.sichtbar` |

(Die Zeilennummern hier sind nachgeprüft, nicht die aus `css-tot.cjs`.)

Es gibt also **keinen** weiteren versteckten Spezifitätskampf. Die
Kettenlänge bei `.mobile-menu > .wrap > ul > li > a` ist die Ursache: sie
bindet den Stil an eine Dokumentstruktur (`.wrap > ul > li`), statt an
eine Klasse am Link. Eine Klasse `.mobile-menu-link` würde beide Regeln
auf (0,2,0) bringen, und `a.mobile-cart` käme dann ohne Pfad aus.

---

### C-014 · Leerer `@supports`-Block mit Kommentar über eine nicht mehr vorhandene Lösung

| | |
|---|---|
| Priorität | P3 klein |
| Seite | `/hrt/` |
| Komponente | `src/styles/seiten/hrt.css:380–387` |
| Browser | n. z. |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Tatsächlich**

```
380  /* Auf breiten Bildschirmen stehen die sechs Karten in zwei Reihen zu
381     dritt. Mit subgrid liegen Nummer, Titel, Liste und Ergebniszeile in
382     allen Karten einer Reihe auf derselben Hoehe; ohne das klaffte in
383     den kurzen Karten unten ein leeres Feld. */
384  @supports (grid-template-rows:subgrid){
385    @media (min-width:1001px){
386    }
387  }
```

**Gemessen** Zwei verschachtelte At-Regeln, **0 Deklarationen**. Der
Kommentar beschreibt ein Verhalten, das das Stilblatt nicht mehr
herstellt.

**Vermutete Ursache** Der Inhalt wurde entfernt, die Hülle und ihre
Begründung blieben stehen. Das ist schlimmer als ein leerer Block: wer
das liest, glaubt, subgrid sei im Einsatz.

---

### C-015 · Eine Medienabfrage steht außerhalb jeder Schicht

| | |
|---|---|
| Priorität | P3 klein |
| Seite | alle |
| Komponente | `src/styles/global.css:30–36` |
| Browser | n. z. |
| Bildschirm | n. z. |
| Status | BESTANDEN MIT VORBEHALT |

**Gemessen** Von 18 CSS-Dateien liegen 17 vollständig in ihrer Schicht.
`global.css` enthält zwei ungeschichtete Blöcke: `@view-transition` und
die `@media (prefers-reduced-motion: reduce)`-Abfrage mit
`::view-transition-*`. Ungeschichtete Regeln schlagen **jede** geschichtete
Regel.

**Urteil** Das ist hier richtig so: `::view-transition-*`-Pseudoelemente
hängen am Dokument, nicht am Baum, und keine geschichtete Regel fasst sie
an. Kein Befund im Sinne eines Fehlers — hier festgehalten, damit die
nächste Runde die Ausnahme nicht für ein Versehen hält und „aufräumt".

Ebenfalls ungeschichtet und ebenfalls absichtlich:
`public/css/fonts.css` (nur `@font-face`) und `public/css/ohne-js.css`
(eine Regel, nur in `<noscript>`).

---

### C-016 · Zwei Datendateien werden von nichts importiert

| | |
|---|---|
| Priorität | P3 klein |
| Seite | n. z. |
| Komponente | `src/data/team.json`, `src/data/teaser.json` |
| Browser | n. z. |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
`grep -rn "team.json\|teaser" src/ --include='*.astro' --include='*.ts' --include='*.js'`

**Erwartet** Jede Datei unter `src/data/` wird von mindestens einer Seite
oder Komponente gelesen.

**Tatsächlich** **0 Treffer** für beide. Die übrigen neun Dateien unter
`src/data/` werden nachweislich importiert
(`fakten.json`, `ferien.json`, `hrt-termine.json`, `kontakt.json`,
`raeume.json`, `shop.json`, `trennungen.json`, `strukturdaten.ts` (29 Seiten),
`sitemap-rang.js`).

**Gemessen** `team.json` 5 447 B, `teaser.json` 2 265 B.
`teaser.json` hält außerdem die einzigen Verweise auf
`/assets/shop-fotos/starter-mittel.webp` am Leben und begründet damit
scheinbar 6 Bilddateien, die niemand ausliefert (siehe C-005).

---

### C-017 · `public/assets/shop/products.json` wird veröffentlicht und nie geholt

| | |
|---|---|
| Priorität | P3 klein |
| Seite | `/shop/` |
| Komponente | `public/assets/shop/products.json` → `dist/assets/shop/products.json` |
| Browser | n. z. |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Gemessen** 6 801 B. `grep -rn "products.json\|fetch(" public/js/ src/`
liefert **0 Treffer** — es gibt auf der ganzen Seite keinen einzigen
`fetch()`. Die Shop-Seite liest zur Bauzeit `src/data/shop.json`.

**Vermutete Ursache** Rest aus der Zeit, als die Produktliste im Browser
geholt werden sollte. Die Datei enthält Netto- und Bruttopreise und
liegt öffentlich abrufbar im Netz, ohne dass sie jemand braucht.

---

### C-018 · Zehn von 25 Sprite-Symbolen fordert keine Seite an

| | |
|---|---|
| Priorität | P3 klein |
| Seite | n. z. |
| Komponente | `src/components/sprite-symbole.js:4–9`, `:11`, `:13`, `:19`, `:27` |
| Browser | n. z. |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Gemessen** 25 Symbole definiert, 15 von mindestens einer Seite
angefordert. Nie angefordert: `h-herz`, `h-schild`, `h-sprechen`,
`h-tausch`, `h-wellen`, `h-ziel`, `i-calendar`, `i-check`, `i-info`,
`i-users`.

Das kostet den Besucher **nichts** — `Sprite.astro:12–15` filtert auf die
angeforderten Kennungen, und das Modul läuft zur Bauzeit. Es ist reiner
Quelltextballast. `i-check` ist zudem bemerkenswert: ein Hakensymbol, das
keine Seite mehr verwendet, passt zu Designverbot 9.

---

### C-019 · Jede Seite muss die sieben Symbole des Layouts selbst mitbringen

| | |
|---|---|
| Priorität | P3 klein |
| Seite | alle 30 |
| Komponente | `src/layouts/Grundlayout.astro:92` / `src/pages/*/index.astro` |
| Browser | n. z. |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Erwartet** Das Layout kennt die Symbole, die es selbst benutzt
(Chevron im Untermenü, Menüknopf, Schließen, Warenkorb, drei
Sozialsymbole), und fügt sie hinzu.

**Tatsächlich** `Grundlayout.astro:92` gibt `<Sprite ids={sprite} />` aus,
und `sprite` kommt aus der Seite. Jede der 30 Seiten muss dieselben
sieben Kennungen auflisten.

**Gemessen** `i-youtube`, `i-menu`, `i-instagram`, `i-facebook`,
`i-close`, `i-chevron`, `i-cart` stehen **je 30×** in den
`sprite={[…]}`-Listen. Heute stimmt es überall — aber eine neue Seite, die
eine Kennung vergisst, zeigt still kein Symbol mehr, und es gibt keinen
Build-Fehler: `Sprite.astro:13` filtert unbekannte Kennungen wortlos weg.

---

### C-020 · Fünf Seiten schreiben strukturierte Daten weiter von Hand

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/ferienprogramm/`, `/hrt/`, `/raeume/`, `/shop/`, `/ueber-uns/` |
| Komponente | `src/data/strukturdaten.ts` gegen die fünf Seiten |
| Browser | n. z. |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Erwartet** Runde 19 (E17) hat `strukturdaten.ts` genau dafür angelegt:
„Jetzt sind es Objekte, die der Build serialisiert." 24 von 29 Seiten
nutzen `brotkrumen()`, 13 nutzen `GESCHAEFT`.

**Tatsächlich** Fünf Seiten schreiben ihre JSON-LD-Objekte weiter selbst.

**Gemessen** Vorkommen von `"@type"` direkt in der Seite:
`ferienprogramm/index.astro` 49 · `raeume/index.astro` 28 ·
`hrt/index.astro` 24 · `shop/index.astro` 19 · `ueber-uns/index.astro` 12
= **132**. Bei `/ferienprogramm/` sind **275 von 527 Zeilen**
Frontmatter, bei `/raeume/` **264 von 569**, bei `/hrt/` **202 von 816**.

**Folge** siehe C-021 und C-022 — genau die Fehler, gegen die E17
antrat.

---

### C-021 · `/raeume/` liefert ein `LocalBusiness` ohne `name` und ohne `address`

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/raeume/` |
| Komponente | `src/pages/raeume/index.astro:103–104 ff.` |
| Browser | n. z. (Strukturdatenprüfung) |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. Alle `application/ld+json`-Blöcke aus `dist/raeume/index.html` lesen.
2. Gegen die Pflichtfelder von schema.org/LocalBusiness halten.

**Erwartet** `name` und `address` — beides Pflicht, und beides steht in
`GESCHAEFT` (`src/data/strukturdaten.ts:39–56`) bereits fertig bereit.

**Tatsächlich** Der zweite Block auf `/raeume/` ist
`{"@type":"LocalBusiness","@id":"…/#organisation","makesOffer":[…]}` —
acht Mietangebote mit Preisen, angehängt an ein Geschäft **ohne Namen und
ohne Anschrift**. `GESCHAEFT` wird auf dieser Seite gar nicht eingebunden.

**Gemessen**
- Alle 30 Seiten geprüft, 52 Auffälligkeiten; **2 echte Pflichtfeldfehler**,
  beide auf `/raeume/`: `name` fehlt, `address` fehlt
- Zusätzlich fehlen dort `image`, `telephone`, `url`
- Die `@id` weicht ab: **13 Seiten** nutzen `…/#business`, **`/raeume/`
  allein** nutzt `…/#organisation`. Für eine Suchmaschine sind das zwei
  verschiedene Betriebe — einer mit Namen und Anschrift ohne Angebote,
  einer mit Angeboten ohne Namen
- Nebenbefund auf allen 14 `LocalBusiness`-Seiten: `priceRange`,
  `openingHoursSpecification` und `geo` fehlen. Das sind Empfehlungen,
  keine Pflicht — für einen Betrieb mit festem Haus und festen Zeiten aber
  genau die Felder, die eine lokale Suche auswertet.
- `/hrt/`: `Service` ohne `description` (2×) und ohne `areaServed`.
  `/ueber-uns/`: `AboutPage` ohne `description`.

**Vermutete Ursache** Die Seite wurde von `werkzeuge/raeume-bauen.py`
erzeugt, bevor `strukturdaten.ts` existierte.

---

### C-022 · Die sichtbare Brotkrume heißt „Start", die strukturierte „Home"

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | alle 28 Seiten mit Brotkrume |
| Komponente | `src/components/SeitenKopf.astro:53` gegen `src/data/strukturdaten.ts:69` |
| Browser | n. z. |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. Je Seite den Text der ersten Brotkrume aus dem Markup ziehen.
2. Daneben `itemListElement[0].name` aus dem `BreadcrumbList`-Block.

**Erwartet** Beide tragen denselben Text. Googles Regel für
Breadcrumb-Auszeichnung verlangt, dass die Auszeichnung der sichtbaren
Navigation entspricht.

**Tatsächlich** Auf **allen 28** Seiten heißt die erste Krume sichtbar
„Start". In den strukturierten Daten heißt sie:

| Name in JSON-LD | Seiten |
|---|---:|
| `Home` | 24 |
| `Start` | 3 (`/ferienprogramm/`, `/raeume/`, `/ueber-uns/`) |
| `Startseite` | 1 (`/hrt/`) |

**Gemessen** 28 von 28 Seiten weichen ab; drei verschiedene Schreibweisen
in den Daten gegen eine einzige im Markup.

**Vermutete Ursache** `SeitenKopf.astro:53` schreibt `Start` fest,
`brotkrumen()` in `strukturdaten.ts:69` schreibt `Home` fest, und die drei
Seiten mit eigenem JSON-LD (C-020) haben sich für eine dritte Fassung
entschieden.

---

### C-023 · Drei verschiedene Brotkrumen-Implementierungen nebeneinander

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | alle mit Brotkrume |
| Komponente | `.pfadleiste` (`src/components/SeitenKopf.astro:50`, `src/styles/seitenkopf.css`), `.brotkrumen` (`/ferienprogramm/`, `/raeume/`, `/ueber-uns/`), `.breadcrumb` (`/hrt/`, `src/styles/seiten/hrt.css`) |
| Browser | n. z. |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Gemessen** Drei Klassennamen für dasselbe Bauteil, verteilt über vier
CSS-Dateien: `komponenten.css` 12 Zeilen, `seitenkopf.css` 6,
`hilfen.css` 5, `seiten/hrt.css` 2. Sichtbar ist das Ergebnis auf allen
vier Varianten gleich („Start › …"), der Weg dorthin dreimal
verschieden.

**Vermutete Ursache** `SeitenKopf.astro` kam in Runde 19 und hat 24
Seiten abgelöst. Die vier Seiten mit eigenem Kopfaufbau
(`/hrt/`, `/raeume/`, `/ferienprogramm/`, `/ueber-uns/`) blieben außen
vor — dieselben vier, die auch ihr JSON-LD selbst schreiben (C-020).

---

### C-024 · Neun `.astro`-Dateien über 300 Zeilen

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | siehe Tabelle |
| Komponente | `src/pages/*` |
| Browser | n. z. |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Gemessen** 9 von 51 `.astro`-Dateien liegen über 300 Zeilen:

| Datei | Zeilen | Frontmatter | Markup | Bytes | was die Länge ausmacht |
|---|---:|---:|---:|---:|---|
| `src/pages/hrt/index.astro` | 816 | 202 | 614 | 44 349 | 136 Zeilen JSON-LD von Hand, 15 `<section>`, ein eigener SVG-Symbolsatz |
| `src/pages/cookie-richtlinie-eu/index.astro` | 695 | 9 | 686 | 19 409 | siehe C-025 |
| `src/pages/shop/index.astro` | 597 | 168 | 429 | 42 254 | Produktausgabe + handgeschriebenes JSON-LD |
| `src/pages/raeume/index.astro` | 569 | 264 | 305 | 22 824 | 264 Zeilen Frontmatter, fast nur JSON-LD |
| `src/pages/ferienprogramm/index.astro` | 527 | 275 | 252 | 23 395 | **mehr Frontmatter als Markup**, 49 `"@type"` |
| `src/pages/aktuelle-kurse/index.astro` | 435 | 16 | 419 | 30 739 | davon **210 Zeilen** Szenen-SVG (C-001) |
| `src/pages/index.astro` | 432 | 12 | 420 | 31 216 | davon **210 Zeilen** Szenen-SVG (C-001) |
| `src/pages/datenschutz/index.astro` | 398 | 9 | 389 | **115 117** | Rechtstext in sehr langen Zeilen — Inhalt, keine Struktur |
| `src/pages/defence/index.astro` | 349 | 14 | 335 | 18 769 | davon 43 Zeilen doppelter Trainingsplan (C-002) |

Dazu `src/pages/coaching/index.astro` mit 294 Zeilen, von denen **210**
(71 %) die Szenenkopie sind.

**Urteil** Die Länge an sich ist kein Fehler — `/datenschutz/` ist
einfach ein langer Rechtstext. Zu teilen lohnt bei:
1. `/hrt/`, `/raeume/`, `/ferienprogramm/`, `/shop/`: das JSON-LD gehört
   nach `src/data/strukturdaten.ts` (C-020). Allein das nimmt
   `/ferienprogramm/` 49 % und `/raeume/` 46 % ihrer Zeilen.
2. `/`, `/aktuelle-kurse/`, `/coaching/`: die Szene gehört in eine
   Komponente (C-001). Das nimmt zusammen 420 Zeilen.
3. `/cookie-richtlinie-eu/`: siehe C-025.

Nach diesen drei Schritten bliebe `/hrt/` mit rund 680 Zeilen die
einzige wirklich große Seite, und sie ist mit 15 Abschnitten auch die
inhaltsreichste.

---

### C-025 · Die Cookie-Tabelle sind 686 Zeilen handgeschriebene `<div>`

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/cookie-richtlinie-eu/` |
| Komponente | `src/pages/cookie-richtlinie-eu/index.astro:20–694` |
| Browser | n. z. |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Erwartet** Tabellendaten als Daten (`src/data/cookies.json`) plus eine
Komponente, die sie ausgibt. 44 Einträge mit je drei Feldern sind
geradezu die Musterform dafür.

**Tatsächlich** 44× derselbe zwölfzeilige Block aus `<div>` und `<h5>`:

```
63  <div>
64  	<h5>Ablaufdatum</h5>
65  </div>
66  <div>1 year</div>
67  <div>
68  	<h5>Funktion</h5>
69  </div>
70  <div>Store user preferences</div>
```

**Gemessen** Elementzählung auf der Seite: **243 `<div>`**, **132 `<h5>`**,
19 `<h4>`, 10 `<h2>`, 8 `<h3>`, 20 `<p>`, **0 `<table>`, 0 `<tr>`, 0 `<td>``**.
132 `<h5>` = 44 Einträge × 3 Spaltenüberschriften („Name",
„Ablaufdatum", „Funktion"), jede wortgleich wiederholt.

**Vermutete Ursache** 1:1-Übernahme der Ausgabe eines
WordPress-Cookie-Plugins. (Die bewusste Entscheidung aus Runde 17 betrifft
die 24-px-Trefferfläche, nicht diesen Aufbau — hier geht es nur um den
Quelltext.)

---

### C-026 · Jede Seite lädt ein Stilblatt, von dem sie im Mittel 17 % braucht

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | alle 29 |
| Komponente | `src/styles/global.css:17–24` (`@import` der acht Seitenstile) |
| Browser | Chromium 1243 |
| Bildschirm | 1440 × 900 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. Je Seite jeden der 1 489 Regelblöcke selektorweise gegen das Dokument
   prüfen (Zustände geöffnet, `.bewegt` gesetzt).
2. Die Bytes der greifenden Regeln aufsummieren.

**Hinweis zur Methode** Chromiums eigene CSS-Coverage taugt hier **nicht**:
Bei einem einzigen großen `@layer`-Block markiert sie die ganze Schicht
als benutzt, sobald irgendetwas darin greift. Gemessen hat sie für
`/impressum/` 99,8 % Abdeckung, was offensichtlich falsch ist. Deshalb
die selektorweise Messung. Deren Zahlen sind Schätzungen in der
Größenordnung, keine exakten Bytes: Regeln mit mehreren Selektoren werden
anteilig gezählt und Pseudoklassen abgeschnitten.

**Gemessen** Ein Blatt für alle:
`dist/gebaut/Grundlayout.DJl1jhZT.css`, **128 650 B / 25 549 B gzip**,
auf allen 29 Seiten dasselbe.

| Schicht | Bytes im gebauten Blatt | Anteil |
|---|---:|---:|
| `reset` | 206 | 0,2 % |
| `tokens` | 1 201 | 0,9 % |
| `basis` | 2 317 | 1,8 % |
| `komponenten` | 75 429 | 58,6 % |
| `seiten` | **47 638** | **37,0 %** |
| `hilfen` | 1 672 | 1,3 % |

Selektorweise Nutzung je Seite (von 126,7 KB normalisierter Quelle):

| Seite | genutzt | Anteil |
|---|---:|---:|
| `/versand__lieferung/` | 14,2 KB | **11,2 %** |
| `/zahlungsweisen/` | 14,4 KB | 11,3 % |
| `/impressum/` | 16,0 KB | 12,6 % |
| `/kontakt/` | 16,8 KB | 13,2 % |
| `/ueber-uns/` | 23,4 KB | 18,5 % |
| `/defence/` | 29,6 KB | 23,3 % |
| `/` | 31,3 KB | 24,7 % |
| `/shop/` | 31,2 KB | 24,6 % |
| `/hrt/` (am meisten) | 47,9 KB | **37,8 %** |
| **Mittel über 29 Seiten** | **21,1 KB** | **16,7 %** |

`/impressum/` lädt also die vollständigen HRT-Stile (751 Zeilen),
Shop-Stile (248), Ferien-Stile (168) und Räume-Stile (164) mit.

**Einordnung** Absolut sind es 25,5 KB gzip, und ab dem zweiten
Seitenaufruf liegt die Datei im Cache (`/gebaut/*` mit Hash,
`max-age=31536000, immutable` — richtig gesetzt). Deshalb P2 und nicht
höher. Eine Teilung in „Grundblatt" plus ein Blatt je Seitengruppe würde
den ersten Aufruf einer Rechtsseite um rund 9 KB gzip entlasten; das
Argument dagegen ist ein zweiter Request. Die Entscheidung gehört der
Hauptsitzung — der Befund ist, dass sie bisher nirgends dokumentiert ist.

---

### C-027 · 13 Bilder tragen 1 031 KB bei übertriebener Qualitätsstufe

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/hrt/`, `/ueber-uns/`, `/selfness/`, `/wh2-selfness-b2b/`, `/nextlevel/` |
| Komponente | `public/assets/hrt/gebaeude*.webp`, `public/assets/bilder/staerke-tafel.webp` u. a. |
| Browser | Chromium 1243, DPR 1 und 2 |
| Bildschirm | 390 × 844, 768 × 1024, 1440 × 900 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. Jede der 29 Seiten bei 390/768/1440 px und DPR 1 und 2 laden,
   durchscrollen.
2. Je `<img>` `currentSrc`, `getBoundingClientRect().width` und
   `naturalWidth` lesen.
3. Dateigröße und native Maße mit `identify` holen, Bytes je Pixel rechnen.

**Erwartet** Ein Foto im Web liegt bei etwa 0,08 bis 0,12 Bytes je Pixel
(WebP). Darüber zahlt man für Detail, das auf keinem Bildschirm ankommt.

**Tatsächlich** 13 Dateien liegen über 0,18 B/px.

**Gemessen**

| KB | B/px | Maße | größte Darstellung (CSS px) | Datei |
|---:|---:|---|---:|---|
| 219,5 | **0,300** | 1000 × 750 | 338 | `/assets/hrt/gebaeude.webp` |
| 166,9 | 0,184 | 1181 × 787 | 768 | `/assets/bilder/staerke-tafel.webp` |
| 137,4 | **0,293** | 800 × 600 | 350 | `/assets/hrt/gebaeude-800.webp` |
| 89,8 | 0,226 | 850 × 478 | 1467 | `/assets/bilder/systemische-arbeit-figuren.webp` |
| 77,2 | 0,185 | 800 × 533 | 430 | `/assets/bilder/fortbildung-gruppe-800.webp` |
| 65,1 | 0,185 | 800 × 450 | — | `/assets/bilder/klangschalen-breit-800.webp` |
| 61,3 | 0,189 | 768 × 432 | — | `/assets/fotos/leistungen/generic-team-training.webp` |
| 48,4 | 0,190 | 800 × 326 | 528 | `/assets/bilder/meditation-breit-800.webp` |
| 47,8 | 0,229 | 567 × 378 | — | `/assets/bilder/barbara-nissen.webp` |
| 46,6 | **0,276** | 480 × 360 | 347 | `/assets/hrt/gebaeude-480.webp` |
| 43,0 | 0,183 | 768 × 313 | — | `/assets/inhalt/selfness-b2b-meditation.webp` |
| 16,3 | 0,208 | 300 × 267 | — | `/assets/inhalt/selfness-b2b-team.webp` |
| 11,7 | **0,295** | 300 × 135 | 71 | `/assets/logo/logo-wachstum-h2-negativ.png` |

Die drei `gebaeude`-Varianten allein sind **403,5 KB** für ein Bild, das
nie breiter als 350 CSS px (700 Gerätepixel bei DPR 2) dargestellt wird.
Bei 0,10 B/px wären es rund 135 KB.

Gesamtrechnung über alle 108 tatsächlich dargestellten Bilder:
**5 009,3 KB ausgeliefert** (Summe über alle 29 Seiten), davon nach der
reinen Breitenrechnung (geliefert gegen größte Gerätebreite) **821,7 KB
vermeidbar** — die Qualitätsstufe kommt obendrauf.

**Vermutete Ursache** Die Varianten wurden mit einer festen, hohen
Qualitätseinstellung erzeugt, ohne danach nachzumessen. `gebaeude*` fällt
besonders auf, weil dort alle drei Stufen überzogen sind — bei
`kind-superheld` (0,082 B/px) und `selbstverteidigung-training`
(0,054 B/px) stimmt es.

---

### C-028 · Logos als PNG, ohne `loading` und ohne `decoding`, auf jeder Seite

| | |
|---|---|
| Priorität | P3 klein |
| Seite | alle 30 |
| Komponente | `src/layouts/Grundlayout.astro:95`, `:143`, `:197` |
| Browser | n. z. (Markupanalyse) |
| Bildschirm | alle |
| Status | FEHLGESCHLAGEN |

**Gemessen**
- `logo-wachstum-h2.png` 20 476 B (943 × 181), dargestellt mit
  `height:34px` → rund 177 CSS px breit. Faktor **2,66** zwischen
  gelieferter und benötigter Breite bei DPR 2.
- `logo-wachstum-h2-negativ.png` 11 931 B (300 × 135) = **0,295 B/px** —
  für eine Flächengrafik mit wenigen Farben sehr viel. Steht **zweimal**
  auf jeder Seite (Mobilmenü + Fußzeile).
- Keines der drei `<img>` trägt `loading` oder `decoding`. Für das
  Kopflogo ist `loading` richtig weggelassen (es steht über der Falz),
  `decoding="async"` fehlt aber auch dort. Die beiden Negativlogos
  stehen unter der Falz bzw. in einem geschlossenen Menü und haben kein
  `loading="lazy"`.
- Von 190 `<img>` in `dist/` haben **99 kein `loading`** und
  **97 kein `decoding`**; der weitaus größte Teil davon sind diese
  Logos (3 × 30 = 90).
- **135 von 190** `<img>` haben kein `srcset` — zum großen Teil zu Recht
  (Logos, kleine Grafiken), aber darunter auch
  `/assets/bilder/fortbildungsplan-2026.webp` (83,9 KB, 595 × 842,
  dargestellt bis 691 CSS px) und
  `/assets/bilder/systemische-arbeit-figuren.webp` (89,8 KB, 850 × 478,
  dargestellt bis 1467 CSS px — hier reicht die Datei sogar **nicht**).

**Vorschlag** Ein SVG oder ein WebP in der tatsächlich gebrauchten Größe;
`decoding="async"` überall, `loading="lazy"` auf den beiden Negativlogos.

---

### C-029 · Die Schriften sind nicht auf den benutzten Zeichenvorrat verkleinert

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | alle |
| Komponente | `public/fonts/*.woff2`, `public/css/fonts.css:32`, `:41` |
| Browser | n. z. (fontTools) |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. Aus allen 30 gebauten Seiten den sichtbaren Text ziehen (Skripte und
   Stile heraus, `alt`/`title`/`aria-label`/`content` mit hinein,
   HTML-Entities aufgelöst).
2. Den Zeichenvorrat bilden.
3. Beide Schriften darauf verkleinern (`fontTools.subset`, `flavor='woff2'`,
   alle Layout-Funktionen erhalten) und messen.

**Erwartet** Nur Zeichen ausliefern, die vorkommen können.

**Tatsächlich** Beide Dateien sind bereits der „latin"-Satz (230 bzw. 226
Zeichen). Die Frage des Auftrags nach einem Subset „auf Latin-Extended"
geht ins Leere: **Latin-Extended wäre größer, nicht kleiner.** Die
verbleibende Reserve liegt im Weg vom latin-Satz zum tatsächlich
benutzten Vorrat.

**Gemessen**

| Datei | heute | nur benutzte Zeichen | nur Basic Latin + Latin-1 + Typografie |
|---|---:|---:|---:|
| `archivo-latin-wght-normal.woff2` | 34 928 B | **21 672 B** (−12,9 KB) | 30 484 B (−4,3 KB) |
| `bricolage-latin-wght-normal.woff2` | 41 248 B | **26 828 B** (−14,1 KB) | 37 000 B (−4,1 KB) |
| **Summe** | **76 176 B (74,4 KB)** | **48 500 B (47,4 KB)** | 67 484 B (65,9 KB) |

**Ersparnis beim vollen Subset: 27 676 B = 27,0 KB (36,3 %)**, und zwar
auf dem kritischen Pfad — beide Dateien werden auf jeder Seite
vorgeladen (`Grundlayout.astro:78–79`).

Weitere Messwerte:
- Im gesamten Seitentext kommen **114 verschiedene Zeichen** vor
- Archivo: 302 Glyphen, 230 Zeichen im cmap, Achse `wght 100–900`,
  `font-display:swap` ✓, `unicode-range` gesetzt ✓
- Bricolage: 268 Glyphen, 226 Zeichen, Achse `wght 200–800`,
  `font-display:swap` ✓
- Beide werden lokal ausgeliefert, kein Google-Fonts-Aufruf ✓
- `preload` mit `as="font" type="font/woff2" crossorigin` ✓

**Risiko** Ein zu enges Subset bricht, sobald jemand ein Zeichen
nachträgt, das nicht darin ist. Deshalb ist die mittlere Spalte
(Basic Latin + Latin-1 + deutsche Typografie, −8,4 KB) der sichere
Kompromiss, das volle Subset der sparsame.

---

### C-030 · Drei Zeichen im Seitentext liegen außerhalb beider Schriften

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/datenschutz/`, `/agb/`, `/wh2-selfness-b2b/` |
| Komponente | `src/pages/datenschutz/index.astro`, `src/pages/agb/index.astro`, `src/pages/wh2-selfness-b2b/index.astro` |
| Browser | n. z. (cmap-Abgleich) |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. Zeichenvorrat des Seitentexts bilden (siehe C-029).
2. Gegen den cmap beider Schriften und gegen die `unicode-range` in
   `public/css/fonts.css` halten.

**Gemessen**

| Zeichen | Vorkommen | in Archivo | in Bricolage | in `unicode-range` |
|---|---|---|---|---|
| **U+F0F0** (Privatbereich) | 1× `/datenschutz/` | nein | nein | **nein** |
| U+202F (schmales geschütztes Leerzeichen) | 5× `/agb/` | nein | nein | ja |
| U+00AD (weiches Trennzeichen) | viele | ja | **nein** | ja |

- **U+F0F0** ist ein Wingdings-Aufzählungszeichen. Keine Schrift der
  Seite kennt es, und es liegt außerhalb der `unicode-range` — der
  Browser zeigt dort das Ersatzrechteck. Fundort:
  `… <strong>Noch anzupassen:</strong> <em>\uF0F0 Ich erkläre mich damit
  einverstanden, dass eine Bonitätsüberprüfung …`
  Das gehört zum bekannten Punkt R-01 (Platzhalter auf `/datenschutz/`),
  ist aber ein **neuer** Teilbefund: hier steht nicht nur ein
  unfertiger Satz, sondern ein kaputtes Zeichen.
- **U+202F** fällt in beiden Schriften auf eine Systemschrift zurück.
  Sichtbar ist es nicht (es ist ein Leerzeichen), seine Vorschubbreite
  kommt aber aus einer fremden Schrift. P3-Anteil.
- **U+00AD** fehlt im cmap von Bricolage. Bricolage trägt die
  Überschriften (`--font-display`), und `basis.css:56–60` setzt dort
  `hyphens:auto`. In Chromium und Firefox zeichnet der Browser an einer
  Trennstelle sein eigenes Trennzeichen, nicht das Zeichen U+00AD, also
  ist mit hoher Wahrscheinlichkeit nichts zu sehen. **Das ist beurteilt,
  nicht gemessen** — geprüft wurde nur der cmap, nicht das Bild einer
  getrennten Überschrift. Gehört in einen Sichttest.

---

### C-031 · Zerlegte Umlaute im Fließtext von `/wh2-selfness-b2b/`

| | |
|---|---|
| Priorität | P3 klein |
| Seite | `/wh2-selfness-b2b/` |
| Komponente | `src/pages/wh2-selfness-b2b/index.astro` |
| Browser | n. z. |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Gemessen** 6 Vorkommen von **U+0308** (kombinierendes Trema): „Gefühlen",
„Säule", „Praxisübungen", „Mobbingprävention", „für" stehen dort als
Grundbuchstabe + nachgestelltes Trema (NFD), nicht als ein Zeichen (NFC).
Alle anderen 29 Seiten sind NFC.

**Folge** Suche im Browser („Gefühl" findet die Stelle nicht), Kopieren in
ein anderes Programm und Silbentrennung verhalten sich anders als auf dem
Rest der Seite. Der `trennungen()`-Integration gelingt hier bereits etwas
Merkwürdiges: im gebauten HTML steht `Gewalt\xADprävention`, wo die Quelle
`Gewaltprävention` hat.

**Vermutete Ursache** Text aus macOS-Quelle (HFS+ normalisiert nach NFD)
übernommen, ohne zu normalisieren.

---

### C-032 · `astro.config.mjs` erklärt eine Einstellung mit einer falschen Begründung

| | |
|---|---|
| Priorität | P3 klein |
| Seite | n. z. |
| Komponente | `astro.config.mjs:38–42` |
| Browser | n. z. |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Tatsächlich**

```
38  vite: {
39    build: {
40      // Keine Dateinamen mit Hash fuer die Skripte, die `_headers`
41      // namentlich kennt.
42      assetsInlineLimit: 0,
```

`assetsInlineLimit` steuert, ob kleine Dateien als `data:`-URI in den
Code eingebettet werden. Mit Dateinamen und Hashes hat es nichts zu tun.

**Gemessen** Die gebauten Dateien tragen sehr wohl Hashes:
`dist/gebaut/` — **7 von 7** Dateien mit Hash im Namen. Ohne Hash sind
`dist/js/` (0 von 6), `dist/css/` (0 von 2) und `dist/fonts/` (0 von 2) —
und zwar deshalb, weil sie aus `public/` stammen und von Astro unverändert
durchgereicht werden, nicht wegen dieser Einstellung.

`assetsInlineLimit: 0` ist trotzdem **richtig gesetzt**: ein `data:`-URI
in CSS oder JS wäre mit `style-src 'self'` bzw. der CSP-Prüfung in
`werkzeuge/csp-pruefen.cjs` zumindest ein Risiko. Falsch ist nur die
Begründung.

**Die übrigen Einstellungen, einzeln geprüft:**

| Einstellung | Wert | Urteil |
|---|---|---|
| `site` | `https://wachstum-hoch-zwei.de` | richtig, Sitemap und `canonical` hängen daran |
| `output` | `static` | richtig, kein Server im Spiel |
| `trailingSlash` | `always` | richtig, passt zu `build.format` und zu den 35 Weiterleitungen in `_redirects` |
| `compressHTML` | `true` | richtig |
| `build.format` | `directory` | richtig |
| `build.inlineStylesheets` | `never` | richtig, trägt `style-src 'self'` ohne `'unsafe-inline'` — der Kommentar bei Zeile 11–14 stimmt |
| `build.assets` | `gebaut` | richtig, deckt sich mit `/gebaut/*` in `public/_headers:97` |
| `devToolbar.enabled` | `false` | richtig |
| `integrations` | `trennungen()`, `sitemap()` | richtig; der Sitemap-Filter schließt `/404.html` aus |
| `vite.build.assetsInlineLimit` | `0` | Wert richtig, Begründung falsch |

Nicht gesetzt und erwägenswert: `build.assetsPrefix` (nicht nötig, kein
CDN) und `vite.build.cssCodeSplit` (siehe C-026).

---

### C-033 · Sechs JS-Dateien gehen am Build vorbei

| | |
|---|---|
| Priorität | P3 klein |
| Seite | alle |
| Komponente | `public/js/*.js` |
| Browser | n. z. |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Tatsächlich** `script.js`, `interaktiv.js`, `formular.js`, `hrt.js`,
`shop.js` und `ferienprogramm.js` liegen unter `public/` und werden
unverändert ausgeliefert: ohne Minifizierung, ohne Hash im Namen, ohne
TypeScript, ohne Bündelung. Nur `bewegung.ts` und `haus.ts` liegen unter
`src/scripts/` und laufen durch den Build.

**Gemessen**

| Datei | Bytes | gzip | davon Kommentar | Zeilen |
|---|---:|---:|---:|---:|
| `interaktiv.js` | 10 229 | 3 585 | 2 531 | 245 |
| `formular.js` | 6 686 | 2 788 | 2 659 | 144 |
| `hrt.js` | 6 559 | 2 268 | 1 554 | 147 |
| `script.js` | 4 997 | 2 010 | 1 873 | 116 |
| `shop.js` | 2 962 | 1 135 | 503 | 64 |
| `ferienprogramm.js` | 2 526 | 1 041 | 887 | 70 |
| **Summe** | **33 959** | **12 827** | **10 007** | **786** |

Auf **jeder** Seite liegen davon `script.js` + `interaktiv.js` +
das gebaute `Grundlayout`-Skript:
**19 732 B (19,3 KB) roh, 7 294 B (7,1 KB) gzip**, davon
**4 404 B (4,3 KB) roh reine Kommentare (22 %)**.

Fehlender Hash heißt: `public/_headers:100` gibt `/js/*` sieben Tage
Cache mit `stale-while-revalidate=86400`. Eine Korrektur an
`interaktiv.js` erreicht einen Wiederkehrer erst beim übernächsten
Seitenaufruf.

**Urteil** Die Kommentare sind gut und gehören in den Quelltext — nur
nicht in die ausgelieferte Datei. Unter gzip kostet es nach Abzug
schätzungsweise 2 bis 3 KB je Seite. P3, aber der fehlende Hash ist der
unangenehmere Teil.

---

### C-034 · Die Werkzeugkette trägt fünf Sicherheitshinweise, zwei davon „hoch"

| | |
|---|---|
| Priorität | P3 klein |
| Seite | n. z. |
| Komponente | `package.json`, `package-lock.json` |
| Browser | n. z. |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Gemessen** `npm audit --omit=dev`: 5 Hinweise (3 mittel, 2 hoch),
0 kritisch. Alle über einen Pfad:

```
wachstum-h2-vorschau@16.0.0
`-- astro@7.5.1
  `-- svgo@4.1.0
    `-- css-select@6.0.0
      `-- domutils@3.2.2
```

| Paket | Stufe | Inhalt |
|---|---|---|
| `domutils` ≤ 4.0.2 | **hoch** | 6 Hinweise, u. a. quadratische Laufzeit und Stapelüberlauf bei tief verschachtelten Dokumenten (CVSS 7,5) |
| `css-select` ≤ 6.0.0 | **hoch** | über `domutils` |
| `css-what` 2.0.0–8.0.0 | mittel | 3 Hinweise, u. a. CSS-Einschleusung über rohe Trennzeichen (CVSS 5,3) |
| `svgo` ≥ 2.0.0 | mittel | über `astro` |
| `astro` ≥ 5.16.0 | mittel | Wurzel des Pfads |

**Einordnung, ehrlich:** Das ist ausschließlich **Bauzeit**. `svgo`
optimiert SVG-Dateien während `astro build`; nichts davon landet im
Browser. Der Angriffsweg wäre eine bösartige SVG-Datei im eigenen
Projekt. Alle SVG-Dateien hier sind selbst geschrieben.

`npm audit fix --force` würde auf `astro@5.15.9` **zurückstufen** — zwei
Hauptversionen unter der benutzten 7.5.1. Das ist kein Weg. Der Befund
lautet deshalb: **festhalten und beobachten**, bis Astro ein `svgo` ohne
diese Hinweise mitbringt. 163 installierte Pakete bei vier direkten
Abhängigkeiten ist für Astro normal.

---

### C-035 · `Permissions-Policy` schaltet neun nie gebrauchte Fähigkeiten nicht ab

| | |
|---|---|
| Priorität | P3 klein |
| Seite | alle |
| Komponente | `public/_headers:61` |
| Browser | n. z. |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Tatsächlich**

```
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(),
  usb=(), magnetometer=(), gyroscope=(), accelerometer=(),
  browsing-topics=()
```

**Nicht abgeschaltet, obwohl die Seite sie nie braucht:**
`bluetooth`, `serial`, `hid`, `midi`, `xr-spatial-tracking`,
`screen-wake-lock`, `idle-detection`, `local-fonts`,
`clipboard-read`.

Bewusst **nicht** zu empfehlen: `autoplay`, `encrypted-media`,
`fullscreen`, `picture-in-picture` — die braucht der YouTube-Rahmen, den
`script.js:105–112` nach einem Klick erzeugt.
`clipboard-write` braucht die Kopierfunktion in `interaktiv.js`
(Abschnitt 4, „Kontaktdaten kopieren").

**Nebenbefund:** `script.js:108` setzt am Rahmen
`f.allow = 'accelerometer; autoplay; encrypted-media; picture-in-picture'`.
`accelerometer=()` im Kopfeintrag verbietet das aber für das ganze
Dokument **samt eingebetteter Rahmen** — ein `allow` am `<iframe>` kann
nicht zurückgeben, was oben verboten ist. Die Angabe `accelerometer` ist
dort wirkungslos. Für die Wiedergabe spielt es keine Rolle (sie zählt nur
bei 360-Grad-Videos), aber die beiden Dateien widersprechen sich.

**Die übrigen Kopfeinträge, einzeln geprüft:**

| Eintrag | Wert | Urteil |
|---|---|---|
| `Content-Security-Policy` | `default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self' mailto:; img-src 'self' data:; font-src 'self'; style-src 'self'; script-src 'self'; connect-src 'self'; frame-src https://www.youtube-nocookie.com; media-src 'self'; manifest-src 'self'; worker-src 'self'; upgrade-insecure-requests` | **gut** — kein `'unsafe-inline'`, weder bei `script-src` noch bei `style-src`; nachgeprüft: 0 Inline-Skripte, 0 `style=`, 0 `<style>` in allen 30 Seiten. `data:` bei `img-src` ist nötig für das 1×1-GIF in `index.astro:29` |
| `X-Content-Type-Options` | `nosniff` | gut |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | gut |
| `X-Frame-Options` | `SAMEORIGIN` | gut (Altbrowser; `frame-ancestors` ist die moderne Fassung) |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains` | gut; **ohne `preload`** — das ist eine Entscheidung, keine Nachlässigkeit, gehört aber begründet |
| `Cross-Origin-Opener-Policy` | `same-origin` | gut |
| `Cross-Origin-Resource-Policy` | `same-origin`, `cross-origin` für `/assets/og/*`, `/sitemap.xml`, `/robots.txt` | gut |
| Cache-Regeln | `/gebaut/*` ein Jahr `immutable`, alles andere kürzer | gut, der Kommentar bei Zeile 79–85 begründet die Ausnahme für die Schriften sauber |

**Fehlt in der CSP:** `report-to`/`report-uri`. Ohne Meldeweg merkt
niemand, wenn eine Regel im Alltag bricht.

---

### C-036 · Zwei `_headers`-Regeln treffen keine Datei

| | |
|---|---|
| Priorität | P3 klein |
| Seite | n. z. |
| Komponente | `public/_headers:118–120`, `:131–132` |
| Browser | n. z. |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Gemessen**
- `/ferienprogramm/ferienprogramm-og-image.jpg`: `ls dist/ferienprogramm/`
  enthält genau eine Datei, `index.html`. Das Bild existiert nicht —
  weder unter `public/` noch unter `dist/`. Die Regel ist wirkungslos.
- `/sitemap.xml`: `ls dist/sitemap*` liefert `sitemap-0.xml` und
  `sitemap-index.xml`. Eine Datei `/sitemap.xml` gibt es nicht. Hier ist
  die Regel jedoch **nicht** sinnlos: `public/_redirects:57` schreibt
  `/sitemap.xml` mit Status 200 auf `/sitemap-index.xml` um, und
  Cloudflare wendet `_headers` auf den angefragten Pfad an. Gegenprobe
  am Prüfserver: `/sitemap.xml` → 404, `/sitemap-index.xml` → 200 — der
  Python-Prüfserver kennt `_redirects` eben nicht. **Kein Befund.**
- Nicht abgedeckt bleibt dagegen `/sitemap-0.xml`. Genau diese Adresse
  nennt `sitemap-index.xml` als `<loc>`, Suchmaschinen holen sie also
  direkt. Sie fällt unter `/*` und bekommt `max-age=300` statt der 3 600
  Sekunden der Sitemap-Regel.

**Vermutete Ursache** Dieselbe Klasse Fehler wie E04 aus Runde 19
(„`/*.html` traf keine einzige echte Seite"): Regeln wurden nach dem
erwarteten Dateinamen geschrieben, nicht nach dem erzeugten. Ein
Prüfschritt, der jede Regel in `_headers` gegen `dist/` hält, würde das
künftig abfangen.

---

### C-037 · Hartkodierte Werte neben den Tokens

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | alle |
| Komponente | `src/styles/komponenten.css`, `seiten/hrt.css`, `grafik.css` u. a. |
| Browser | n. z. |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen** Alle CSS-Quellen einlesen, Kommentare durch
Leerzeichen ersetzen (Zeilennummern erhalten), `:root`-Blöcke
ausblenden, dann zählen.

**Gemessen**

| Was | Anzahl | Verteilung |
|---|---:|---|
| Hex-Farben (ohne `#fff`/`#000`) | **30** | `komponenten.css` 20 · `grafik.css` 7 · `seiten/hrt.css` 3 |
| `#fff` / `#000` | **32** | davon 12 in Masken/Verläufen (richtig), 12 als `background:#fff` (Karten) |
| `rgb()`/`rgba()`/`hsl()` direkt in Regeln | **86** | `komponenten.css` 38 · `seiten/hrt.css` 25 · `seiten/home.css` 11 |
| px-Abstände ohne Token (`margin`/`padding`/`gap`/`inset`/`top`…) | **180** | `komponenten.css` 64 · `seiten/hrt.css` 31 · je 12 in `abschnitte.css`, `grafik.css`, `home.css`, `legal.css`, `shop.css` |
| `font-size` ohne Token | **232** | `komponenten.css` 71 · `seiten/hrt.css` 35 · `grafik.css` 28 |

**Die Muster dahinter, nicht die Einzelfälle:**

1. **`rgba(245,245,244,…)` steht 58×** im Quelltext — das ist `--paper`
   mit wechselnder Deckkraft, in 11 verschiedenen Stufen (`.5`, `.6`,
   `.62`, `.65`, `.68`, `.7`, `.72`, `.78`, `.82`, `.94`, `.14`). Dazu
   `rgba(20,20,20,…)` 8× und `rgba(8,8,8,…)` 15×. Es fehlen Tokens für
   „Papier mit Deckkraft" — `tokens.css` kennt nur `--line`,
   `--line-dark` und ihre Varianten.
2. **`background:#fff` steht 12×** für Kartenflächen. `tokens.css` hat
   `--paper` (`#F5F5F4`) und `--paper-soft`, aber kein reines Weiß. Also
   wurde es jedes Mal hingeschrieben.
3. **`font-size` 232× ohne Token.** `tokens.css` definiert `--h1`, `--h2`,
   `--h3` und `--text` — vier Stufen für eine Seite mit 232 Schriftgrößen.
   Die Leiter deckt die Überschriften ab, aber nicht die Zwischengrößen
   (`.78rem`, `.86rem`, `.88rem`, `.92rem`, `.94rem`, `.98rem`,
   `1.05rem`…), und genau dort entstehen die Unterschiede, die
   `werkzeuge/schrift-pruefen.cjs` in früheren Runden gefunden hat.
4. **Zwei lokale Farbpaletten** als eigene Custom Properties:
   `--szene-*` (17 Werte, `komponenten.css:927–943`) und `--petrol*`
   (`seiten/hrt.css:17–18`, **noch einmal** bei `:361` — derselbe Wert
   `#081517` zweimal definiert). Als lokale Tokens ist das ein
   vertretbares Muster. Problematisch ist, dass sie die Hausfarbe
   doppeln: `--szene-blatt: #A84413` **ist** `--copper-dim`,
   `--szene-blatt-hell: #E8631F` **ist** `--copper`. Ändert jemand die
   Hausfarbe, bleibt die Szene auf der alten.
5. **Echte Einzelfälle** (10 Stück), die in `tokens.css` gehören:
   `#8C360D` (2×, der Hover-Ton von `--copper-dim`, `komponenten.css:39`
   und `:822`), `#9B2C12` (Fehlerfarbe im Formular,
   `komponenten.css:534`) und die sieben `hausschnitt-*`-Füllfarben
   (`grafik.css:853–862`), die dieselben Grauwerte wie `FARBE` in
   `haus.ts:31–39` sein sollen — dort als Zahlen, hier als Hex, an zwei
   Orten gepflegt.

**Urteil** Die 180 px-Abstände sind zum guten Teil in Ordnung: 2, 4, 6,
8, 12 px sind Feinwerte unterhalb der `--s1`-Stufe (8 px), und eine
Abstandsleiter, die bei 8 anfängt, braucht darunter nackte Zahlen. Die
Befunde sind **2**, **3** und **4** — dort fehlt der Token wirklich, und
dort entstehen die Abweichungen, die spätere Runden dann einzeln
nachmessen.

---

### C-038 · Keine Fehlerbehandlung in den sechs Seitenskripten, kein globaler Fänger

| | |
|---|---|
| Priorität | P3 klein |
| Seite | alle |
| Komponente | `public/js/*.js` |
| Browser | n. z. |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Gemessen**

| Datei | `try {` | `catch` | `addEventListener` | `querySelector` |
|---|---:|---:|---:|---:|
| `script.js` | 0 | 0 | 6 | 8 |
| `interaktiv.js` | 0 | 0 | 14 | 14 |
| `formular.js` | 0 | 0 | 2 | 8 |
| `hrt.js` | 0 | 1 | 15 | 14 |
| `shop.js` | 0 | 0 | 3 | 6 |
| `ferienprogramm.js` | 0 | 0 | 2 | 3 |
| `bewegung.ts` | 2 | 2 | 9 | 7 |
| `haus.ts` | 0 | 0 | 8 | 5 |

`window.onerror` / `addEventListener('error')`: **nirgends**.

**Einordnung, ehrlich:** Das ist weniger schlimm, als die Tabelle
aussieht.
- Jedes Skript beginnt mit einer Abfrage und steigt aus, wenn sein
  Element fehlt (`if (!knopf) return;`, `if (grid) {…}`). Das ist die
  richtige Form von Fehlerbehandlung für ein Seitenskript.
- Die Skripte liegen in getrennten `<script>`-Elementen. Wirft eines,
  laufen die anderen weiter. Die Sprengweite ist begrenzt.
- `bewegung.ts` hat seine zwei `try/catch` genau dort, wo etwas werfen
  kann: `decodeURIComponent` eines kaputt kodierten Ankers
  (`:55` und `:319`) — mit erklärendem Kommentar.
- `haus.ts` hat kein eigenes `try/catch`, **braucht aber keines**: die
  ganze Funktion läuft in einem `.then()`, dessen `.catch()` in
  `Haus.astro:111` jeden synchronen Wurf auffängt. Wirft
  `new THREE.WebGLRenderer()`, bleibt die SVG-Zeichnung sichtbar
  (`data-haus-bereit` wird nie gesetzt, `grafik.css:905` greift nicht)
  und die leer gebliebene Leinwand nimmt wegen
  `grafik.css:901 pointer-events:none` keine Klicks weg. **Geprüft:**
  auf `/raeume/` in Chromium mit SwiftShader keine einzige Konsolen- oder
  Seitenfehlermeldung.

**Der Befund** ist deshalb nur: es gibt keinen Weg, von einem Fehler beim
Besucher zu erfahren. Für eine Seite ohne Analysewerkzeug ist das
konsequent — aber dann sollte es irgendwo stehen, statt als Lücke zu
wirken.

---

### C-039 · Der Tracking-Stub hängt 39 Zuhörer an, die nichts tun

| | |
|---|---|
| Priorität | P3 klein |
| Seite | alle |
| Komponente | `public/js/script.js:82–89` |
| Browser | n. z. |
| Bildschirm | n. z. |
| Status | FEHLGESCHLAGEN |

**Gemessen** 39 Elemente mit `data-track` in `dist/`. `trackEvent()`
prüft `if (window.gtag)`; kein `gtag`, kein `googletagmanager`, kein
Matomo ist eingebunden (geprüft über alle `*.html` und `*.js` in `dist/`
— der einzige Treffer für „gtag" außerhalb von `script.js` steht im
Fließtext von `/datenschutz/`).

Runde 19 (B-R19-05) hat die Konsolenausgabe entfernt — richtig. Übrig
blieb eine Funktion, die garantiert nichts tut, plus ein Klickzuhörer je
`data-track`-Element. Kostet messbar nichts, steht aber für einen
Zustand, den niemand entschieden hat: Analyse kommt, oder sie kommt
nicht.

---

## Zahlen auf einen Blick

Alle Werte aus `dist/` vom 24.12.2026 09:41, nicht neu gebaut.

### JavaScript

| | roh | gzip |
|---|---:|---:|
| **Grundlast je Seite** (`script.js` + `interaktiv.js` + `Grundlayout`-Skript) | **19 732 B · 19,3 KB** | **7 294 B · 7,1 KB** |
| davon Kommentare in den ungebauten Dateien | 4 404 B · 4,3 KB | — |
| Alle ausgelieferten JS-Dateien zusammen | 901 004 B · 880,0 KB | 246 853 B · 241,1 KB |
| `three.module` (nur `/raeume/`, nachgeladen) | 742 280 B · 725,0 KB | 184 310 B · 180,0 KB |
| `gsap` + `ScrollTrigger` (nur `/raeume/`, nachgeladen) | 112 819 B · 110,2 KB | 44 425 B · 43,4 KB |
| Inline-`<script>` mit Code | **0 B** | — |
| `client:*`-Direktiven | **0** | — |

**JavaScript je Seite** (sofort geladen; `+` = nach dem ersten Bild nachgeladen)

| Seite | Dateien | sofort | nachgeladen |
|---|---:|---:|---:|
| **`/raeume/`** | 5 | **28,2 KB** | **+ 839,9 KB (226,6 KB gzip)** |
| **`/ferienprogramm/`** | 5 | **28,3 KB** | — |
| **`/kontakt/`** | 4 | **25,8 KB** | — |
| `/hrt/` | 4 | 25,7 KB | — |
| `/shop/` | 4 | 22,2 KB | — |
| alle übrigen 25 Seiten | 3 | 19,3 KB | — |

Die drei schwersten Seiten nach sofort geladenem JavaScript sind also
`/ferienprogramm/` (28,3 KB), `/raeume/` (28,2 KB) und `/kontakt/`
(25,8 KB). Rechnet man die nachgeladene 3D-Szene mit, liegt `/raeume/`
mit **868,1 KB** um das 31-fache vor allen anderen.

Zusätzlich je Seite 0,3 bis 6,6 KB `application/ld+json` als Daten im
Kopf (`/ferienprogramm/` 6 615 B, `/shop/` 4 360 B, `/raeume/` 3 868 B,
`/hrt/` 3 302 B) — kein ausführbarer Code.

### CSS

| | roh | gzip |
|---|---:|---:|
| `dist/gebaut/Grundlayout.DJl1jhZT.css` (alle 29 Seiten) | 128 650 B · 125,6 KB | 25 549 B · 24,9 KB |
| `dist/css/fonts.css` | 1 979 B | 949 B |
| `dist/css/ohne-js.css` (nur `<noscript>`) | 360 B | 279 B |
| **Summe** | **130 989 B · 127,9 KB** | **26 777 B · 26,1 KB** |
| Quelle (18 Dateien, 5 669 Zeilen, normalisiert ohne Kommentare) | 126,7 KB | — |
| je Seite tatsächlich greifend (Mittel über 29 Seiten) | **21,1 KB (16,7 %)** | — |

### Bilder

| | |
|---|---:|
| Dateien unter `dist/assets` | **285** |
| Summe | **11 282,9 KB · 11,0 MB** |
| davon von nichts referenziert | **83 Dateien · 2 716,3 KB · 2,65 MB** |
| tatsächlich auf einer Seite dargestellt | 108 Dateien · 5 009,3 KB |
| grob vermeidbar nach Darstellungsbreite | 821,7 KB |
| Dateien über 0,18 B/px (überzogene Qualität) | 13 · 1 030,9 KB |
| `<img>`-Elemente in `dist/` | 190 (+ 40 `<source>`) |
| davon ohne `width`/`height` | **0** |
| davon ohne `srcset` | 135 |
| davon ohne `loading` | 99 |
| davon ohne `decoding` | 97 |

### Schriften

| | |
|---|---:|
| Dateien | **2** (`archivo`, `bricolage`, beide variabel, beide lokal) |
| Summe | **76 176 B · 74,4 KB** |
| `font-display` | `swap` ✓ |
| `preload` | ✓ beide, auf jeder Seite |
| `unicode-range` | ✓ (latin-Satz) |
| Zeichen im cmap | 230 / 226 |
| verschiedene Zeichen im Seitentext | **114** |
| nach Subset auf den benutzten Vorrat | **48 500 B · 47,4 KB** (**−27,0 KB / −36,3 %**) |
| Zeichen im Text, die keine Schrift kennt | **2** (U+F0F0, U+202F) |

### Struktur

| | |
|---|---:|
| `.astro`-Dateien gesamt | **51** |
| davon Seiten | 30 |
| davon Komponenten | 20 |
| davon Layouts | 1 |
| `.astro` über 300 Zeilen | **9** |
| Zeilen `.astro` gesamt | 8 962 |
| Zeilen CSS gesamt | 5 669 (18 Dateien) |
| Zeilen JS/TS gesamt | 1 868 (13 Dateien) |
| CSS-Regelblöcke | 1 489 |
| geprüfte CSS-Selektoren | 1 739 |
| **tote CSS-Regeln** | **164** (138 ganz + 26 teilweise) = **11,0 KB / 8,7 %** |
| davon zweifelsfrei (Klasse existiert nirgends) | 33 Regeln |
| Fehlalarme des Werkzeugs, von Hand aussortiert | 18 |
| **`!important`** | **19 Vorkommen in 11 Zeilen** — 14 begründet, 5 nicht |
| Selektoren über 3 Klassen oder über 4 Kombinatoren | 10 |
| Selektoren doppelt mit widersprüchlichen Werten | 8 (10 Eigenschaften) |
| Doppelte Eigenschaft im selben Block | **0** |
| Hartkodiert: Hex / rgba / px-Abstände / font-size | 30 / 86 / 180 / 232 |
| Abhängigkeiten (direkt) | 4 — genau die erlaubten |
| installierte Pakete | 163 |
| `npm audit --omit=dev` | 5 (2 hoch, 3 mittel) — alle nur zur Bauzeit |
| Sprite-Symbole definiert / angefordert | 25 / 15 |
| Dateien unter `src/`, die nichts importiert | 2 (`team.json`, `teaser.json`) |

---

## Was ich nicht prüfen konnte

| Punkt | Grund |
|---|---|
| Verhalten in Safari/WebKit | In dieser Umgebung ist WebKit zwar laut Einweisung vorhanden, meine Messungen liefen aber durchweg in Chromium 1243, weil die Codequalitätsfragen browserunabhängig sind. Wo ein Befund browserabhängig sein könnte (C-030, U+00AD in Überschriften), steht es dort. |
| Ob U+00AD in Bricolage-Überschriften wirklich auffällt | Nur der cmap wurde geprüft, kein Bild einer getrennten Überschrift. Gehört in einen Sichttest. |
| Wirkung der Kopfeinträge auf Cloudflare | `public/_headers` und `public/_redirects` wurden gelesen und gegen `dist/` gehalten. Ob Cloudflare sie genau so anwendet, lässt sich nur auf der Vorschauadresse prüfen, und die ist vom Netz dieser Umgebung gesperrt (bekannter Punkt R-08). |
| `npm audit fix` | Nicht ausgeführt — das hätte `package-lock.json` verändert, und ich ändere keine Datei. |
| Ob die 2,65 MB nicht referenzierter Bilder wirklich weg können | Gemessen ist, dass nichts im ausgelieferten Stand darauf verweist. Ob Nils sie noch braucht (z. B. als Vorrat für die Shop-Seite), ist eine Sachfrage. |

---

Zusammenfassung: 39 Befunde (P0: 0, P1: 2, P2: 18, P3: 19). Geprüft: Komponentenstruktur aller 51 `.astro`-Dateien, Hydration und ausgeliefertes JavaScript aller 30 Seiten, CSS-Architektur mit Schichtentreue, Spezifität, Doppelungen und Tokens, toter CSS- und JS-Code mit Handnachprüfung, Abhängigkeiten samt `npm audit`, alle Einstellungen in `astro.config.mjs`, 285 Bilddateien mit nativer Auflösung gegen tatsächlich gerenderte Breite bei drei Bildschirmbreiten und zwei Pixeldichten, beide Schriftdateien mit Subset-Rechnung, `public/_headers` samt CSP, `noopener`, Inline-Handlern und Geheimnissen, SEO-Metadaten und strukturierte Daten aller 30 Seiten gegen schema.org, Fehlerbehandlung aller acht Skriptdateien. Nicht geprüft: Safari/WebKit (alle Messungen in Chromium 1243), das Bild einer getrennten Überschrift in Bricolage (nur cmap geprüft), die Wirkung der Kopfeinträge auf der echten Vorschauadresse (`*.pages.dev` ist vom Netz dieser Umgebung gesperrt, bekannter Punkt R-08), `npm audit fix` (hätte `package-lock.json` verändert).
