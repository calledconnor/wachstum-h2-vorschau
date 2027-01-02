# DESKTOP-AUDIT · Wachstum²

**Abschnitt 14 (Desktop – hochwertige Flächennutzung) und Abschnitt 17
(Professionelle visuelle Endkontrolle)**

Prüfer: Desktop-UX / Creative Director (Teilagent)
Datum: 2026-12-24
Geprüfter Stand: `dist/` auf dem gemeinsamen Testserver `127.0.0.1:8097`
Browser: **Chromium** (Playwright 1.63.0). Firefox nur stichprobenartig,
WebKit nicht installiert (bekannter Punkt R-09).

Geprüfte Breiten: 1024 × 768 · 1150 · 1280 × 800 · 1440 × 900 · 1600 ·
1920 × 1080 · 2100 · 2560 × 1440. Navigation zusätzlich in 10-px-Schritten
von 1090 bis 1600.

Geprüfte Routen: alle 29.

Bildschirmaufnahmen: `pruefung/final-qa/screenshots/desktop/` (178 Dateien)
Rohdaten: `/tmp/desk-audit/mess.json` (1,4 MB), `/tmp/desk-audit/cpl.json` (481 KB)

**Es wurde keine Projektdatei geändert, kein Git-Befehl ausgeführt, kein
Formular abgesendet und kein fremder Server angefragt.**

---

## Teil A · Die sieben Messaufträge

### A-1 Genutzte Inhaltsbreite gegen Fensterbreite

`.wrap { max-width: var(--max) }` mit `--max: 1200px`
(`src/styles/tokens.css:108`, `src/styles/basis.css:131`).
Keine `min-width`-Media-Query hebt `--max` an — geprüft über alle Dateien
unter `src/styles/`. Innenbreite nach Abzug von `--rand` (64 px je Seite):
**1072 px**, auf jeder Breite ab 1280 identisch.

Gemessen als Ausdehnung aller sichtbaren Textelemente in `<main>`:

| Seitentyp | Breite | 1440 | 1920 | 2560 |
|---|---|---|---|---|
| Marketingseiten (19 Routen) | 1072 px | 74,4 % | **55,8 %** | **41,9 %** |
| `/shop/` | 1108 px | 76,9 % | 57,7 % | 43,3 % |
| Rechtsseiten `.legal-doc` (9 Routen) | 760 px | 52,8 % | **39,6 %** | **29,7 %** |
| `/wh2-selfness-b2b/` (nutzt `.legal-doc`) | 760 px | 52,8 % | 39,6 % | 29,7 % |
| `/vertrag-widerrufen/` | 376 px | 26,1 % | **19,6 %** | **14,7 %** |

Bei 2560 liegt links und rechts je **744 px** ungenutzter Rand = 58,1 %
der Bildschirmbreite. → Befund **D-005**, Rechtsseiten **D-018**.

### A-2 Zeilenlängen in Zeichen je Fließtextabsatz

Strenge Messung mit der Range-API (`getClientRects()` je Zeilenbox).
Gezählt nur Elemente, deren Kinder ausschließlich Inline-Tags sind, ohne
`<br>`, ohne Formularelemente, Schriftgröße 12–26 px, Text ≥ 40 Zeichen.
**749 Absätze** je Breite.

| Breite | 55–75 Z. (Ziel) | 40–54 | 76–85 | **über 85** | unter 40 |
|---|---|---|---|---|---|
| 1280 | 163 (21,8 %) | 124 | 86 | **283 (37,8 %)** | 74 |
| 1440 | 163 (21,8 %) | 125 | 85 | **283** | 74 |
| 1920 | 162 (21,6 %) | 126 | 85 | **283** | 74 |
| 2560 | 162 (21,6 %) | 126 | 85 | **283** | 74 |

Die Werte ändern sich zwischen 1280 und 2560 praktisch nicht — es fließt
nichts um, weil die Spalte nicht mitwächst.

Verteilung der 283 Überschreitungen: `/datenschutz/` 167 ·
`/allgemeine_geschaeftsbedingungen/` 38 · `/cookie-richtlinie-eu/` 16 ·
`/agb/` 13 (zusammen 234 = 83 % auf Rechtsseiten). Auf Marketingseiten:
`/shop/` 8 (100–129 Z.) · `/sozialkompetenz/` 6 (102–113 Z.) ·
`/aktuelle-kurse/` 6 (97–100 Z.) · `/ferienprogramm/` 5 (129–136 Z.) ·
`/nextlevel/` 2 · `/raeume/` 1 (127 Z.) · `/gewaltpraevention/` 1 (132 Z.) ·
`/` 1 (100 Z.) · `/deeskalation-amt/` 1 (102 Z.).

**Ursache gemessen** (Archivo, 17 px): 1 ch (Vorschub der Ziffer „0“) =
**9,75 px**; mittlerer Zeichenvorschub in deutschem Fließtext =
**7,59 px**; Faktor **1,285**. Daraus folgt:
`--mass: 68ch` = 663 px = **87 echte Zeichen**;
`.legal-doc { max-width: 78ch }` = 761 px = **100 echte Zeichen**.
Für 66 echte Zeichen wären 51,4 ch ≈ 501 px nötig.
(Bricolage Grotesque 17 px: 1 ch = 11,08 px, Mittel 8,07 px, Faktor 1,373.)
→ Befund **D-004**.

Die 74 Absätze „unter 40 Zeichen“ sind fast alle **Fehlalarme**: mehrspaltige
Datensatzzeilen (Trainingszeiten-`li`, `.haus-eintrag`, `.entscheidung-fakten`),
die in einer Zelle kurz sind, weil sie Teil einer Zeile sind. Echte zu enge
Spalten nur auf `/hrt/` → Befund **D-014**.

### A-3 Leerflächen über 55 %

Rastermessung der Inhaltsbelegung in 16-px-Zellen, 106 Abschnitte je Breite.
Bei 1920 sind **94 von 106**, bei 2560 **103 von 106** Abschnitten zu über
55 % leer. Dieser Befund ist methodisch eingeschränkt: Luft zwischen
Absätzen ist eine bewusste und richtige gestalterische Entscheidung dieser
Website, und die Rohzahl bestraft sie. Deshalb wird hier nur gemeldet, wo
der Leerwert **innerhalb** der Inhaltsspalte (also ohne den Seitenrand) über
77 % liegt, der Inhalt also die eigene Spalte nicht füllt:

| Seite / Abschnitt | leer außen | leer innen | bei 2560 |
|---|---|---|---|
| `/nextlevel/ .cta-band` | 93,0 % | 87,9 % | 94,8 % |
| `/bestellung_bestaetigen__absenden/ section` | 91,6 % | 85,4 % | 93,7 % |
| `/selfness/`, `/teamberatung/ .cta-band` | 91,3 % | 84,8 % | — |
| `/vertrag-widerrufen/ section` | 89,7 % | 82,0 % | — |
| `/kindertanz-yoga/ .cta-band` | 87,9 % | 79,0 % | — |
| `/ueber-uns/ .ueber-schluss` | 87,9 % | 79,0 % | — |
| `/wh2-selfness-b2b/ section` | 87,7 % | **87,7 %** | — |
| `/defence/ .beleg--dunkel` | 87,2 % | 77,8 % | — |
| `/gewaltpraevention/ .cta-band` | 86,8 % | 77,1 % | — |

Bei `/wh2-selfness-b2b/` ist außen = innen, der Inhalt nutzt die eigene
Spalte also gar nicht. → Befunde **D-002**, **D-008**, **D-012**.

### A-4 Bilder über native Auflösung gestreckt

Faktor = gerenderte CSS-Breite ÷ `naturalWidth`. Gemeldet ab 1,3.
Alle betroffenen Bilder haben **kein `srcset`**, nur eine einzige Quelle.

| Datei | nativ | 1440 | 1920 | 2560 | verwendet auf |
|---|---|---|---|---|---|
| `yoga-gruppe-inklusiv.webp` | 709 px | 2,08× | 2,77× | **3,70×** | `/selfness/` (Hero + Inhalt), `/wh2-selfness-b2b/` (Hero), `/defence/` |
| `defence-training-echt.webp` | 709 px | 2,04× | 2,72× | **3,63×** | `/defence/` (Hero, `fetchpriority=high`), `/shop/` (Hero), `/404` |
| `fortbildung-wh2-weste.webp` | 850 px | 1,81× | 2,41× | **3,22×** | `/nextlevel/`, `/404` |
| `systemische-arbeit-figuren.webp` | 850 px | 1,71× | 2,28× | **3,02×** | `/coaching/` (Hero + Inhalt), `/nextlevel/` |
| `elternfortbildung.webp` | 480 px | **2,23×** | 2,23× | 2,23× | `/coaching/` |

Gegenbeispiel aus demselben Projekt: `fortbildung-seminarraum.webp`,
`deeskalation-stopp.webp`, `kind-superheld.webp`, `b2b-team.webp`,
`kinder-ausgrenzung.webp`, `team-besprechung.webp` liegen nativ in 2560 px
vor und haben `srcset` mit 480/800/1200/1600 w — Faktor 1,01 bei 2560.
→ Befund **D-003**.

