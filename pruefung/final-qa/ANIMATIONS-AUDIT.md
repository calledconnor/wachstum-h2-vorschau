# Animations-Audit · Abschnitte 8, 11, 20

Motion-Design-Engineer, Abschlussprüfung Runde 20.
Stand des Repositorys: `claude/relaxed-euler-00lcsx`, Commit `293e559`.
Geprüft gegen `dist/` über `http://127.0.0.1:8097` (kein Neubau).

Playwright 1.63.0, alle drei Engines headless im Linux-Container:
**Chromium** (`--no-sandbox`), **Firefox**, **WebKit**.
Bildschirmgrößen 390 × 844 und 1440 × 900, zusätzlich 320 × 568 und
844 × 390 (Querformat) für die Haftbereiche.

Messwerte als JSON unter `pruefung/final-qa/messwerte/animation-*.json`.

> **Trennung:** Alles unter „Gemessen" stammt aus einem tatsächlich
> durchgeführten Lauf. Urteile sind als *beurteilt* gekennzeichnet.
> Nicht durchgeführte Prüfungen stehen als `NICHT GETESTET` mit Grund.

---

## 0 · Was der Browser kann — die Grundlage für alles Weitere

Gemessen mit `CSS.supports()` auf jeder der 20 geprüften Seiten
(`animation-inventar.json`):

| Fähigkeit | Chromium | Firefox | WebKit |
|---|---|---|---|
| `animation-timeline: view()` | **ja** | **nein** | **ja** |
| `animation-timeline: scroll(self inline)` | **ja** | **nein** | **ja** |
| `timeline-scope: --a` | **ja** | **nein** | **ja** |
| `document.startViewTransition` | ja | ja | ja |
| `html.bewegt` nach dem Laden | ja | ja | ja |

**Das ist der wichtigste Einzelbefund dieses Berichts:** Firefox kann
keine einzige der scroll-gebundenen CSS-Animationen. Dort fällt
**jede** Animation hinter `@supports (animation-timeline: …)` ersatzlos
aus — zwölf von dreiunddreißig. Der gesamte Abschnitt 1 dieses Berichts
prüft deshalb für jede einzelne, ob der Ruhezustand vollständig ist.

Ergebnis vorweg: **er ist es, mit zwei Ausnahmen** (A-002, A-003), und
keine davon versteckt Inhalt.

---

## 1 · Vollständiges Animationsinventar

33 Animationen in vier Gruppen. Spalte „Firefox" sagt, was passiert,
wenn `@supports` scheitert.

### 1.1 Scroll-gebundene CSS-Animationen (`animation-timeline`)

Alle liegen hinter `@supports (animation-timeline: view())` **und**
`@media (prefers-reduced-motion: no-preference)`, alle tragen
`animation-duration: 1ms`, `animation-timing-function: linear`,
`animation-fill-mode: both` — die Zeitleiste, nicht die Dauer, steuert
den Ablauf. Die Einzelschreibweise statt der Kurzform ist Absicht: der
Minifizierer faltet `animation` samt Zeitleiste sonst zu einer Zeile,
die kein Browser mehr versteht (Kommentar `grafik.css:318`).

