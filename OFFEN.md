# Offene Punkte

Sortiert nach Zustaendigkeit. Stand: 2026-12-15.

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

### A-2 · Datenschutzerklaerung enthaelt unausgefuellte Mustertext-Hinweise — **dringend**
Die Live-Rechtsseiten tragen den Hinweis „Haftungshinweis: Das nachstehende
Muster ist von einem Rechtsanwalt (drschwenke.de) … Bitte entfernen Sie die
Hinweise nach der Bearbeitung.“ Dieser Satz richtet sich an den Betreiber und
wurde entfernt (CHANGELOG, Punkt 3).

Schwerwiegender: In der Datenschutzerklaerung stehen **23 weitere
Bearbeitungshinweise** des Mustertext-Autors, live als roter Text, mitten im
Rechtstext. Unter anderem:

- **„XX.XX.20XX“** als Stand der Datenschutzerklaerung — der Platzhalter wurde
  nie ersetzt
- „Bitte verwenden Sie bei Einzelunternehmern die Bezeichnung ‚Inhaber/in‘ und
  nicht ‚Geschaeftsfuehrer/in‘.“
- „Entfernen Sie den Hinweis auf die Verschluesselung, falls Ihr Angebot nicht
  verschluesselt ist.“
- mehrere Hinweise zu Cookie-Einwilligung und Opt-in

Diese Stellen wurden **nicht geloescht**, weil sie im Rechtstext stehen und
inhaltlich entschieden werden muessen. Sie sind jetzt als Kasten
„Noch anzupassen:“ sichtbar markiert (`span.muster-hinweis`), damit niemand sie
fuer Erklaerungstext haelt.

Zu tun:
1. Stand der Datenschutzerklaerung eintragen (statt `XX.XX.20XX`).
2. Die 23 Hinweise mit einem Anwalt durchgehen, entscheiden, einarbeiten.
3. Danach die Markierungen entfernen — in
   `public/datenschutz/index.html` nach `muster-hinweis` suchen.
4. Ebenso pruefen: `/widerruf/`, `/allgemeine_geschaeftsbedingungen/` und
   `/widerruf_fuer_digitale_inhalte/` (Letzteres ist nur relevant, wenn die
   Onlineakademie wirklich digitale Inhalte verkauft).

Solange die Hinweise drinstehen, ist die Datenschutzerklaerung angreifbar.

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

### A-9 · Echte Fotos fuer das Ferienprogramm
Ursprungslage: fuer **Muay Thai fuer Kids**, **Selbstschutz fuer Frauen**
und **Selbstschutz fuer Senioren** gab es nur KI-Banner mit eingebranntem
Text.

Stand nach Runde 15, P3: die Angebote stehen als Index-Liste ohne
Einzelfotos — damit faellt der Bedarf an Angebotsbildern weg. Dafuer
sind **fuenf Stockfotos geloescht** worden, die bis dahin auf der Seite
standen (Kinder in Superheldenkostuemen auf der Wiese, Maedchen mit
blauer Maske und rotem Umhang, Stopp-Hand vor weissem Grund, Kinder vor
tuerkisem Grund, dazu die Collage und das og-Bild, die darauf beruhen).

Uebrig ist genau ein echtes Foto: `ringen-raufen` — ein Trainer im
Wachstum²-defence-Shirt mit Kindern in der Halle.

Zu tun, wenn die Seite wieder mehr Bilder tragen soll: zwei oder drei
echte Aufnahmen aus dem Ferienprogramm liefern. Ablage unter
`public/assets/ferien/`.

Nebenbei: `kiyo-kindertanz`, ein echtes Foto von Tina Witt, ist
mitgeloescht, weil es auf keiner Seite mehr vorkommt. Es steht in der
Git-Historie vor dem Commit „R15 P3" und laesst sich zurueckholen,
falls Tina Witt auf `/ueber-uns/` soll.

Dasselbe gilt fuer `/defence/`: dort traegt jetzt ein echtes Foto aus dem
Training den Hero, aber weitere echte Aufnahmen aus Kinder-, Erwachsenen- und
Muay-Thai-Training wuerden die Seite deutlich tragfaehiger machen.

### A-10 · Personenfotos — erledigt
Geklaert durch Messung der Live-Seite: die Bilder stehen dort paarweise auf
derselben Hoehe wie der jeweilige Name.

| Person | Fotos |
|---|---|
| Nils Hadenfeld (y 2392) | `WhatsApp-2023` + `Nils-neu-1` (y 2366) |
| Henrik Bornhoeft (y 2980) | `bild2-sw` + `bild-1-sw` (y 2954) |
| Barbara Nissen (y 3568) | `Barbara2` + `Bewerbung-1` (y 3542) |

Alle drei sind jetzt korrekt zugeordnet und beschriftet. Offen bleibt nur:
**Kim Schulz und Michèle Morell** stehen in der Qualifikationsliste, haben
aber kein Foto. Wenn es welche gibt, bitte liefern.


### A-11 · PDF-Konzepte fehlen
Live gibt es auf `/sozialkompetenz/` und `/deeskalation-amt/` je einen Button
„Download Konzept" mit einer PDF-Datei. Die Dateien liegen nicht vor. Die
Buttons fuehren derzeit auf eine Mail-Anfrage.

Zu tun: Beide PDFs liefern, Ablage unter `public/assets/dokumente/`.

### A-13 · Versandkosten: Entwurf und Live-Seite widersprechen sich
Nils' Shop-Entwurf nennt **5,90 € innerhalb Deutschlands** und **ab 59 €
Bestellwert versandkostenfrei**. Die Live-Seite nennt **6,90 € pro
Bestellung nach Deutschland und Oesterreich** und keine Freigrenze.

Auf der Seite steht die Live-Angabe. Begruendung: Wer „versandkostenfrei
ab 59 €" liest und an der Kasse 6,90 € zahlt, haelt das zu Recht fuer
ein falsches Versprechen. Die vorsichtigere Angabe schadet niemandem.

Zu tun: sagen, was stimmt. Wenn 5,90 € und die Freigrenze gelten, auch
Oesterreich klaeren — der Entwurf nennt nur Deutschland. Danach
`public/assets/shop/products.json`, Feld `versand`, aendern; die Seite
zieht das automatisch nach.

### A-14 · Acht Artikel gibt es nur im Entwurf
Schienbeinschoner, Safety-Stock, Gummimesser, Security-Bundle, Kubotan,
Taschenalarm, Tactical Pen und das Ballistol Pfeffer-KO JET stehen in
Nils' Entwurf mit Preis und Produktnummer (2001 bis 2008), in
WooCommerce aber nicht. Der Entwurf verlinkt sie trotzdem auf
`/product/<slug>/` — acht tote Links.

Auf der Seite stehen sie deshalb als Zeilen ohne Link unter
„Angekuendigt, noch nicht bestellbar", mit dem geplanten Preis.

Zu tun: Produkte in WooCommerce anlegen, Preise bestaetigen, Slugs
melden. Dann in `data/shop.json` je Artikel `bestellbar` auf `true`
setzen — der Kauf-Link entsteht von allein.

### A-15 · Die Starterpaket-Grafiken tragen den Preis im Bild
Die drei Bilder zeigen „29,00 €", „41,00 €" und „72,99 €" als
aufgedruckte Stoerer. Daneben steht auf der Seite „Preis vorlaeufig"
(A-3). Wenn sich ein Preis aendert, luegt das Bild.

Zu tun: Preise bestaetigen (A-3) oder Grafiken ohne Preis liefern.

### A-16 · Polo-Shirt: Foto oder Entwurfsansicht?
`w2-polo-model.webp` zeigt das Polo an einem Model. Ob das ein Foto des
fertigen Shirts oder eine Vorschau der Druckerei ist, geht aus dem
Entwurf nicht hervor. Das Shirt ist laut A-6 noch nicht produziert,
also ist es vermutlich eine Vorschau.

Zu tun: sagen, was es ist. Wenn es eine Vorschau ist, gehoert ein
Hinweis dazu oder das Bild raus.

### A-12 · Link zum Kursportal SH
Auf `/aktuelle-kurse/` steht live „Das Programm 2026 beim Kursportal SH" mit
einem Link. Die genaue Anbieterseite ist von aussen nicht erkennbar, deshalb
zeigt der Link derzeit auf die Startseite des Kursportals.

Zu tun: Die direkte Anbieter-URL nennen.

---

## B. Connor muss entscheiden

### B-1 · Kontaktformular braucht ein Ziel — **Zwischenloesung steht**
Es gibt zwei Formulare: `/kontakt/` und die Anmeldung im `/ferienprogramm/`.

**Korrektur aus Runde 8:** Beide schickten ihre Daten an **formsubmit.co**,
einen Formulardienst in den USA. Das war nicht abgesprochen, stand in keiner
Datenschutzerklaerung und verstiess gegen die Regel „keine neuen
Drittanbieter". Das ist raus.

Stand jetzt: beide Formulare bauen im Browser eine fertige Mail an
`info@wachstum-h2.de` und oeffnen das Mailprogramm. Nichts verlaesst den
Rechner des Besuchers, ausser er schickt die Mail selbst ab. Ohne JavaScript
greift das `action="mailto:…"`.