### A-5 Wächst die Typografie zwischen 1440 und 2560?

| Element | 1024 | 1280 | 1440 | 1920 | 2560 | Δ 1440→2560 |
|---|---|---|---|---|---|---|
| H1 Startseite | 61,4 px | 64,0 | 65,6 | 65,6 | 65,6 | **0 %** |
| H1 Unterseiten | 56,0 | 60,0 | 60,0 | 60,0 | 60,0 | **0 %** |
| H1 Rechtsseiten | 37,8 | 40,0 | 40,0 | 40,0 | 40,0 | **0 %** |
| H2 `/aktuelle-kurse/` | 39,2 | 43,8 | 44,0 | 44,0 | 44,0 | **0 %** |
| Fließtext Unterseiten | 17,8 | 18,4 | 18,8 | 19,0 | 19,0 | **+1,1 %** |
| Fließtext Rechtsseiten | 17,0 | 17,0 | 17,0 | 17,0 | 17,0 | **0 %** |

Auf **28 von 29 Routen** ändert sich zwischen 1440 und 2560 (+78 % Breite)
gar nichts. Einzige Ausnahme: `/hrt/` H1 40 → 45 → 48 px, gedeckelt ab 1920.
Ursache: alle `clamp()`-Obergrenzen in `src/styles/tokens.css:120–126` sind
bei 1280–1440 erreicht. → Befund **D-006**.

### A-6 Angeheftete Elemente und Kopfzeile bei 1024 × 768

| | Höhe | Anteil an 768 px |
|---|---|---|
| `.site-header` (alle Routen) | 77 px | **10,0 %** — unauffällig |
| `+ .abschnitte` (`/aktuelle-kurse/`, `/nextlevel/`, `/defence/`, `/hrt/`) | 65 px | zusammen 142 px = **18,5 %** |
| `/hrt/ .hrt-preisbox` (`top:135px`) | 445 px | 58 % (mit Kopf 68 %) |
| `/raeume/ .haus-buehne` (`top:125px`) | 447 px | 58,2 % (mit Kopf 68,2 %) |
| `/defence/ .reportage-bild` (`top:169px`) | 346 px | 45,1 % |

Die Kopfzeile selbst ist auf allen Breiten in Ordnung
(1280: 9,6 % · 1440: 8,6 % · 1920: 7,1 % · 2560: 5,3 %). → Befund **D-016**.

**Harter Befund** beim angehefteten Verhalten: `/shop/ .shop-catnav`
→ **D-001**.

### A-7 Hauptnavigation, Umschaltpunkt und Gedrängtheit

Umschaltung exakt: bis **1100 px** Mobilmenü, ab **1101 px** Hauptnavigation.
Über den gesamten Bereich 1101–2560: `rows = 1`, **kein Umbruch**, kein
horizontaler Überlauf des Dokuments.

| Breite | Logo → Nav | Nav → CTA | `scrollWidth/clientWidth` der Kopfzeile |
|---|---|---|---|
| 1101 | 24 px | 24 px | 1101 / 1101 |
| 1150 | 39 px | 39 px | ok |
| 1200 | 61 px | 61 px | 1200 / 1200 |
| 1280–1360 | 57 px | 57 px | 1200 / 1200 |
| **1361**–1440 | **24 px** | **24 px** | 1200 / 1200 |
| ab **1441** | 24 px | 24 px | **1202 / 1200 (2 px Überlauf)** |

Abstände zwischen den Menüpunkten gleichmäßig: 16 px bis 1440, 24 px ab 1441.
Bei 1361 kehren `.btn-outline` und `.cta-lang` zurück
(`@media (max-width:1360px)`, `src/styles/komponenten.css`), die Kopfzeile
wird dadurch wieder so eng wie bei 1101. → Befunde **D-013**, **D-007**.

---

## Teil B · Befunde

### D-001 · `/shop/`: Kategorienavigation verschwindet beim Scrollen vollständig hinter der Kopfzeile

| | |
|---|---|
| Priorität | **P1 hoch** |
| Seite | `/shop/` |
| Komponente | `.shop-catnav` — `src/styles/seiten/shop.css:23` |
| Browser | Chromium |
| Bildschirm | 1024 × 768, 1440 × 900, 1920 × 1080 (alle betroffen) |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/shop/` bei 1440 × 900 öffnen.
2. Nach unten scrollen, bis die Kategorienavigation den oberen Rand erreicht
   (ab ca. y = 600).
3. Die Kategorienavigation wird unsichtbar und bleibt es für den Rest der Seite.
4. Auf die Stelle klicken, an der „Starterpakete“ stehen müsste.

**Erwartet** Die angeheftete Kategorienavigation bleibt unter der Kopfzeile
sichtbar und bedienbar, so wie `.abschnitte` es auf `/aktuelle-kurse/`,
`/defence/`, `/hrt/` und `/nextlevel/` korrekt tut.

**Tatsächlich** Die Kategorienavigation liegt exakt unter der deckenden
Kopfzeile und ist vollständig verdeckt. Der Klick trifft das Kopfzeilen-Logo.

**Gemessen** (1440 × 900, Scrollposition y = 2600)

| | `.shop-catnav` | `.site-header` | `.abschnitte` (korrekt) |
|---|---|---|---|
| `position` | sticky | sticky | sticky |
| `top` | **0 px** | 0 px | **77 px** |
| `z-index` | **20** | **50** | 40 |
| Hintergrund | `rgb(245,245,244)` deckend | `rgb(245,245,244)` deckend | `rgb(245,245,244)` |
| Höhe | 78 px | 77 px | 65 px |

Nach dem Scrollen liegt die Kategorienavigation bei y 0 → 78, die Kopfzeile
endet bei y 77: **77 von 78 px verdeckt**.
`document.elementFromPoint()` auf die Mitte des ersten Kategorielinks
(y = 39) liefert **`IMG`** — das Kopfzeilen-Logo, nicht den Link.
Gleiches Ergebnis bei 1024 × 768 und 1920 × 1080.
Nachweis: `screenshots/desktop/shop-catnav-verdeckt-1440.png`

**Vermutete Ursache** `src/styles/seiten/shop.css:23`
`.shop-catnav{ position:sticky; top:0; z-index:20; … }`.
Richtig wäre `top: var(--kopfhoehe)` (Token vorhanden:
`src/styles/tokens.css:13` `--kopfhoehe:76px`) und ein `z-index` unter 50,
genau wie `.abschnitte` es mit `top:77px; z-index:40` vormacht.
Das ist kein Abstandsproblem, sondern ein verlorener Navigationsweg: Der
Shop hat 16 Produkte in 5 Kategorien, und der einzige schnelle Weg zwischen
ihnen ist nach dem ersten Scroll unerreichbar.

---

### D-002 · `/wh2-selfness-b2b/`: Seite ist ein unformatierter CMS-Auszug im Rechtstext-Layout

| | |
|---|---|
| Priorität | **P1 hoch** |
| Seite | `/wh2-selfness-b2b/` |
| Komponente | `src/pages/wh2-selfness-b2b/index.astro:30` (`.legal-doc`), Inhalt in Zeile 74 |
| Browser | Chromium |
| Bildschirm | 1024–2560, alle |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/wh2-selfness-b2b/` bei 1440 × 900 öffnen.
2. Mit `/sozialkompetenz/` vergleichen — dieselben Inhalte, anderes Ergebnis.

**Erwartet** Eine Geschäftskundenseite in derselben gestalterischen Sprache
wie die übrigen Leistungsseiten: `.wrap` mit 1072 px, redaktionelle
Zeilenlisten, gesetzte Zwischenüberschriften, Bildunterschriften.

**Tatsächlich** Die Seite verwendet den Rechtstext-Container `.legal-doc`.
Der Inhalt ist ein roher Auszug aus dem früheren CMS: verschachtelte
`<h4><span><strong>`-Konstruktionen, `<br />`-Umbrüche statt Absätzen,
`&nbsp;` und `&#8211;` im Quelltext, Aufzählungen ohne Klasse, die der
Browser mit `list-style-type: disc` als graue Standardpunkte darstellt.
Unter den Punkten stehen die Navigationslinks „Home“ und
„Sozialkompetenz-Training“ als Fließtext-Stichpunkte.

**Gemessen** (1440 × 900)
- Textspalte 184 → 944 px = **760 px (52,8 % des Fensters)**, gegen 1072 px
  auf jeder anderen Leistungsseite
- Leerwert innerhalb der Spalte **87,7 %** = identisch mit dem Leerwert
  außerhalb: der Inhalt füllt die eigene Spalte nicht
- **270 px hoher leerer Streifen** zwischen Hero-Unterkante und erster
  Überschrift; dazu 103 px Lücke zwischen „Wh2-Selfness“ und dem Folgeblock
- Zwei Bilder **ohne jeden Abstand**: `selfness-b2b-team.webp`
  (300 × 267 px, endet bei y = 1533) und direkt darunter
  `selfness-b2b-meditation.webp` (760 × 310 px, beginnt bei y = 1533) →
  **0 px Zwischenraum**
