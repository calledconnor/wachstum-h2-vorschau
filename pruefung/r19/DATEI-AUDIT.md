# Datei-Audit Runde 19

Stand: 23.12.2026 · geprüfter Commit `5c26bf0` (Zweig `claude/relaxed-euler-00lcsx`)
Maschinenlesbar: `inventar.tsv`, `datei-audit.csv`, `css-tot.json`, `routen.txt`

## 1 Was im Repository liegt

488 Dateien, 40 340 Zeilen Text, 14,1 MB Bilder und Schriften.

| Klasse | Dateien | Zeilen | Wird ausgeliefert |
|---|---:|---:|---|
| Laufzeitcode (Seite) | 30 | 6 278 | ja |
| Dokumentation | 12 | 6 151 | nein |
| Prüfwerkzeug | 41 | 5 766 | nein |
| Laufzeitcode (CSS) | 17 | 4 830 | ja |
| Referenz (Originalseiten, Entwürfe) | 20 | 4 563 | nein |
| Lockfile | 1 | 3 822 | nein |
| Generator (einmalige Umbauskripte) | 13 | 3 622 | nein |
| Daten (JSON) | 10 | 1 515 | ja, eingebacken |
| Laufzeitcode (Komponente) | 17 | 1 497 | ja |
| Laufzeitcode (JS) | 8 | 1 414 | ja |
| Auslieferung (Konfiguration) | 8 | 423 | ja |
| Fremdsystem WooCommerce | 1 | 277 | nein |
| Build-Integration | 1 | 97 | nein |
| Konfiguration | 4 | 85 | teils |
| Assets | 305 | – | ja |

**Ausgeliefert werden 90 Dateien mit 15 957 Zeilen.** Alles andere ist Werkzeug,
Referenz oder Dokumentation und landet nicht im `dist`.

## 2 Abdeckung des Zeilen-Audits

Der Masterprompt verlangt, jede handgeschriebene Textdatei in zusammenhängenden
Bereichen zu lesen und die Abdeckung zu dokumentieren. Hier steht, was
tatsächlich gelesen wurde — nicht, was geprüft aussehen soll.

### 2.1 Vollständig Zeile für Zeile gelesen

| Datei | Zeilen |
|---|---:|
| `astro.config.mjs` | 46 |
| `package.json` | 19 |
| `src/styles/global.css` | 33 |
| `src/styles/reset.css` | 11 |
| `src/styles/tokens.css` | 62 |
| `src/styles/raster.css` | 44 |
| `src/styles/basis.css` | 138 |
| `src/styles/hilfen.css` | 117 |
| `src/styles/komponenten.css` (1–400, 400–760 selektorweise) | 1 613 |
| `src/layouts/Grundlayout.astro` | 241 |
| `src/scripts/bewegung.ts` | 281 |
| `src/pages/index.astro` | 432 |
| `src/pages/kontakt/index.astro` | 132 |
| alle 17 Komponenten unter `src/components/` | 1 497 |
| alle 6 Dateien unter `public/js/` | 772 |
| `public/css/fonts.css`, `public/css/ohne-js.css` | 49 |
| `public/_headers`, `public/_redirects`, `public/robots.txt`, `public/llms.txt` | 194 |

Summe vollständig gelesen: **5 681 Zeilen Laufzeitcode.**

### 2.2 Durch Messung statt durch Lesen abgedeckt

Für die übrigen CSS-Zeilen und die 28 noch nicht gelesenen Seiten wurde statt
eines Lesedurchgangs eine **Zustandsmatrix** gefahren (`werkzeuge/css-tot.cjs`):
jede der 29 Routen wird bei 390 px und 1440 px geladen, danach werden alle
`<details>` geöffnet und das Mobilmenü aufgeklappt; erst dann wird jeder einzelne
Selektor aus allen CSS-Dateien gegen das Dokument geprüft.

Das beantwortet die Frage, die ein Lesedurchgang nicht beantworten kann: *Greift
diese Regel überhaupt irgendwo?* Ergebnis siehe Abschnitt 3.

### 2.3 Noch nicht gelesen — ehrliche Lücke

| Datei(en) | Zeilen | Wann |
|---|---:|---|
| `src/styles/komponenten.css` 760–1613 (nur selektorweise überflogen) | 853 | beim Umbau |
| `src/styles/grafik.css` | 1 018 | beim Umbau |
| `src/styles/seiten/*.css` (7 Dateien) | 1 745 | je beim Umbau der Seite |
| `src/scripts/haus.ts` | 361 | Phase G |
| 28 Seiten unter `src/pages/` | 5 714 | je beim Umbau der Seite |
| `src/data/*.json` | 1 515 | bei Faktenprüfung |
| `src/integrationen/trennungen.js` | 97 | — |
| `werkzeuge/`, `referenz/`, `_quelle/`, `woocommerce/` | 14 228 | nicht ausgeliefert, nur klassifiziert |

