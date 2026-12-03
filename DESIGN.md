# Designsystem Wachstum²

Alle Werte sind aus dem Code gelesen, nicht entworfen. Quelle jeweils
in Klammern. Diese Datei ist die Grundlage fuer die Shop-Uebersicht
(Phase 2) und das WooCommerce-Child-Theme (Phase 3) — dort gelten
dieselben Werte, damit Website und Shop nicht auseinanderlaufen.

## Farben (`public/css/styles.css`, `:root`)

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

Groessen, wie sie im Code stehen:

| Zweck | Wert |
|---|---|
| Hero-H1 | `clamp(2.2rem, min(7vw,8vh), 4.1rem)` |
| Seiten-H1 (Unterseite) | `clamp(2rem, 5vw, 3.1rem)` |
| H2 Abschnitt | `clamp(1.3rem, 2.4vw, 1.8rem)` |
| Fliesstext | `.92–1rem`, Zeilenhoehe 1.5–1.65 |
| Kleintext, Hinweise | `.74–.88rem` |
| Eyebrow | `.7rem`, Grossbuchstaben, Laufweite `.14em` |

## Abstaende

Stufenleiter aus `:root`:
`--s1 8` · `--s2 16` · `--s3 24` · `--s4 32` · `--s5 48` · `--s6 64`
· `--s7 96` · `--s8 128` · `--s9 160` (px)

Abschnitt: `padding: clamp(44px,5.5vw,80px) 0`
Inhaltsbreite: `--max: 1200px`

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

| Breite | Verhalten |
|---|---|
| ≥ 1101 px | vier Spalten (Markenkarten, Shop-Raster) |
| 721–1100 px | zwei Spalten |
| ≤ 720 px | eine Spalte |
| ≤ 620 px | engere Innenabstaende |

## Bewegung

* Nur `transform` und `opacity`
* Einmaliges Einblenden ueber `IntersectionObserver` (`js/bewegung.js`)
* `prefers-reduced-motion: reduce` schaltet alles ab
* **Kein** scroll-gesteuertes Pinning, kein Scroll-Hijacking

## Bildsprache

Schwarzweiss mit Kupfer-Farbschleier (`mix-blend-mode: color`,
Deckkraft .62) fuer Hero und Flaechenbilder. Produktfotos bleiben
farbig und freigestellt. Alle Bilder als WebP mit `width`/`height`,
`srcset` in 480/800/1200 und `sizes` aus der gemessenen Anzeigebreite.