- Hero `yoga-gruppe-inklusiv.webp` mit Streckfaktor 2,05× bei 1440
  (siehe D-003)
- Drei Bilder nebeneinander am Seitenende ohne Überschrift und ohne
  Bildunterschrift
- Textvergleich mit `/sozialkompetenz/`: 53,2 % Übereinstimmung, darunter
  ein **365 Zeichen langer identischer Block** („5 Module zu je 90 Minuten
  als Basiskurs …“) sowie dieselben drei Kursarten und dasselbe
  Sabine-Bsdurrek-Zitat. Derselbe Inhalt liegt also einmal gestaltet
  (`/sozialkompetenz/`) und einmal roh (`/wh2-selfness-b2b/`) vor.

Nachweis: `screenshots/desktop/b2b-problemzone-1440.png`

**Vermutete Ursache** Die Seite wurde beim Umzug nach Astro nicht
umgesetzt, sondern der CMS-Rumpf in den Rechtstext-Container gelegt
(`src/pages/wh2-selfness-b2b/index.astro`, Zeile 30 öffnet `.legal-doc`,
Zeile 74 enthält den kompletten HTML-Auszug in einer einzigen Zeile).

---

### D-003 · Fünf Bilder ohne `srcset`, bis Faktor 3,70 hochskaliert, sichtbar unscharf

| | |
|---|---|
| Priorität | **P1 hoch** |
| Seite | `/defence/`, `/coaching/`, `/selfness/`, `/nextlevel/`, `/shop/`, `/wh2-selfness-b2b/`, `/404` |
| Komponente | `src/pages/defence/index.astro:33,100` · `coaching/index.astro:29,266,287` · `selfness/index.astro:30,47` · `wh2-selfness-b2b/index.astro:26` · `shop/index.astro:187` |
| Browser | Chromium |
| Bildschirm | ab 1440 sichtbar, bei 1920/2560 deutlich |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/defence/` bei 2560 × 1440 öffnen, Hero-Bild ansehen.
2. Zum Vergleich `/aktuelle-kurse/` bei 2560 öffnen.

**Erwartet** Alle großflächigen Bilder in mehreren Auflösungen über
`srcset`, wie es das Projekt bei zehn anderen Bildern bereits richtig tut
(480 w / 800 w / 1200 w / 1600 w).

**Tatsächlich** Fünf Bilder liegen nur in einer einzigen, kleinen Quelle
vor und werden vom Browser hochgerechnet. Im direkten Vergleich zweier
1:1-Ausschnitte bei 2560 (`bild-defence-hero-2560.png` gegen
`bild-kurse-hero-2560-vergleich.png`) zeigt das Kurse-Hero einzelne Maschen
im Strickpullover, während im Defence-Hero die Stofftextur vollständig
verschwunden und der Hintergrund verschmiert ist. `elternfortbildung.webp`
auf `/coaching/` ist bereits bei 1440 sichtbar weich (Klemmbrettkanten
ausgefranst, Gesichter matschig) — Nachweis `bild-coaching-eltern-1440.png`.

**Gemessen** Siehe Tabelle A-4. Höchstwerte: `yoga-gruppe-inklusiv.webp`
709 px nativ → 2624 px gerendert = **3,70×**;
`defence-training-echt.webp` 709 px → 2576 px = **3,63×**.
`defence-training-echt.webp` trägt zusätzlich `fetchpriority="high"`,
ist also das LCP-Bild der Seite.

**Vermutete Ursache** Diese fünf Dateien wurden nicht durch die
Bildpipeline geschickt, die für die übrigen Bilder die Varianten
`-480`, `-800`, `-1200` erzeugt hat. Im Markup fehlt entsprechend
`srcset`/`sizes` vollständig.

---

### D-004 · Zeilenlänge: `ch` als Maßeinheit liefert 87 statt 66 Zeichen

| | |
|---|---|
| Priorität | **P2 mittel** |
| Seite | alle 29 |
| Komponente | `src/styles/tokens.css:130` (`--mass:68ch`), `:131` (`--mass-eng:52ch`), `src/styles/seiten/legal.css:5` (`.legal-doc{max-width:78ch}`) |
| Browser | Chromium |
| Bildschirm | alle |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. Beliebigen Fließtextabsatz bei 1440 ansehen und die Zeichen der längsten
   Zeile zählen.

**Erwartet** 55–75 Zeichen je Zeile.

**Tatsächlich** Nur **21,8 %** der 749 gemessenen Absätze liegen im
Zielbereich. **37,8 %** liegen über 85 Zeichen.

**Gemessen** In Archivo 17 px ist 1 ch (Vorschub der Ziffer „0“) = 9,75 px,
der mittlere Zeichenvorschub deutschen Fließtextes aber nur 7,59 px.
Faktor **1,285**. Daraus:

| Token | gesetzt | ergibt | echte Zeichen |
|---|---|---|---|
| `--mass` | 68 ch | 663 px | **87** |
| `--mass-eng` | 52 ch | 507 px | **67** ✓ |
| `.legal-doc` | 78 ch | 761 px | **100** |
| Ziel 66 Zeichen | — | 501 px | 51,4 ch |

In Bricolage Grotesque (Überschriften) ist der Faktor sogar 1,373
(1 ch = 11,08 px gegen 8,07 px Mittel).

**Vermutete Ursache** Die `ch`-Einheit misst die Ziffer „0“, die in beiden
Schriften deutlich breiter ist als der Durchschnittsbuchstabe. Ein
`ch`-Wert ist daher kein Zeichenmaß. `--mass-eng: 52ch` trifft das Ziel
zufällig genau; `--mass: 68ch` und `.legal-doc: 78ch` verfehlen es um 32 %
bzw. 52 %. Ursachengerechte Korrektur wäre eine Absenkung beider Werte
(ca. 52 ch bzw. 58 ch), nicht ein Override je Seite.

---

### D-005 · Inhaltsspalte wächst oberhalb von 1280 px nicht mehr mit

| | |
|---|---|
| Priorität | **P2 mittel** |
| Seite | alle 29 |
| Komponente | `src/styles/tokens.css:108` (`--max:1200px`), `src/styles/basis.css:131` |
| Browser | Chromium |
| Bildschirm | 1600, 1920 × 1080, 2100, 2560 × 1440 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. Beliebige Seite bei 1920 und dann bei 2560 öffnen.
2. Die Inhaltsspalte bleibt identisch, nur die Ränder wachsen.

**Erwartet** Ein Großbildschirm darf ruhig großzügige Ränder haben, aber
eine Website der angestrebten Qualitätsklasse nimmt wenigstens etwas von
der zusätzlichen Fläche an — breitere Bildstrecken, mehrspaltige Zitate
oder ein moderat wachsender Textkörper.

**Tatsächlich** Zwischen 1280 und 2560 bleibt jede Zahl gleich. Bei 2560
liegen links und rechts je 744 px leer.

**Gemessen** Siehe Tabelle A-1. `.wrap` = 1200 px auf allen Breiten ab
1280; Innenbreite 1072 px. Anteil am Fenster: 83,3 % (1440) → 62,5 %
(1920) → **46,9 % (2560)**. Textausdehnung: 74,4 % → 55,8 % → **41,9 %**.
Keine `min-width`-Media-Query hebt `--max` an (vollständig geprüft über
`src/styles/`).

**Vermutete Ursache** `--max` ist ein fester Pixelwert ohne obere Stufe.
Eine Anhebung auf z. B. 1320–1440 px ab 1600 px Fensterbreite wäre eine
Ursachenkorrektur; eine Anhebung allein löst aber **D-004** nicht, sondern
verschärft es, solange die Zeilenlänge an `ch` hängt. Beide Punkte gehören
zusammen behandelt.

---

### D-006 · Typografie steht zwischen 1440 und 2560 vollständig still

| | |
|---|---|
| Priorität | **P2 mittel** |
| Seite | 28 von 29 (Ausnahme `/hrt/`) |
| Komponente | `src/styles/tokens.css:120–126` (`--h1`, `--h2`, `--h3`, `--text`) |
| Browser | Chromium |
| Bildschirm | 1440 × 900 gegen 2560 × 1440 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. Startseite bei 1440 öffnen, H1 messen.
2. Fenster auf 2560 ziehen, H1 erneut messen.

**Erwartet** Auf +78 % Fensterbreite zumindest eine erkennbare Zunahme der
Überschriftengröße, damit die Seite auf einem großen Bildschirm nicht wie
eine herausgezoomte Laptop-Ansicht wirkt.

**Tatsächlich** 0 % Veränderung bei H1, H2, H3; +1,1 % beim Fließtext
(18,8 → 19,0 px).

**Gemessen** Siehe Tabelle A-5. `--h1: clamp(2.5rem, 1.6rem + 3.6vw, 4.75rem)`
erreicht die Obergrenze 4,75 rem = 76 px bei 1467 px Fensterbreite;
`--h2: clamp(1.75rem, 1.3rem + 1.8vw, 2.75rem)` bei 1289 px.
Danach ist jede Größe konstant.

**Vermutete Ursache** Die `clamp()`-Obergrenzen sind für Laptop-Breiten
dimensioniert. Da zugleich `--max` nicht wächst (D-005), bleibt das
gesamte Gestaltungsraster ab 1467 px unverändert. In Verbindung sind D-005
und D-006 der Hauptgrund dafür, dass die Seite bei 2560 verkleinert wirkt.

---

### D-007 · Kopfzeile ragt rechts bis zu 66 px über die Inhaltsspalte hinaus, 2 px Überlauf

| | |
|---|---|
| Priorität | **P2 mittel** |
| Seite | alle 29 |
| Komponente | `.site-header .wrap` — `src/styles/komponenten.css:71` |
| Browser | Chromium |
| Bildschirm | ab 1361 px; deutlich ab 1441 px |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/` bei 1920 öffnen.
2. Die rechte Kante des orangenen Knopfes „Kostenloses Probetraining“ mit
   der rechten Kante der Trennlinien in der Bereichsliste darunter vergleichen.

