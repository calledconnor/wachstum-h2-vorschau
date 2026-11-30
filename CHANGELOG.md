# Changelog – Abweichungen vom Live-Stand

Jede Abweichung vom Live-Stand steht hier. Alles, was nicht hier steht, ist 1:1
uebernommen. Format: **Seite | alt | neu | Grund**.

## 1. Preise im Shop-Schaufenster

Entscheidung vom 2026-11-30 (Connor): Das Schaufenster zeigt **Bruttopreise mit
MwSt-Hinweis**, nicht die Nettopreise der Live-Seite.

Befund: Die Live-Produktseiten zeigen Nettopreise, und der Container fuer den
Steuerhinweis (`div.woocommerce-de_price_taxrate`) ist **leer** — German Market
gibt also keine Steuerangabe aus. Netto x 1,19 ergibt exakt die runden Preise
aus Nils' Preisliste, der Kunde zahlt an der Kasse den Bruttobetrag.

| Seite | alt (live, netto) | neu (brutto) | Grund |
|---|---|---|---|
| /shop/ Hoodie „DEFENCE“ Grau | 37,82 € | 45,00 € | Verbraucherpreis muss der Gesamtpreis inkl. MwSt. sein |
| /shop/ Hoodie „DEFENCE“ Kids Grau | 29,41 € | 35,00 € | wie oben |
| /shop/ Zipper-Hoodie „DEFENCE“ Grau | 49,58 € | 59,00 € | wie oben |
| /shop/ Result-Steppweste recycelt | 57,98 € | 69,00 € | wie oben |
| /shop/ T-Shirt „DEFENCE“ Erwachsene (blau/schwarz/weiss) | 21,01 € | 25,00 € | wie oben |
| /shop/ T-Shirt „Techniker“ Weinrot | 21,01 € | 25,00 € | wie oben |
| /shop/ T-Shirt „DEFENCE“ Kids (1-4 / 5-8 / 9-10) | 15,97 € | 19,00 € | wie oben |
| /shop/ T-Shirt „Glück gestalten“ Kids | 15,55 € | 18,50 € | wie oben |
| /shop/ Trainingshose mit/ohne Bündchen | 26,88–27,72 € | 31,99–32,99 € | wie oben |
| /shop/ WH²-Sport Shorts „DEFENCE“ | 21,00 € | 24,99 € | wie oben |
| /shop/ Wh2-Faustschoner (Lat Sao) | 10,08 € | 11,99 € | wie oben |
| /shop/ Becher WACHSTUM-DEFENCE | 8,07 € | 9,60 € | wie oben |
| /shop/ Schlüsselband Wachstum | 7,56 € | 9,00 € | wie oben |

Zusaetzlich: Der alte `shop.html` im Repo hatte den Faustschoner mit **12,00 €**.
Richtig ist **11,99 €** (10,08 x 1,19). Korrigiert.

Jeder Eintrag in `public/assets/shop/products.json` traegt beide Werte:
`preis` (brutto, angezeigt) und `preis_netto_live` (Nettowert der Live-Seite),
damit der Abgleich jederzeit nachvollziehbar ist.

**Diese Abweichung verschwindet, sobald German Market auf Bruttopreise
umgestellt ist.** → OFFEN.md, Punkt A-1.

## 2. Titel und Meta-Beschreibungen

Die Live-Seite hat auf allen Inhaltsseiten **keine Meta-Beschreibung** und
Titel, die nur der kleingeschriebene Slug sind. Zusaetzlich fehlt auf den
Elementor-Seiten die H1 ganz — die Ueberschrift ist dort ein `<p>`.

| Seite | alt (live) | neu | Grund |
|---|---|---|---|
| /defence/ | `defence – wachstum-hoch-zwei.de` | `Wh2-defence · Wachstum²` | Titel war der reine Slug, kleingeschrieben |
| /selfness/ | `selfness – wachstum-hoch-zwei.de` | `Wh2-selfness · Wachstum²` | wie oben |
| /coaching/ | `coaching – wachstum-hoch-zwei.de` | `Wh2-coaching · Wachstum²` | wie oben |
| /nextlevel/ | `nextlevel – wachstum-hoch-zwei.de` | `Wh2-next Level · Wachstum²` | wie oben |
| /gewaltpraevention/ | `gewaltprävention – …` | `Wh2-Gewaltprävention · Wachstum²` | wie oben |
| /sozialkompetenz/ | `sozialkompetenz – …` | `Wh2-Sozialkompetenz-Training · Wachstum²` | wie oben |
| /deeskalation-amt/ | `deeskalation-amt – …` | `Deeskalation im Amt · Wachstum²` | wie oben |
| /kontakt/ | `kontakt – …` | `Kontakt · Wachstum²` | wie oben |
| /wh2-selfness-b2b/ | `Wh2-selfness-b2b – …` | `Wh2-selfness B2B · Wachstum²` | wie oben |
| alle Inhaltsseiten | keine Meta-Beschreibung | je eine eigene Beschreibung | fehlte komplett |
| alle Elementor-Seiten | H1 war ein `<p>` | genau eine echte `<h1>` | Ueberschriftenhierarchie war kaputt |

Diese Titel und Beschreibungen stammen aus dem bestehenden Repo-Stand, der
bereits sauber getextet war. Inhaltlich wurde nichts dazuerfunden.

## 3. Rechtstexte: sichtbarer Muster-Haftungshinweis entfernt

| Seite | alt | neu | Grund |
|---|---|---|---|
| /datenschutz/, /versand__lieferung/, /zahlungsweisen/, /widerruf/, /cookie-richtlinie-eu/ u. a. | roter Absatz „Haftungshinweis: Das nachstehende Muster ist von …“ | Absatz entfernt | Interner Hinweis des Mustertext-Anbieters. Er richtet sich an den Betreiber, nicht an Besucher, und gehoert nicht auf eine oeffentliche Seite. Der eigentliche Rechtstext ist unveraendert. |

