# Befunde · Interaktion, Navigation, Formulare

Prüfer: QA-Agent „Interaktion". Abschnitte 6, 7 und 15 des Auftrags.
Stand: 24.12.2026 · Zweig `claude/relaxed-euler-00lcsx` · Commit `293e559`
Grundlage: `pruefung/final-qa/INTERAKTIONS-INVENTAR.json` (29 Routen, 3063 Elemente)
Engines: Chromium 158.0.8127.36 · Firefox 155.0 · WebKit 26.6 (Safari-Engine)
Testserver: `http://127.0.0.1:8097` (`werkzeuge/mess-server.py`), Vergleichsserver ohne
`Cache-Control: no-store` auf Port 8211.
Prüfskripte: `/tmp/qa-interaktion/`, Rohergebnisse `/tmp/qa-interaktion/ergebnisse/`

**Kein Formular wurde wirklich abgesendet.** Jeder Request an einen anderen Host als
127.0.0.1 wurde mit `page.route()` abgebrochen und protokolliert (Ergebnis: null fremde
Requests auf allen 29 Seiten). Jeder nicht-GET an 127.0.0.1 wurde abgefangen und mit
einer leeren Antwort beschieden. Die `mailto:`-Navigation der drei Formulare erreicht
kein Netz: der Browser kennt in dieser Umgebung kein Mailprogramm, es entsteht kein
SMTP-Verkehr. Keine Anfrage an `shop.wachstum-hoch-zwei.de`.

---

## I-001 · Das Untermenü „Leistungen" ist mit der Tastatur nicht zu öffnen

| | |
|---|---|
| Priorität | P1 hoch |
| Seite | alle 29 Seiten (Kopfzeile) |
| Komponente | `src/styles/komponenten.css:91` · `src/layouts/Grundlayout.astro:97–122` |
| Browser | Chromium, Firefox, WebKit — alle drei |
| Bildschirm | 1440 × 900 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/` am Schreibtisch öffnen (1440 × 900).
2. Mit der Tabulatortaste bis zum Menüpunkt „Leistungen" gehen.
3. Enter, Leertaste, Pfeil nach unten drücken — oder einfach weiter tabulieren.

**Erwartet** Das Untermenü klappt auf und seine elf Links sind erreichbar.
**Tatsächlich** Das Untermenü bleibt `visibility:hidden`, `opacity:0`,
`pointer-events:none`. Der nächste Tabulatorschritt springt direkt auf „Shop".
Die elf Links darin sind mit der Tastatur nicht erreichbar.
**Gemessen** Nach `focus()` auf dem Menüpunkt: `visibility: hidden`, `opacity: 0`,
`pointer-events: none` in allen drei Engines. Nach einem weiteren Tab:
aktives Element = „Shop" (`/shop/`), `imUntermenue: false`. Mit der Maus
funktioniert dasselbe Menü einwandfrei (`opacity: 1`, `visibility: visible`),
auch bei diagonaler Mausbewegung über 14 Zwischenschritte in die rechte Spalte.
**Vermutete Ursache** `src/styles/komponenten.css:91` kennt nur
`.site-nav .has-sub:hover .sub-menu`. Es gibt im ganzen Projekt keine einzige
`:focus-within`-Regel (`grep -rn "focus-within" src/styles/` → 0 Treffer).
**Milderung** Dieselben elf Ziele stehen in der Fußzeile und unter `/#leistungen`.
Deshalb P1 und nicht P0.

---

## I-002 · Die Erfolgsmeldung des Kontaktformulars erscheint ohne jeden Erfolgsnachweis