**Erwartet** Kopfzeile und Seiteninhalt stehen auf derselben Satzkante.

**Tatsächlich** Die linken Kanten stimmen auf allen Breiten exakt überein
(0 px Abweichung). Die rechte Kante des Knopfes steht außerhalb.

**Gemessen**

| Breite | Abweichung rechte Kante Knopf ↔ Inhaltsspalte |
|---|---|
| 1130 | 0 px ✓ |
| 1440 | **+18 px** |
| 1920 | **+66 px** (Inhalt endet bei x = 1496, Knopf bei x = 1562) |
| 2560 | **+66 px** |

Zusätzlich ab 1441 px: `.site-header .wrap` hat `scrollWidth 1202` gegen
`clientWidth 1200` → **2 px horizontaler Überlauf innerhalb der Kopfzeile**
(kein Dokument-Überlauf, die Seite scrollt nicht seitlich).
Sichtbar in `screenshots/desktop/start-2560-mitte.png`.

**Vermutete Ursache** `.site-header .wrap` ist `display:flex` mit
`justify-content:space-between` und `gap:var(--s3)`; die Summe aus Marke
(177 px), Navigation (640 px ab 1441) und CTA-Gruppe (274 px ab 1361) plus
zwei Lücken übersteigt die 1072 px Innenbreite um 2 px, worauf Flexbox den
Inhalt über den Innenrand schiebt.

---

### D-008 · `/bestellung_bestaetigen__absenden/` ist eine praktisch leere Seite

| | |
|---|---|
| Priorität | **P2 mittel** |
| Seite | `/bestellung_bestaetigen__absenden/` |
| Komponente | `src/pages/bestellung_bestaetigen__absenden/index.astro` |
| Browser | Chromium |
| Bildschirm | alle |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. Die Seite über die Suche oder direkt aufrufen (sie ist aus dem Fußbereich
   nicht verlinkt, steht aber in der Sitemap und ist öffentlich erreichbar).

**Erwartet** Entweder eine brauchbare Bestellhilfe oder gar keine Route.

**Tatsächlich** Der gesamte Seiteninhalt besteht aus **einem einzigen
Aufzählungspunkt** mit grauem Browser-Standardpunkt: „Deine Bestellung
scheint keine Produkte zu enthalten. Bitte überprüfe deinen Warenkorb.“
Zwischen Kopfzeile und Fußbereich liegen 217 px Inhalt. Es handelt sich um
den eingefrorenen Fehlerzustand eines WooCommerce-Bestellformulars, der auf
einer statischen Seite nie etwas anderes anzeigen kann.

**Gemessen** Inhaltshöhe 217 px; Leerwert des Abschnitts **91,6 % bei 1920**,
**93,7 % bei 2560**; Textspalte 760 px (`.legal-doc`).
Nachweis: `screenshots/desktop/bestellung-bestaetigen--absenden-1440-ganz.png`

**Vermutete Ursache** Beim CMS-Export mitgewanderte Seite. Berührt
Designverbot 11 („leere Platzhalter“). In `OFFEN.md:964` ist die Seite als
„kurz“ geführt, der leere Zustand selbst ist dort aber nicht als Befund
notiert.

---

### D-009 · Dasselbe Foto zweimal auf derselben Seite sichtbar (8 Seiten)

| | |
|---|---|
| Priorität | **P2 mittel** |
| Seite | `/gewaltpraevention/`, `/coaching/`, `/defence/`, `/selfness/`, `/sozialkompetenz/`, `/deeskalation-amt/`, `/nextlevel/`, `/ferienprogramm/` |
| Komponente | jeweilige `index.astro` (Hero und Inhaltsabschnitt) |
| Browser | Chromium |
| Bildschirm | alle |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/coaching/` bei 1440 öffnen und ganz durchscrollen.
2. Das Hero-Foto der Aufstellungsfiguren erscheint im Abschnitt
   „Systemische Teamberatung“ ein zweites Mal.

**Erwartet** Jedes Foto erscheint auf einer Seite höchstens einmal.

**Tatsächlich** Auf acht Seiten erscheint mindestens ein Foto doppelt
(gemessen inklusive CSS-Hintergründen und Video-Postern):

| Seite | doppelt verwendet |
|---|---|
| `/coaching/` | `systemische-arbeit-figuren.webp` (Hero + Abschnitt) |
| `/defence/` | `defence-training-echt.webp` |
| `/selfness/` | `yoga-gruppe-inklusiv.webp` **und** `klangschalen-anwendung.webp` |
| `/gewaltpraevention/` | `kind-superheld.webp` (Hero + Beiblatt + Video-Poster = 3×) |
| `/sozialkompetenz/` | `kinder-ausgrenzung.webp` |
| `/deeskalation-amt/` | `deeskalation-stopp.webp` |
| `/nextlevel/` | `fortbildung-seminarraum.webp` **und** `fortbildung-wh2-weste.webp` |
| `/ferienprogramm/` | `ringen-raufen.webp` |

**Gemessen** Über mehrere Seiten hinweg:
`gewaltpraevention-gruppe.webp` auf **4 Seiten**,
`fortbildung-seminarraum.webp` auf **3**,
`yoga-gruppe-inklusiv.webp` auf **3**.
Bilder je Route: `/shop/` 20 · `/nextlevel/` 10 · `/`, `/defence/`,
`/gewaltpraevention/`, `/wh2-selfness-b2b/` je 8 · Rechtsseiten 2–3.

**Vermutete Ursache** Der Bildbestand ist kleiner als der Bildbedarf der
Seitenstruktur. Das ist kein CSS-Fehler, sondern eine Lücke im Material.

---

### D-010 · 14 Fotos in Abschnitten ganz ohne Text: keine Überschrift, keine Bildunterschrift

| | |
|---|---|
| Priorität | **P2 mittel** |
| Seite | `/coaching/`, `/deeskalation-amt/`, `/gewaltpraevention/`, `/nextlevel/`, `/selfness/`, `/sozialkompetenz/`, `/teamberatung/`, `/wh2-selfness-b2b/` |
| Komponente | jeweils der letzte `<section>` vor dem Fußbereich |
| Browser | Chromium |
| Bildschirm | alle |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/teamberatung/` oder `/sozialkompetenz/` bei 1440 bis ans Seitenende
   scrollen.

**Erwartet** Jede Grafik bietet einen gestalterischen oder inhaltlichen
Mehrwert und ist als solche erkennbar — mit Bildunterschrift, als Teil
einer Bildstrecke mit Überschrift oder in direktem Bezug zum Text daneben.

**Tatsächlich** Am Ende von acht Seiten steht ein Abschnitt, der
**ausschließlich** aus Fotos besteht — der Abschnitt enthält weniger als
90 Zeichen Text, meist gar keinen. Keines dieser Bilder hat eine
Bildunterschrift.

**Gemessen** (1440 × 900, automatisiert: Bilder breiter als 240 px in
einem `<section>` ohne `<figcaption>` und mit unter 90 Zeichen Abschnittstext)

| Seite | Bilder | Breite | Dateien |
|---|---|---|---|
| `/coaching/` | 1 | 1072 px | `elternfortbildung.webp` |
| `/deeskalation-amt/` | 1 | 1072 px | `team-besprechung.webp` |
| `/sozialkompetenz/` | 1 | 1072 px | `gewaltpraevention-gruppe-1200.webp` |
| `/teamberatung/` | 1 | 1072 px | `gewaltpraevention-gruppe-1200.webp` |
| `/selfness/` | 2 | je 528 px | `yoga-paar-800`, `meditation-breit-800` |
| `/gewaltpraevention/` | 3 | je 347 px | `fortbildung-seminarraum`, `gewaltpraevention-gruppe-1200`, `kinder-ausgrenzung` |
| `/nextlevel/` | 3 | je 347 px | `fortbildung-seminarraum-breit-800`, `gewaltpraevention-gruppe-1200`, `systemische-arbeit-figuren` |
| `/wh2-selfness-b2b/` | 3 | je 347 px | `b2b-team`, `klangschalen-breit-800`, `meditation-breit-800` |