Die **23 roten Bearbeitungshinweise** in der Datenschutzerklaerung wurden
**nicht** entfernt, sondern als Kasten „Noch anzupassen:“ sichtbar markiert
(`span.muster-hinweis`). Live standen sie als roter Text ohne Erklaerung
mitten im Rechtstext; ohne Markierung waeren sie nach der Migration nicht mehr
von echtem Erklaerungstext zu unterscheiden.

Sonst wurde an den Rechtstexten **kein Wort** geaendert. → OFFEN.md, Punkt A-2.

## 4. URLs und Struktur

| alt | neu | Grund |
|---|---|---|
| `aktuelle-seminare.html` | `/aktuelle-kurse/` | Live-URL gewinnt |
| alle `*.html` im Wurzelverzeichnis | `ordner/index.html` | Ordner-URLs mit Schraegstrich wie live |
| relative Links (`kontakt.html`) | wurzelrelativ (`/kontakt/`) | funktioniert aus jeder Ordnertiefe |
| Dateien im Wurzelverzeichnis | alles unter `/public` | Ausgabeordner fuer Cloudflare Pages |

## 5. Technik und Datenschutz

| alt | neu | Grund |
|---|---|---|
| Google Fonts per `<link>` | Manrope + Work Sans lokal unter `/fonts/` (196 KB, woff2) | DSGVO: kein Verbindungsaufbau zu Google; zugleich schneller |
| `robots.txt`: `Disallow: /` | `Allow: /` + Sitemap | die Sperre war fuer die Vorschau gedacht und haette live den Index blockiert |
| `<meta name="robots" content="noindex, nofollow">` auf allen Seiten | entfernt | wie oben. Die Vorschau wird jetzt ueber `public/_headers` gesperrt (`X-Robots-Tag: noindex` nur fuer `*.pages.dev`) |
| 404-Seite | behaelt `noindex, follow` | bei Fehlerseiten korrekt |
| Produktfotos als JPG/PNG, 300 x 300 px | WebP, 800 x 800 px, mit `width`/`height` und `loading="lazy"` | schaerfer auf Retina und trotzdem kleiner (16 Fotos = 290 KB) |
| Warenkorb-Link `#` im Kopf | direkt auf `shop.wachstum-hoch-zwei.de/cart/` | der Link ging live ins Leere |
| Hauptbutton orange `#E8631F` | `#B84E17` (Hover `#9E4011`) | Weisser Text auf `#E8631F` erreicht nur **3,09:1**. Gefordert sind 4,5:1, `#B84E17` erreicht **4,65:1**. `#B84E17` war bereits als `--copper-dim` im Design angelegt, die Marke bleibt also erhalten |
| Fuss-Ueberschriften `rgba(245,245,244,.4)` | `.55` | 3,55:1 auf 5,81:1 angehoben |
| Tap-Flaechen 28–40 px (Burger, Fuss-Links, Social-Symbole) | mind. 44 x 44 px | Mindestgroesse fuer Finger auf dem Handy |
| kein Sprunglink | „Zum Inhalt springen“ vor dem Kopf | Tastaturbedienung: Navigation ueberspringen |
| Fokus nur per Browser-Standard | `outline: 3px solid` in Kupfer | Fokus muss klar sichtbar sein |

## 6. Shop-Schaufenster: Optik gegenueber Nils' Vorlage

Struktur, Reihenfolge, Texte und Inhalte der Vorlage sind uebernommen. Geaendert
wurde nur die Optik, auf Wunsch („weniger nach KI aussehen“) und nach der
Gestaltungsregel des Auftrags:

| Element der Vorlage | neu | Grund |
|---|---|---|
| dunkler Hintergrund mit Orange-Verlaeufen | Papierweiss der Website | ein Guss mit dem Rest der Seite |
| kursive Versal-Ueberschriften | normale Ueberschriften wie auf der Website | KI-Optik |
| schraege Orange-Balken vor Ueberschriften | entfernt | KI-Optik |
| Abschnittsnummern 01–05 | entfernt | KI-Optik |
| „Bestseller“-Banderole am mittleren Paket | entfernt | Die Auszeichnung ist nicht belegt; das Paket ist noch nicht einmal bestellbar |
| Shine-Animation ueber dem Button | entfernt | KI-Optik |
| Glassmorphism in der Bereichsleiste | schlichte Leiste mit Rahmen | KI-Optik |
| `mix-blend-mode: multiply` auf Produktfotos | entfernt | hat weisse Fotohintergruende grau eingefaerbt |
| Schnellansicht-Pop-up mit Warenkorb-Formular | entfernt | Auf der statischen Seite gibt es keinen Warenkorb. „Ausfuehrung waehlen“ fuehrt zur WooCommerce-Produktseite |
| Warenkorb-Zaehler im Kopf | nur Symbol, kein Zaehler | ohne Warenkorb-Logik waere jeder Zaehler erfunden |
| Vorschau-Hinweisleiste (`pv-note`), Platzhalter-Kopf und -Fuss | entfernt | durch Kopf und Fuss der Website ersetzt |
| Produkt-Detailansichten (`#p-…`, `produkt.html`) | entfernt | Detailseite ist die WooCommerce-Produktseite |

Texte der Vorlage, die **unveraendert** uebernommen sind: Vorteilsleiste,
Bereichsnamen, Paketnamen und -inhalte, Vergleichstabelle, Filterbeschriftungen,
Schuelergrad-Frage, Waschtipps (inklusive des augenzwinkernden Tons),
Versand-Dialog, Onlineakademie-Teaser, W²-Teaser, Probetraining-Band.
