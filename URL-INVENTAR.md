# URL-Inventar

Stand: 2026-11-30 · Quelle: `https://wachstum-hoch-zwei.de/wp-sitemap.xml` und alle 56
darin verlinkten Seiten, jede einzeln per `curl` abgerufen (alle HTTP 200).

Regel: **Keine Live-URL ohne Ziel.** Jede Zeile hat entweder eine Seite im Ordner
`/public` oder eine 301-Weiterleitung in `/public/_redirects`.

## 1. Inhaltsseiten → neue statische Seite

| Live-URL | Neue Datei | Anmerkung |
|---|---|---|
| `/` | `public/index.html` | war im Repo vorhanden |
| `/defence/` | `public/defence/index.html` | war im Repo (`defence.html`) |
| `/selfness/` | `public/selfness/index.html` | war im Repo |
| `/coaching/` | `public/coaching/index.html` | war im Repo |
| `/nextlevel/` | `public/nextlevel/index.html` | war im Repo |
| `/gewaltpraevention/` | `public/gewaltpraevention/index.html` | war im Repo |
| `/sozialkompetenz/` | `public/sozialkompetenz/index.html` | war im Repo |
| `/deeskalation-amt/` | `public/deeskalation-amt/index.html` | war im Repo |
| `/teamberatung/` | `public/teamberatung/index.html` | war im Repo |
| `/kontakt/` | `public/kontakt/index.html` | war im Repo |
| `/shop/` | `public/shop/index.html` | **neu gebaut** nach Nils' Vorlage |
| `/aktuelle-kurse/` | `public/aktuelle-kurse/index.html` | hiess im Repo `aktuelle-seminare.html`; **Live-URL gewinnt** |
| `/wh2-selfness-b2b/` | `public/wh2-selfness-b2b/index.html` | **neu**, Inhalt 1:1 von live |

## 2. Rechts- und Shop-Infoseiten → neu gebaut, Inhalt 1:1 von live

Diese zwölf Seiten fehlten im Repo komplett.

| Live-URL | Neue Datei | Inhalt |
|---|---|---|
| `/impressum/` | `public/impressum/index.html` | 1:1 |
| `/datenschutz/` | `public/datenschutz/index.html` | 1:1 |
| `/agb/` | `public/agb/index.html` | 1:1 |
| `/allgemeine_geschaeftsbedingungen/` | `public/allgemeine_geschaeftsbedingungen/index.html` | 1:1 |
| `/widerruf/` | `public/widerruf/index.html` | 1:1 |
| `/widerruf_fuer_digitale_inhalte/` | `public/widerruf_fuer_digitale_inhalte/index.html` | 1:1 |
| `/vertrag-widerrufen/` | `public/vertrag-widerrufen/index.html` | 1:1 |
| `/versand__lieferung/` | `public/versand__lieferung/index.html` | 1:1 |
| `/zahlungsweisen/` | `public/zahlungsweisen/index.html` | 1:1 |
| `/cookie-richtlinie-eu/` | `public/cookie-richtlinie-eu/index.html` | 1:1 |
| `/bestellung_bestaetigen__absenden/` | `public/bestellung_bestaetigen__absenden/index.html` | 1:1 |

Die Doppelung `/agb/` + `/allgemeine_geschaeftsbedingungen/` steht so auf der Live-Seite.
Beide bleiben erhalten, damit keine URL verloren geht. → OFFEN.md, Punkt C-3.

## 3. WooCommerce → 301 auf shop.wachstum-hoch-zwei.de

| Live-URL | Weiterleitungsziel |
|---|---|
| `/cart/` | `https://shop.wachstum-hoch-zwei.de/cart/` |
| `/checkout/` | `https://shop.wachstum-hoch-zwei.de/checkout/` |
| `/my-account/` | `https://shop.wachstum-hoch-zwei.de/my-account/` |
| `/product/*` (18 Produkte) | `https://shop.wachstum-hoch-zwei.de/product/:splat` |
| `/product-category/*` (2) | `.../product-category/:splat` |
| `/product-tag/*` (7) | `.../product-tag/:splat` |
| `/wp-admin/*`, `/wp-login.php`, `/wp-content/*`, `/wp-json/*` | gleiche Pfade auf der Subdomain |

Die 18 Produkt-Slugs einzeln: `becher-wachstum-defence`, `hoodie-defence-grau`,
`hoodie-defence-kids-grau`, `result-steppweste-recycelt`, `schluesselband-wachstum`,
`t-shirt-defence-erwachsene-blau`, `t-shirt-defence-erwachsene-schwarz`,
`t-shirt-defence-erwachsene-weiss`, `t-shirt-defence-kids-blau-schuelergrad-5-8`,
`t-shirt-defence-kids-schwarz-schuelergrad-9-10`,
`t-shirt-defence-kids-weiss-schuelergrad-1-4`, `t-shirt-glueck-gestalten-kids-schwarz`,
`t-shirt-techniker-erwachsene-weinrot`, `trainingshose-mit-buendchen`,
`trainingshose-ohne-buendchen`, `wh%c2%b2-sport-shorts-defence`,
`wh2-faustschoner-lat-sao`, `zipper-hoodie-defence-grau`.

Der Slug `wh%c2%b2-sport-shorts-defence` enthaelt ein URL-kodiertes `²`.
Die Splat-Regel deckt ihn ab, er muss aber beim Umzug auf der Subdomain
identisch bleiben. → OFFEN.md, Punkt A-4.

## 4. Blog / Archive → 301 auf die Startseite

| Live-URL | Ziel | Grund |
|---|---|---|
| `/2025/09/17/hello-world/` | `/` | WordPress-Standardbeitrag, kein eigener Inhalt |
| `/category/uncategorized/` | `/` | leeres Archiv |

## 5. Seiten im Repo, die live nicht existieren

Beide liefern live **404** und bleiben erhalten, weil sie im Repo gepflegt wurden
und in der Sitemap stehen:

| Neue URL | Live-Status |
|---|---|
| `/kindertanz-yoga/` | 404 — Seite existiert nur im Repo |
| `/ferienprogramm/` | 404 — Seite existiert nur im Repo |

→ OFFEN.md, Punkt C-1.

## 6. Externe Dienste auf der Live-Seite

| Dienst | Vorkommen live | Im Relaunch |
|---|---|---|
| Google Fonts | Elementor laedt Schriften extern | **entfernt**, Manrope + Work Sans liegen lokal unter `/fonts/` |
| Elementor / WordPress | gesamte Seitenausgabe | entfaellt, reines HTML/CSS |
| WooCommerce + German Market | Shop, Kasse, PayPal | bleibt, zieht auf die Subdomain |
| YouTube | kein Einbau auf den geprueften Seiten gefunden | — |
| Tracking (Analytics, Pixel) | kein Skript gefunden | — |
| Cookie-Banner | **vorhanden** („Einwilligung verwalten"), wird per JavaScript nachgeladen und war im reinen `curl`-Abruf nicht sichtbar | → OFFEN.md, Punkt B-2 |

## 7. Formulare

Auf `/kontakt/` liegt das einzige Formular. Das Markup wurde uebernommen, es gibt
kein erfundenes Backend. → OFFEN.md, Punkt B-1.
