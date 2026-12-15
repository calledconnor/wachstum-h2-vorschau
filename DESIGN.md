# Designsystem Wachstum²

Alle Werte sind aus dem Code gelesen, nicht entworfen. Quelle jeweils
in Klammern. Diese Datei ist die Grundlage fuer die Shop-Uebersicht
(Phase 2) und das WooCommerce-Child-Theme (Phase 3) — dort gelten
dieselben Werte, damit Website und Shop nicht auseinanderlaufen.

## Farben (`src/styles/tokens.css`, `:root`)

| Token | Hex | Aufgabe |
|---|---|---|
| `--ink` | `#141414` | Fliesstext, Ueberschriften auf Hell |
| `--ink-soft` | `#1F1F1F` | zweite Textebene |
| `--ink-deep` | `#0A0A0A` | dunkle Flaechen, Fusszeile, Hero |
| `--paper` | `#F5F5F4` | Grundflaeche hell |
| `--paper-soft` | `#EDEDEB` | abgesetzte helle Flaeche |
| `--copper` | `#E8631F` | Signalfarbe, **nur fuer Flaechen und Grafik** |
| `--copper-light` | `#F0854A` | Akzent auf dunklem Grund |
| `--copper-dim` | `#A84413` | **jede Schrift und jeder Knopf in Kupfer** |

Zur Trennung von `--copper` und `--copper-dim`: Weisse Schrift auf
`#E8631F` erreicht nur **3,08:1** und faellt damit durch WCAG AA. Auf
`#A84413` sind es **6,00:1**. Deshalb traegt kein Text und kein Knopf
den hellen Ton. Das ist keine Geschmacksfrage, das ist gemessen.

Linien: `--line rgba(20,20,20,.12)`, `--line-2 rgba(20,20,20,.08)`,
auf dunklem Grund `--line-dark rgba(245,245,244,.16)`.

## Schrift

Eine Familie, lokal eingebunden, kein Google-Abruf
(`public/css/fonts.css`, `public/fonts/`):

* **Manrope**, Schnitte 400/500/600/700/800 als WOFF2, zusammen 92 KB
* `--font-display` und `--font-body` sind beide Manrope
* `font-display: swap`

Seit Runde 16 (Paket B2) gibt es eine Leiter in `src/styles/tokens.css`.
Sie liegt in der Schicht `basis` und ist eine **Vorgabe**: Komponenten
und Seiten duerfen sie ueberschreiben, ihre Schichten liegen hinter
`basis`.

| Zweck | Token | Wert |
|---|---|---|
| H1 | `--h1` | `clamp(2.5rem, 1.6rem + 3.6vw, 4.75rem)` |
| H2 | `--h2` | `clamp(1.75rem, 1.3rem + 1.8vw, 2.75rem)` |
| H3 | `--h3` | `clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem)` |
| Fliesstext | `--text` | `1.0625rem`, Zeilenhoehe `--zeile-text` 1.6 |
| Ueberschriften | `--zeile-eng` | 1.1 |

Eigene Groessen, die bleiben, weil der Ort es verlangt:

| Zweck | Wert |
|---|---|
| Hero-H1 Startseite | `clamp(2.2rem, min(7vw,8vh), 4.1rem)` |
| Seiten-H1 (Unterseite) | `clamp(2rem, 5vw, 3.1rem)` |
| Kleintext, Hinweise | `.74–.88rem` |
| Vorzeile (`.eyebrow`) | `.82rem`, normale Schreibweise, keine Laufweite |

Satzregeln:

* `hyphens: auto` fuer Fliesstext und ab `h3`; `h1` und `h2` werden
  nicht getrennt, dafuer `text-wrap: balance`
* Absaetze `text-wrap: pretty`
* `font-variant-numeric: tabular-nums` fuer Preise, Zeiten, Kennzahlen
  und Tabellen
* Bekannte lange Woerter bekommen beim Bauen feste Trennstellen,
  Liste in `src/data/trennungen.json`

## Abstaende

Stufenleiter aus `:root`:
`--s1 8` · `--s2 16` · `--s3 24` · `--s4 32` · `--s5 48` · `--s6 64`
· `--s7 96` · `--s8 128` · `--s9 160` (px)