Dasselbe Stockfoto „ineinandergelegte Hände“
(`gewaltpraevention-gruppe-1200.webp`) schließt **vier verschiedene Seiten**
in voller Spaltenbreite ab.

**Vermutete Ursache** Ein Bildstreifen als Seitenabschluss wurde als
Baustein übernommen, ohne je Seite einen Anlass dafür zu formulieren.
Ohne Bildunterschrift trägt er keine Information und wirkt als Füllung.
Ein Bildstreifen ohne Text ist zugleich das deutlichste generische
Baukastenmuster, das die Website noch enthält.

---

### D-011 · `/coaching/`: Stockfoto mit Kindern in Superheldenkostümen illustriert die Trainerausbildung

| | |
|---|---|
| Priorität | **P2 mittel** |
| Seite | `/coaching/` (Abschnitt „Werde Wachstum² Coach“), `/kindertanz-yoga/` |
| Komponente | `kind-superheld.webp` |
| Browser | Chromium |
| Bildschirm | alle |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/coaching/` bei 1440 bis zum Abschnitt „Werde Wachstum² Coach“ scrollen.

**Erwartet** Ein Abschnitt, der erwachsene Fachkräfte zur
Coach-Ausbildung einlädt, zeigt Erwachsene in einer Ausbildungssituation.

**Tatsächlich** Der Abschnitt ist mit einem Stockfoto von Kindern in
selbstgebastelten Superheldenkostümen bebildert. Dasselbe Foto erscheint
auf `/kindertanz-yoga/` erneut — dort passt es.

**Gemessen** Nicht quantifizierbar. Dies ist ein **Urteil**, kein Messwert:
der visuelle Bezug zwischen Bild und Textaussage fehlt. Gesehen in
`screenshots/desktop/coaching-1440-ganz.png` und
`kindertanz-yoga-1440-ganz.png`.

**Vermutete Ursache** Bildzuordnung aus dem vorhandenen Bestand ohne
inhaltliche Prüfung je Abschnitt. Verwandt mit D-009.

---

### D-012 · CTA-Bänder nutzen 25–33 % der Fensterbreite

| | |
|---|---|
| Priorität | **P3 klein** |
| Seite | `/nextlevel/`, `/selfness/`, `/teamberatung/`, `/kindertanz-yoga/`, `/gewaltpraevention/` u. a. |
| Komponente | `.cta-band .wrap` — `src/styles/komponenten.css:429` |
| Browser | Chromium |
| Bildschirm | 1920 × 1080, 2560 × 1440 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/nextlevel/` bei 2560 bis zum dunklen Abschlussband scrollen.

**Erwartet** Ein ganzflächig dunkles Band mit zentriertem Aufruf darf
luftig sein, sollte aber nicht so wirken, als sei der Inhalt
hineingerutscht.

**Tatsächlich** Das Band läuft über die volle Fensterbreite, sein Inhalt
ist auf 640 px begrenzt und zentriert.

**Gemessen** `.cta-band .wrap { max-width: 640px }` →
Breitennutzung **33,3 % bei 1920**, **25,0 % bei 2560**.
Leerwert der Bandfläche: `/nextlevel/` 93,0 % (2560: **94,8 %**),
`/selfness/` und `/teamberatung/` je 91,3 %, `/kindertanz-yoga/` 87,9 %,
`/gewaltpraevention/` 86,8 %.

**Vermutete Ursache** 640 px sind für ein zweizeiliges Versprechen plus
Knopf knapp bemessen und erzeugen bei großen Bildschirmen eine schmale
Textinsel in einer sehr großen dunklen Fläche. Eine Anhebung auf ca.
760–840 px und ein kräftigeres `--luft` im Band würden die Proportion
tragen, ohne die Zentrierung aufzugeben.

---

### D-013 · Kopfzeile wird bei 1361–1440 px wieder so eng wie bei 1101 px

| | |
|---|---|
| Priorität | **P3 klein** |
| Seite | alle 29 |
| Komponente | `@media (max-width:1360px)` — `src/styles/komponenten.css` |
| Browser | Chromium |
| Bildschirm | 1361–1440 px |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. Fenster langsam von 1340 auf 1380 px aufziehen und die Kopfzeile beobachten.

**Erwartet** Mehr Platz führt zu mehr Luft, nicht zu weniger.

**Tatsächlich** Bei 1361 kehren `.btn-outline` und `.cta-lang` zurück. Die
CTA-Gruppe springt von 188 auf 274 px, und die Abstände fallen von 57 px
auf 24 px zurück — die Kopfzeile ist bei 1380 px enger als bei 1300 px.

**Gemessen** Siehe Tabelle A-7. Logo → Navigation:
1280–1360 = **57 px**, 1361–1440 = **24 px**.
Knopftext wechselt von „Probetraining“ zu „Kostenloses Probetraining“.

**Vermutete Ursache** Die Umschaltschwelle 1360 px ist zu niedrig für die
zurückkehrenden Elemente. Bei ca. 1480 px gesetzt, träte der Effekt nicht
auf. Kein Fehlverhalten, aber ein sichtbarer Rückschritt beim Aufziehen.

---

### D-014 · `/hrt/`: drei Textspalten mit 131 bzw. 219 px Breite

| | |
|---|---|
| Priorität | **P3 klein** |
| Seite | `/hrt/` |
| Komponente | `.preisleiste-paar dd`, Spaltenblock im Abschnitt „Tagesseminar“ |
| Browser | Chromium |
| Bildschirm | 1920 × 1080 (auf allen Breiten gleich) |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/hrt/` bei 1920 bis zum dunklen Preiskasten „Tagesseminar für Ihr Team“
   scrollen (y ≈ 10 000).

**Erwartet** Kurze Zusatzangaben brechen höchstens über zwei Zeilen.

**Tatsächlich** „pro Seminartag, / zzgl. USt., falls / anfallend“ bricht in
einer 131-px-Spalte über drei Zeilen um, obwohl der Kasten selbst ca.
480 px breit ist und rechts daneben die halbe Fensterbreite leer bleibt.

**Gemessen**

| Text | Breite | Zeilen | Elternbreite |
|---|---|---|---|
| „pro Seminartag, zzgl. USt., falls anfallend“ | **131 px** | 3 | 155 px (`.preisleiste-paar`) |
| „Höchstens 12 Plätze. Das Seminar findet ab 8 Anmeldungen statt.“ | **219 px** | 5 | 268 px |
| „Per Mail oder Telefon. Die Teilnahme wird im Voraus bezahlt.“ | **219 px** | 3 | 268 px |

Nachweis: `screenshots/desktop/hrt-enge-spalte-1920.png`
Zum Vergleich: Die Seite ist bei 1440 insgesamt 17 144 px hoch (≈ 19 Bildschirme).

**Vermutete Ursache** Die Spaltenaufteilung des Preisblocks ist für den
Preis selbst bemessen, nicht für die Zusatzzeile darunter.

---

### D-015 · `/shop/`: einzelne Produktkarte allein in einem vierspaltigen Raster

| | |
|---|---|
| Priorität | **P3 klein** |
| Seite | `/shop/` (Abschnitt „Ausrüstung und Selbstschutz“) |
| Komponente | `.shop-products` |
| Browser | Chromium |
| Bildschirm | alle, bei 2560 am auffälligsten |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/shop/` bei 2560 bis zum Abschnitt „Ausrüstung und Selbstschutz“ scrollen.

**Erwartet** Ein Abschnitt mit einem einzigen Produkt stellt dieses einzeln
und angemessen groß dar.

**Tatsächlich** Die einzelne Karte „Wh2-Faustschoner (Lat Sao)“ steht links
in einem vierspaltigen Raster; rechts daneben bleiben drei leere Rasterplätze.

**Gemessen** `.shop-products { grid-template-columns: 250px 250px 250px 250px }`
— feste Spaltenbreite, auf 1440, 1920 und 2560 identisch.
Rastercontainer 1072 px, Karten 250 px.
Zweites Raster: **1 Karte, 3 leere Plätze = 750 px plus Lücken ungenutzt.**
Erstes Raster: 15 Karten, Zeilenbelegung 4 / 4 / 4 / 3 → in der letzten Zeile
ein leerer Platz.
Nachweis: `screenshots/desktop/shop-2560-mitte.png`

**Vermutete Ursache** Festes Vierspaltenraster ohne Sonderbehandlung für
Abschnitte mit weniger als vier Produkten.

*Anmerkung zu den Designverboten:* Das Produktraster zeigt bis zu vier
gleich gestaltete Karten nebeneinander und berührt damit Verbot 1
(Kachelraster) und Verbot 10 (drei oder mehr gleiche Karten nebeneinander).
Als Produktkatalog ist das eine sachlich begründbare Ausnahme — die
Entscheidung liegt nicht beim Prüfer. Positiv geprüft: Die Karten haben
`box-shadow: none`, `border: 1px solid rgba(20,20,20,.12)`,
`border-radius: 2px` — **kein** Verstoß gegen Verbot 7.

---