Das funktioniert, ist aber nicht schoen. Zwei Wege nach vorn:
1. **Cloudflare Pages Function** — eine kleine Serverfunktion im selben
   Projekt verschickt die Mail ueber einen SMTP-Zugang. Kein Drittanbieter,
   DSGVO-freundlich, das Formular bleibt auf der Seite. **Empfehlung.**
2. Formulardienst (Formspree, Formsubmit o. ae.) — schnell eingerichtet, aber
   neuer Drittanbieter: braucht einen Eintrag in der Datenschutzerklaerung,
   einen Auftragsverarbeitungsvertrag und deine ausdrueckliche Freigabe.

Wenn die Entscheidung steht, wird nur das Ziel in `public/js/formular.js`
getauscht. Die Formulare selbst bleiben, wie sie sind.

### B-2 · Cookie-Banner: ja oder nein?
Korrektur: Die Live-Seite hat **doch ein Consent-Tool** („Einwilligung
verwalten"). Es wird per JavaScript nachgeladen, deshalb tauchte es im ersten
`curl`-Abruf nicht auf. Die neue statische Seite setzt selbst **keine Cookies** und laedt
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

### B-8 · Sicherheit: was ausserhalb dieser Seite liegt

Die neue Seite selbst ist statisch und bietet kaum Angriffsflaeche
(Einzelheiten im CHANGELOG, Runde 10). Das Risiko liegt woanders:

1. **Der WooCommerce-Shop** auf `shop.wachstum-hoch-zwei.de` ist
   weiterhin WordPress — also Datenbank, Anmeldung, Plugins. Dort
   gehoert hin: Zwei-Faktor-Anmeldung fuer alle Konten, automatische
   Updates fuer Kern und Plugins, eine Begrenzung der Anmeldeversuche
   und regelmaessige Sicherungen, die **ausserhalb** des Servers liegen.
2. **Cloudflare** bringt eine Firewall mit. Sinnvoll sind eine Regel,
   die `wp-login.php` und `xmlrpc.php` auf der Shop-Subdomain nur aus
   Deutschland erlaubt, und „Bot Fight Mode".
3. **Domain**: Registrar-Sperre (Transfer Lock) einschalten und die
   DNS-Eintraege mit DNSSEC absichern.
4. **E-Mail**: SPF, DKIM und DMARC fuer `wachstum-h2.de` pruefen —
   sonst kann jeder Mails im Namen der Akademie verschicken. Das ist
   der haeufigste Angriff auf kleine Betriebe.

Nichts davon kann ich von hier aus erledigen, alles braucht Zugaenge.

### B-9 · Drei Angaben fuer Google, die ich nicht erfinden darf

Die strukturierten Daten sind vollstaendig und gueltig. Drei Felder
wuerde Google aber zusaetzlich auswerten, und sie fehlen, weil sie
nirgends stehen:

* **`openingHours`** — die Oeffnungszeiten der Akademie (nicht die
  Trainingszeiten, die stehen schon im Plan).
* **`geo`** — Breiten- und Laengengrad der Fehmarnstrasse 16. Ich
  setze keine Koordinaten, die ich nicht belegen kann.
* **`priceRange`** — eine grobe Preisspanne, z. B. „€€".

Dazu: ein **Google-Unternehmensprofil** (frueher „My Business") ist
fuer die oertliche Suche wichtiger als jede Angabe im Quelltext. Wenn
es eins gibt, sollte es in `sameAs` verlinkt werden.

## C. Noch nicht erledigt

### Geprueft und in Ordnung
- **Interne Links:** 27 Seiten, **kein einziger kaputter Link**.
- **Kauf-Buttons:** alle 19 Shop-Links zeigen auf `shop.wachstum-hoch-zwei.de`.
- **Canonical und og:url:** auf allen 26 Seiten korrekt.
- **Horizontales Scrollen:** bei 375, 768 und 1280 px nirgends.
- **Externe Aufrufe:** keine. Kein Google Fonts, kein YouTube, kein Tracking.
- **Bilder:** alle haben einen Alt-Text, alle liegen lokal (kein `wp-content` mehr).
- **Ueberschriften:** genau eine H1 pro Seite, `lang="de"`, ein `<main>`.
- **Tap-Flaechen:** alle mind. 44 x 44 px bei 375 px Breite.
- **Kontrast:** Fliesstext 16,9:1, Buttons 4,65:1, Fusszeile 5,8:1 — alle ueber 4,5:1.
- **Fokus:** 3 px Kupfer-Umrandung, Sprunglink „Zum Inhalt springen“ vorhanden.
- **Shop-Filter:** Alle 15, T-Shirts 8, Hoodies & Westen 4, Hosen 3, Kids 5,
  Schuelergrad 5–8 genau 1 Treffer.
- **Dialoge:** Versand und Waschtipps oeffnen und schliessen sauber.
- **Screenshots:** je Seite bei 375, 768 und 1280 px in `_pruefung/`.

### Vorschau zum Anschauen
Die Seite laeuft als privates Artifact:
`https://claude.ai/artifact/8rSwKTxhhpoNetRmXhrsYq`

Wichtig zum Verstaendnis: `/public` nutzt **wurzelrelative** Pfade
(`/css/styles.css`, `/defence/`). Das ist richtig fuer Cloudflare Pages unter
einer eigenen Domain, bricht aber ueberall, wo die Seite unter einem
**Unterpfad** liegt — im Artifact und auch bei GitHub Pages unter
`/wachstum-h2-vorschau/`. Dort kommt die Seite sonst ohne CSS und Bilder an.

Deshalb gibt es `werkzeuge/vorschau-bauen.py`: es schreibt eine Kopie nach
`_vorschau/` mit relativen Pfaden und expliziten `index.html`-Zielen.
`/public` bleibt unveraendert. Neu bauen mit:

    python3 werkzeuge/vorschau-bauen.py

### Gemessen in Runde 8 (vorher offen)
- **Lighthouse: erledigt.** Acht Seiten, je Desktop und Mobil. Barrierefreiheit,
  Beste Praxis und SEO durchgehend **100**, Leistung 95–100 (mobil) und 99–100
  (Desktop). Ziel war ≥ 90 in allen Kategorien. Zahlen im CHANGELOG, Runde 8.
- **HTML-Validierung: erledigt.** `html-validate` (Regelsatz „recommended" plus
  WCAG-Regeln) ueber alle 26 Seiten: von **413 Fehlern auf 0**. `validator.w3.org`
  ist aus dieser Umgebung weiterhin nicht erreichbar; html-validate prueft
  dieselbe HTML-Spezifikation.
- **axe-core: erledigt.** 26 Seiten, 390 und 1280 px, Regelsaetze wcag2a/2aa,
  wcag21a/21aa und best-practice: **keine Verstoesse**.
- **JavaScript-Fehler: geprueft.** 26 Seiten geladen, Konsole und
  `pageerror` mitgeschnitten: keine Fehler, alle JSON-LD-Bloecke gueltig.
- **SEO gegen live: erledigt.** 21 Seiten einzeln verglichen. Live hat auf
  keiner Seite eine Meta-Description und auf den meisten keine H1. Es wurde
  nichts verschlechtert, nur Fehlendes ergaenzt.
- **Weiterleitungen: vollstaendig.** 58 Adressen in der Live-Sitemap, alle
  haben ein Ziel.

### Noch offen
- **Screenshot-Vergleich neben der Live-Seite** wurde nicht Seite fuer Seite
  gemacht. Die Live-Seite ist Elementor und sieht ohnehin anders aus; der
  Textabgleich (siehe unten) ist aussagekraeftiger.
- **Textabgleich gegen live:** erledigt fuer die zwoelf neuen Rechtsseiten
  (94–99,9 % Deckung, die Differenz ist jeweils genau der entfernte
  Muster-Haftungshinweis). Fuer die schon vorher im Repo liegenden Seiten
  wurde **kein** Satz-fuer-Satz-Abgleich gemacht, weil deren Texte bereits
  ueberarbeitet waren und nicht mehr dem Live-Stand entsprechen sollen.

---

## D. HRT-Seite (Runde 12)

### D-1 · Termine fehlen noch
`data/hrt-termine.json` ist leer, auf der Seite steht „Neue Termine
folgen – jetzt unverbindlich vormerken". Sobald die Termine feststehen,
nach `docs/HRT-PFLEGE.md` eintragen. Erst dann erscheinen auch die
`Event`-Angaben fuer Google.

### D-2 · Mailadresse auf der HRT-Seite
Alle Anfragen gehen an `info@wachstum-h2.de`, wie im Rest der Seite.
Du wolltest die Adresse noch klaeren (siehe A-?: `info@wachstum-h2.de`
gegen `info@wachstum-hoch-zwei.de`). Wenn sie sich aendert, steht sie
an genau einer Stelle: `MAIL` oben in `werkzeuge/hrt-bauen.py`.

### D-3 · Preise sind Startpreise aus dem Entwurf
590 € Videokurs pro Team, 1.800 € Tagesseminar, 225 € pro Person im
offenen Seminar, 125 € Vertiefungsmodul. Unveraendert aus Nils'
Entwurf uebernommen, nicht gegen eine Preisliste geprueft.

### D-4 · Zitat ohne Quelle
„Ein zuverlässiger und kompetenter Anbieter." — Amt Mittelholstein.
Steht so im Entwurf. Woher es stammt (Schreiben, Bewertung, Gespraech)
ist nicht hinterlegt. Falls es als Referenz oeffentlich steht, waere
eine Freigabe sinnvoll.

### D-5 · Fotos stammen aus dem Entwurf
Schulungsraum, Gebaeude: aus Nils' Entwurf herausgeloest. Aufloesung
begrenzt (1050 px bzw. 1000 px Breite). Bessere Originale wuerden der
Seite guttun, noetig ist es nicht.

### D-6 · Kein Foto von Nils Hadenfeld
Der Abschnitt „Ihr Dozent" hat kein Portraet, weil im Projekt keines
liegt und Nils' Entwurf keines enthaelt. Ein ruhiges Portraitfoto
(hoch, mindestens 900 px breit) wuerde den Abschnitt deutlich
aufwerten. Ablegen unter `public/assets/hrt/nils.webp`, dann in
`werkzeuge/hrt-bauen.py` im Abschnitt `#dozent` einsetzen.

Seit Runde 14 steht an der Stelle ein sichtbarer Platzhalter im
Hochformat mit der Zeile „Portraetfoto folgt" (`.hrt-portraet-fehlt`).
Er faellt auf, verspricht nichts und verschwindet, sobald das Foto da
ist.

---

## E. Entscheidungen und Fragen aus Runde 15

Jede Frage ist einzeln beantwortbar. Wo ich ohne Antwort weiterarbeiten
musste, steht die gewaehlte Variante dabei; im Quelltext ist sie mit
`<!-- R15-ENTSCHEIDUNG: … -->` markiert.

### E-1 · Mailadresse auf der Ferienseite
Dort stand einmal `office@wachstum-h2.de`, ueberall sonst
`info@wachstum-h2.de`. **Gewaehlt:** `info@`, wie in allen anderen
Entwuerfen. — *Bitte bestaetigen, oder sagen, wofuer `office@` gedacht war.*

### E-2 · Name „Power Kids"
Der Seitentitel hiess „Ferienprogramm 2027 · Power Kids", auf der Seite
wird der Name aber nirgends erklaert. In der Preisliste steht „Power
Kids · Privatpersonen · ???" ohne Preis. **Gewaehlt:** Titel jetzt
„Ferienprogramm · Wachstum² Buedelsdorf"; der Name bleibt als Angebot in
der Liste stehen. — *Soll „Power Kids" weiter verwendet werden, und was
bedeutet er?*

### E-3 · Fotos fuer vier Raeume
Im Raum-Entwurf steht bei kleinem Kursraum, Coachingraum, Baumhaus und
Lager nur `[FOTO: …]`. **Gewaehlt:** diese Raeume stehen ohne Bild, kein
Platzhalterkasten. — *Fotos nachreichen?*

### E-4 · Preisabweichung Faustschoner
Nils' Shop-Entwurf nennt 12,00 €, der Live-Shop 11,99 €.
**Gewaehlt:** 11,99 € (Live-Shop hat Vorrang, Masterprompt P4.1).

### E-5 · Rechtliche Pruefung der Selbstschutz-Artikel
Kubotan, Tactical Pen und Tierabwehrspray: Altersfreigabe,
Versandverbot und Pflichthinweise gehoeren vom Rechtsanwalt bzw. ueber
German Market geprueft. **Gewaehlt:** auf der Seite steht nur „Nur
Uebergabe im Training", wie im Entwurf — kein selbst formulierter
Alters- oder Rechtshinweis.

### E-6 · Echte YouTube-Kennungen fuer die Probevideos
Der Shop-Entwurf zeigt drei „Probevideo"-Kacheln ohne Video-Kennung.
**Gewaehlt:** der Abschnitt bleibt weg, solange keine echte Kennung
vorliegt. — *Drei YouTube-Links schicken?*

### E-7 · Ziel fuer alle Formulare
`data/kontakt.json` hat jetzt das Feld `formular_ziel`. Ist es leer,
bleibt die `mailto:`-Zwischenloesung. Traegt Connor dort einen
oeffentlichen Endpunkt ein, verschicken alle Formulare per `fetch`
dorthin. — *Siehe `docs/formulare.md`. Ich lege selbst keinen Schluessel an.*

### E-8 · Welches Portraet von Nils Hadenfeld
Fuer HRT und „Ueber uns" brauche ich ein Bild. Vorhanden sind
`portrait-sw-sitzend`, `nils-hadenfeld` und `portrait-sw-kapuze`.
— *Welches soll wo stehen?*

### E-9 · Trainingszeiten fuers Probetraining
Quelle ist der Trainingsplan auf `/aktuelle-kurse/`. — *Stimmen die
Zeiten noch, und zu welchen davon darf man zum Probetraining kommen?*

### E-10 · Ferientermine Ostern und Sommer 2027
`data/ferien.json` haelt Saison und Angebote; die Termine sind leer.
— *Termine, Preise und Leitung je Angebot?*

### E-11 · Preis fuer den grossen Kursraum — Widerspruch
Nils' Raum-Entwurf sagt **29 € pro Stunde** fuer den 66 m² grossen
Kursraum. Die Preisliste vom **11.12.2026** sagt fuer denselben Raum
**39 € je 60 Minuten**, dazu 60 € / 120 Min, 85 € / 180 Min und
212 € pro Tag.

**Gewaehlt:** die Preisliste, weil sie das neuere und ausdruecklich als
Preisliste bezeichnete Dokument ist. Auf `/raeume/` stehen deshalb
39 € / 60 Min, 60 € / 120 Min, 85 € / 180 Min und 212 € pro Tag. Bei
allen anderen Raeumen stimmen beide Dokumente ueberein, der grosse
Kursraum ist der einzige Streitfall. Ein zu niedrig veroeffentlichter
Preis ist der teurere Fehler. — *Bitte bestaetigen. Moeglich ist auch,
dass 29 € der Satz fuer einen wiederkehrenden Kurs ist und 39 € der fuer
Einzeltermine; dann schreibe ich beides hin.*

### E-12 · Raumnamen: Entwurf und Preisliste nennen dieselben Raeume anders
Beim Bauen von `/raeume/` liess sich das weitgehend aufloesen, weil die
Preise Satz fuer Satz uebereinstimmen. Das ist ein starker Beleg, aber
keine Bestaetigung — **bitte einmal durchsehen.**

| Entwurf | Preisliste | Beleg |
|---|---|---|
| Grosser Kurs- und Bewegungsraum, 66 m², EG | Kursraum EG / 66 qm | Groesse und Geschoss gleich |
| Kleiner Kursraum, OG | Seminarraum OG / 28 qm | 25 € / 60 Min, 80 € / halber Tag, 100 € / Tag — drei Saetze identisch |
| Konferenzraum, OG | Konferenzraum OG / 19 qm | 45 € / 120 Min, 65 € / halber Tag, 120 € / Tag — drei Saetze identisch |
| Coachingraum, OG, ca. 14 m² | Podcast Studio OG 14 qm | 50 € / halber Tag, 80 € / Tag und die Groesse stimmen ueberein |

**Gewaehlt:** Auf der Seite stehen die Namen aus dem Entwurf, weil Nils
sie fuer Kundinnen und Kunden geschrieben hat, und die Preise aus der
Preisliste. Die Quadratmeterzahlen **28** und **19** stehen *nicht* auf
der Seite: sie kommen nur aus der Preisliste, und die Zuordnung ist
eine Schlussfolgerung, kein Beleg. Sobald du bestaetigst, kommen sie
dazu. Die Groessen aus dem Entwurf selbst (66 m², ca. 14 m²,
ca. 22,45 m²) stehen auf der Seite.

Nur im Entwurf, darum auf der Seite: **Baumhaus** (22,45 m²),
**Lagerraum** (14 m²), **Motorrad in der Garage** (35 €/Monat),
**Motorrad im Carport** (25 €/Monat).

Nur in der Preisliste, darum als eigener Abschnitt „Dazu buchbar"
beziehungsweise bei den Stellplaetzen: **Kueche OG 16 m²**,
**Event-Areal (OG komplett)**, **Sonderveranstaltung**,
**Stellplatz Hof**.

### E-14 · Podcast-Studio steht nicht auf der Seite
Die Preisliste fuehrt ein **Podcast Studio OG 14 qm** mit 20 € / 60 Min,
50 € / halber Tag, 80 € / Tag und 280 € Monatspauschale bei vier Tagen
im Monat. Es ist sehr wahrscheinlich derselbe Raum wie der
**Coachingraum** aus dem Entwurf (siehe E-12).

**Gewaehlt:** Das Podcast-Studio steht vorerst **nicht** auf der Seite.
Haette ich es als eigenen Eintrag aufgenommen, saehe es nach einem
siebten Raum aus, den es vielleicht nicht gibt; haette ich es mit dem
Coachingraum verschmolzen, haette ich eine Zuordnung behauptet, die ich
nicht belegen kann. — *Sag mir, welches von beidem stimmt, dann kommen
die Podcast-Saetze dazu.*

### E-15 · Zwei Tage Podcast-Studio: 110 € oder 140 €?
In der Preisliste steht in der Zeile „Podcast Studio OG · 2 Tage"
**110,00 €**, und direkt darunter, ohne eigene Zeilenbeschriftung,
**140,00 €**. Welcher der beiden gilt, geht aus dem Dokument nicht
hervor.

**Gewaehlt:** Der Zwei-Tage-Satz steht nirgends auf der Seite. Mit E-14
faellt das derzeit nicht auf. — *Bitte klaeren, wenn das Podcast-Studio
dazukommt.*

### E-13 · Startseite erreicht mobil 96 statt der geforderten 98 — erledigt durch E-21
Der Masterprompt verlangt in Abschnitt 8 fuer Startseite und HRT-Seite
mindestens 98 Punkte bei Lighthouse mobil. Die Startseite steht bei 96
(Barrierefreiheit, Best Practices und SEO jeweils 100, CLS 0,
TBT 10 ms).

Groesstes Element ist das Hero-Foto, LCP 2,6 s. Es hat bereits
`fetchpriority="high"`, `srcset` mit vier Breiten und `sizes="100vw"`;
mobil laedt die 1200er Fassung mit 113 KB, also innerhalb des
Bildbudgets von 250 KB.

Mehr ginge nur mit einem AVIF in einem `<picture>`-Element — und damit
mit einem Eingriff in den Kopfbereich, der auf ausdrueckliche Anweisung
unveraendert bleibt.

Dazu kommt ein Messartefakt: gemessen wird gegen `python3 -m
http.server` (HTTP/1.1, keine Kompression), weil die
Cloudflare-Vorschauadresse aus dieser Umgebung nicht erreichbar ist.
Die fuenf Stilvorlagen stehen dort nacheinander in einer Reihe statt
parallel.

**Nachtrag P4:** Es war ein Messfehler, kein Seitenfehler. Gegen einen
Server, der wie Cloudflare komprimiert, steht die Startseite bei **99**
mit LCP 2,1 s. Siehe E-21. Der Kopfbereich bleibt unveraendert, ein
AVIF ist nicht noetig.

### E-16 · Kindertanz: 34 € oder 35 €?
Die Seite zeigte 34 € im Monat, aus Nils' Preisliste vom 19.08.2026.
Die **Preisliste vom 11.12.2026** nennt fuer Kindertanz **35,00 €**.

**Gewaehlt:** 35 €, nach derselben Regel wie E-11 — die neuere
Preisliste gilt. — *Kurz bestaetigen, bitte.*

### E-17 · Sechs Ferienpreise stehen in keiner Preisliste
Sie stehen seit Langem so auf der Seite und sind damit nach
Masterprompt 1.4 eine zulaessige Quelle. Belegt sind sie trotzdem
nicht, und bei dreien nennt die Preisliste etwas deutlich anderes.

| Angebot | auf der Seite | in der Preisliste 11.12.2026 |
|---|---|---|
| Mitschnacken durch Fremde | 9 € je Person | 90 € je Termin (Satz fuer KiTas und Schulen) |
| Muay Thai (Ferientermin) | 10 € je Termin | Muay Thai Kids 35 € im Monat (laufender Kurs) |
| Klangschalen | 15 € je Teilnehmer | „Klangschale & Yoga 131 €" fuer zehn Einheiten = 13,10 € je Einheit |
| Selbstschutz fuer Senioren | 49 € | „Seniorentraining — noch in Planung", ohne Preis |
| Elternworkshops | 25 € je Person | Elternabende 275 € in Praesenz, 200 € digital, bis 20 Personen |
| Waldbaden | 49 € | kommt nicht vor |

Belegt ist nur **Selbstschutz fuer Frauen und Maedchen, 49 € je
Teilnehmerin** — Preisliste, „Frauen SV Einzeltermine".

**Gewaehlt:** Die Preise der Seite bleiben stehen, weil eine
Ferien-Einzelanmeldung etwas anderes ist als ein Gruppenauftrag oder
ein Monatsbeitrag, und weil die Seite sie seit Langem so nennt. —
*Vor dem Livegang bitte einmal durchgehen und bestaetigen. Beim
Seniorentraining ist zusaetzlich die Frage, ob es ueberhaupt schon
buchbar ist.*

### E-18 · Totes Bild auf der 404-Seite, und zwei Stockfoto-Ordner
`public/404.html` zeigt `/assets/fotos/selbstschutz-training.webp`.
Der Ordner `public/assets/fotos/` enthaelt dieselben Stockfotos, die
P3 aus dem Ferienordner entfernt hat (Kinder in Superheldenkostuemen,
Maedchen mit blauer Maske, Stopp-Hand vor weissem Grund).

**Gewaehlt:** In P3 nicht angefasst, weil die 404-Seite nicht zu
diesem Paket gehoert und nicht in der Sitemap steht. Faellt in P6 oder
P11 an. Dann bekommt sie ein echtes Foto oder gar keines.

### E-19 · Online-Akademie zeigt vorlaeufig aufs Kontaktformular
Der Masterprompt verlangt in P4 eine Zeile „Online-Akademie – im
Aufbau", die auf `/akademie/` zeigt. Diese Seite entsteht erst in P8.

**Gewaehlt:** Die Zeile steht, zeigt aber auf `/kontakt/?thema=akademie`.
Ein Link auf eine Seite, die es noch nicht gibt, waere ein toter Link
und haette die Linkpruefung gebrochen. In `werkzeuge/shop-bauen.py`
steht das Ziel als eine Zeile (`AKADEMIE_ZIEL`); P8 tauscht sie.

### E-20 · Drei Probevideos mit YouTube-Kennung — nicht uebernommen
Nils' Entwurf hat in der Onlineakademie drei Kacheln „Probevideo 1–3"
mit echten YouTube-Kennungen (`XnVw28rdXHw`, `a33THmoPdc0`,
`FnBJN6lTLg8`). Aus dieser Umgebung ist YouTube nicht erreichbar, es
laesst sich also nicht pruefen, ob die Videos noch da sind, oeffentlich
sind und zu Wachstum² gehoeren.

**Gewaehlt:** nicht uebernommen. Die Videos gehoeren nach `/akademie/`
(P8), und bis dahin kann Nils bestaetigen, dass die drei Kennungen
stimmen. Ein eingebettetes Video laedt ausserdem von YouTube — das
beruehrt die Inhaltssicherheitsrichtlinie und die Datenschutzerklaerung
und ist keine Entscheidung fuer ein Shop-Paket.

### E-21 · Lighthouse wurde bisher ohne Kompression gemessen
Die Messwerte in den Paketen P1 bis P3 stammen von `python3 -m
http.server`. Der sendet HTML und CSS unkomprimiert: Lighthouse sieht
61 kB HTML statt der rund 10 kB, die Cloudflare Pages ausliefert, und
rechnet daraus eine zu lange Ladezeit.

**Gewaehlt:** Ab P4 wird zusaetzlich gegen einen kleinen Server
gemessen, der Textantworten packt (`werkzeuge/mess-server.py`).
Mit Kompression steht die Startseite bei **99** statt 96 und erreicht
LCP 2,1 s. Damit ist **E-13 gegenstandslos**: die geforderten 98 Punkte
werden erreicht, sobald die Seite normal ausgeliefert wird. Der
Kopfbereich bleibt unveraendert.

---

## F. Fragen und Entscheidungen aus Runde 16

Die Fragen F-1 bis F-9 stehen so im Masterprompt Runde 16, Abschnitt 10.
Keine davon ist geraten worden. Bis eine Antwort da ist, gilt die Angabe
der Live-Seite; gibt es dort keine, steht die vorsichtigere Formulierung.

### F-1 · Ueber 20 oder ueber 25 Jahre Erfahrung, und seit wann genau?
Im Umlauf sind vier Angaben: „ueber 20 Jahre" (Startseite, Kasten),
„seit 2001" (Startseite, Kasten), „25 Jahre" und „seit ueber 25 Jahren"
(Nils' Entwuerfe). 2001 bis 2026 sind 25 Jahre, „ueber 20" ist also
nicht falsch, aber zu wenig.

**Vorlaeufig:** „seit 2001" als Jahreszahl, daneben keine Jahreszahl in
Worten. Die Zeitlinie in Paket C zeigt 2001 als Punkt; damit rechnet der
Leser selbst.

### F-2 · Vier oder fuenf Bereiche?
„Wofuer Wachstum² steht" zeigt vier (defence, selfness, coaching,
next Level). An anderer Stelle ist von fuenf Bereichen die Rede.
Gehoeren Kindertanz & Kinderyoga als fuenfter dazu, oder zaehlt das zu
selfness?

### F-3 · Kursraum 39 € je 60 Minuten oder 29 € pro Stunde?
Die Live-Seite nennt 39 € je 60 Minuten, die Preisliste vom 11.12.2026
nennt an einer Stelle 29 € pro Stunde.
**Vorlaeufig:** 39 € je 60 Minuten (Live-Seite).

### F-4 · Versand 6,90 € oder 5,90 €, und gilt „frei ab 59 €"?
Der Shop nennt 6,90 €, Nils' Entwurf 5,90 € mit „versandkostenfrei ab
59 €".
**Vorlaeufig:** 6,90 €, ohne Freigrenze (Live-Shop).

### F-5 · Hadenfeld oder Hadenfeldt?
Beide Schreibweisen kommen vor. Im Impressum und auf der Live-Seite
steht **Hadenfeld**, ohne t. So steht es ueberall auf der Vorschau.
Bitte einmal bestaetigen — ein falsch geschriebener Nachname ist das
Erste, was auffaellt.

### F-6 · Anordnung der Raeume im Haus
Fuer das Gebaeudemodell (P3) braucht es, welcher Raum auf welcher Etage
liegt und ungefaehr wo. Eine Handskizze oder ein Foto des Flucht- und
Rettungsplans im Hausflur reicht vollkommen.
**Vorlaeufig:** eine plausible Anordnung, im Datensatz als
`"lage_geprueft": false` gekennzeichnet. Zeichnung und Modell sagen das
auch selbst: unter dem Bild steht, dass die Flaechen massstaeblich
sind, die Anordnung aber geschaetzt ist.

### F-7 · Fehlende Fotos
Von Kim Schulz und Michèle Morell gibt es kein Portraet, von Nils keines
fuer die HRT-Seite, und von Becher und Schluesselband keine
Produktfotos. Leere Platzhalter („Portraetfoto folgt") sind in Runde 16
verboten; die Betroffenen stehen deshalb als Textzeilen ohne Bildflaeche.
Sobald Fotos da sind, werden daraus Zeilen mit Bild.

### F-8 · Stimmt „Die meisten Teams fangen mit dem Videokurs an"?
Der Satz stand als Empfehlungsbanner auf der HRT-Seite. Banner sind
verboten, und ob er stimmt, weiss nur Nils.
**Vorlaeufig:** Der Satz ist weg. Wenn er stimmt, kommt er als normaler
Satz in den Fliesstext.

### F-9 · Weitere Ferientermine 2027, und welches Angebot laeuft wann?
Belegt sind Osterferien 30.03.–09.04.2027 und Sommerferien
03.07.–14.08.2027. Herbst- und Weihnachtsferien fehlen. Ausserdem steht
nirgends, welches der acht Angebote in welchen Ferien laeuft.
**Vorlaeufig:** Das Jahresband (P5) zeigt nur die beiden belegten
Zeitraeume.

### F-10 · „Zurueck nach oben" gibt es auf dem Handy nicht mehr — Abweichung
Der Masterprompt verlangt in B4 beides: „16 px Abstand am Handy" **und**
„verdeckt nie Text". Bei 390 px geht nur eines von beiden. Ein fest
stehender Knopf kann sich im Fenster keinen eigenen Streifen
freihalten — wo er auch sitzt, irgendwann liegt er ueber einer Zeile.
Die Layoutpruefung hat ihn auf neun von 29 Seiten ueber Text gefunden.

**Gewaehlt:** „verdeckt nie Text" hat Vorrang, weil es der gemeldete
Fehler aus 2.1 war. Der schwebende Knopf erscheint erst ab 1120 px
Fensterbreite, wo der Seitenrand 56 px breit ist und ihn neben der
Inhaltsspalte traegt. Auf Handy und Tablet steht stattdessen im
Seitenfuss der Textlink „Nach oben".

Wenn Nils oder Connor den schwebenden Knopf auch am Handy will, ist das
eine Zeile CSS — dann liegt er aber wieder ueber Text.

### F-11 · Foto bei „Muay Thai für Frauen" zeigt etwas anderes
Auf `/defence/` steht neben dem Angebot „Muay Thai für Frauen – kein
Fitnesskurs, echter Kampfsport" ein Foto einer gemischten Gruppe, die im
Sitzen Dehnuebungen macht (`yoga-gruppe-inklusiv.webp`). Bild und Text
sagen zwei verschiedene Dinge. Im Bildbestand liegt kein Foto aus dem
Muay-Thai-Training.
**Vorlaeufig:** Das Foto bleibt stehen, weil die Stelle sonst leer
waere. Sobald es ein Foto aus dem Frauentraining gibt, wird es getauscht.
Wenn keines kommt, ist die Stelle ohne Bild ehrlicher.

### F-12 · Welches Foto gehoert zur Teamberatung?
Auf `/teamberatung/` steht `generic-team-training.webp`: Tierfiguren auf
einem Tisch, dahinter ein Stuhlkreis — also eine systemische
Aufstellung. Das passt inhaltlich, nur hiess der Alternativtext
„Team-Coaching bei Wachstum²" und sagte damit nichts ueber das Bild.
**Erledigt in P7:** Der Alternativtext beschreibt jetzt, was zu sehen
ist. Falls das Foto gar nicht von Wachstum² stammt, bitte Bescheid
sagen — dann fliegt es raus.

### F-13 · Für welches Alter sind „Mitschnacken“ und Muay Thai?
Im Ferienprogramm steht bei KiYo „Kinder von 4 bis 8 Jahren“, bei
„Mitschnacken durch Fremde“ und „Muay Thai“ nur „Kinder und
Jugendliche“. Eine Mutter mit einem neunjährigen Kind kann damit nicht
entscheiden, ob das Angebot passt — und KiYo faellt fuer sie aus.
**Vorlaeufig:** Es steht da, was in `ferien.json` belegt ist. Sobald die
Altersspannen da sind, stehen sie wie bei KiYo in der Zielgruppenzeile.

### F-14 · Deeskalation im Amt: Dauer, Umfang, Preis
`/deeskalation-amt/` beschreibt die Lage in Aemtern und endet mit
„Konzept anfragen“. Es steht nirgends, wie viele Stunden oder Tage eine
Inhouse-Fortbildung dauert, fuer wie viele Personen sie gedacht ist und
was sie kostet. Eine Teamleiterin, die zwoelf Leute schulen lassen soll,
kann ohne Zahl nichts in Auftrag geben.
**Vorlaeufig:** Die Seite bleibt, wie Nils sie geschrieben hat. Fuer eine
Zahl brauche ich eine belegte Angabe — die Preisliste vom 11.12.2026
fuehrt kein Inhouse-Tagessatz fuer Aemter. Dasselbe gilt fuer
`/sozialkompetenz/` und `/teamberatung/`.

### F-15 · Wie schreibt sich die Marke?
Im sichtbaren Text stehen sieben Schreibweisen nebeneinander: `Wh2`
(479 Mal), `Wachstum²` (57), `WH2` (9), `WH²` (4), `Wh²` (2),
`Wachstum hoch zwei` (1) und `wh2` (1).

Davon sind unantastbar: die sechs `WH2` im IBAF-Zitat und das
`Wachstum hoch zwei` im Zitat des Amtes Mittelholstein — wortgetreue
Zitate. Die vier `WH²` im Shop stehen an Artikelnamen („WH²-Pass“,
„WH²-Hose“, „WH²-Sport Shorts“), also an Ware, die so im Shop heisst.
Zwei `WH2` stehen im Startbild, das unveraendert bleibt.

**Erledigt:** Das eine kleingeschriebene `wh2-defence` bei Michèle
Morell heisst jetzt `Wh2-defence` wie bei allen anderen.
**Offen:** Ob `WH2-Coach` (Coaching-Seite), `Wh² Akademie`
(Defence-Seite) und `Wh² Defence System` (HRT-Seite) so bleiben sollen
oder `Wh2` heissen. Das sind Produktnamen, die ich nicht von mir aus
umbenenne.

### F-16 · „Aktuelle Seminare“ ohne ein einziges Datum
Auf `/aktuelle-kurse/` steht bei der Fachkraft-Weiterbildung „Neuer
Termin in Planung“, bei Koerpereinklang „2027 – neue Termine in
Planung“, und das Programm heisst „Fort- und Weiterbildungsprogramm
2026“. Im Dezember 2026 sieht eine Terminseite ohne Termine so aus, als
arbeite der Anbieter gerade nicht.
**Vorlaeufig:** Der Leerzustand „Termine folgen“ ist in Abschnitt 1.4
ausdruecklich erlaubt und bleibt. Sobald es Termine fuer 2027 gibt,
gehoeren sie in `hrt-termine.json` beziehungsweise auf die Seite.

### F-17 · „zzgl. USt., falls anfallend“
Auf `/hrt/` stehen die einzigen belastbaren Preise des Auftritts, aber
mit dem Zusatz „zzgl. USt., falls anfallend“. Fuer eine Behoerde, die
eine Bestellung schreiben muss, ist das unbrauchbar: sie braucht eine
Bruttosumme.
**Frage an Nils:** Faellt Umsatzsteuer an oder nicht
(Kleinunternehmerregelung)? Dann kann da eine klare Angabe stehen.
Ausserdem fehlen Anfahrt beziehungsweise Reisekosten und eine
Mindestteilnehmerzahl.

### F-18 · Keine Telefonnummer in der Kopfzeile am Handy
Am Handy stehen oben nur Logo und Menueknopf. Die Nummer
04331 / 13 400 64 findet man erst im Seitenfuss. Wer mit einem Kind auf
dem Arm etwas wissen will, ruft an, statt ein Formular auszufuellen.
**Erledigt, soweit es ohne Umbau geht:** Unter jedem Formular steht die
Nummer jetzt als Wahlknopf.
**Offen:** Ob in die Kopfzeile am Handy ein Hoerer-Knopf neben den
Menueknopf soll. Das aendert die Kopfzeile aus Paket B und ist deshalb
eine Entscheidung, keine Reparatur.

### F-19 · Ferienprogramm fehlt im Startbild
In der Spalte „Privatkunden“ des Startbilds stehen defence, selfness,
coaching, Shop und Aktuelle Seminare — das Ferienprogramm nicht. Es
taucht erst weit unten auf der Startseite auf. Eine Mutter, die am
Handy fuer ihr Kind sucht, scrollt vorher durch das Angebot fuer
Einrichtungen.
**Nicht geaendert:** Das Startbild bleibt nach ausdruecklicher Ansage
unveraendert; nur die Fehler aus Abschnitt 2.1 wurden dort repariert.
Ein sechster Link in der rechten Spalte waere eine Zeile Arbeit.

---

## G. Fragenliste fuer Nils, gebuendelt (Fixrunde 17.12.2026)

Aus der unabhaengigen Pruefung vom 17.12.2026 kam eine eigene
Fragenliste. Die meisten Punkte stehen oben schon einzeln. Damit Nils
nicht 831 Zeilen lesen muss, hier alle fuenfzehn Fragen am Stueck, mit
Verweis auf die Stelle, an der die Einzelheiten stehen. Was neu ist,
steht als **neu** dabei.

### Vor dem Livegang unbedingt beantworten

1. **Mailadresse.** Welche Adresse gilt fuer alle Anfragen und
   Gutscheine? Funktioniert `info@wachstum-h2.de`, und ist die zweite
   Adresse nur ein Alias? → D-2, E-1. Die Seite nennt jetzt ueberall
   dieselbe Adresse aus `src/data/kontakt.json`.
2. **Formularweg.** Welcher echte Weg soll es sein — ein
   Formulardienst oder ein eigener Endpunkt? Dazu das zustaendige
   Postfach und die Datenschutzangabe. → B-1, E-7. Bis dahin oeffnet
   jedes Formular das Mailprogramm.
3. **Rechtstexte.** Welche freigegebenen Fassungen von
   Datenschutz, Impressum, AGB, Widerruf und Versand gelten? Bitte mit
   einer Fachperson pruefen, auch Barrierefreiheitsstaerkungsgesetz
   und Widerrufsweg. → A-2, B-3, B-4. **Die Datenschutzerklaerung
   enthaelt noch Mustertext-Hinweise und Platzhalter wie XX.XX.20XX.**
4. **Shop-Preise.** Sind alle Preise brutto inklusive Umsatzsteuer, und
   stimmen Varianten, Lieferzeit und Versandkosten (6,90 / 5,90 Euro,
   Freigrenze)? → A-1, A-13.
5. **Starterpakete und Ausruestung.** Gelten 29 / 41 / 72,99 Euro
   verbindlich? Welche Artikel stehen wirklich im Shop, welche nur auf
   Anfrage oder zur persoenlichen Uebergabe? → A-3, A-14, E-4.

### Zahlen und Termine, die wir nicht erfinden duerfen

6. **HRT-Termine 2027.** Welche offenen Seminare, Startzeiten, Plaetze
   und Preise gelten, mit oder ohne Umsatzsteuer? Gelten 12 Plaetze und
   die Mindestzahl 8 nur fuer offene Seminare, und wie gross darf ein
   exklusives Team sein? → D-1, D-3, F-17. Ein Eintrag in
   `src/data/hrt-termine.json` erscheint ab sofort automatisch auf der
   Seite und in den Daten fuer Google.
7. **Ferienangebote 2027.** Welche Angebote laufen Ostern und Sommer, an
   welchen Tagen, fuer welche Altersgruppen, zu welchen Preisen und mit
   welcher Leitung? → E-10, A-9.
8. **Sechs Ferienpreise und Kindertanz.** Bitte die sechs nicht
   belegten Ferienpreise bestaetigen, dazu 34 oder 35 Euro beim
   Kindertanz. → E-16, E-17.
9. **Raeume.** Wie heissen die Raeume genau, wo liegen sie, welche
   Kapazitaeten und Preise gelten (39 / 29 Euro), gibt es das
   Podcast-Studio, und welche Stellplaetze gehoeren dazu? → E-11, E-12,
   E-14, E-15, E-3.
10. **Probetraining.** Welche Trainingszeiten und Altersgruppen gelten
    fuer das kostenlose Probetraining? → E-9.

### Namen, Rechte und Nachweise

11. **Schreibweisen.** Hadenfeld oder Hadenfeldt, WH² oder Wh2? Und wie
    passen „Erfahrung seit 2001“ und die Gruendung 2023 zusammen? **neu.**
    Die Faktenpruefung duldet vier Stellen mit „seit ueber 25 Jahren“
    und „ueber 20 Jahren“, bis die Antwort da ist.
12. **Referenzen.** Duerfen IBAF, Bruecke Flensburg, Amt Mittelholstein
    und die weiteren genannten Einrichtungen samt Zitaten mit Namen
    veroeffentlicht werden? **neu**, teilweise D-4.
13. **Fotos.** Sind die Personen- und Kinderfotos freigegeben, und
    stimmen die Portraets? Fehlende Raum- und Produktfotos bitte
    liefern. → A-5, A-10, E-8, E-18.
14. **Fortbildungen.** Welche Dauer, Preise und welcher Umfang gelten
    fuer Deeskalation, Gewaltpraevention und Teamberatung? Dazu der
    Link zum Kursportal Schleswig-Holstein und, falls gewuenscht, die
    echten Videokennungen. → A-11, A-12, E-6, E-20.
15. **Online-Angebote.** Welche Seminare und Online-Angebote sind 2027
    wirklich buchbar? Bei betreuten Onlinekursen bitte FernUSG und ZFU
    fachlich pruefen lassen. **neu**, teilweise E-19.

---

## H. Rechtstexte und Schreibweisen (Runde 17, 22.12.2026)

Gefunden beim Durchgang durch Impressum, Datenschutz, AGB und
Widerruf. Keiner dieser Punkte wurde von mir geaendert: Rechtstexte
aendere ich nicht ohne fachliche Freigabe (Masterprompt-Regel).

### H-1 Umsatzsteuer-Identifikationsnummer im Impressum — **wichtig**

Im Impressum steht unter der Ueberschrift
„Umsatzsteuer-Identifikationsnummer gemaess § 27 a Umsatzsteuergesetz“
die Zahl **48 034 729 156**.

Eine deutsche USt-IdNr. hat die Form `DE` + neun Ziffern, zum Beispiel
`DE123456789`. Zwoelf Ziffern ohne Laenderkennzeichen sind das Muster
einer **Steuernummer**, nicht einer USt-IdNr.

Zwei Moeglichkeiten:

* Es ist die Steuernummer. Dann ist die Ueberschrift falsch. Die
  Steuernummer muss nicht ins Impressum und sollte dort aus
  Vorsichtsgruenden auch nicht stehen.
* Es gibt eine echte USt-IdNr. Dann gehoert sie dorthin.

**Frage an Nils:** Welche der beiden Nummern ist gemeint, und soll sie
im Impressum stehen bleiben?

### H-2 Datenschutzerklaerung nennt Dienste, die es hier nicht gibt

Die Erklaerung ist ein Mustertext und beschreibt unter anderem
Mailchimp, Google Analytics, Google Maps, Google Tag Manager, Matomo,
etracker, Help Scout, Vimeo, Pinterest, TikTok, LinkedIn, PayPal,
Newsletter-Versand und Bonitaetspruefung.

Gemessen am gebauten Stand trifft davon auf diese Seite nichts zu:

* keine einzige Anfrage an einen fremden Server (`netz-pruefen.cjs`),
* kein Cookie und kein Eintrag im Browserspeicher (nachgemessen),
* die Inhaltssicherheitsrichtlinie laesst fremde Skripte gar nicht zu.

Zu viel zu erklaeren ist rechtlich harmloser als zu wenig, aber es
liest sich wie eine fremde Vorlage und widerspricht dem, was die Seite
tatsaechlich tut. Der Shop auf `shop.wachstum-hoch-zwei.de` ist eine
eigene Installation und kann andere Dienste nutzen.

**Frage an Nils:** Soll die Erklaerung auf das zusammengestrichen
werden, was wirklich laeuft? Das gehoert in fachliche Hand.

### H-3 Zwei AGB-Seiten und drei Widerrufs-Seiten

| Adresse | Umfang | aus der Fusszeile verlinkt |
|---|---|---|
| `/agb/` | rund 4.500 Zeichen | ja |
| `/allgemeine_geschaeftsbedingungen/` | rund 20.000 Zeichen | nein |
| `/widerruf/` | rund 20.500 Zeichen | ja |
| `/widerruf_fuer_digitale_inhalte/` | rund 4.700 Zeichen | nein |
| `/vertrag-widerrufen/` | rund 650 Zeichen | nein |
| `/bestellung_bestaetigen__absenden/` | kurz | nein |

Die vier nicht verlinkten Seiten stammen aus dem WooCommerce-Umfeld
und sind nur ueber die Adresse erreichbar. Sie stehen aber in der
Sitemap, also im Index. Fuer Suchmaschinen sind zwei AGB-Seiten
nebeneinander ein schlechtes Signal; fuer Besucher ist unklar, welche
gilt.

Geloescht habe ich nichts: moeglicherweise verlinkt der Shop beim
Bestellvorgang genau auf diese Adressen.

**Frage an Nils:** Welche Fassung gilt? Die andere kann dann entweder
per Weiterleitung auf die gueltige zeigen oder aus dem Index genommen
werden (erreichbar bleibt sie in beiden Faellen).

### H-4 Schreibweisen, klein

* `Wh2-Defence` (2 Stellen) gegen `Wh2-defence` (18 Stellen),
  `Wh2 Shop` (2) gegen `Wh2-Shop` (9).
* Im Startbild steht zweimal ein Bindestrich, wo ein Gedankenstrich
  hingehoert: „Wh2 next Level - (paedagogische) Fortbildungen“ und
  „Wh2-defence - Selbstschutz …“. Das Startbild soll unveraendert
  bleiben, deshalb habe ich es stehen lassen.

Beides sind Kleinigkeiten, aber sie fallen auf, sobald jemand genau
hinsieht. Sag Bescheid, dann vereinheitliche ich sie in einem Zug.

---

## Aus der Abschlussprüfung: die übernommenen Rechtstexte

Die Rechtsseiten stammen aus dem alten WordPress-Shop und sind nie
fertig ausgefüllt worden. Ich habe alles korrigiert, wofür die Angaben
schon belegt waren, und dabei nichts erfunden. Was übrig ist, kann nur
Nils entscheiden.

### H-5 Welche Zahlarten gelten wirklich? *(dringend)*

`/zahlungsweisen/` listet **sieben** Zahlarten: Nachnahme, Lastschrift,
Auf Rechnung, Kreditkarte, PayPal, Vorkasse, Barzahlung. Das ist der
vollständige Katalog des Textgenerators — ausgewählt hat ihn niemand.

Dazu zwei Gebühren in eckigen Klammern, die sich widersprechen:

| Seite | Angabe |
|---|---|
| `/zahlungsweisen/` | Nachnahme: „[6,50 EUR Nachnahmegebühren]" |
| `/versand__lieferung/` | Nachnahme: „[2,- Euro]" |
| `/zahlungsweisen/` | Lastschrift und Auf Rechnung: „[Plus 2 Euro Gebühr]" |

Und ein Widerspruch beim Versand: `/zahlungsweisen/` schreibt unter
Vorkasse „Kostenloser Versand innerhalb Deutschlands", `/shop/` und
`/versand__lieferung/` nennen 6,90 Euro pro Bestellung.

**Frage an Nils:** Welche Zahlarten bietet ihr an, und zu welchen
Gebühren? Alles, was nicht angeboten wird, nehme ich heraus.

### H-6 Ist ein Datenschutzbeauftragter bestellt?

Unter „Kontakt Datenschutzbeauftragter" steht noch die Feldliste der
Vorlage. Nach § 38 BDSG ist eine Bestellung erst ab 20 Beschäftigten
nötig, die personenbezogene Daten verarbeiten. Ob das zutrifft und wer
es gegebenenfalls ist, weiß ich nicht — das darf ich nicht einsetzen.

**Frage an Nils:** Bestellt oder nicht? Wenn nicht, nehme ich den
Abschnitt heraus; wenn doch, brauche ich Name und E-Mail.

### H-7 Zwei Sätze, die eine Zusicherung sind

* `/versand__lieferung/`: „[Weitere Steuern oder Kosten fallen nicht
  an.]" — der Generator bietet den Satz an, wenn er stimmt. Ob er
  stimmt, ist eine Aussage über euer Geschäft, keine über den Text.
* `/datenschutz/`: „Stand: Noch anzupassen: XX.XX.20XX".

**Frage an Nils:** Den ersten Satz stehen lassen oder streichen? Und
welches Datum trägt die Datenschutzerklärung?

### Was ich dabei selbst berichtigt habe

Belegt war, also eingesetzt:

* **Widerrufsbelehrung und Muster-Widerrufsformular** trugen an zehn
  Stellen die Anweisung „[Einsetzen: Namen/Firma, Anschrift,
  Telefonnummer und E-Mailadresse …]". Art. 246a § 1 Abs. 2 EGBGB
  verlangt genau diese vier Angaben; Name und Anschrift standen schon
  in der Klammer, Telefon und E-Mail fehlten ganz. Jetzt stehen alle
  vier da, aus `kontakt.json`, also dieselben wie im Impressum.
* **Die Datenschutzerklärung nannte keinen Verantwortlichen**, sondern
  „Vorname, Name / Firma … E-Mail-Adresse: Ihre E-Mailadresse …
  Telefon: Ihre Telefonnumer" (so geschrieben). Art. 13 Abs. 1 lit. a
  DSGVO verlangt den Verantwortlichen. Eingesetzt, aus denselben Daten.
* **Ein erfundenes Bankkonto** stand auf `/zahlungsweisen/`:
  „Kontoinhaber: Demoshop GmbH & Co.KG, Kreditinstitut: Bank Demostadt,
  IBAN: DE12345678910111213" — 21 statt 22 Zeichen, also nicht einmal
  formal gültig. Dazu eine Abholadresse „Demoshop, Demostraße 13, 12345
  Musterstadt" mit Öffnungszeiten. Beides als normaler Text, für einen
  Leser nicht von echten Angaben zu unterscheiden. Entfernt.
* **`/versand__lieferung/` begann mit zwei Anweisungen an den Händler**,
  fett als Fließtext gesetzt, dazu mitten im Text ein „[Hinweis an
  Händler: …]". Entfernt. Die Versandpauschale stand zweimal in
  Klammern und widersprach sich dabei selbst; der Wert 6,90 Euro steht
  auf `/shop/` längst veröffentlicht, also habe ich beide darauf gesetzt.
* **Die Cookie-Richtlinie zeigte `info@ex.comwachstum-hoch-zwei.de`.**
  Ursache: der Spamschutz von WordPress setzt einen Lockvogel mitten in
  die Adresse, den eine CSS-Regel ausblenden soll — die Regel kam beim
  Umzug nie mit. Und selbst bereinigt wäre es die falsche Domain
  gewesen. Jetzt die richtige Adresse, als Link.


### H-8 Welche Passagen der Datenschutzerklärung treffen überhaupt zu?

Die Erklärung zeigte **23-mal** „Noch anzupassen" als sichtbaren Text —
durchweg Anweisungen des Textgenerators an dich, nicht an den Leser. Ich
habe sie von der Seite genommen (sie stand unter jedem der drei Formulare,
also genau dort, wo Schule und Amt vor dem Absenden hinsehen) und sie hier
abgelegt, damit nichts verlorengeht.

**Das Entfernen macht die Erklärung nicht richtig.** Mehrere dieser
Hinweise verweisen auf Passagen, die vermutlich gar nicht zutreffen. Genau
das muss jemand durchgehen:

1. Bitte geben Sie den Stand der Datenschutzerklärung an.
2. Hinweise: Bitte verwenden Sie bei Einzelunternehmern die Bezeichnung „Inhaber/in“ und nicht „Geschäftsführer/in“.
3. Hinweis: Verpflichtend ist nur die Angabe der E-Mailadresse, die anderen Angaben sind optional. Datenschutzbeauftragte müssen nur angegeben werden, sofern sie bestellt sind. Eine Bestellung ist gem. § 38 BDSG-Neu bereits ab 20 Mitarbeitern, die personenbezogene Daten verarbeiten (wozu praktisch schon ein E-Mail-Postfach ausreicht), notwendig.
4. Hinweis: Die folgenden Angaben umfassen die typischen verarbeiteten Daten und Betroffenenkategorien (diese selbst sowie die Erläuterungen in den Klammern dienen nur der Verdeutlichung und können angepasst oder gelöscht werden).
5. Hinweis: Entfernen Sie den Hinweis auf die Verschlüsselung, falls Ihr Angebot nicht verschlüsselt ist. Eine Auslieferung der Website per https ist jedoch als Pflicht zu betrachten.
6. Falls Sie ein Cookie-Einwilligung-Banner nutzen (was zu empfehlen ist), können Sie an dieser Stelle die Möglichkeit zu dessen Aufruf eintragen (z.B. Link oder ein sog. [Shortcode], der von Ihrer Software automatisch in eine Schaltfläche/Link umgewandelt wird).
7. Hinweise zur Verarbeitung von Cookie-Daten auf Grundlage einer Einwilligung: Diese Option sollten Sie nur dann belassen (und sonst streichen), wenn Sie ein „echtes“ Opt-In, d.h., eine Einwilligung der Nutzer in den Einsatz von Cookies einholen (z.B. mit sogenannten „Cookie-Einwilligungs-/ Consent/ Opt-In-Bannern“ oder im Rahmen eines Registrierungsverfahrens).
8. Da eine Cookie-Opt-In lt. EuGH beim Einsatz von im E-Commerce häufig verwendeten Marketingtools (z.B. Google Analytics oder Facebook-Pixel) in der Regel notwendig ist, ist diese Option vorausgewählt.
9. D.h., bevor die Nutzer ihre Einwilligung nicht erteilt haben, setzen Sie keine Cookies ein (und nutzen keine fremden Dienste innerhalb Ihrer Webseiten, die selbst wiederum Cookies einsetzen). Zulässig ist allenfalls der Einsatz notwendiger Cookies, die von den Nutzern erwartet werden, wie z.B. einer Warenkorbfunktion im Onlineshop oder lokale Reichweitenmessung mit dem Tool Matomo.
10. Hinweis: Bitte entfernen Sie die Passage zum Kundenkonto oder Analyse der Kundendaten, falls Sie kein Kundenkonto anbieten oder die Daten Ihrer Kunden nicht wie beschrieben analysieren.
11. Passen Sie ansonsten die Liste der Dienste und Anbieter bei Bedarf an.
12. Hinweis: Entfernen Sie die Passage zur Bonitätsprüfung, falls Sie keine Bonitätsprüfung durchführen. Prüfen und Ändern Sie bei Bedarf die Liste der Dienstleister. Die Prüfung der Bonität eines Kunden ist dann zulässig, wenn ansonsten die Gefahr des Zahlungsausfalls droht, d.h. wenn die Ware geliefert wird, ohne dass die Zahlung eingetroffen ist (d.h. wenn der Kunde den Kauf auf Rechnung wählt). Kein Zahlungsausfall droht dagegen, wenn der Kunden z.B. die Option Vorkasse wählt oder die Zahlung über Drittanbieter, wie z.B. Paypal durchführt.
13. Zu beachten ist ferner, dass die Einholung einer automatischen Bonitätsauskunft eine „Automatisierte Entscheidungen im Einzelfall“ gem. Art. 22 DSGVO, d.h. eine rechtliche Entscheidung ohne menschliche Mitwirkung, darstellt. Diese ist zulässig, wenn der Kunde eingewilligt hat oder diese Entscheidung für den Vertragsschluss erforderlich ist. Ob die Entscheidung erforderlich ist, ist noch nicht abschließend geklärt, wird jedoch vielfach als gegeben vertreten, auch von dem Autor dieses Musters.
14. Wenn Sie jedoch jegliches Risiko ausschließen möchten, sollten Sie eine Einwilligung einholen. Eine Einwilligung wird auch dann notwendig, wenn die Bonitätsauskunft schon bereits dann eingesetzt wird, um überhaupt zu entscheiden, ob die Option „auf Rechnung“ eingeblendet werden soll. Denn es hätte sein können, dass der Kunde sich ohnehin für die Vorkasse oder Paypal entschieden hätte und die Bonitätsprüfung nicht erforderlich gewesen wäre. Eine solche Einwilligung könne z.B. wie folgt lauten:
15.  Ich erkläre mich damit einverstanden, dass eine Bonitätsüberprüfung durchgeführt wird, um in einem automatisierten Verfahren (Art. 22 DSGVO) zu entscheiden, ob die Option des Kaufs auf Rechnung angeboten wird. Weitere Informationen zur Bonitätsprüfung, den eingesetzten Wirtschaftsauskunfteien und dem Verfahren sowie den Widerspruchsmöglichkeiten, erhalten Sie in unserer [Link]Datenschutzerklärung[/Link].
16. Hinweis: Sofern noch nicht geschehen: Bitte fragen Sie bei den jeweiligen Webhostern nach einem sog. „Auftragsverarbeitungsvertrag“ (bzw. „Data Processing Agreement“). Dieser ist gesetzlich erforderlich, weil der Hoster für Sie personenbezogene Daten der Websitebesucher erfasst.
17. Hinweis: Sofern fremde CRM-Systeme verwendet werden, sollten deren Anbieter genannt werden. Passen Sie diese Angabe an oder entfernen den angegebenen Dienstleister. Ferner müssen Auftragsverarbeitungsverträge (bzw. „Data Processing Agreement“) mit den Anbietern geschlossen werden. Falls die Anbieter die Daten der Nutzer im Drittland verarbeiten, müssen spezielle Garantien vorliegen (z.B. Standardvertragsklauseln).
18. Bitte streichen Sie den Passus Newsletter, wenn Sie keine Newsletter versenden. Passen Sie ansonsten die Liste der Dienste und Anbieter sowie die Angaben zu den Inhalten des Newsletters und der Erfolgsmessung bei Bedarf an.
19. Bitte streichen Sie den Passus Webanalyse, Monitoring und Optimierung, wenn Sie keine Webanalyse-, Monitoring- und Optimierungs-Tools auf Ihrer Webseite einsetzen. Passen Sie die Liste der Dienste und Anbieter bei Bedarf an.
20. Bitte streichen Sie den Passus Onlinemarketing, wenn Sie keine Onlinemarketing-Tools auf Ihrer Webseite einsetzen. Passen Sie die Liste der Dienste und Anbieter bei Bedarf an. Bitte bedenken Sie, dass der Einsatz von Marketingdiensten auf der Webseite in der Regel ein Cookie-Opt-In erfordert.
21. Passen Sie die Liste der sozialen Netzwerke bei Bedarf an.
22. Bitte streichen Sie den Passus Plugins und eingebettete Funktionen sowie Inhalte, wenn Sie keine Plugins oder eingebettete Funktionen sowie Inhalte innerhalb Ihrer Webseite nutzen. Passen Sie ansonsten die Liste der Dienste und Anbieterbei Bedarf an.

Die wichtigsten Entscheidungen daraus, in meinen Worten:

* **Bonitätsprüfung** — die Erklärung beschreibt eine automatisierte
  Bonitätsauskunft samt Einwilligungssatz. Führt ihr so etwas durch? Wenn
  nein, muss die ganze Passage weg.
* **Newsletter** — versendet ihr einen? Auf der Seite gibt es kein
  Anmeldeformular dafür.
* **Webanalyse, Monitoring, Onlinemarketing, Plugins, soziale Netzwerke** —
  gemessen setzt die Seite **0 Cookies** und ruft **keinen fremden Server**
  auf. Diese vier Passagen beschreiben also Dinge, die nicht stattfinden.
* **Kundenkonto** — bietet der Shop eines an?
* **Verschlüsselung** — die Seite läuft über HTTPS, der Hinweis bleibt also.
* **Auftragsverarbeitungsvertrag mit dem Webhoster** — liegt der vor?

**Stand-Datum:** Dort stand „Stand: Noch anzupassen: XX.XX.20XX". Ich habe
daraus „Stand: wird nach der fachlichen Prüfung eingetragen." gemacht —
das ist wahr und sieht nicht nach einem Fehler aus. Sobald die Prüfung
durch ist, gehört dort ein Datum hin.

---

## Aus der Abschlussprüfung: zu kleine Fotodateien

**Für Nils. Es geht um Bildschärfe auf großen Monitoren, nicht um Technik
auf meiner Seite — die habe ich ausgereizt.**

Fünfzehn Fotos werden auf großen Bildschirmen über ihre eigene Pixelbreite
gezogen. Das Bild wird dann vom Browser hochgerechnet und sieht weich und
matschig aus. Die fünf schlimmsten Fälle:

| Foto | Datei ist | wird gezeigt bis | hochgerechnet auf |
|---|---|---|---|
| `b2b-team.webp` (Kindertanz & Yoga) | 480 px breit | 2560 px | **533 %** |
| `klangschalen-anwendung.webp` (Selfness) | 631 px | 2560 px | **406 %** |
| `defence-training-echt.webp` (defence) | 709 px | 2560 px | **361 %** |
| `yoga-gruppe-inklusiv.webp` (Selfness) | 709 px | 2560 px | **361 %** |
| `systemische-arbeit-figuren.webp` (Coaching) | 850 px | 2560 px | **301 %** |

Auf Handy und Laptop faellt das nicht auf. Auf einem 27-Zoll-Monitor schon.

**Was ich selbst gemacht habe:** Vier Fotos hatten ueberhaupt keine
kleineren Fassungen, es wurde also auch ans Handy immer die volle Datei
geschickt. Die habe ich erzeugt und eingebaut — gemessen am Handy mit
390 px Breite spart das jetzt 15 KB auf `/defence/`, 18 KB auf
`/nextlevel/` und 33 KB auf `/aktuelle-kurse/`.

**Was ich nicht machen kann:** Ein 480 px breites Foto auf 2560 px
vergroessern bringt keine Schaerfe dazu, die nicht in der Datei steckt. Es
macht die Datei nur groesser. Dafuer brauche ich die **Originale in voller
Aufloesung** — so, wie sie aus der Kamera oder vom Handy kamen, vor dem
Verkleinern fuers alte WordPress.

**Meine Frage an dich:** Hast du die Originale dieser Fotos noch? Wenn ja,
schick sie mir in der groessten Fassung, die du hast; ich erzeuge daraus
alle Groessen selbst. Wenn nicht, sag mir bei welchen — dann verkleinere ich
die Anzeige an den betroffenen Stellen so, dass nichts mehr hochgerechnet
wird. Das ist die ehrlichere Loesung als ein unscharfes grosses Bild.