| # | Name | Datei : Zeile | Komponente | Auslöser · Bereich | Eigenschaften | Zweck in einem Satz | Firefox (kein `view()`) |
|---|---|---|---|---|---|---|---|
| 1 | `chronikLinieHoch` | `src/styles/grafik.css:322` | `grafik/Chronik.astro` (`/`, `/ueber-uns/`) | Scroll, `entry 10% → cover 40%` | `transform: scaleY(0→1)` | Die Zeitachse der Firmengeschichte zeichnet sich beim Hereinscrollen senkrecht nach | Linie steht sofort vollständig · **i. O.** |
| 2 | `chronikLinieQuer` | `src/styles/grafik.css:345` (Keyframes), zugewiesen `:297` | dieselbe, ab 640 px Feldbreite | — | `transform: scaleX(0→1)` | Waagerechte Fassung derselben Linie | **läuft nie** — siehe **A-001** |
| 3 | `chronikRing` | `src/styles/grafik.css:331` | `Chronik.astro`, Ringe je Jahr | Scroll, `entry 10% → cover 45%`, gestaffelt bis `entry 26% / cover 65%` | `opacity: 0 → 1` | Die Jahresmarken erscheinen nacheinander, der Reihe nach | Ringe stehen bei `opacity: 1` · **i. O.** (gemessen) |
| 4 | `eskalationSatz` | `src/styles/grafik.css:572` | `grafik/Eskalation.astro` (`/hrt/`) | Scroll, drei Stufen `entry 15/35/60 %` | `opacity 0→1`, `translateY 8px→0` | Die drei Sätze der Eskalationsstufe treten einzeln auf | `opacity: 1`, `transform: none` · **i. O.** (gemessen) |
| 5 | `eskalationNaeher` | `src/styles/grafik.css:588` | dieselbe, Figur „Gegenüber" | Scroll, `entry 20% → cover 25%` | `translateX: 0 → -150px` | Das Gegenüber rückt sichtbar näher — der Kern der Grafik | Figur steht auf `-150px`, also bereits nah · **i. O.** (gemessen) |
| 6 | `eskalationLinie` | `src/styles/grafik.css:597` | dieselbe, Distanzlinie | Scroll, `entry 20% → cover 25%` | `scaleX 1→.34`, `stroke ink→copper` | Die Distanz schrumpft und färbt sich | `scaleX(.34)`, Kupfer · **i. O.** (gemessen) |
| 7 | `kompassFuellen` | `src/styles/grafik.css:708` | `grafik/HrtKompass.astro` (`/hrt/`) | Scroll, **je Modul eigene Zeitleiste** über `timeline-scope`/`view-timeline-name`, `entry 60% → contain 40%`; nur ab 900 px | `stroke-dashoffset: 1000 → 0` | Der Ring färbt genau das Segment, dessen Modul man gerade liest | Alle sechs Bögen voll gezeichnet (`dashoffset: 0`) · **i. O.** (gemessen) |
| 8 | `distanzRing` | `src/styles/grafik.css:802` | `grafik/Distanzringe.astro` (`/hrt/`) | Scroll, je Distanz eigene Zeitleiste, `entry 70% → contain 30%`; nur ab 900 px | `opacity .28→1`, `stroke-width 1→2` | Der Ring, dessen Distanz man liest, tritt hervor | Alle fünf Ringe bleiben bei `opacity .28` · **A-002** |
| 9 | `distanzWeg` | `src/styles/grafik.css:821` | dieselbe, Figur „Anderer" | Scroll, `entry 0% → exit 100%` | `translateX 200 → 14 → 200` | Der Andere kommt heran und geht wieder — eine Begegnung | Figur steht fest auf `150px` (Ruhelage aus `:753`) · **i. O.** (gemessen) |
| 10 | `bandAuf` | `src/styles/grafik.css:1006` | `grafik/Jahresband.astro` (`/ferienprogramm/`) | Scroll, `entry 40% → entry 90%` (Balken 1: `entry 55% → cover 5%`) | `transform: scaleX(0→1)` | Jeder Ferienabschnitt wächst einmal auf seine Länge | Balken voll, `opacity 1` · **i. O.** (gemessen) |
| 11 | `bandAufHoch` | `src/styles/grafik.css:1016` | dieselbe, stehende Fassung ≤ 700 px | wie 10 | `transform: scaleY(0→1)` | dto. senkrecht fürs Handy | **i. O.** |
| 12 | `bandRand` | `src/styles/grafik.css:448` | `.abschnitte-band` (`/hrt/`) | **`scroll(self inline)`** — waagerechtes Scrollen der Leiste selbst, `cover 85% → 100%` | `mask-image` | Der Verlauf am rechten Rand verschwindet, sobald das Ende erreicht ist | Verlauf bleibt stehen · **A-003** (kosmetisch) |
| 13 | `hrtFilmWeg` | `src/styles/seiten/hrt.css:142` | `/hrt/` Kopfbereich, Filmebene | Scroll, `exit 0% → exit 100%`, gemeinsame Zeitleiste `--hrt-kopf` | `translate -50% → -14%`, `opacity 1→0` | Der Film wandert langsamer weg als die Seite — Tiefenwirkung | `translate: 0 -50%`, `opacity 1` · **i. O.** (gemessen) |
| 14 | `hrtGrundWeg` | `src/styles/seiten/hrt.css:147` (+ Neufassung `:509` für ≤ 900 px) | dieselbe, Grundfläche | wie 13 | `translate`, `opacity` | zweite Geschwindigkeit derselben Bewegung | **i. O.** (gemessen) |
| 15 | `hrtTextWeg` | `src/styles/seiten/hrt.css:152` | dieselbe, Textebene | wie 13 | `translate 0 → -40px`, `opacity 1 → .25` | Der Text zieht nach oben ab, dritte Geschwindigkeit | `translate: none`, `opacity 1` · **i. O.** (gemessen) · siehe **A-004** |

Besonderheit zu 13–15: diese drei tragen **keine** eigene
`animation-duration`. Gemessen gilt in Chromium und WebKit
`duration: auto`, die Animation füllt also exakt ihren Zeitleistenbereich
— das ist richtig, weicht aber von der Schreibweise aller übrigen zwölf
(`1ms`) ab. Siehe **A-010**.

### 1.2 Einmalige CSS-Animationen beim Laden

| # | Name | Datei : Zeile | Auslöser | Dauer | Eigenschaften | Zweck | Reduced Motion |
|---|---|---|---|---|---|---|---|
| 16 | `heroTitel` | `src/styles/seiten/home.css:80` | Laden, `/` | 1100 ms | `opacity`, `translateY 22px`, `scale .97`, **`filter: blur(10px)`** | Die Überschrift fährt aus der Unschärfe heran | `animation:none !important` + `opacity/transform/filter` zurückgesetzt (`home.css:162`) · **i. O.** |
| 17 | `claimZeile` | `src/styles/seiten/home.css:91` | Laden, `/`, 300 ms Verzug | 400 ms | `opacity`, `translateY 8px` | Die Unterzeile kommt in einem Stück nach | wie 16 · **i. O.** |
| 18 | `hrtFilmAuf` | `src/styles/seiten/hrt.css:110` | Laden, `/hrt/`, 150 ms Verzug | 1000 ms | `clip-path: inset(14% 50%) → inset(0)`, `opacity` | Der Film öffnet sich aus der Mitte | `animation:none` (`hrt.css:522`) · **i. O.** |
| 19 | `hrtRingZeichnen` | `src/styles/seiten/hrt.css:117` | Laden, `/hrt/`, 5 Ringe à 120 ms Verzug | 1100 ms | `stroke-dashoffset`, `opacity` | Die Distanzringe zeichnen sich einmal | `animation:none` · **i. O.** |
| 20 | `heranfahren` | `src/styles/komponenten.css:288` | Laden, `.photo-loop.single img` — **10 Seiten** | 3000 ms | `transform: scale(1.045 → 1)` | Der eine Bewegungsmoment einer Leistungsseite, dann Ruhe | `animation:none` (`komponenten.css:320`) · **i. O.** |