| | |
|---|---|
| Priorität | P1 hoch |
| Seite | `/kontakt/` |
| Komponente | `public/js/formular.js:111–137` · `src/pages/kontakt/index.astro:78,129,132` |
| Browser | Chromium, Firefox, WebKit |
| Bildschirm | 390 × 844 und 1440 × 900 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/kontakt/` öffnen, alle vier Pflichtfelder gültig ausfüllen.
2. „Nachricht senden" drücken.

**Erwartet** Die Meldung „Dein Mailprogramm ist geöffnet und die Nachricht steht
fertig darin" erscheint nur, wenn tatsächlich ein Mailprogramm geöffnet wurde.
**Tatsächlich** Die Meldung erscheint unmittelbar nach
`window.location.href = 'mailto:…'`, ohne jede Rückmeldung darüber, ob die Adresse
von irgendetwas angenommen wurde. Gleichzeitig wird das Formular auf
`display:none` gesetzt. In dieser Umgebung ist kein Mailprogramm eingerichtet; es
hat sich nichts geöffnet. Die Seite behauptet trotzdem „Fast geschafft" und die
ausgefüllten Angaben sind weg — ohne Weg zurück.
**Gemessen** 6 von 6 Durchläufen (3 Engines × 2 Breiten):
`erfolgSichtbar: true`, `formVerborgen: true`, Text „Fast geschafft: Dein
Mailprogramm ist geöffnet …". Mailprogramm vorhanden: nein.
**Zusatzbefund** `#kontakt-form-error` mit `role="alert"` liegt im Markup
(`src/pages/kontakt/index.astro:132`) und wird von **keiner Zeile JavaScript** je
eingeblendet (`grep -rn "kontakt-form-error" src/ public/` → nur die Markup-Zeile).
Es gibt also gar keinen Fehlerpfad.
**Zum Testauftrag „einmal Erfolg, einmal HTTP 500, einmal Netzabbruch"**
Nicht durchführbar und das ist der Befund: Das Formular stellt **keinen
HTTP-Request**. Es gibt nichts abzufangen, keinen 500er und keinen Abbruch zu
simulieren. Solange es keinen Endpunkt gibt, kann die Meldung grundsätzlich nicht
zur Wirklichkeit passen. (Ein Backend ist als `OFFEN.md` B-1 vermerkt; neu ist
hier, dass die Meldung einen Erfolg *behauptet* und das Formular dabei verwirft.)
**Vorschlag ohne Backend** Formular stehen lassen statt ausblenden, und den Text
auf das Nachprüfbare beschränken: „Wir haben eine Mail für dich vorbereitet.
Öffnet sich dein Mailprogramm nicht, schreib direkt an …". Das steht als
`.form-note` ohnehin schon darunter.

---

## I-003 · Fünf Klicks auf „senden" erzeugen fünf Nachrichten

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/kontakt/`, `/raeume/`, `/ferienprogramm/` |
| Komponente | `public/js/formular.js:88–139` |
| Browser | Chromium und WebKit bestätigt, Firefox nicht messbar |
| Bildschirm | 390 × 844 und 1440 × 900 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/raeume/` ausfüllen.
2. Fünfmal binnen 300 ms auf „Anfrage senden" drücken.

**Erwartet** Nach der ersten Absendung ist der Knopf gesperrt oder die weiteren
Betätigungen laufen ins Leere.
**Tatsächlich** Jeder Klick baut eine neue `mailto:`-Nachricht und ruft sie auf.
Der Knopf bleibt `disabled: false` und behält seine Beschriftung.
**Gemessen** Gezählt wurde nicht die `mailto:`-Navigation, sondern das eigene
Ereignis `formular:gesendet`, das `public/js/formular.js:138` am Ende jeder
Absendung auslöst — das ist engine-unabhängig messbar.

| Formular | Chromium | WebKit | Firefox |
|---|---|---|---|
| `/kontakt/` | 1 von 5 | 1 von 5 | 1 von 5 |
| `/raeume/` | **5 von 5** | **5 von 5** | 0 (nichts ausgelöst) |
| `/ferienprogramm/` | **5 von 5** | **5 von 5** | 0 (nichts ausgelöst) |

Der Knopf bleibt in allen Fällen `disabled: false` und behält seine Beschriftung.
Auf `/kontakt/` fällt es nur deshalb nicht auf, weil dort das Formular nach der
ersten Absendung ausgeblendet wird (siehe I-002) — der Knopf ist danach nicht mehr
erreichbar. Das ist kein Schutz, sondern eine Nebenwirkung.
**Messgrenze** In Firefox löste in meinem Aufbau überhaupt keine Absendung aus
(0 von 5), obwohl `form.checkValidity()` vorher `true` meldete. Der Lauf ist dort
also unentschieden, nicht bestanden. Zwei von drei Engines zeigen den Fehler
übereinstimmend; der Code ist derselbe.
**Vermutete Ursache** `public/js/formular.js` sperrt den Absendeknopf nach dem
Absenden nicht.

---