### D-016 · Angeheftete Spalten belegen bis 68 % der Fensterhöhe bei 1024 × 768

| | |
|---|---|
| Priorität | **P3 klein** |
| Seite | `/hrt/`, `/raeume/`, `/defence/` |
| Komponente | `.hrt-preisbox`, `.haus-buehne`, `.reportage-bild` |
| Browser | Chromium |
| Bildschirm | 1024 × 768 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/hrt/` bei 1024 × 768 öffnen und bis zum Preisabschnitt scrollen.

**Erwartet** Angeheftete Beiwerk-Elemente lassen auf einem niedrigen
Bildschirm genug Platz für den Inhalt, dem sie zuarbeiten.

**Tatsächlich** Kopfzeile (77 px) plus angeheftete Spalte belegen dauerhaft
über zwei Drittel der Fensterhöhe.

**Gemessen** Siehe Tabelle A-6.
`/hrt/ .hrt-preisbox` 445 px = 58 % (mit Kopfzeile 68 %);
`/raeume/ .haus-buehne` 447 px = 58,2 % (mit Kopfzeile 68,2 %);
`/defence/ .reportage-bild` 346 px = 45,1 %;
`.abschnitte` zusätzlich 65 px auf vier Seiten → 142 px = 18,5 %.
Aufnahmen: `screenshots/desktop/sticky-*-1024x768.png`

**Vermutete Ursache** Die angehefteten Elemente sind für 900 px und mehr
Fensterhöhe bemessen. Eine Höhenabfrage
(`@media (max-height: 820px) { position: static }`) wäre die
ursachengerechte Lösung. 1024 × 768 ist heute selten, deshalb P3.

---

### D-017 · `/gewaltpraevention/`: Videoblock belegt die linke Hälfte, rechts bleibt 487 px leer

| | |
|---|---|
| Priorität | **P3 klein** |
| Seite | `/gewaltpraevention/` |
| Komponente | Videoabschnitt, `.video-hinweis` |
| Browser | Chromium |
| Bildschirm | 1440 × 900 und breiter |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/gewaltpraevention/` bei 1440 bis zum Videoabschnitt scrollen.

**Erwartet** Ein eigenständiger Videoabschnitt nutzt die Spaltenbreite oder
stellt dem Video bewusst Text zur Seite.

**Tatsächlich** Der Videoblock ist 585 px breit und linksbündig in der
1072-px-Spalte; rechts daneben steht nichts. Der Hinweistext darunter läuft
dagegen über die volle Breite.

**Gemessen** Videoblock 585 px in 1072 px Spalte → **487 px ungenutzt**
über die volle Blockhöhe. `.video-hinweis`: **132 Zeichen** auf einer Zeile,
806 px bei 13,1 px Schriftgröße — der längste einzeilige Fließtext der
Website (vgl. D-004).

**Vermutete Ursache** Feste Videobreite ohne begleitende zweite Spalte.

---

### D-018 · Rechtsseiten: 760-px-Spalte, keine Zwischenüberschriften, nicht verlinktes Inhaltsverzeichnis

| | |
|---|---|
| Priorität | **P3 klein** |
| Seite | `/allgemeine_geschaeftsbedingungen/`, `/widerruf/`, `/zahlungsweisen/`, `/versand__lieferung/`, `/widerruf_fuer_digitale_inhalte/` |
| Komponente | `.legal-doc` — `src/styles/seiten/legal.css:5` |
| Browser | Chromium |
| Bildschirm | alle |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/allgemeine_geschaeftsbedingungen/` bei 1920 öffnen.
2. Auf „1. Geltungsbereich“ im Inhaltsverzeichnis am Seitenanfang klicken.

**Erwartet** Eine 9 210 px lange Rechtsseite hat Zwischenüberschriften, und
ein Inhaltsverzeichnis springt an die genannte Stelle.

**Tatsächlich** Die Seite enthält **genau eine Überschrift** (das `h1`).
Alle zwölf Abschnittstitel sind fett gesetzte Absätze. Das zwölfzeilige
Inhaltsverzeichnis am Seitenanfang sieht wie Navigation aus, enthält aber
**null Sprungmarken** — es ist unanklickbarer Text.

**Gemessen** (automatisiert über die gebauten Dateien)

| Seite | Höhe bei 1920 | `h2`/`h3` | `href="#"` | Absätze |
|---|---|---|---|---|
| `/allgemeine_geschaeftsbedingungen/` | 9 210 px | **0** | **0** | 54 |
| `/widerruf/` | 9 333 px | **0** | **0** | 24 |
| `/widerruf_fuer_digitale_inhalte/` | 2 760 px | **0** | 0 | 5 |
| `/zahlungsweisen/` | 2 448 px | **0** | 0 | 18 |
| `/versand__lieferung/` | 1 944 px | **0** | 0 | 10 |
| `/datenschutz/` | 40 147 px | 28 | 0 | 113 |
| `/cookie-richtlinie-eu/` | 4 682 px | 18 | 0 | 20 |
| `/agb/` | 4 544 px | 1 | 0 | 17 |

Zur Flächennutzung: Die Spalte ist 760 px breit, linksbündig in der
1072-px-`.wrap` → auf jeder Zeile bleiben **312 px** rechts frei, zusätzlich
zum Fensterrand; Anteil am Fenster 39,6 % (1920) bzw. 29,7 % (2560).
Zeilenlänge 100 Zeichen (D-004).

**Vermutete Ursache** Der Rechtstext wurde als Fließtext übernommen; die
Gliederungsebene steckt in `<strong>` statt in Überschriften-Elementen.
`/datenschutz/` und `/cookie-richtlinie-eu/` zeigen, dass es im selben
Projekt auch richtig geht.

---

### D-019 · Wiederkehrender „Neu: HRT“-Absatz steht ohne Gestaltung über dem Fußbereich

| | |
|---|---|
| Priorität | **P3 klein** |
| Seite | `/deeskalation-amt/`, `/gewaltpraevention/`, `/teamberatung/` |
| Komponente | `.sec-nur-unten` |
| Browser | Chromium |
| Bildschirm | alle |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/deeskalation-amt/` bei 1440 bis ganz nach unten scrollen.

**Erwartet** Ein Querverweis auf ein neues Angebot bekommt eine erkennbare
Form — Überschrift, Rahmen oder Band.

**Tatsächlich** Auf drei Seiten steht unmittelbar über dem Fußbereich ein
einzelner Absatz „Neu: HRT – Handlungsorientiertes Ressourcentraining.
Sechs Module für sichere Gespräche …“ ohne Überschrift, ohne Knopf, ohne
Abgrenzung. Er wirkt wie ein vergessener Resttext.

**Gemessen** 3 Seiten betroffen (automatisiert über die gebauten Dateien
ermittelt). Der Absatz läuft über ca. 680 px in der 1072-px-Spalte;
darunter folgt unmittelbar der dunkle Fußbereich.

**Vermutete Ursache** Querverweis nachträglich eingefügt, ohne einen
gestalterischen Baustein dafür vorzusehen.

---

### D-020 · `/coaching/`, `/kindertanz-yoga/`: linke Textspalte endet deutlich vor der rechten