### 1.3 Dauerschleifen

| # | Name | Datei : Zeile | Wo | Dauer | Eigenschaften | Zweck | Pause? |
|---|---|---|---|---|---|---|---|
| 21 | `photoLoop` | `src/styles/komponenten.css:264` | `.photo-loop img`, 2 Seiten, 4 Bilder mit −8/−16/−24 s Verzug | **32 s, `infinite`** | `opacity`, `transform: scale(1.02→1.12)` | Die vier Hero-Fotos wechseln ineinander | Kein Sichtbarkeits-Stopp · **A-005** |
| 22 | `kenBurns` | `src/styles/seiten/home.css:113` | `.hero-home .photo-loop img` | **30 s, `infinite alternate`** | `transform: scale(1 → 1.08)` | Langsames Heranfahren am Startbild | Kein Sichtbarkeits-Stopp · **A-005** |
| 23 | `falterZug` | `src/styles/komponenten.css:1026` | `.szene-wachstum .falter-flug`, 5 Falter (`/`, `/coaching/`, `/aktuelle-kurse/`) | 15–23 s, `infinite` | `transform: translate()`, `opacity` | Die Falter fliegen ihre Bahn und kehren unsichtbar zurück | **nur `.im-bild`** · geprüft, siehe 4.3 |
| 24 | `falterPendel` | `src/styles/komponenten.css:1029` | dieselben, Körper | 3,3–5,1 s, `infinite alternate` | `translateX ±5px` | Querpendeln im Flug | wie 23 |
| 25 | `falterSchlag` | `src/styles/komponenten.css:1032` | dieselben, 10 Flügel | **0,42–0,58 s, `infinite alternate`** | `transform: scaleX(1 → .42)` | Flügelschlag | wie 23 |

Gemessen auf `/`: 5 × `falterZug` + 5 × `falterPendel` + 10 × `falterSchlag`
= **20 gleichzeitig laufende Dauerschleifen**, dazu `kenBurns` und
4 × `photoLoop`. Siehe 4.3 und **A-005**.

### 1.4 Übergänge (`transition`) — 60 Deklarationen

Vollständige Liste je Datei (`grep -c transition`):
`komponenten.css` 26 · `seiten/home.css` 8 · `seiten/hrt.css` 5 ·
`seiten/raeume.css` 4 · `seiten/ferien.css` 4 · `global.css` 4 ·
`seiten/shop.css` 3 · `grafik.css` 3 · `seiten/legal.css` 2 ·
`reset.css` 1. Die tragenden:

| Klasse | Datei : Zeile | Auslöser | Dauer | Eigenschaften | Zweck |
|---|---|---|---|---|---|
| `.reveal`, `.staffel > *` | `komponenten.css:1344` | `IntersectionObserver` entfernt `data-aus` | **320 ms** (`--bew-dauer`), Staffel `+ n × 60 ms`, höchstens 4 Kinder | `opacity`, `transform` (max. **12 px**, `--bew-weg`) | Abschnitte blenden beim Hereinscrollen ein |
| `.kunden-list a` + `::before` | `home.css:135, 142` | Hover / `:focus-visible` | 200 / 220 ms | `color`, `padding-left`, `background`, `scaleY` | Kupferbalken fährt beim Zeigen ein |
| `.hero-wechsel` | `home.css:185` | Zeiger ruht 380 ms auf einem Listeneintrag | 550 / 1200 ms | `opacity`, `transform: scale` | Das Startbild zeigt, worauf man zeigt |
| `.abschnitte-band a` | `grafik.css:435` | Hover / `aria-current` | 180 ms | `color`, `border-color` | Mitlaufende Markierung |
| `.hrt-raeume figure:hover img` | `hrt.css:298` | Hover | 500 ms | `transform: scale(1.035)` | Bild tritt leicht hervor |
| `.raum-bild img`, `.raeume-bild img` | `raeume.css:73, 104` | Hover | 300 ms | `filter` | dto. |
| `.ferien-pfeil` | `ferien.css:80` | `<details>` auf/zu | 200 ms | `transform: rotate(90deg)` | Klappe zeigt ihren Zustand |
| `.btn .icon` | `komponenten.css:1420` | Hover | 180 ms | `transform: translateX(2px)` | Der Pfeil im Knopf rückt nach |
| `.kopieren.fertig` | `interaktiv.js` + CSS | Klick, 1800 ms Rückstellung | — | Text/Klasse | „kopiert" als Rückmeldung |

Globale Abschaltung: `reset.css:8–10` setzt bei
`prefers-reduced-motion: reduce` für **alle** Elemente
`animation-duration: .001ms`, `animation-iteration-count: 1`,
`transition-duration: .001ms` — ein Sicherheitsnetz unter allen
Einzelregeln.

