# Regressionstests

**Stand** 24.12.2026 · **Zweig** `claude/relaxed-euler-00lcsx`

Abschnitt 21 des Auftrags verlangt, die vorhandene Testsuite zu
erweitern statt daneben eine neue zu bauen, und sie in die GitHub-CI zu
integrieren. Genau das ist geschehen.

---

## 1. Was es vorher gab

`werkzeuge/pruefen.sh` — ein Schnelllauf mit fünf Schritten nach jedem
Arbeitspaket: html-validate, interne Links, Text-Wächter,
Faktenprüfung, eingefrorene Zeitleisten. Daneben lagen vierzehn weitere
Prüfwerkzeuge in `werkzeuge/`, die einzeln von Hand aufgerufen werden
mussten — und die deshalb gelegentlich vergessen wurden.

Eine CI gab es nicht. Niemand außer der Person am Rechner hat je
geprüft.

---

## 2. Was dazugekommen ist

### `werkzeuge/abnahme.sh` — der lange Durchgang

Der Schnelllauf bleibt, was er war. Daneben steht jetzt der
Abnahmelauf, der **alle** Prüfwerkzeuge nacheinander aufruft, am Ende
sagt, welcher Schritt gescheitert ist, und eine einzige Zahl
zurückgibt.

```bash
npm run abnahme            # alles, einschließlich der drei Engines
npm run abnahme:schnell    # ohne Browsermatrix, wenige Minuten
```

Er baut selbst, startet den Messserver, wenn keiner läuft, und beendet
am Ende nur den, den er selbst gestartet hat.

| # | Schritt | Was es prüft |
|---:|---|---|
| 0 | bauen | 30 Seiten müssen fehlerfrei entstehen |
| 1 | html-validate | gültiges HTML auf allen Seiten |
| 2 | interne Links | kein Verweis ins Leere |
| 3 | Text-Wächter | verbotene Zeichen, Textbaustein-Reste |
| 4 | Faktenprüfung | jede Zahl gegen `src/data/*.json` |
| 5 | Zeitleisten | keine Animation, die Inhalt dauerhaft versteckt |
| 6 | axe-core | WCAG 2.2 A + AA, 87 Läufe |
| 7 | Layout | 29 Seiten × 6 Breiten, waagerechter Überlauf |
| 8 | Kontrast | gegen die echten Bildpunkte, nicht gegen den Verlauf |
| 9 | Schriftgrößen | nichts unter 16 px im Fließtext |
| 10 | CSP | kein Inline-`style`, kein `<style>`-Element |
| 11 | fremde Server | kein Request nach draußen |
| 12 | Bewegung | Ruhezustand bei `prefers-reduced-motion` |
| 13 | Bedienung | Trefferflächen, Tastaturwege |
| 14 | Suchmaschinen | Titel, Beschreibungen, Sitemap |
| 15 | Browsermatrix | Chromium, Firefox, WebKit bei 390 und 1280 px |

### `.github/workflows/abnahme.yml` — die CI

Zwei Arbeiten, damit ein schneller Fehler nicht erst nach zwanzig
Minuten auffällt:

- **`pruefung`** — baut, prüft Astro-Typen, holt Chromium, lässt
  `abnahme.sh --schnell` laufen. Wenige Minuten. Hebt `dist/` auf.
- **`browser`** — läuft nur, wenn die erste Arbeit bestanden hat. Holt
  alle drei Engines und fährt die Browsermatrix bei 390 und 1280 px.

Läuft bei jedem Push auf jeden Zweig, bei jedem Pull Request und auf
Knopfdruck. `concurrency` bricht einen laufenden Durchgang ab, wenn ein
neuer Commit nachkommt.

Keine Zugangsdaten, keine Geheimnisse, kein Netzzugang nach draußen
außer zur npm-Registry. Kein Schritt sendet ein Formular ab.

### `werkzeuge/browsermatrix.cjs` — neu in dieser Runde

Je Route und Engine: `pageerror`, Konsolenfehler, fehlgeschlagene
Requests, fremde Hosts, waagerechter Überlauf, Dokumenthöhe, Anzahl
sichtbarer Textknoten. 348 Läufe im ersten Durchgang, 0 Befunde.

### `werkzeuge/inventar-interaktion.cjs` — neu in dieser Runde

Erzeugt `INTERAKTIONS-INVENTAR.json`: 29 Routen, 3063 interaktive
Elemente, jedes mit eindeutiger Test-ID. Grundlage für Abschnitt 4 des
Auftrags und für jede spätere Abdeckungsrechnung.

### `werkzeuge/lighthouse-lauf.sh` — neu in dieser Runde

Drei Läufe je Route und Formfaktor, damit ein Median gebildet werden
kann statt einer Einzelmessung. Schreibt rohe JSON-Berichte nach
`pruefung/final-qa/messwerte/lighthouse/`. Übersprungene Läufe werden
nicht nachgereicht, sondern als fehlgeschlagen vermerkt.

---

## 3. Was die Regression tatsächlich verhindert hat

Nicht hypothetisch — diese Fehler sind in dieser Runde durch die
Nachmessung aufgefallen, nachdem ich sie selbst eingebaut hatte:

| Mein Fehler | Was ihn gefunden hat |
|---|---|
| Der Filmknopf auf `/hrt/` saß im `aria-hidden`-Behälter und erzeugte einen neuen axe-Verstoß (`aria-hidden-focus`, serious) | Schritt 6, axe |
| `novalidate` am Widerrufsformular ließ den Browser nativ absenden; die Seite lud neu, alle Eingaben weg | eigene Nachmessung des Formulars |
| `formular.js` war auf `/vertrag-widerrufen/` gar nicht eingebunden | dieselbe Nachmessung |
| Die Pausenregel für die Fotoschleife stand in der falschen Kaskadenschicht und bewirkte nichts | eigene Nachmessung von `animationPlayState` |
| Der Sprunganker `#oben` als `<span>` ohne Ausdehnung — WebKit sprang nicht | Nachmessung in allen drei Engines |
| Die Sperre `hardwareConcurrency <= 4` schaltete die 3-D-Szene für normale Notebooks ab | Netzwerkmitschnitt des Animations-Agenten |
| Tippfehler `ResizeExchange` statt `ResizeObserver` | Build |
| `THREE.Mesh` statt `THREE_NS.Mesh` im Aufräumcode | `tsc` |

Sechs dieser acht hätte ein Build allein nicht gefunden. Abschnitt 24
des Auftrags sagt dazu: keine Freigabe allein aufgrund eines
erfolgreichen Builds.

---

## 4. Was die Suite nicht leistet

| Lücke | Warum |
|---|---|
| Echte Geräte | Kein Zugriff. Alles läuft in Playwright-Engines |
| Externe Ziele und Shop | Netzzugang gesperrt; der Auftrag verbietet Warenkorb- und Checkout-Anfragen |
| Echte Formularabsendungen | Abschnitt 15 verbietet sie ohne ausdrückliche Freigabe |
| INP | Braucht Felddaten echter Besucher |
| Visuelle Regression (Pixelvergleich) | Noch nicht gebaut. Die Aufnahmen entstehen, aber es gibt keinen automatischen Vorher-Nachher-Vergleich |
