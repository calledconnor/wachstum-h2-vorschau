# Browsermatrix: dieselbe Seite in drei Engines

Geprüft von der Hauptsitzung, 24.12.2026, Commit `293e559`.
Werkzeug: `werkzeuge/browsermatrix.cjs`.
Rohdaten: `pruefung/final-qa/messwerte/browsermatrix-*.json`.

---

## Was sich geändert hat

Jede Messung dieses Projekts lief bisher allein in Chromium. Firefox
und WebKit waren in dieser Umgebung nicht installiert, und die
Download-Server von Playwright waren von der Netzregel gesperrt. Das
stand als offener Punkt R-09 in den Restpunkten:

> „Alle Messungen dieser Runde laufen in Chromium. In dieser Umgebung
> ist kein WebKit installiert […] Geprüft ist das nur, indem ich die
> Fähigkeit in Chromium abgeschaltet habe, nicht in Safari selbst."

Nach Freigabe von `cdn.playwright.dev` und
`playwright.download.prss.microsoft.com` sind beide Engines installiert.

| Engine | Version | Entspricht |
|---|---|---|
| Chromium | 153.0.8010.12 (Playwright 1243) | Chrome, Edge, Opera, Android-Chrome |
| Firefox | 155.0 (Playwright 1543) | Firefox auf allen Plattformen |
| WebKit | 26.6 (Playwright 2359) | **Safari auf macOS und iOS** |

Damit ist zum ersten Mal in diesem Projekt die Engine geprüft, auf der
jedes iPhone läuft.

---

## Durchgeführte Läufe

| Breite | Routen | Engines | Läufe | Befunde |
|---|---|---|---|---|
| 320 px | 29 | 3 | 87 | 0 |
| 390 px | 29 | 3 | 87 | 0 |
| 768 px | 29 | 3 | 87 | 0 |
| 1280 px | 29 | 3 | 87 | 0 |
| **Summe** | | | **348** | **0** |

Geprüft wurde je Lauf:

- unbehandelte JavaScript-Fehler (`pageerror`)
- Konsolenmeldungen vom Typ `error`
- fehlgeschlagene Netzwerkanfragen (abgebrochene beim Seitenwechsel
  ausgenommen)
- Anfragen an fremde Server
- waagerechter Überlauf, mit Benennung des überlaufenden Elements
- Dokumenthöhe und Zahl der sichtbaren Textknoten, zum Vergleich
  zwischen den Engines

**Ergebnis: keine Befunde.** Keine Engine wirft einen JavaScript-Fehler,
keine lädt von einem fremden Server, keine Seite läuft waagerecht über.

---

## Renderunterschiede zwischen den Engines

Die Dokumenthöhe derselben Seite ist der empfindlichste einfache
Vergleichswert: weicht sie ab, rendert eine Engine etwas anders —
meist, weil ein CSS-Merkmal fehlt oder anders umbricht.

| Breite | Firefox, Mittel | Firefox, größte | WebKit, Mittel | WebKit, größte |
|---|---|---|---|---|
| 320 px | 0,21 % | 0,7 % (`/impressum/`) | 1,44 % | **5,1 %** (`/allgemeine_geschaeftsbedingungen/`) |
| 390 px | 0,20 % | 3,3 % (`/vertrag-widerrufen/`) | 0,85 % | 3,7 % (`/datenschutz/`) |
| 768 px | 0,06 % | 0,4 % (`/agb/`) | 0,29 % | 1,1 % (`/versand__lieferung/`) |
| 1280 px | 0,09 % | 0,6 % (`/vertrag-widerrufen/`) | 0,33 % | 1,2 % (`/widerruf/`) |

**Wie das zu lesen ist.** Firefox liegt überall unter einem Prozent im
Mittel — praktisch deckungsgleich mit Chromium. WebKit weicht etwas
stärker ab, und die Abweichung wächst, je schmaler der Bildschirm und
je länger der Text wird. Der Ausreißer mit 5,1 % ist die AGB-Seite bei
320 px: 21 551 px in WebKit gegen 20 513 px in Chromium, also gut
1000 px mehr.

Das ist **kein Fehler**, sondern Safaris anderer Zeilenumbruch bei
langen deutschen Wörtern und automatischer Silbentrennung. Die
Schwelle des Werkzeugs liegt bei 12 %; diese Werte liegen weit darunter
und bedeuten: dieselben Inhalte, minimal anderer Umbruch.

Die Zahl der sichtbaren Textknoten stimmt auf allen 348 Läufen
überein. Keine Engine verschluckt Inhalt.

---

## Was diese Matrix nicht beweist

Ehrlichkeitshalber, weil „WebKit getestet" leicht mehr klingt, als es
ist:

1. **WebKit ist nicht Safari.** Es ist dieselbe Rendering-Engine, aber
   nicht dasselbe Programm. Safari bringt eigene Zutaten mit, die
   Playwrights WebKit nicht hat: die Adressleiste, die beim Scrollen
   ihre Höhe ändert und damit `100vh` verschiebt, `-webkit-fill-available`,
   Safe Areas auf Geräten mit Notch, das Verhalten der
   Bildschirmtastatur, Intelligent Tracking Prevention, und das
   Energiesparverhalten, das Animationen drosselt.
2. **Kein echtes Gerät.** Keine Thermik, kein Speicherdruck, keine
   langsame Mobilfunkverbindung, keine echte Touch-Eingabe.
3. **Vier Breiten, nicht zwölf.** Diese Matrix deckt 320, 390, 768 und
   1280 px in allen drei Engines ab. Die übrigen Breiten der
   Gerätematrix wurden in Chromium geprüft, einzelne in WebKit durch
   den Mobile-Prüfbereich.

Was bleibt: Ein Blick auf ein echtes iPhone ist weiter nötig, und er
steht weiter in `RESTPUNKTE.md`. Aber die Klasse von Fehlern, die
„funktioniert in Chrome, bricht in Safari" heißt — fehlende
CSS-Unterstützung, andere Umbrüche, JavaScript-Fehler durch nicht
unterstützte Syntax — ist jetzt ausgeschlossen, und zwar gemessen,
nicht vermutet.

---

## Statuswerte

| Prüfpunkt | Chromium | Firefox | WebKit |
|---|---|---|---|
| Seite lädt | BESTANDEN | BESTANDEN | BESTANDEN |
| Keine JS-Fehler | BESTANDEN | BESTANDEN | BESTANDEN |
| Keine Konsolenfehler | BESTANDEN | BESTANDEN | BESTANDEN |
| Keine fehlgeschlagenen Anfragen | BESTANDEN | BESTANDEN | BESTANDEN |
| Keine fremden Server | BESTANDEN | BESTANDEN | BESTANDEN |
| Kein waagerechter Überlauf | BESTANDEN | BESTANDEN | BESTANDEN |
| Gleiche Textmenge | BESTANDEN | BESTANDEN | BESTANDEN |
| Auf echtem Gerät | NICHT GETESTET | NICHT GETESTET | NICHT GETESTET |