### 1.5 JavaScript-gesteuerte Bewegung

| Datei | Funktion | Mechanik | Dauerlast |
|---|---|---|---|
| `src/scripts/bewegung.ts:136` | `starte()` — Einblenden | Markiert beim Laden nur, was **unter** dem Fenster steht, mit `data-aus`; `IntersectionObserver` (`threshold 0`, `rootMargin 0 0 -6% 0`) nimmt es wieder weg | Hängt sich selbst aus, sobald die Merkliste leer ist (`aufraeumen()`) |
| dto. `:190` | Fangnetz | Ein `requestAnimationFrame` pro Scrollbild, läuft **über die Merkliste**, nicht über das Dokument | entfällt nach dem Durchscrollen |
| dto. `:270` | `lesefortschritt()` | 3-px-Strich `position:fixed` oben; `scaleX` aus `scrollY/max`, auf 0…1 begrenzt | rAF pro Scrollbild, dauerhaft |
| dto. `:306` | `abschnittsleiste()` | `IntersectionObserver` `rootMargin -40% 0 -55%`; der **oberste** sichtbare Abschnitt gewinnt | dauerhaft, aber ereignisgesteuert |
| dto. `:384` | `szenenSichtbarkeit()` | Setzt `.im-bild` an `.szene-wachstum`, `rootMargin 48px`; nimmt sie im versteckten Tab weg | dauerhaft |
| `public/js/interaktiv.js:17` | Kopfhöhe | `ResizeObserver` an `.site-header`, schreibt `--kopfhoehe` | dauerhaft |
| `public/js/interaktiv.js:138` | „Nach oben" | Nur ab `scrollHeight > 3 × innerHeight`; `IntersectionObserver` auf den Fuß + Scroll-Hörer | dauerhaft |
| `public/js/interaktiv.js:208` | Hero-Wechsel | Scroll-Hörer setzt 350 ms Ruhefenster, damit das Bild beim Scrollen nicht springt | dauerhaft, nur `/` |
| `public/js/hrt.js:19` | Kopf-Zeiger | `pointermove` → **ein** `requestAnimationFrame`, gedrosselt | nur `/hrt/`, nur bei Zeigerbewegung |
| `public/js/hrt.js:129` | Abschnittsmarke | `IntersectionObserver` | nur `/hrt/` |
| `public/js/shop.js:50` | Bereichsleiste | `IntersectionObserver` | nur `/shop/` |
| `src/scripts/haus.ts` | Haus-Szene | Three.js + GSAP/ScrollTrigger, dynamisch nachgeladen | nur `/raeume/`, siehe eigenes WebGL-Audit |

Vorprüfung vor dem Nachladen der Szene (`Haus.astro:84–121`): WebGL2,
`deviceMemory ≥ 4`, kein `saveData`, keine reduzierte Bewegung —
sonst bleibt die isometrische Zeichnung stehen. Gemessen: in Firefox
(kein WebGL2 im Container) entsteht **keine** `.haus-leinwand`, die
Zeichnung steht mit `opacity: 1` · **i. O.**

---

## 2 · Zustandsprüfung nach jedem Scrolltest

Nach **jedem** Testschritt und 2 s Ruhe werden alle Textelemente
(`h1…h5, p, li, a, td, th, dt, dd, summary, figcaption, blockquote,
label, button, strong, text, tspan`) mit Text ≥ 2 Zeichen geprüft:

* **effektive Deckkraft** als Produkt über die ganze Vorfahrenkette → Befund bei `< 0,9`
* `visibility: hidden` / `collapse` irgendwo in der Kette
* `transform`-/`translate`-Versatz **> 20 px**

Gezählt wird nur, was wirklich im Fenster steht (`bottom > 0` und
`top < innerHeight − 8`, dieselbe Grenze wie das Fangnetz in
`bewegung.ts:194`). Absichtlich zugeklappte Behälter
(`.mobile-menu`, `.sub-menu`, `dialog`, `[popover]`, `[inert]`, `.lupe`,
`.hero-wechsel`) sind ausgenommen — sie sind kein Animationsbefund.
Der Nullabgleich im Ruhezustand ergab auf allen geprüften Seiten
**0 Treffer** in allen drei Engines, der Detektor erzeugt also keine
Fehlalarme.

### Ergebnis: 8 Seiten × 2 Größen × 3 Engines × 12 Szenarien