## I-004 · `?thema=selbstverteidigungskurs` wählt nichts aus

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/defence/` → `/kontakt/` |
| Komponente | `src/pages/defence/index.astro:269` · `src/pages/kontakt/index.astro:99–110` |
| Browser | Chromium, Firefox, WebKit |
| Bildschirm | 390 × 844 und 1440 × 900 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/defence/` öffnen, im Abschnitt zu den Kursen auf „Kurs anfragen" drücken.
2. Auf `/kontakt/?thema=selbstverteidigungskurs` die Liste „Worum geht es?" ansehen.

**Erwartet** Ein passender Eintrag ist vorgewählt.
**Tatsächlich** Die Liste steht auf „Bitte auswählen". Der Besucher muss das Thema
selbst heraussuchen, obwohl der Knopf es benannt hat.
**Gemessen** 6 von 6 Durchläufen: `wert: ""`, `selectedIndex: 0`. Im Markup des
Auswahlfeldes gibt es kein `option[data-slug="selbstverteidigungskurs"]`.
Alle übrigen im Markup verwendeten Werte treffen: `probetraining` (64 Links),
`starterpaket` (2), `polo` (1), `ausruestung` (1), `akademie` (1) — jeweils
BESTANDEN in allen drei Engines. Auch `frage`, `coaching`, `fortbildung`,
`sonstiges` treffen. Ein erfundener Wert ändert korrekt nichts.
**Vermutete Ursache** `src/pages/defence/index.astro:269` benutzt eine Kennung, die
es in der Liste nicht gibt. Entweder `data-slug="selbstverteidigungskurs"` an einen
passenden Eintrag hängen (z. B. „Allgemeine Frage") oder den Link auf
`?thema=frage` ändern.

---

## I-005 · Drei Links im Seiteninhalt zeigen auf die alte Domain

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/wh2-selfness-b2b/` (2 ×), `/vertrag-widerrufen/` (1 ×) |
| Komponente | `src/pages/wh2-selfness-b2b/index.astro:42,48` · `src/pages/vertrag-widerrufen/index.astro:96` |
| Browser | engine-unabhängig (Markup) |
| Bildschirm | beide |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/wh2-selfness-b2b/` öffnen, auf „Home" oder „Sozialkompetenz-Training" drücken.

**Erwartet** Der Besucher bleibt auf dieser Seite (`/` bzw. `/sozialkompetenz/`).
**Tatsächlich** Er verlässt sie zur absoluten Adresse
`https://wachstum-hoch-zwei.de/` bzw. `…/sozialkompetenz/`. Auf
`/vertrag-widerrufen/` führt „Datenschutzerklärung" ebenso mit `target="_blank"`
nach draußen, statt auf das vorhandene `/datenschutz/`.
**Gemessen** `grep -rno '<a [^>]*href="https://wachstum-hoch-zwei\.de[^"]*"' dist`
→ genau diese drei Anker. Alle drei Ziele existieren lokal (HTTP 200).
Die übrigen Vorkommen der Domain sind `canonical`, `og:url` und schema.org und
gehören dort hin — kein Befund.
**Nebenbefund** Im selben Fragment auf `/wh2-selfness-b2b/` steht ein leeres
`<i aria-hidden="true"></i>` (Rest aus der WordPress-Vorlage).

---

## I-006 · Vier Seiten sind von keiner Stelle der Website aus erreichbar

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/allgemeine_geschaeftsbedingungen/`, `/bestellung_bestaetigen__absenden/`, `/vertrag-widerrufen/`, `/wh2-selfness-b2b/` |
| Komponente | `src/layouts/Grundlayout.astro` (Fußzeile), `src/data/sitemap-rang.js` |
| Browser | engine-unabhängig |
| Bildschirm | beide |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. Von `/` aus jeden Weg durch Kopfzeile, Mobilmenü und Fußzeile gehen.
2. Keiner führt zu einer dieser vier Seiten.

**Erwartet** Jede ausgelieferte Seite ist über die Navigation erreichbar, oder sie
wird nicht ausgeliefert.
**Tatsächlich** Null eingehende interne Links. Gleichzeitig stehen alle vier in
`dist/sitemap-0.xml`, tragen ein Selbst-`canonical` und **kein** `noindex` — sie
sind also nur über Suchmaschine oder direkte Adresse zu erreichen.
**Gemessen** Eingehende Links je Route (`grep -rlo 'href="/<route>/"' dist`):
alle 25 verlinkten Routen 30 Seiten; diese vier **0**.
Besonders: `/vertrag-widerrufen/` trägt das gesetzlich vorgeschriebene
Widerrufsformular und ist von nirgends verlinkt.
`/allgemeine_geschaeftsbedingungen/` (19 937 Zeichen, die vollständigen Shop-AGB)
und das verlinkte `/agb/` (4 045 Zeichen, AGB für Dienstleister) sind zwei
verschiedene Dokumente mit fast gleichem Namen; verlinkt ist nur das kürzere.
Dasselbe Muster bei `/widerruf/` (verlinkt, 20 104 Zeichen) und
`/widerruf_fuer_digitale_inhalte/` (0 eingehende Links, 4 313 Zeichen).
**Hinweis** Der fehlende Handler des Widerrufsformulars selbst ist als
`NACHPRUEFUNG.md` B-001 bekannt und wird hier nicht wiederholt. Neu ist, dass die
Seite zusätzlich unerreichbar ist.
**Nachgemessen (zur Vervollständigung, kein neuer Befund)** Das Formular trägt
`method="post"` und **kein** `action`; es postet also auf die eigene statische
Adresse. Mein Testaufbau fing den POST ab, der Rumpf lautete
`withdrawal-form-order-ident=…&withdrawal-form-email=…&…`. Drei verborgene Felder
stammen aus der alten WordPress-Installation: `withdrawal-form-time`
(fester Wert `1796046615`), `german-market-withdrawal-form`, `_wp_http_referer`.
Geprüft in allen drei Engines, beide Breiten.

---

## I-007 · „kopieren" sagt nicht, wenn das Kopieren scheitert

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | alle Seiten mit nackter Mail- oder Telefonangabe (u. a. `/aktuelle-kurse/`, `/coaching/`, `/hrt/`, `/ferienprogramm/`) |
| Komponente | `public/js/interaktiv.js:177–184` |
| Browser | Chromium (nachgestellt mit verweigerter Freigabe) |
| Bildschirm | 390 × 844 und 1440 × 900 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. In Chromium die Freigabe für die Zwischenablage verweigern.
2. Auf `/aktuelle-kurse/` neben der Mailadresse auf „kopieren" drücken.

**Erwartet** Entweder es wird kopiert, oder der Besucher erfährt, dass es nicht
ging.
**Tatsächlich** Der Knopf bleibt auf „kopieren" stehen, es passiert sichtbar
nichts, und in der Konsole landet ein **unbehandelter** Fehler
`Failed to execute 'writeText' on 'Clipboard': Write permission denied.`
**Gemessen** Mit Freigabe: „kopieren" → „kopiert", kein Fehler — in **allen drei**
Engines (Chromium, Firefox, WebKit). Ohne Freigabe in Chromium: Beschriftung
unverändert, 1 `pageerror` je Betätigung, bei 5 schnellen Klicks 5 Fehler.
Auf `/aktuelle-kurse/` summierten sich über den Prüflauf 14 solche Fehler.
**Vermutete Ursache** `public/js/interaktiv.js:179` hängt nur ein `.then()` an
`navigator.clipboard.writeText()`, kein `.catch()`. Dazu kommt
`if (!navigator.clipboard) return;` in Zeile 178: Wo es die Schnittstelle nicht
gibt, wird der Knopf trotzdem erzeugt und tut dann dauerhaft nichts.
**Trefferfläche** 66,2 × 45 px (die 27-px-Schaltfläche wird durch
`.kopieren::after` mit `top/bottom: -9px` auf 45 px gezogen) — in Ordnung.

---

## I-008 · Der Menüknopf ist kein Umschalter, und 350 ms lang greift nichts

| | |
|---|---|
| Priorität | P3 klein |
| Seite | alle 29 Seiten |
| Komponente | `public/js/script.js:64` · `src/styles/komponenten.css:130–140` |
| Browser | Chromium, Firefox, WebKit |
| Bildschirm | 390 × 844 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/` am Handy öffnen, auf den Menüknopf tippen.
2. Sofort (binnen 40 ms) dorthin tippen, wo gleich das Kreuz sein wird.

**Erwartet** Entweder reagiert die Fläche schon, oder der Knopf schließt das Menü
wieder.
**Tatsächlich** In den ersten rund 120 ms liegt der Schließknopf noch außerhalb
des Bildes (`transform: translateX(285px)` bei 40 ms), die Berührung geht ins
Leere. Der Menüknopf selbst kann das Menü nicht schließen: er ist nur auf
`menueOeffnen` verdrahtet, und solange das Menü offen ist, liegt die Kopfzeile
unter `inert` und über ihm das Menü.
**Gemessen** Schließknopf im Bild nach **120 ms** (alle drei Engines, Grenzwert
400 ms eingehalten → als Einzelprüfung BESTANDEN). `aria-expanded` steht
währenddessen auf `true` an einem Knopf, der nicht mehr erreichbar ist und nicht
einklappen kann.
**Was dagegen einwandfrei ist** (jeweils alle drei Engines, 390 × 844): Öffnen per
Touch; Fokus wandert ins Menü; Hintergrund scrollt nicht
(`body.overflow: hidden`, `scrollY` vor/nach = 0/0); das Menü selbst ist scrollbar
(951 px Inhalt in 844 px); 40 × Tab verlässt das Menü kein einziges Mal; Escape
schließt; der Fokus kehrt auf den Menüknopf zurück; die Scrollsperre wird
aufgehoben; 10 Zyklen auf/zu hinterlassen keinen kaputten Zustand; 5 Betätigungen
in 300 ms ebenso nicht; beide Untermenüs öffnen und schließen per Touch; alle 11
Unterlinks sind ≥ 44 px hoch; Drehung ins Querformat bei offenem Menü hält es
bedienbar und ohne waagerechten Überlauf; das Menü lässt sich während einer
laufenden Scrollanimation öffnen und die Animation läuft dann nicht weiter
(1199 → 1200 px); alle 18 Menüziele werden erreicht, das Menü ist danach zu, und
nach Browser-Zurück gibt es keine stehengebliebene Scrollsperre.

---

## I-009 · Messhinweis: `Cache-Control: no-store` des Testservers erzeugt einen Fehler, den die Website nicht hat

| | |
|---|---|
| Priorität | P3 klein (Werkzeug, nicht Website) |
| Seite | alle (nur unter `werkzeuge/mess-server.py`) |
| Komponente | `werkzeuge/mess-server.py:32` · `src/styles/global.css:30` |
| Browser | nur Chromium |
| Bildschirm | beide |
| Status | FEHLGESCHLAGEN (am Messaufbau), BESTANDEN an der Website |

**Schritte zum Nachstellen**
1. Über Port 8097 von `/` auf `/ueber-uns/` klicken.
2. Dasselbe über einen Server ohne `no-store` (hier Port 8211).

**Erwartet** Der Seitenübergang (`@view-transition { navigation: auto }`) läuft
oder wird still übersprungen.
**Tatsächlich** Über Port 8097 wirft Chromium bei **jeder** Navigation einen
unbehandelten Fehler: `Transition was aborted because of invalid state.
ViewTransition opt-in disabled`. Im Navigationslauf summierte sich das auf 35
Fehler.
**Gemessen** Port 8097 (`Cache-Control: no-store`): `pagereveal.viewTransition =
false`, 1 `pageerror` je Navigation. Port 8211 (ohne `no-store`, gleiches
`dist/`): `pagereveal.viewTransition = true`, **0** Fehler. Firefox und WebKit
werfen in keinem Fall etwas (sie können seitenübergreifende Übergänge nicht).
Mit `prefers-reduced-motion: reduce` ebenfalls 0 Fehler.
`dist/_headers` setzt für HTML `public, max-age=300, must-revalidate` — kein
`no-store`. In Produktion tritt der Fehler also nicht auf.
**Folge für die anderen Agenten** Wer gegen Port 8097 misst, sieht diesen Fehler
und darf ihn nicht der Website anlasten. In allen folgenden Zählungen ist genau
diese Meldung herausgefiltert.

---

### I-010 — „Nach oben" in der Fußzeile führt nicht nach oben, sondern weiter nach unten

| | |
|---|---|
| Priorität | **P1 hoch** |
| Seite | alle 30 Seiten (`href="#oben"` steht 30-mal im Build, einmal je Seite) |
| Komponente | `src/layouts/Grundlayout.astro:248` → `src/layouts/Grundlayout.astro:93` |
| Browser | Chromium, Firefox, WebKit — alle drei |
| Bildschirm | jede Breite unter 1120 px (390 und 768 gemessen) |
| Status | offen |

**Schritte zum Nachstellen**
1. `/` am Handy (390 × 844) öffnen.
2. Bis zur Fußzeile scrollen, etwa auf `scrollY = 6000`.
3. In der Fußzeile auf „Nach oben" tippen.

**Erwartet** Die Seite springt an den Anfang, `scrollY` wird 0.

**Tatsächlich** Die Seite springt **weiter nach unten**. Die Adresszeile zeigt
danach `#oben`, aber der Anfang der Seite wird nie erreicht.

**Gemessen** (je `scrollY` vorher → nachher, 390 px, Startseite)

| Engine | Tippen auf „Nach oben" | `location.hash = '#oben'` | `scrollIntoView()` |
|---|---|---|---|
| Chromium | 6000 → **6916** | 6000 → **6000** | 6000 → 5904 |
| Firefox | 6000 → **7109** | 6000 → **6000** | 6000 → **6000** |
| WebKit | 6000 → **6915** | 6000 → **6000** | 6000 → 5904 |

Der Zustand der Kopfzeile dabei, in allen drei Engines gleich:
`position: sticky`, `top: 0px`, `getBoundingClientRect().top = 0`,
`offsetTop = 5904` (also gleich der momentanen Scrollhöhe),
`scroll-padding-top: 96px`.

**Vermutete Ursache — bestätigt** Das Sprungziel ist die Kopfzeile selbst:
`<header class="site-header" id="oben">` steht auf `position: sticky; top: 0`
(`src/styles/komponenten.css:63-64`). Ein klebendes Element ist aus Sicht des
Browsers **immer schon ganz oben im Bild**. Darum hat der Sprung nichts zu tun:
`location.hash` bewegt gar nichts, und `scrollIntoView` zielt auf die aktuelle
Klebeposition, also auf die Stelle, an der man ohnehin steht — bei einem Tippen
auf den Link sogar auf eine Stelle weiter unten, weil der Link vorher in die
Bildmitte gerollt wurde.

**Warum das wiegt** Unter 1120 px ist dieser Link die **einzige** Rückkehr an den
Seitenanfang. Der schwebende Knopf `.nach-oben` steht erst ab 1120 px auf
`display: grid` (`src/styles/komponenten.css:1539`), die Fußzeilenfassung
`.foot-oben` verschwindet ab 1120 px (`:519`). Auf Handy und Tablet, also dort, wo
die Seiten 6000 bis 9000 px lang sind, gibt es damit keinen funktionierenden Weg
zurück nach oben. Auf dem Schreibtisch arbeitet der schwebende Knopf einwandfrei
(44 × 44 px, `scrollY` 0 nach Klick und nach Enter, verdeckt keinen
Fußzeilenlink — in allen drei Engines geprüft).

**Betrifft außerdem** Denselben Grund hatte der Fehlschlag „Ankersprung `#oben`"
aus dem Desktop-Navigationslauf, den ich zuerst für einen Messartefakt gehalten
hatte. Er war keiner.

---

### I-011 — `.nach-oben` trägt die Klasse `sichtbar`, obwohl der Knopf nicht dargestellt wird

| | |
|---|---|
| Priorität | **P3 klein** |
| Seite | alle |
| Komponente | `public/js/interaktiv.js` (Nach-oben-Knopf) |
| Browser | Chromium, Firefox, WebKit |
| Bildschirm | jede Breite unter 1120 px |
| Status | offen |

**Schritte zum Nachstellen** Bei 390 px zwei Bildschirmhöhen weit scrollen, dann
`document.querySelector('.nach-oben').className` lesen.

**Erwartet** Entweder der Knopf wird dargestellt, oder er bekommt die Klasse
nicht.

**Tatsächlich** Er bekommt `sichtbar` gesetzt, während das Stilblatt ihn bei
dieser Breite auf `display: none` hält.

**Gemessen** 390 px: `classList.contains('sichtbar') = true`, zugleich
`display: none`, `getBoundingClientRect() = 0 × 0`, nicht antippbar, nicht
fokussierbar. 1440 px: `display: grid`, 44 × 44, alles in Ordnung.

**Auswirkung** Für den Benutzer keine: ein Element mit `display: none` wird weder
dargestellt noch vorgelesen noch angesprungen. Es bleibt aber eine Mechanik, die
Zustand für ein Element führt, das es bei dieser Breite nicht gibt — und es hat
mich beim Messen zweimal auf eine falsche Fährte geführt. Sauberer wäre, die
Sichtbarkeitslogik an dieselbe Breitenschwelle zu binden wie das Stilblatt.

---

### I-012 — Cookie-Tabelle: englische Beschriftungen und Namen der alten WordPress-Installation

| | |
|---|---|
| Priorität | **P3 klein** |
| Seite | `/cookie-richtlinie-eu/` |
| Komponente | Cookie-Tabelle, die sechs Haken in den `<summary>`-Zeilen |
| Browser | Chromium, Firefox, WebKit (Markup, also überall gleich) |
| Bildschirm | 390 und 1440 |
| Status | offen |

**Schritte zum Nachstellen** `/cookie-richtlinie-eu/` öffnen und die Beschriftung
der Haken lesen.

**Erwartet** Deutsche Beschriftungen auf einer deutschen Rechtsseite.

**Tatsächlich** Alle sechs heißen `Consent to service …`, und die genannten
Dienste sind die der alten Installation: `wordpress`, `woocommerce`,
`automattic`, `elementor`, `sourcebuster`, `sonstiges`.

**Gemessen** Sechs `input[type=checkbox]`, alle mit `disabled: true`,
`checked: false`, ohne `name`, je innerhalb eines `<summary>`. Beschriftungen
wörtlich: „Consent to service wordpress", „Consent to service woocommerce",
„Consent to service automattic", „Consent to service elementor", „Consent to
service sourcebuster", „Consent to service sonstiges".

**Nicht** der Befund: dass die Haken nicht schalten. Sie sind `disabled`, also
bewusst gesperrt und reine Anzeige — das ist in Ordnung und erklärt die 18
Fehlschläge „Auswahlfeld schaltet um" aus dem Elementlauf (6 Haken × 3 Engines).
Die bewusst kleinere Trefferfläche der Tabelle ist eine geschützte Entscheidung
und wird hier nicht angefasst.

**Vermutete Ursache** Die Tabelle stammt unverändert aus dem Export der alten
WordPress-Seite. Dass `elementor` und `wordpress` auf der neuen, mit Astro
gebauten Seite als „Dienst" geführt werden, stimmt sachlich nicht mehr.

**Hinweis zur Zuständigkeit** Inhalt und Rechtstext gehören nicht in meinen
Prüfumfang; ich melde es, weil es Beschriftungen von Bedienelementen sind und
weil es in `OFFEN.md` und `pruefung/r19/RESTPUNKTE.md` nicht steht.

---

## Noch offen in dieser Prüfung

Diese Punkte sind angefangen, aber zum Zeitpunkt dieses Zwischenstands noch nicht
belastbar belegt. Sie stehen hier als Merkposten, **nicht** als Befund:

- Trefferflächen aller 2 400 antippbaren Elemente mit Berücksichtigung der
  unsichtbaren Vergrößerung durch `::before`/`::after` — Messung läuft.
- ~~Fokusrahmen der Datums- und Uhrzeitfelder auf `/raeume/`~~ — **geklärt, kein
  Befund.** Beim Fokussieren wechselt `outline` auf `solid 2px rgb(168, 68, 19)`;
  geprüft für `#raum-termin`, `#raum-zeit`, `#raum-bis`, `#raum-gruppe`,
  `#raum-name` in allen drei Engines, beide Breiten. Der frühere Fehlschlag war
  ein Messfehler meinerseits (Stil vor dem Fokussieren gelesen).
- ~~Einwilligungshaken auf `/raeume/` und `/ferienprogramm/`~~ — **geklärt, kein
  Befund.** Setzen per Maus/Touch und per Leertaste funktioniert in allen drei
  Engines; der Haken misst zwar nur 20 × 20 px, das zugehörige `<label>` ist aber
  44 px hoch am Schreibtisch und 65 px am Handy und schaltet mit.
- SVG ohne Textalternative auf `/ferienprogramm/` (`ferienprogramm-124`).
- Vollständiger Element-für-Element-Durchlauf aller 29 Seiten in allen drei
  Engines bei 390 px und 1440 px.

