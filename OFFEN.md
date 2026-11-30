# Offene Punkte

Sortiert nach Zustaendigkeit. Stand: 2026-11-30.

---

## A. Nils muss liefern

### A-1 · German Market auf Bruttopreise umstellen — **dringend**
Die Live-Produktseiten zeigen **Nettopreise** (Hoodie „DEFENCE“ Grau: 37,82 €),
und der Steuerhinweis-Container von German Market
(`div.woocommerce-de_price_taxrate`) ist **leer**. Es steht also nirgends
„inkl. MwSt.“ oder „zzgl. MwSt.“ — nur „zzgl. Versand“ und die Lieferzeit.

Folge: Ein Kunde sieht 37,82 € und zahlt an der Kasse 45,00 €.

Zu tun: In German Market die Preisanzeige auf Brutto umstellen und den
MwSt-Hinweis aktivieren. Danach stimmen Schaufenster und Shop wieder ueberein
und Punkt 1 im CHANGELOG entfaellt.

### A-2 · Rechtstexte durch einen Anwalt pruefen lassen
Die Rechtsseiten tragen live den Hinweis „Haftungshinweis: Das nachstehende
Muster ist von …“. Das sind also **unangepasste Mustertexte** eines
Drittanbieters. Der Hinweis wurde entfernt (er richtet sich an den Betreiber,
nicht an Besucher), der Text selbst ist unveraendert uebernommen.

Zu tun: Pruefen lassen, ob die Muster zum tatsaechlichen Geschaeft passen —
besonders `/widerruf/`, `/allgemeine_geschaeftsbedingungen/` und
`/widerruf_fuer_digitale_inhalte/` (Letzteres ist nur relevant, wenn die
Onlineakademie tatsaechlich digitale Inhalte verkauft).

### A-3 · Starterpakete in WooCommerce anlegen
Die drei Pakete stehen im Schaufenster, sind aber in WooCommerce **nicht
vorhanden**. Preise sind sichtbar als „Preis vorlaeufig“ gekennzeichnet, die
Buttons fuehren aufs Kontaktformular.

| Paket | Preis (vorlaeufig, aus der Vorlage) | Inhalt |
|---|---|---|
| Kleines Starterpaket | 29,00 € | T-Shirt, Broschuere, WH²-Pass |
| Mittleres Starterpaket | 41,00 € | + Faustschoner |
| Grosses Starterpaket | 72,99 € | + WH²-Hose |

Zu tun: Produkte anlegen, Preise bestaetigen, Slugs melden. Dann in
`public/assets/shop/products.json` die Links auf
`https://shop.wachstum-hoch-zwei.de/product/<slug>/` setzen und die
Kennzeichnung „Preis vorlaeufig“ entfernen.

### A-4 · Produkt-Slugs beim Umzug unveraendert lassen
Alle 18 Slugs stehen in URL-INVENTAR.md, Abschnitt 3. Wenn ein Slug sich beim
Umzug aendert, laeuft die 301-Weiterleitung ins Leere.

Besonders aufpassen: `wh%c2%b2-sport-shorts-defence` enthaelt ein
URL-kodiertes `²`. Dieser Slug muss **zeichengenau** gleich bleiben.

### A-5 · Zwei Produktfotos fehlen
`Becher WACHSTUM-DEFENCE` und `Schluesselband Wachstum` haben auf den
Live-Produktseiten **kein eigenes Foto** — dort laedt nur das Seiten-Icon.
Im Schaufenster steht an der Stelle der Platzhalter „Produktfoto folgt“.

Zu tun: Je ein Foto liefern, Ablage unter `public/assets/shop-fotos/`
als `becher-wachstum-defence.webp` und `schluesselband-wachstum.webp`
(quadratisch, 800 x 800 px).

### A-6 · W²-Freizeitlinie
Das Polo-Shirt W² Schwarz steht als „Bald erhaeltlich“ im Schaufenster. Es gibt
in WooCommerce weder Produkt noch Preis. Das Bild stammt aus Nils' Vorlage.

### A-7 · Schriften auf der Shop-Subdomain
`woocommerce/wh2-shop.css` setzt Manrope und Work Sans. Damit sie dort greifen,
muessen die woff2-Dateien aus `public/fonts/` **auf die Shop-Subdomain kopiert**
werden (empfohlen) oder die Hauptdomain muss `Access-Control-Allow-Origin` fuer
`/fonts/*` senden. Ohne das faellt der Shop auf die Systemschrift zurueck.