| Szenario | Was gemacht wurde | Ergebnis |
|---|---|---|
| sehr langsames Scrollen | 150 Schritte à 20 px, 40 ms Pause | **0 Befunde** in allen drei Engines, beide Größen |
| sehr schnelles Scrollen | ganze Seite in 3 Sprüngen | **0 Befunde** |
| ruckartiges Scrollen | 10 Wechsel vor/zurück (+25 % / −12 %) | 1 Treffer auf `/raeume/` — **kein Befund**, siehe 2.1 |
| Richtungswechsel mitten in der Animation | 40-px-Schritte hinab bis 1400 px, dann zurück bis 600 px | 1–2 Treffer auf `/hrt/` → **A-004** |
| Anhalten mitten in der Animation, 3 s Ruhe | Sprung auf 40 %, kleiner Nachsatz auf 42 %, 3 s warten | **0 Befunde** — nichts bleibt halb stecken |
| Rückwärts bis ganz nach oben | `scrollTo(0,0)`, 1,2 s Ruhe | **0 Befunde** |
| erneut herunter | danach wieder in 3 Sprüngen nach unten | **0 Befunde** — alles läuft korrekt erneut |
| Fenstergröße ändern mitten in der Animation | 390→360 bzw. 1440→1100 und zurück | 1–3 Treffer auf `/raeume/` — **kein Befund**, siehe 2.1 |
| Tabwechsel während der Animation | `visibilitychange` auf `hidden`, 1,5 s, zurück auf `visible`, 120 px weiterscrollen | **0 Befunde** |
| Reload mitten auf der Seite | Reload bei 55 % der Höhe | **0 Befunde**; Scroll-Restoration exakt: siehe 2.2 |
| ohne JavaScript | alle `*.js` per `route()` abgewiesen, dann bei 30/60/95 % geprüft | **0 Befunde**, `html.bewegt` = `false` auf allen 16 Seiten-/Größen-Kombinationen |
| `prefers-reduced-motion: reduce` | eigener Kontext, bei 30/60/100 % geprüft | **0 Befunde**; eine Restanimation: **A-003** |

### 2.1 `/raeume/`: „EG / OG / DG" mit `visibility: hidden` — **kein Befund**

Gemessen in Chromium und WebKit bei `ruckartig`, `groesse-aendern` und
`reload-mitten`, **nicht** in Firefox. Ursache gefunden:
`src/styles/grafik.css:905`

```css
[data-haus-bereit] .haus-schnitt .hausschnitt-svg{ visibility:hidden; }
```

Sobald die Three.js-Szene steht, wird die isometrische Ersatzzeichnung
samt ihren Etagenschildern verborgen — **mit `visibility`, nicht mit
`display`**, damit der Platz erhalten bleibt und nichts springt. An
derselben Stelle steht dann die Leinwand (gemessen: `.haus-leinwand`
420 × 525 px, `opacity: 1`). In Firefox fehlt WebGL2 im Container, die
Marke wird nie gesetzt, die Zeichnung bleibt sichtbar. **Richtiges
Verhalten, bewusst gebaut.**

### 2.2 Scroll-Restoration nach Reload — vollständig in Ordnung

Gemessen auf allen 8 Seiten × 2 Größen × 3 Engines, `scrollY` vor und
nach dem Reload:

| Seite | 390 × 844 | 1440 × 900 |
|---|---|---|
| `/` | 3909 → 3909 | 2572 → 2572 |
| `/hrt/` | 12438 → 12438 | 8934 → 8934 |
| `/defence/` | 6634 → 6634 | 4330 → 4330 |
| `/ferienprogramm/` | 4187 → 4187 | 2992 → 2992 |
| `/ueber-uns/` | 4051 → 4051 | 3040 → 3040 |
| `/raeume/` | 6170 → 6170 | 5029 → 5029 |
| `/shop/` | 7535 → 7535 | 5037 → 5037 |
| `/kontakt/` | 984 → 984 | 410 → 410 |

Abweichung in allen 48 Fällen: **0 px**. Firefox und WebKit
gleichlautend (± 70 px Seitenhöhe durch Schriftmetrik). Kein Element
blendet nach dem Reload nach — `bewegung.ts:139–148` markiert nur, was
beim Laden **unter** dem Fenster steht, und das greift auch bei
wiederhergestellter Scrollposition.

---

## 3 · Befunde

### A-001 · Die waagerechte Chronik-Linie zeichnet sich nicht — die senkrechte Animation überschreibt sie

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/ueber-uns/`, `/` |
| Komponente | `src/components/grafik/Chronik.astro`, `.chronik-punkt::before` |
| Browser | Chromium, WebKit (in Firefox läuft gar keine Animation) |
| Bildschirm | ab ca. 1024 × 800 (Feldbreite `.chronik-punkte` ≥ 640 px) |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/ueber-uns/` in Chromium bei 1440 × 900 öffnen.
2. Zur Chronik scrollen.
3. Rechnerisch: `getComputedStyle(el, '::before').animationName` auslesen.

**Erwartet** Ab 640 px Feldbreite liegt die Linie waagerecht
(`height: 1px`, `width: 365px`, `transform-origin: 0px 0.5px`). Sie soll
dann mit `chronikLinieQuer` (`scaleX(0→1)`) von links nach rechts
gezeichnet werden — so steht es in `grafik.css:297` und der Keyframe
existiert (`:345`).

**Tatsächlich** Es läuft `chronikLinieHoch` (`scaleY(0→1)`). Eine
1 px hohe waagerechte Haarlinie in der Y-Achse zu skalieren bewirkt
keine Zeichenbewegung: die Linie ist zunächst 0 px hoch, also gar nicht
da, und wird dann 1 px hoch. Statt sich aufzubauen, **erscheint sie
schlagartig in voller Länge**.

**Gemessen** `/ueber-uns/`, `.chronik-punkt::before`:

| Browser | Breite | Feldbreite | `height` | `transform-origin` | `animation-name` | `animation-duration` | `animation-timeline` |
|---|---|---|---|---|---|---|---|
| Chromium | 390 | 350 | 78,34 px | `0.5px 0px` | `chronikLinieHoch` | `0.001s` | `view()` |
| Chromium | 1024 | 922 | **1 px** | `0px 0.5px` | **`chronikLinieHoch`** | `0.001s` | `view()` |
| Chromium | 1440 | 1072 | **1 px** | `0px 0.5px` | **`chronikLinieHoch`** | `0.001s` | `view()` |
| WebKit | 1440 | 1072 | **1 px** | `0px 0.5px` | **`chronikLinieHoch`** | `0.001s` | `view()` |
| Firefox | 1440 | 1072 | 1 px | `0px 0.5px` | `chronikLinieQuer` | **`0s`** | — |

Bei 390 px ist das Verhalten richtig: die Linie ist dort 78 px **hoch**
und 1 px breit, `scaleY` ist die passende Achse.

**Vermutete Ursache** Kaskade. Beide Regeln treffen dasselbe
Pseudoelement mit gleicher Spezifität:

* `src/styles/grafik.css:297` — innerhalb `@container chronik (min-width:640px)`: `html.bewegt .chronik-punkt::before{ animation-name:chronikLinieQuer; }`
* `src/styles/grafik.css:322` — innerhalb `@supports (animation-timeline: view())` + `@media (prefers-reduced-motion: no-preference)`: `animation-name:chronikLinieHoch;`

`@container`, `@supports` und `@media` erhöhen die Spezifität **nicht**.
Also entscheidet die Dokumentreihenfolge, und Zeile 322 steht hinter
Zeile 297. Die Zuweisung in Zeile 297 ist wirkungslos.
Nebenwirkung in Firefox: dort gewinnt Zeile 297, aber ohne
`animation-duration` (0 s) und ohne Zeitleiste — eine tote Deklaration.

---

### A-002 · Die fünf Distanzringe bleiben in Firefox dauerhaft blass

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/hrt/` |
| Komponente | `src/components/grafik/Distanzringe.astro`, `.distanzen-ring` |
| Browser | **Firefox** (und jeder Browser ohne `animation-timeline`) |
| Bildschirm | 1440 × 900 (ab 900 px, wo die Animation vorgesehen ist) |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/hrt/` in Firefox bei 1440 × 900 öffnen.
2. Zum Abschnitt „Die fünf Distanzen" scrollen und ganz durchscrollen.
3. `opacity` und `stroke-width` der fünf `.distanzen-ring` lesen.

**Erwartet** Wie beim Kompass (Animation 7), der im Rückfall
**vollständig gefüllt** dasteht, sollten die Ringe ohne Animation ihren
Endzustand zeigen — also deutlich sichtbar sein. Der Kommentar zum
Kompass sagt das ausdrücklich: „Ohne diese Technik … sind alle Segmente
gefuellt. Es fehlt dann nichts, nur die Zuordnung." Für die Distanzringe
fehlt das Gegenstück.

**Tatsächlich** Die Ringe bleiben im Grundzustand aus
`src/styles/grafik.css:745` (`opacity:.28; stroke-width:1`). Die Grafik
wirkt auf dem großen Bildschirm, als wäre sie nicht fertig geladen.

**Gemessen** `.distanzen-ring`, nach vollständigem Durchscrollen:

| Browser | 1440 × 900 | 390 × 844 |
|---|---|---|
| Chromium | `opacity 1`, `stroke-width 2px` | `opacity .28`, `1px` |
| WebKit | `opacity 1`, `stroke-width 2px` | `opacity .28`, `1px` |
| **Firefox** | **`opacity .28`, `1px`** | `opacity .28`, `1px` |

**Einordnung** Kein Inhaltsverlust: die fünf Distanzen stehen vollständig
als Text in `.distanzen-liste`, mit Nummer, Titel und Satz. Nur die
begleitende Zeichnung bleibt blass. Deshalb P2 und nicht P1.
Bei 390 px ist `.28` der beabsichtigte Zustand (die Animation ist dort
per `@media (min-width:900px)` bewusst aus) — der Befund betrifft nur
den großen Bildschirm in Firefox.

**Vermutete Ursache** `src/styles/grafik.css:745` setzt den blassen
Grundzustand; der Endzustand existiert nur als Keyframe `distanzRing`
(`:831`) innerhalb des `@supports`-Blocks. Es fehlt ein
`@supports not (animation-timeline: view())`-Zweig (oder ein
`@media (min-width:900px)`-Grundzustand), der die Ringe ohne Animation
auf `opacity 1 / stroke-width 2` stellt.

---

### A-003 · `bandRand` ist die einzige Animation, die reduzierte Bewegung nicht abschaltet