| | |
|---|---|
| Priorität | **P3 klein** |
| Seite | `/coaching/`, `/kindertanz-yoga/`, `/selfness/` |
| Komponente | zweispaltige Angebotsabschnitte (`.angebot-bild bild-auf`) |
| Browser | Chromium |
| Bildschirm | 1440 × 900 und breiter |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/kindertanz-yoga/` bei 1440 öffnen, den zweispaltigen Abschnitt ansehen.

**Erwartet** Bei zwei Spalten nebeneinander bleibt der Höhenunterschied
erkennbar gewollt.

**Tatsächlich** Die linke Textspalte endet rund 280 px oberhalb der Unterkante
des rechten Bildes; der entstehende Weißraum liest sich nicht als Gestaltung,
sondern als fehlender Text. Auf `/selfness/` („Yoga, Klang und Entspannung“)
stehen drei Textzeilen neben einem hohen Bild.

**Gemessen** `/kindertanz-yoga/`: Differenz der Unterkanten ca. **280 px**
bei einer Abschnittshöhe von ca. 560 px. Ermittelt aus
`screenshots/desktop/kindertanz-yoga-1440-ganz.png` und
`selfness-1440-ganz.png`; keine exakte Messreihe über alle Abschnitte
durchgeführt.

**Vermutete Ursache** Die Textmenge je Abschnitt ist nicht auf die
Bildhöhe abgestimmt. Lösbar entweder über `align-items` und eine kleinere
Bildhöhe oder über mehr Text — eine redaktionelle Entscheidung.

---

## Teil C · Ausdrücklich bestanden

Diese Punkte wurden geprüft und sind in Ordnung. Sie sind keine Befunde,
werden aber genannt, weil der Auftrag sie verlangt.

### C-1 Untermenü-Verhalten einschließlich diagonaler Mausbewegung — **BESTANDEN**

Geprüft bei 1130, 1440, 1920 und 2560.

- Geschlossen: `opacity:0`, `visibility:hidden`, `pointer-events:none`.
  Offen: `opacity:1`, `visible`, `auto`. Kein Flackern.
- Das Untermenü ist 560 px breit und beginnt bei y = 60; die Kopfzeile endet
  bei y = 77 → **−17 px, die Flächen überlappen**. Es gibt also keine tote
  Zone, durch die die Maus fallen könnte.
- **Diagonale Bewegung** vom Mittelpunkt „Leistungen“ zum ersten
  Untermenülink, 14 Schritte à 45 ms: **0 von 14 Schritten verloren**.
  Zum untersten Punkt („Ferienprogramm“), 16 Schritte:
  **0 von 16 verloren**. `elementFromPoint` am Ziel liefert jeweils das
  `A`-Element mit korrektem Text.
- Nach dem Wegfahren auf (100, 600) schließt das Menü korrekt.
- Beim dreimaligen schnellen Durchfahren aller Punkte traten drei Messwerte
  mit `opacity < 0.5` auf — erklärbar durch die 0,2-s-Einblendung bei 30 ms
  Verweildauer, kein Fehler.
- Knopfzustände: `.btn-primary` `rgb(168,68,19)` → `rgb(140,54,13)`;
  `.btn-ghost` Text `rgb(20,20,20)` → `rgb(168,68,19)`, Rahmen
  `rgba(20,20,20,.12)` → `rgb(168,68,19)`.
- Karten: `/shop/ article.shop-card` (16×) Rahmen → `rgb(20,20,20)`,
  `transform: none → matrix(1,0,0,1,0,-2)` (2 px Anheben);
  `/raeume/ li.haus-eintrag` (7×) Rahmen → `rgb(232,99,31)`.

### C-2 Navigation 1100–1250 px — **BESTANDEN**

Umschaltpunkt exakt 1100/1101 px. Über den gesamten Bereich 1101–2560
`rows = 1`, kein Umbruch, gleichmäßige Abstände (16 px bis 1440, 24 px ab
1441). Aufnahmen `nav-1100.png` bis `nav-2560.png`.

### C-3 Kein horizontaler Seitenüberlauf — **BESTANDEN**

`document.scrollWidth == innerWidth` auf **allen 29 Routen × 8 Breiten**.
(Der 2 px-Überlauf aus D-007 bleibt innerhalb der Kopfzeile und erzeugt
keinen Seiten-Scrollbalken.)

### C-4 Keine JavaScript-Fehler — **BESTANDEN**

Über die gesamte Messreihe (29 Routen × 8 Breiten, mit vollständigem
Durchscrollen jeder Seite) **null** `pageerror` und null
`console.error`-Ereignisse.

### C-5 Kopfzeilenhöhe — **BESTANDEN**

77 px fest; Anteil an der Fensterhöhe 10,0 % bei 768 px, 5,3 % bei 1440 px.
Keine Beanstandung.

### C-6 Designverbote im Desktop-Bild — geprüft

Nicht angetroffen: Glas-/Unschärfe-/Leucht-Effekte, Farbverläufe auf Text
oder Knöpfen, Schatten unter Karten (Verbot 7 — Karten tragen
`box-shadow: none`); Zählanimationen (Verbot 8); dekorative Nummerierung
01/02/03 (Verbot 5); farbige Seitenstriche (Verbot 6); Parallax,
Partikel, Cursor-Effekte, Scroll-Übernahme (Verbot 13); Plaketten/Pillen
(Verbot 4). Schriften: Bricolage Grotesque und Archivo bestätigt
(Verbot 12 eingehalten).
Berührt: Verbot 1 und 10 im Shop-Produktraster (siehe D-015),
Verbot 11 auf `/bestellung_bestaetigen__absenden/` (siehe D-008).

---

## Teil D · Gestalterische Bewertung je Route

**Dies ist ein Urteil, kein Messwert.** Note 1 = Niveau einer individuell
entwickelten Agenturwebsite, Note 5 = Baukasten. Jede Note ist mit etwas
Sichtbarem begründet. Grundlage sind die ganzseitigen Aufnahmen bei 1440
sowie die Ausschnitte bei 1920 und 2560, die ich jeweils angesehen habe.

| # | Route | Note | Gesamteindruck in einem Satz |
|---|---|---|---|
| 1 | `/` | **2** | Redaktionelle Zeilenliste statt Kachelraster, markantes Pflanzen-Logo und ein kräftiger dunkler Zitatblock geben der Startseite eine eigene Handschrift; bei 2560 bleiben die vier Logo-Lockups in einer weitgehend leeren 355-px-Spalte stehen. |
| 2 | `/ueber-uns/` | **2** | Ruhige, gut gesetzte Redaktion mit Porträts und Zitaten, die ohne Dekoration auskommt; bei 2560 wirkt die Teamzeile rechts stark angeschnitten leer. |
| 3 | `/raeume/` | **2** | Die isometrische Hauszeichnung ist das eigenständigste Gestaltungselement der ganzen Website und die Raumliste mit Flächen und Preisen liest sich wie ein gedruckter Prospekt; bei 2560 ist die Zeichnung für die Fläche zu klein. |
| 4 | `/defence/` | **2** | Reportagehaft aufgebaut mit angeheftetem Bild und klarer Distanzen-Folge, aber das Hero-Foto ist bei 2560 sichtbar hochgerechnet (3,63×). |
| 5 | `/hrt/` | **2** | Durchdacht gegliedert mit Modulfolge, Preisleiste und eigener Abschnittsnavigation; als einzige Seite wächst hier die H1 bis 1920 mit, dafür bricht die Preis-Zusatzzeile über drei Zeilen (D-014) und die Seite ist mit 17 144 px sehr lang. |
| 6 | `/aktuelle-kurse/` | **3** | Klare Kursübersicht mit Abschnittsnavigation, aber die sechs Testimonial-Absätze mit 97–100 Zeichen je Zeile bilden eine Textwand, und das Programm 2026 liegt als nicht lesbarer PDF-Screenshot vor. |
| 7 | `/kontakt/` | **2** | Zweispaltig, ruhig, ohne Füllgrafik — eine gute Entscheidung; bei 2560 bleibt die Spalte ein schmaler Streifen in der Mitte. |
| 8 | `/ferienprogramm/` | **3** | Konkrete Termin- und Preisangaben in sauberen Zeilenlisten, aber fünf Absätze mit 129–136 Zeichen je Zeile und ein doppelt verwendetes Foto. |
| 9 | `/gewaltpraevention/` | **3** | Inhaltlich stark mit Video und Belegen, visuell geschwächt durch dasselbe Maskenfoto dreimal, den halbbreiten Videoblock (D-017) und einen Bildstreifen ohne Bildunterschriften. |
| 10 | `/sozialkompetenz/` | **3** | Die dreizeilige Schwerpunktliste ist sauber redaktionell gesetzt, aber das Hero-Foto kehrt direkt darunter zurück und das Hände-Stockfoto am Ende trägt nichts bei. |
| 11 | `/deeskalation-amt/` | **3** | Guter Aufbau mit einem glaubwürdigen Kundenzitat, geschwächt durch das doppelt gezeigte Stopp-Foto, ein jubelndes Business-Stockfoto ohne Bezug zum Thema Aggression im Amt und den verwaisten HRT-Absatz. |
| 12 | `/nextlevel/` | **3** | Umfangreiches Fortbildungsangebot mit ordentlicher Struktur, aber zehn Bilder auf einer Seite, davon zwei doppelt, ein Bildstreifen ohne Text und das leerste CTA-Band der Website (94,8 % bei 2560). |
| 13 | `/teamberatung/` | **3** | Solider Text, aber das Spieltier-Foto erscheint hier zum dritten Mal im Projekt, das Hände-Stockfoto schließt ohne Bildunterschrift ab und darunter steht der verwaiste HRT-Absatz. |
| 14 | `/selfness/` | **3** | Der ruhige Ton passt zum Thema, aber drei Textzeilen neben einem hohen Bild, zwei bezugslose Schlussfotos und ein 3,70× hochgerechnetes Hero ziehen die Seite nach unten. |
| 15 | `/coaching/` | **4** | Unscharfes Hero aus Plastik-Spielfiguren, dasselbe Foto erneut im Textteil, Kinder in Superheldenkostümen über der Coach-Ausbildung und ein verwaistes, weiches Klemmbrett-Stockfoto in voller Breite am Ende — die Bildführung trägt die Seite nicht. |
| 16 | `/kindertanz-yoga/` | **4** | Sehr dünn: ein Inhaltsblock plus CTA-Band, dazu das Superhelden-Stockfoto und eine Textspalte, die 280 px vor der Bildunterkante endet. |
| 17 | `/shop/` | **3** | Der Katalog ist ordentlich und die Karten sind flach und rahmenlos gehalten, aber die Kategorienavigation ist nach dem ersten Scroll unbedienbar (D-001) und die einzelne Karte im Vierspaltenraster wirkt wie ein Fehler. |
| 18 | `/impressum/` | **3** | Korrekt und knapp, linksbündig in 760 px — bei 1920 bleibt die rechte Fensterhälfte leer. |
| 19 | `/datenschutz/` | **3** | Mit 28 Zwischenüberschriften als einzige lange Rechtsseite wirklich gegliedert, aber 40 147 px lang und mit 167 Absätzen über 85 Zeichen je Zeile. |
| 20 | `/cookie-richtlinie-eu/` | **3** | 18 Überschriften und eine lesbare Tabelle; Zeilenlänge wie überall auf den Rechtsseiten zu groß. |
| 21 | `/agb/` | **3** | Kurz und übersichtlich, eine Überschrift, keine Auffälligkeit über die generelle Rechtsseiten-Breite hinaus. |
| 22 | `/allgemeine_geschaeftsbedingungen/` | **4** | 9 210 px Rechtstext mit null Zwischenüberschriften und einem zwölfzeiligen Inhaltsverzeichnis, das wie Navigation aussieht, aber keine einzige Sprungmarke enthält. |
| 23 | `/widerruf/` | **4** | 9 333 px, null Überschriften, vier nahezu gleichlautende Widerrufsbelehrungen hintereinander ohne jede visuelle Trennung. |
| 24 | `/widerruf_fuer_digitale_inhalte/` | **4** | 2 760 px ohne Überschrift, fünf Absätze Fließtext, nichts gliedert sie. |
| 25 | `/zahlungsweisen/` | **4** | 18 Absätze unter einer einzigen fett gesetzten Zeile „Zahlungsarten“, ohne Überschriftenebene. |
| 26 | `/versand__lieferung/` | **5** | Enthält sichtbar die Bearbeitungshinweise an den Händler („[Hinweis an Händler: …]“) und eckige Klammerplatzhalter im laufenden Text — bekannter offener Punkt, hier nur als Begründung der Note genannt. |
| 27 | `/vertrag-widerrufen/` | **5** | Unformatierte Formularfelder in einer 376-px-Textausdehnung (19,6 % bei 1920, 14,7 % bei 2560), sichtbares „Page URI“ — bekannter offener Punkt R-01. |
| 28 | `/bestellung_bestaetigen__absenden/` | **5** | Eine Seite, deren gesamter Inhalt ein einzelner Browser-Aufzählungspunkt mit einer Fehlermeldung ist (D-008). |
| 29 | `/wh2-selfness-b2b/` | **5** | Roher CMS-Auszug im Rechtstext-Layout mit grauen Standard-Aufzählungspunkten, Navigationslinks als Fließtextpunkte, 270 px Leerstreifen unter dem Hero und zwei Bildern ohne jeden Abstand (D-002). |

**Notenverteilung:** Note 2 → 6 Routen · Note 3 → 13 · Note 4 → 6 · Note 5 → 4.
Keine Route erreicht Note 1. **Durchschnitt 3,24.**

### Antworten auf die Beurteilungsfragen

**Wirkt die Website individuell gestaltet oder wie ein Baukasten?**
Die Marketingseiten wirken individuell gestaltet. Die entscheidenden
Indizien sind sichtbar: redaktionelle Zeilenlisten mit Haarlinien statt
Kachelrastern, eckige Knöpfe, 2-px-Radius, keine Schatten unter Karten, die
selbstgezeichnete isometrische Hauszeichnung auf `/raeume/`, die
Pflanzen-Illustration als Markenzeichen und eine konsequente, eigenwillige
Schriftpaarung. Das ist kein Theme. Dem stehen vier Routen gegenüber
(`/wh2-selfness-b2b/`, `/bestellung_bestaetigen__absenden/`,
`/vertrag-widerrufen/`, `/versand__lieferung/`), die noch unbearbeiteter
CMS-Export sind und auf denen ein Besucher sofort sieht, dass hier etwas
nicht fertig ist.

**Ist eine Markenidentität erkennbar?**
Ja. Orange `rgb(168,68,19)` als einzige Akzentfarbe, Papierweiß
`rgb(245,245,244)`, fast schwarzes `rgb(20,20,20)`, Bricolage Grotesque
für Überschriften, Archivo für Text, 2-px-Radius, Haarlinien statt Kästen.
Diese Sprache wird über alle 19 Marketingseiten durchgehalten.

**Wirken die Abstände bewusst gesetzt?**
Überwiegend ja — die Zäsur-Stufe (`--luft-zaesur`, bis 152 px) erzeugt
eine klare Gliederung, die auf `/ueber-uns/` und `/raeume/` sehr gut
funktioniert. Nicht bewusst wirken: die 270 px auf `/wh2-selfness-b2b/`
(D-002), die 0 px zwischen zwei Bildern ebenda, die 280 px auf
`/kindertanz-yoga/` (D-020) und die Leere in den CTA-Bändern (D-012).

**Gibt es generische KI-Designmuster?**
Die klassischen Muster (Symbolkreise, Glas, Farbverläufe, Zahlenanimationen,
Häkchenlisten) sind nicht vorhanden. Das verbliebene generische Muster ist
der **Bildstreifen ohne Bildunterschrift als Seitenabschluss** auf acht
Seiten (D-010) und das vierspaltige Produktraster (D-015).

**Gibt es schwache Abschnittsübergänge?**
Ja, an drei Stellen: der verwaiste HRT-Absatz über dem Fußbereich auf drei
Seiten (D-019), die bezugslosen Schlussbilder (D-010) und der Übergang von
der Hero-Fläche in den ersten Inhaltsblock auf `/wh2-selfness-b2b/` (D-002).

**Unterstützt die Gestaltung das Geschäftsziel?**
Für Privatkunden ja: Der Weg von der Startseite über eine Leistungsseite
zum Knopf „Konzept anfragen“ oder „Kostenloses Probetraining“ ist auf
jeder Seite kurz und sichtbar, und die Knöpfe sind in der einzigen
Akzentfarbe gesetzt. Für Einrichtungen teilweise: `/sozialkompetenz/` und
`/deeskalation-amt/` tragen, `/wh2-selfness-b2b/` tut es nicht — ausgerechnet
die Geschäftskundenseite ist die schwächste der Website. Für die
Raumvermietung ja: `/raeume/` ist mit Flächen, Preisen und Zeichnung die
überzeugendste Unterseite.

**Wirkt die Website vertrauenswürdig?**
Auf den Marketingseiten ja — echte Kundenzitate mit Namen und Funktion,
konkrete Preise, eine vollständige Anschrift im Fußbereich, keine
Übertreibungen. Beschädigt wird das Vertrauen durch die vier unfertigen
Routen, besonders durch `/versand__lieferung/`, wo die Bearbeitungshinweise
an den Händler öffentlich lesbar sind, und durch die hochgerechneten
unscharfen Fotos (D-003), die auf einem großen Bildschirm als Erstes
auffallen.

---

## Teil E · Nicht geprüft

| Was | Grund |
|---|---|
| WebKit / Safari | Nicht installiert (bekannter Punkt R-09). |
| Firefox über alle Routen | Nur Stichproben; die Messreihe lief in Chromium. Der Auftrag nennt Chromium als Hauptbrowser; eine zweite vollständige Reihe hätte das gemeinsame `dist/` zu lange belegt. |
| Hover auf den Bereichszeilen der Startseite und auf den Karten von `/defence/` und `/hrt/` | **NICHT GETESTET.** Die verwendeten Selektoren (`.bereiche-zeile`, `.bereiche-feld`, `.index-zeile`, `.index-feld`) trafen im DOM nicht; die tatsächlichen Klassennamen wurden nicht rechtzeitig ermittelt. Nicht als bestanden zu werten. |
| `https://wachstum-h2-vorschau.pages.dev` | Gesperrt und vom Container aus nicht erreichbar (bekannter Punkt). Alles wurde gegen `dist/` auf dem lokalen Testserver geprüft. |
| Formularabsendungen | Laut Briefing untersagt; nur Darstellung geprüft. |
| `shop.wachstum-hoch-zwei.de` | Nicht angefragt. |
| D-020 über alle Abschnitte | Nur an drei Stellen aus Bildschirmaufnahmen abgelesen, keine durchgehende Messreihe über alle zweispaltigen Blöcke. |

---

Zusammenfassung: 20 Befunde (P0: 0, P1: 3, P2: 8, P3: 9). Geprüft: alle 29 Routen bei 1024 × 768, 1150, 1280 × 800, 1440 × 900, 1600, 1920 × 1080, 2100 und 2560 × 1440 in Chromium; Inhaltsbreite, Zeilenlänge (749 Absätze), Leerflächen (106 Abschnitte), Bildstreckung, Typografieskalierung, angeheftete Elemente, Navigation in 10-px-Schritten von 1090 bis 1600, Untermenü-Hover einschließlich diagonaler Mausbewegung, 178 Bildschirmaufnahmen angesehen. Nicht geprüft: WebKit (nicht installiert, R-09), Firefox über alle Routen (nur Stichproben), Hover auf den Bereichszeilen der Startseite und den Karten von /defence/ und /hrt/ (Selektoren trafen nicht), die Live-Vorschau unter *.pages.dev (gesperrt), Formularabsendungen (laut Briefing untersagt).