### A-8 · Shop-Vorlage lag nicht im Repo
`_vorlage/shop-neu/` war im Repo nicht vorhanden. Die Vorlage kam stattdessen
als Artefakt-Link. Bilder (Starterpakete, W²-Polo) sind daraus uebernommen.
Falls es neuere Staende gibt, bitte ins Repo legen.

---

## B. Connor muss entscheiden

### B-1 · Kontaktformular braucht ein Ziel
Auf `/kontakt/` liegt das einzige Formular. Ein Backend wurde **nicht erfunden**.

Drei Wege:
1. **mailto** — einfach, aber oeffnet das Mailprogramm und sieht unrund aus.
2. **Cloudflare Pages Function** — eine kleine Serverfunktion im selben Projekt
   verschickt die Mail. Kein Drittanbieter, DSGVO-freundlich. **Empfehlung.**
3. Formulardienst (Formspree o. ae.) — schnell, aber neuer Drittanbieter,
   braucht Eintrag in der Datenschutzerklaerung und laut Auftrag deine Freigabe.

### B-2 · Cookie-Banner: ja oder nein?
Die Live-Seite hat eine Seite `/cookie-richtlinie-eu/`, aber **kein
Consent-Tool**. Die neue statische Seite setzt selbst **keine Cookies** und laedt
**keine Drittanbieter** — damit braucht sie auch kein Banner.

Zu entscheiden: Soll die Cookie-Richtlinie bleiben (dann anpassen, weil sie
Dinge beschreibt, die es nicht mehr gibt) oder verschwinden? WooCommerce auf der
Subdomain braucht weiter seine eigenen Hinweise.

### B-3 · Datenschutzerklaerung an Cloudflare anpassen
Die Erklaerung nennt den bisherigen Hoster. Mit dem Umzug kommt
**Cloudflare Pages** als Auftragsverarbeiter dazu (Server-Logs, IP-Adressen,
Auslieferung ueber ein Netz mit Standorten ausserhalb der EU).

Zu tun: Abschnitt „Hosting“ ergaenzen, Auftragsverarbeitungsvertrag mit
Cloudflare abschliessen. Ebenso muss drinstehen, dass der Shop auf einer
eigenen Subdomain beim bisherigen Hoster laeuft.

### B-4 · Zwei AGB-Seiten
Live existieren `/agb/` **und** `/allgemeine_geschaeftsbedingungen/` mit
unterschiedlich langen Texten. Beide wurden uebernommen, damit keine URL
verloren geht.

Zu entscheiden: Welche ist die gueltige? Die andere sollte per 301 auf sie
zeigen, sonst konkurrieren zwei Fassungen derselben Sache.

### B-5 · /kindertanz-yoga/ und /ferienprogramm/ sind live 404
Beide Seiten existieren nur im Repo und liefern live einen Fehler. Sie sind in
der neuen Sitemap enthalten.

Zu entscheiden: Sollen sie oeffentlich gehen? Das Ferienprogramm nennt Termine
im Oktober 2026 — pruefen, ob es noch aktuell ist.

### B-6 · Live-/shop/ zeigt nur 10 von 18 Produkten
Die Live-Shop-Seite listet zehn Produkte, eine Seite 2 gibt es nicht (404). Acht
Produkte sind also nur ueber Direktlink erreichbar: Becher, Schluesselband und
die sechs DEFENCE-T-Shirts fuer Erwachsene und Kinder.

Das neue Schaufenster zeigt **alle 18**. Falls einzelne absichtlich versteckt
waren, bitte sagen.

### B-7 · Google Search Console
Nach dem Livegang: neue Sitemap einreichen und eine **eigene Property fuer
`shop.wachstum-hoch-zwei.de`** anlegen, sonst verliert der Shop seine Historie.

---

## C. Noch nicht erledigt

- **Lighthouse und HTML-Validierung** wurden in dieser Session nicht gemessen.
  Die Vorarbeiten sind erledigt (lokale Schriften, WebP mit Groessenangaben,
  `loading="lazy"`, kein Drittanbieter, Landmarks, genau eine H1 pro Seite),
  ein Messergebnis liegt aber nicht vor.
- **Screenshot-Vergleich neben der Live-Seite** fuer alle Seiten bei 375/768/1280 px
  ist nicht vollstaendig. Es gibt Aufnahmen der neuen Seiten in `_pruefung/`.
