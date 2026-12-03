# Plan fuer die drei Phasen

Stand: 3.12.2026 · Branch `claude/relaxed-euler-00lcsx` · PR #1

## Ausgangsmessung (Lighthouse Mobile, vor Phase 1)

| Seite | Leistung | LCP | CLS | **TBT** |
|---|---|---|---|---|
| Startseite | **68** | 3,0 s | 0 | **1450 ms** |
| /defence/ | 86 | 2,5 s | 0 | 440 ms |
| /shop/ | 94 | 3,0 s | 0 | 60 ms |

Barrierefreiheit, Beste Praxis und SEO stehen auf allen drei Seiten
bereits auf 100.

**Das Ruckeln hat einen messbaren Grund.** TBT (die Zeit, in der der
Hauptthread blockiert ist) liegt auf der Startseite bei 1,45 Sekunden.
Verursacher, aus dem Quelltext gezaehlt:

* **3 Gauss-Weichzeichner im SVG** (`stdDeviation` 34, 13, 9) ueber
  grossen Formen. SVG-Filter rechnet iOS auf der CPU, bei jedem Bild.
* **18 Blaetter + 22 Halme + 9 Schmetterlinge**, jedes mit eigener
  Dauerschleife — 49 gleichzeitig laufende Animationen.
* **4 Ebenen mit Scroll-Parallaxe** im Markenabschnitt.
* **Neigung unter dem Zeiger** mit `pointermove` auf jeder Karte und
  jedem Foto.

Das alles ist in den letzten Runden entstanden, auf Wunsch nach „mehr
Bewegung". Am Schreibtisch faellt es nicht auf, auf dem iPhone schon.

## Phase 1 — Website reparieren

### 1.1 Markenabschnitt neu

| jetzt | neu |
|---|---|
| Handy: Wischleiste mit `scroll-snap` | **Karten untereinander** |
| 768 px: zwei Spalten | bleibt |
| Desktop: vier Spalten | bleibt |
| Hintergrund: Inline-SVG, 4 Parallaxebenen, 3 Weichzeichner, 40 Einzelanimationen | **ein vorab weichgezeichnetes WebP unter 80 KB**, darunter `--paper-soft` als Grundfarbe |
| Blocksatz | linksbuendig, `hyphens:auto`, max. 65 Zeichen |

Hinweis zum Abwaegen: Die Wischleiste hatte den Abschnitt auf dem Handy
von 2468 px auf 636 px gekuerzt. Untereinander wird er wieder rund
2300 px lang. Das ist der Preis fuer ruhiges Scrollen; dein
Masterprompt entscheidet das so, ich halte mich daran.

### 1.2 Bewegung zurueckbauen

* Zeiger-Neigung raus (`[data-neigen]`, Punkt 7 in `interaktiv.js`)
* Schmetterlingsszene: Weichzeichner raus, Zahl der Falter auf 4,
  Fluegelschlag nur noch ueber `transform`
* Scroll-Parallaxe des Markenhintergrunds raus
* Hero-Parallaxe raus (`bewegung.js`)
* Bleibt: einmaliges Einblenden, Zaehler, Trainingsplan-Filter, Lupe,
  Zurueck-nach-oben, Kopieren, Hero-Bildwechsel

### 1.3 Technik

* `100vh` → `100svh` / `min-height`
* `_headers`: lange Cache-Zeiten mit Versionsnamen, HTML kurz
* kritisches CSS inline, Rest nicht blockierend
* ungenutztes CSS entfernen (Coverage messen)

### 1.4 SEO

Bereits erledigt und gemessen: Titel und Beschreibungen je Seite, eine
H1, `lang="de"`, canonical und OG auf die echte Domain, `sitemap.xml`,
`robots.txt`, JSON-LD (LocalBusiness, BreadcrumbList), 404-Seite,
`X-Robots-Tag: noindex` fuer `*.pages.dev`, alle 58 Live-Adressen
weitergeleitet, Alt-Texte ueberall.

Offen:

* `docs/alte-urls.txt` anlegen, aus der alten Sitemap befuellbar
* `/product/*` → `shop.wachstum-hoch-zwei.de/product/:splat`
* Pruefen, ob irgendwo absolute Links auf die Vorschau zeigen

### 1.5 Pruefen

Lighthouse Mobile vorher/nachher in `docs/lighthouse.md`,
Playwright-Serie bei 375/768/1280, Scrollserie ueber die ganze
Startseite bei 375, Linkpruefung, Sitemap und JSON-LD validieren.

**Ziel: Leistung ≥ 90 mobil, TBT unter 200 ms.**

## Phase 2 — Shop-Uebersicht `/shop/`

Die Seite existiert bereits und folgt Nils' Entwurf inhaltlich:
Starterpakete, Filter, Schuelergrad-Finder, Vergleichstabelle,
Versandhinweis, Waschtipps als Dialog, Probetraining. Zu tun:

* `data/shop.json` als einzige Datenquelle anlegen (heute stehen die
  Produkte teils im HTML, teils in `assets/shop/products.json`)
* Seite daraus erzeugen (`werkzeuge/shop-bauen.py`)
* „Bestseller" → „Unsere Empfehlung" pruefen
* Knopflogik: feste Produkte `?add-to-cart=ID`, Groessen zur
  Produktseite, Starterpakete „Paket anfragen" bis eine ID eingetragen ist
* Dokumentieren, wie du IDs eintraegst

## Phase 3 — Child-Theme `wh2-shop-theme/`

Eltern-Theme Storefront, Tokens aus `DESIGN.md`, `functions.php`,
Template-Overrides nur wo noetig, `build-theme.sh` fuer das ZIP.

**Grenze dieser Umgebung, bitte vorher wissen:** Hier laeuft kein
WordPress und kein Docker mit Netzzugang. Ich kann das Theme bauen,
`php -l` laufen lassen (PHP pruefen) und das ZIP erzeugen. Ein echter
Testlauf mit Storefront, Beispielprodukten und Kasse geht **nicht**.
Den musst du auf einer Staging-Kopie machen; die Anleitung dafuer steht
dann in `README-SHOP.md`.

## Dateien

**Phase 1**
```
geaendert  public/css/home.css            Markenabschnitt, Hero
geaendert  public/css/bausteine.css       Szene abspecken
geaendert  public/css/bewegung.css        Neigung raus
geaendert  public/js/interaktiv.js        Neigung und Parallaxe raus
geaendert  public/js/bewegung.js          Hero-Parallaxe raus
geaendert  public/index.html              SVG-Hintergrund → Bild
geaendert  public/_headers                Cache-Regeln
neu        public/assets/bilder/marken-grund-blur.webp
neu        docs/alte-urls.txt
neu        docs/lighthouse.md
neu        werkzeuge/scrollserie.py
```

**Phase 2**
```
neu        data/shop.json
neu        werkzeuge/shop-bauen.py
geaendert  public/shop/index.html
geaendert  public/css/shop.css
```

**Phase 3**
```
neu        wh2-shop-theme/style.css
neu        wh2-shop-theme/functions.php
neu        wh2-shop-theme/woocommerce/…
neu        wh2-shop-theme/assets/…
neu        build-theme.sh
neu        README-SHOP.md
```

## Widersprueche, die ich nicht selbst entscheide

1. **Markenkarten auf dem Handy**: untereinander (dein Prompt) macht
   den Abschnitt wieder 2300 px lang. Die Wischleiste war deine
   Loesung fuer „nicht ewiges Scrollen". Beides zugleich geht nicht.
2. **Blocksatz**: kommt 1:1 von der Live-Seite. Linksbuendig ist die
   erste bewusste Abweichung vom Original im Fliesstext.
3. **`referenz/nils-shop/` liegt nicht im Repo.** Ich habe Nils'
   Entwurf stattdessen direkt aus dem Artifact gelesen. Wenn du die
   Dateien trotzdem ablegen willst, sag Bescheid.
4. **Starterpaket-Preise** (29,00 / 41,00 / 72,99 €) stehen als
   „vorlaeufig" auf der Seite. Gelten die?