| | |
|---|---|
| Priorität | P3 klein |
| Seite | `/hrt/` |
| Komponente | `.abschnitte-band`, `src/styles/grafik.css:446–455` |
| Browser | Chromium, WebKit |
| Bildschirm | 390 × 844 und 1440 × 900 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/hrt/` mit `prefers-reduced-motion: reduce` öffnen.
2. `document.getAnimations().filter(a => a.playState === 'running')`.

**Erwartet** Bei reduzierter Bewegung läuft keine Animation mehr.

**Tatsächlich** Genau eine bleibt übrig:
`{"name":"bandRand","dauer":0.001,"ziel":"ul.abschnitte-band"}` —
gemessen in Chromium und WebKit, bei beiden Bildschirmgrößen.
In Firefox stattdessen nur die durch `reset.css` auf 0,001 ms
gekürzten `CSSTransition`-Objekte (das ist richtiges Verhalten).

**Gemessen** `animation-szenen-chromium.json` →
`/hrt/ @390x844 → szenen → reduced-motion → laufendeAnimationen`.

**Einordnung** Die Animation verändert nur `mask-image`, also die
Breite des Ausblendverlaufs am rechten Rand der Abschnittsleiste, und
sie ist an die **Scrollposition der Leiste** gebunden, nicht an die Zeit.
Wahrgenommene Bewegung entsteht dadurch praktisch nicht. Trotzdem ist
es die einzige Stelle, an der `prefers-reduced-motion` ins Leere läuft:
Der `@supports`-Block bei `grafik.css:446` hat — anders als alle anderen
fünf — **keine** `@media (prefers-reduced-motion: no-preference)`-Hülle.
Zugleich bleibt in Firefox der Verlauf dauerhaft stehen, auch am Ende
der Leiste (gemessen: `mask-image` unverändert
`linear-gradient(90deg, rgb(0,0,0) calc(100% - 44px), rgba(0,0,0,0) 100%)`),
sodass die Leiste dort immer „weitergeht", auch wenn sie zu Ende ist.

---

### A-004 · `/hrt/`: Der Kopftext steht bei Richtungswechsel mit 29 % Deckkraft noch im Bild

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/hrt/` |
| Komponente | `.hrt-hero-text`, `src/styles/seiten/hrt.css:152`, Keyframe `hrtTextWeg` `:153` |
| Browser | Chromium, WebKit (Firefox nicht betroffen — dort läuft die Animation nicht) |
| Bildschirm | 390 × 844 **und** 1440 × 900 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/hrt/` bei 1440 × 900 öffnen.
2. In 40-px-Schritten bis 1400 px hinabscrollen, dann in 40-px-Schritten
   bis 600 px zurück.
3. 2 s warten, dann die Textelemente messen.

**Erwartet** Text, der im Fenster steht, ist lesbar.

**Tatsächlich** Listeneinträge des Kopfbereichs stehen bei
`opacity 0.294` bzw. `0.545` mit 24–38 px Versatz noch sichtbar im
Fenster.

**Gemessen**

| Browser | Bildschirm | Element | effektive Deckkraft | Versatz | Oberkante |
|---|---|---|---|---|---|
| Chromium | 1440 × 900 | `li` „Ohne Vorkenntnisse" | **0,294** | 38 px | −3 px |
| WebKit | 1440 × 900 | `li` „Ohne Vorkenntnisse" | **0,294** | 38 px | −3 px |
| Chromium | 390 × 844 | `li` „Vor Ort für Teams bis rund 20 Personen" | **0,545** | 24 px | −11 px |
| WebKit | 390 × 844 | dto. + ein weiteres `li` | 0,545 | 24 px | −11 px |

Zusätzlich im Rückfalltest gemessen, mitten im Bereich stehend:
`.hrt-hero-text` bei 1440 → `opacity 0.3946`, `translate 0 -32.29px`;
bei 390 → `opacity 0.6904`, `translate 0 -16.52px`. Die Textebene ist
bei 390 px **599 px hoch**, bei 1440 px **534 px** — sie füllt also einen
großen Teil des Fensters.

**Einordnung** Das ist der entworfene Abgang des Kopfbereichs
(`opacity 1 → .25` über `exit 0% → exit 100%`), nicht ein hängen
gebliebener Zwischenzustand: nach Loslassen bleibt er stabil und
kehrt beim Hochscrollen sauber zurück (im Szenario
„zurueck-nach-oben": 0 Befunde). *Beurteilt:* Ein 0,29-Deckkraft-Text,
der noch 500–600 px Fensterhöhe belegt, ist dennoch ein lesbarer
Textblock in einem nicht lesbaren Zustand. Die harte Prüfgrenze
(< 0,9 nach 2 s Ruhe, im Fenster) ist verletzt. Empfehlung: Endwert
`opacity` von `.25` auf etwa `.6` anheben, **oder** `animation-range`
so legen, dass der Text erst ausblendet, wenn er weitgehend aus dem
Bild ist (z. B. `exit 40% → exit 100%`).

---

### A-005 · `kenBurns` und `photoLoop` laufen unbegrenzt weiter, auch außerhalb des Bildes

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/` (`kenBurns` + 4 × `photoLoop`), zweite Seite mit `photo-loop` ohne `.single` |
| Komponente | `src/styles/seiten/home.css:113`, `src/styles/komponenten.css:264` |
| Browser | Chromium, Firefox, WebKit |
| Bildschirm | 390 × 844 und 1440 × 900 |
| Status | FEHLGESCHLAGEN (Teilmessung, siehe 4.3) |