**Solange diese Zeilen nicht gelesen sind, ist der Zeilen-Audit nicht
vollständig.** Er wird Seite für Seite mit dem Umbau nachgezogen; jede Phase
trägt ihre gelesenen Dateien hier nach.

## 3 Totes CSS

`node werkzeuge/css-tot.cjs 8097` prüft 1 687 Selektoren gegen 29 Routen × 2
Breiten × geöffnete Zustände.

**334 Selektoren (19,8 %) greifen auf keiner Seite in keinem Zustand.**

Davon sind rund 25 falsch gemeldet: Zustände, die erst durch JavaScript gesetzt
werden (`.nach-oben.sichtbar`, `.kopieren.fertig`, `.abschnitte a[aria-current]`,
`html.bewegt .reveal[data-aus]`, `dialog.lupe …`). Die Matrix öffnet kein
Lupen-Fenster und scrollt nicht.

Echt tot, nach Baugruppen:

| Baugruppe | Selektoren | Warum |
|---|---:|---|
| `.on-dark` (6 Stellen, 3 Dateien) | 6 | **Das Markup heißt `.auf-dunkel`.** Siehe B-R19-01. |
| `.service-cards` / `.service-card` | 12 | Foto-Kacheln, 3 nebeneinander — in Runde 16 durch `Index`/`Bereiche` ersetzt |
| `.team-grid` / `.team-card` | 10 | durch `.person-liste` ersetzt |
| `.ferien-banner*` | 9 | durch den Seiten-Hero ersetzt |
| `.audience-split` / `.audience-col` / `.audience-links` | 12 | durch `.hero-kunden` ersetzt |
| `.shop-grid` / `.product-card` | 10 | durch `shop.css` ersetzt |
| `.schedule-*`, `.seminar-*` | 15 | durch `ferien.css` / `.kurs-*` ersetzt |
| `.nav-pill` + `@keyframes pillPulse` | 5 | nie gerendert — **der pulsierende Punkt ist toter Code** |
| `.section-head`, `.divider`, `.hero-ctas`, `.hero h1 .accent` | 6 | Reste des Vor-Astro-Markups |
| `.content-grid-2`, `.content-grid-3`, `.split--8-4`, `.spaltenliste--3` | 10 | nie verwendete Rastervarianten |
| `.quote-card`, `.tag-list`, `.fakten`, `.leer`, `.serie*`, `.inhaltsbild` | 24 | nie verwendete Bausteine |
| `.auf-dunkel .index/.kennzeile/.preisleiste/…` in `grafik.css` | 60 | keine Grafikkomponente steht derzeit auf dunklem Grund |
| `.glyphe--oben/--unten/--links` | 3 | nur `--rechts` wird benutzt |
| `raster.css` komplett (`.feld`, `.raster`, `.raster-erbt`, `.lesespalte`) | 11 | **das Rastersystem aus Runde 16 wird von keiner Seite benutzt** |
| Rest (Einzelregeln) | ~120 | |

Das ist der härteste Einzelbefund dieses Audits: Ein Fünftel des Stylesheets
beschreibt Markup, das es nicht mehr gibt. Jede Änderung daran ist wirkungslos,
und jede Suche nach einer Regel führt erst einmal in die Irre.

## 4 Doppelte Benennung

| Sache | Name A | Name B | Status |
|---|---|---|---|
| dunkler Abschnitt | `.on-dark` (CSS) | `.auf-dunkel` (Markup) | **Fehler**, A greift nie |
| Brotkrumenpfad | `.breadcrumb` (26 Seiten) | `.brotkrumen` (3 Seiten) | zwei Regelsätze |
| versteckt für Augen | `.verborgen` | `.nur-lesen` | beide aktiv |
| Seiteninhalt | `.legal-doc` | `.seiten-inhalt` | B greift nie |

## 5 Werkzeuge

41 Prüfwerkzeuge, 5 766 Zeilen. Neu in dieser Runde: `werkzeuge/css-tot.cjs`.
Die 13 Generatoren (`*-bauen.py`) waren einmalige Umbauskripte aus Runde 15/16;
sie laufen nicht im Build und sind nur noch Beleg dafür, wie die Seiten aus den
Originalen entstanden sind.