Abschnitt: `padding: clamp(44px,5.5vw,80px) 0`
Inhaltsbreite: `--max: 1200px`
Seitenrand: `--rand: clamp(20px, 5vw, 64px)` — eine Kante auf allen
Seiten, waechst mit der Breite mit (Runde 16, B1)
Nach einer Knopfreihe folgen mindestens 48 px (`--s5`)

## Form

* Radius: `--radius: 2px` (Grundform), Karten im Markenabschnitt `6px`,
  Knoepfe `999px` (rund), Shop-Knoepfe `3px`
* Kein Schlagschatten als Grundstil. Schatten nur dort, wo eine Karte
  vor einem Bild steht: `0 20px 44px -30px rgba(10,10,10,.55)`
* Bewegungskurve: `--ease: cubic-bezier(.16,1,.3,1)`

## Knoepfe (`.btn`)

| Variante | Flaeche | Schrift | Rand |
|---|---|---|---|
| `.btn-primary` | `--copper-dim` | `#fff` | keiner |
| `.btn-outline` | transparent | `--ink` | `--ink` |
| `.btn-ghost` | transparent | `--paper` | `--line-dark` |

Alle: `min-height: 44px`, `padding .7em 1.9em`, `border-radius: 999px`,
Fokus `2px solid --copper-light`, Abstand 3px.

## Karten

Markenkarte (`.marke`): weiss, Radius 6px, `padding 26px 24px 20px`,
Logo oben zentriert (max 205px breit), Text, Knopf unten.
Shop-Karte (`woocommerce/wh2-shop.css`): dunkel `#1c1c1e`, Radius 14px.
**Fuer Phase 2 gilt die helle Website-Karte, nicht die dunkle.**

## Haltepunkte

Das Raster hat zwoelf, sechs oder vier Spalten (`.raster` in
`src/styles/raster.css`). Gemessen wird die Breite des **Feldes**
(`.feld` mit `container-type: inline-size`), nicht die des Bildschirms:
eine Komponente in einer schmalen Spalte soll sich wie auf einem
schmalen Bildschirm verhalten.

| Feldbreite | Spalten |
|---|---|
| ≥ 960 px | 12 |
| 640–959 px | 6 |
| < 640 px | 4 |

Kopfzeile (Runde 16, B4):

| Breite | Verhalten |
|---|---|
| ≥ 1441 px | volle Navigation, Knopf „Kostenloses Probetraining" |
| 1361–1440 px | engere Abstaende in der Navigation |
| 1101–1360 px | „Kontakt" faellt weg, Knopf heisst nur „Probetraining" |
| ≤ 1100 px | Menue statt Navigation |

Alte Raster (Markenkarten, Shop) behalten ihre eigenen Haltepunkte bei
1100 px, 720 px und 620 px, bis sie in den Paketen C bis P7 umgebaut
sind.

## Bewegung

Seit Runde 16 (Paket B3) steuert **eine** Datei alles:
`src/scripts/bewegung.ts`.

* Der Ausgangszustand im CSS ist **sichtbar**. Nur Elemente, die beim
  Laden unterhalb des Fensters stehen, bekommen `data-aus` und blenden
  ein. Ohne JavaScript, bei reduzierter Bewegung, nach einem
  Ankersprung und beim Ausdrucken steht alles sofort da.
* Nur `transform`, `opacity` und `stroke-dashoffset`
* `--bew-dauer` 320 ms · `--bew-weg` 12 px ·
  `--bew-kurve` `cubic-bezier(.2,.7,.2,1)` · `--bew-staffel` 60 ms,
  hoechstens vier Elemente, nie laenger als 400 ms
* Start, sobald 10 % im Bild sind
* Ankersprung beendet jede Einblendung oberhalb und im Ziel sofort
* Im Hintergrund-Tab wird nicht beobachtet
* Seitenwechsel ueber `@view-transition { navigation: auto; }`, ohne
  Router
* **Kein** Scroll-Hijacking, **kein** kuenstlich weiches Scrollen
  (`scroll-behavior: smooth` ist entfernt), **keine** Zaehlanimationen

## Bildsprache

Schwarzweiss mit Kupfer-Farbschleier (`mix-blend-mode: color`,
Deckkraft .62) fuer Hero und Flaechenbilder. Produktfotos bleiben
farbig und freigestellt. Alle Bilder als WebP mit `width`/`height`,
`srcset` in 480/800/1200 und `sizes` aus der gemessenen Anzeigebreite.