**Erwartet** Dieselbe Sorgfalt wie bei der Wachstums-Szene: dort hängt
die ganze Bewegung an `.im-bild` und hört auf, sobald die Szene aus dem
Bild läuft oder der Tab in den Hintergrund geht
(`bewegung.ts:384–404`). Runde 19 hat `kenBurns` auf
`.photo-loop.single` genau deshalb durch das einmalige `heranfahren`
ersetzt (Kommentar `komponenten.css:275–282`: „Ein unbegrenzt laufender
Zoom auf einem bildschirmfuellenden Foto haelt die Grafikeinheit des
Handys dauerhaft beschaeftigt, und niemand sieht ihm zu.").

**Tatsächlich** Für den Mehrbildfall gilt das weiter nicht: auf `/`
laufen `kenBurns` (30 s, `infinite alternate`) und vier `photoLoop`
(32 s, `infinite`) ohne jede Sichtbarkeitsbindung. Gemessen stehen sie
auch dann auf `playState: "running"`, wenn man 3900 px weit unten steht
und das Startbild längst aus dem Bild ist.

**Gemessen** `animation-inventar.json`, Seite `/`:
`kenBurns` `duration 30000`, `playState running`;
`photoLoop` `duration 32000`, `playState running`, 4 Instanzen
(`animation-delay 0 / −8 / −16 / −24 s`). Der Zustand wurde nach
vollständigem Durchscrollen der Seite erhoben.

**Vermutete Ursache** `.photo-loop img` bekommt die Animation
bedingungslos (`komponenten.css:264`), `kenBurns` ebenso
(`home.css:112–114`). Es fehlt die Entsprechung zu
`html.bewegt .im-bild …` aus `komponenten.css:1025–1033`.

**Einordnung** Kein sichtbarer Fehler, keine Inhaltsverdeckung — reine
vermeidbare Dauerlast. Deshalb P2.

---

### A-010 · Drei Animationen ohne `animation-duration` — abweichend von allen anderen

| | |
|---|---|
| Priorität | P3 klein |
| Seite | `/hrt/` |
| Komponente | `.hrt-hero-film`, `.hrt-hero-grund`, `.hrt-hero-text`, `src/styles/seiten/hrt.css:136–141` |
| Browser | Chromium, WebKit |
| Bildschirm | beide |
| Status | HINWEIS |

**Gemessen** `document.getAnimations()` liefert für diese drei
`duration: "auto"`, für alle übrigen zwölf scroll-gebundenen
Animationen `duration: 1` (ms). Funktional richtig — `auto` füllt genau
den Zeitleistenbereich. Aber: `animation-duration: auto` ist der
Anfangswert erst aus CSS Animations Level 2. Ein Browser, der
`animation-timeline` kennt, aber noch den Level-1-Anfangswert `0s`
führt, ließe diese drei Animationen stumm ausfallen. Die übrigen zwölf
sind durch das ausdrückliche `1ms` dagegen abgesichert. Empfehlung:
`animation-duration: 1ms` auch hier setzen, der Einheitlichkeit und
der Absicherung wegen.

---

### A-011 · Tote Regeln: leere Medienblöcke und ein ungenutzter Keyframe

| | |
|---|---|
| Priorität | P3 klein |
| Seite | alle |
| Komponente | `src/styles/komponenten.css:1199–1201`, `:1206–1208` |
| Browser | — (statisch) |
| Status | HINWEIS |

```css
@media (min-width:1025px) and (prefers-reduced-motion:no-preference){
}
@keyframes ringeDreht{ to{ transform:rotate(360deg); } }
…
@media (prefers-reduced-motion:reduce){
}
```

Die sehr langsame Ringdrehung wurde entfernt, `@keyframes ringeDreht`
und zwei leere Medienblöcke sind stehen geblieben. `ringeDreht` wird
nirgends mehr zugewiesen (geprüft: `grep -rn ringeDreht src/` findet nur
die Definition). Kein Fehlverhalten, aber toter Ballast, der beim
nächsten Lesen Fragen aufwirft.

---

### A-012 · `behavior: 'smooth'` in der Abschnittsleiste — Grenzfall zu Verbot 13

| | |
|---|---|
| Priorität | P3 klein |
| Seite | `/hrt/` |
| Komponente | `src/scripts/bewegung.ts:353–356` |
| Browser | alle |
| Status | HINWEIS / *beurteilt* |

```js
leiste.scrollTo({ left: Math.max(0, ziel),
  behavior: weit || ruhigFrage.matches ? 'auto' : 'smooth' });
```

Verbot 13 nennt „künstliches weiches Scrollen". Hier wird **nicht die
Seite** weich gescrollt, sondern nur die waagerechte Abschnittsleiste,
damit der gerade gelesene Eintrag ins Sichtfeld rückt; bei großem Sprung
und bei reduzierter Bewegung wird hart gesprungen. Gemessen:
`scroll-behavior` am Dokument ist in allen drei Engines `auto`, es gibt
keine Bibliothek wie Lenis, kein `scrollTo({behavior:'smooth'})` auf
`window`, und `reset.css:2–5` dokumentiert ausdrücklich, dass
`scroll-behavior: smooth` entfernt wurde. *Beurteilt:* kein Verstoß,
aber der einzige Rest weichen Scrollens im Projekt — wenn der
Auftraggeber das Verbot streng liest, wäre `'auto'` die saubere Antwort.

---

## 4 · Belastung, Bildrate und Speicher

Wird nach jedem Messblock ergänzt. Stand der Messungen weiter unten.

---

## 5 · Scrollverhalten

Wird nach jedem Messblock ergänzt. Stand der Messungen weiter unten.

---

Zusammenfassung: vorläufig, Datei wird fortgeschrieben.
