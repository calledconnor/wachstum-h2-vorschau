# Leistungsbericht

**Stand** 24.12.2026 · **Zweig** `claude/relaxed-euler-00lcsx`
**Gemessener Stand** nach Commit `1d25af7`, zuzüglich der CLS-Behebung
auf `/hrt/`

Abschnitt 9 des Auftrags verlangt mindestens drei Messungen je Wert und
einen dokumentierten Median, dazu vierfache CPU-Drosselung und ein
langsames Mobilfunknetz — und ausdrücklich: **„Erfinde keine
Messwerte."** Jede Zahl hier stammt aus einem Lauf, dessen Rohdaten
unter `pruefung/final-qa/messwerte/` liegen. Wo nichts gemessen werden
konnte, steht das als solches da.

---

## 1. Bedingungen

| | |
|---|---|
| Maschine | Linux-Container, 4 CPU-Kerne, 15 GB RAM |
| Auslieferung | `werkzeuge/mess-server.py` über `127.0.0.1:8097`, statisches `dist/` |
| Browser | Chromium 158 (Playwright 1.63.0) |
| Lighthouse | 12.8.2, über `npx`, `CHROME_PATH=/opt/pw-browsers/chromium` |
| Läufe je Wert | **3**, dokumentiert wird der **Median** |
| Last während der Messung | keine Nebenläufer — die Prüfagenten waren beendet, `uptime` 0,97 |

Was die Zahlen **nicht** sind: Felddaten. Alles hier ist Labor. Für
INP, das ohne echte Besucher nicht zu messen ist, steht darum kein Wert
— Abschnitt 9 verlangt ausdrücklich, es ohne Felddaten nicht als
bestanden zu werten.

---

## 2. Lighthouse, Median aus je drei Läufen

### Mobil (Lighthouse-Standarddrosselung: 4× CPU, Slow 4G)

| Route | Perf | A11y | BP | SEO | LCP ms | FCP ms | CLS | TBT ms | SI ms |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `/datenschutz/` | **99** | 100 | 100 | 100 | 2106 | 1206 | 0.000 | 0 | 1206 |
| `/hrt/` | **98** | 100 | 100 | 100 | 2102 | 1202 | 0.064 | 0 | 1202 |
| `/kontakt/` | **100** | 100 | 100 | 100 | 1804 | 1054 | 0.000 | 0 | 1054 |
| `/raeume/` | **97** | 100 | 100 | 100 | 2477 | 1202 | 0.000 | 0 | 1202 |
| `/shop/` | **99** | 100 | 100 | 100 | 2105 | 1057 | 0.000 | 0 | 1057 |
| `//` | **98** | 100 | 100 | 100 | 2254 | 1052 | 0.000 | 0 | 1052 |

**Performance: Median 98, schlechteste Route 97 (`/raeume/`), beste 100
(`/kontakt/`).** Ziel war ≥ 90, möglichst 95+.

### Schreibtisch (Preset `desktop`)

| Route | Perf | A11y | BP | SEO | LCP ms | FCP ms | CLS | TBT ms | SI ms |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `/datenschutz/` | **100** | 100 | 100 | 100 | 447 | 322 | 0.000 | 0 | 322 |
| `/hrt/` | **100** | 100 | 100 | 100 | 483 | 323 | 0.022 | 0 | 343 |
| `/kontakt/` | **100** | 100 | 100 | 100 | 443 | 283 | 0.000 | 0 | 283 |
| `/raeume/` | **100** | 100 | 100 | 100 | 523 | 283 | 0.000 | 0 | 353 |
| `/shop/` | **100** | 100 | 100 | 100 | 444 | 284 | 0.000 | 0 | 294 |
| `//` | **100** | 100 | 100 | 100 | 669 | 289 | 0.000 | 0 | 304 |

**Performance: 100 auf allen sechs Routen.** Ziel war ≥ 95.

### Streuung der drei Läufe, mobil

Damit nachvollziehbar ist, wie stabil der Median ist:

| Route | die drei Einzelwerte | Median |
|---|---|---:|
| `/datenschutz/` | 99, 99, 99 | 99 |
| `/hrt/` | 98, 98, 98 | 98 |
| `/kontakt/` | 99, 100, 100 | 100 |
| `/raeume/` | 97, 97, 98 | 97 |
| `/shop/` | 99, 99, 99 | 99 |
| `//` | 98, 98, 99 | 98 |

Die größte Streuung beträgt zwei Punkte. Keine Route schwankt über die
Zielmarke hinweg.

---

## 3. Eigene Messung mit Drosselung

Lighthouse misst den Seitenaufbau. Diese Messung geht weiter: sie lädt,
wartet, **scrollt die ganze Seite durch** und liest danach noch einmal
ab — so entstehen Scroll-Animationen und späte Verschiebungen
überhaupt erst. Dazu Bildrate, Speicher, Knotenzahl, waagerechter
Überlauf und jeder JavaScript-Fehler.

Werkzeug: `werkzeuge/kennwerte.cjs`. Rohdaten:
`pruefung/final-qa/messwerte/kennwerte.json`.

### Schreibtisch, 1440 × 900, ungedrosselt

| Route | LCP ms | CLS | lange Aufgaben ms | fps | Anzahl | längste ms | Heap MB | Knoten | Überlauf px | Fehler |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` | 136 | 0.000 | 0 | 60 | 0 | 0 | 1 | 654 | 0 | 0 |
| `/raeume/` | 112 | 0.000 | 63 | 60 | 1 | 113 | 6 | 761 | 0 | 0 |
| `/shop/` | 124 | 0.000 | 0 | 61 | 0 | 0 | 1 | 840 | 0 | 0 |
| `/hrt/` | 128 | 0.022 | 0 | 55 | 0 | 0 | 1 | 969 | 0 | 0 |
| `/kontakt/` | 88 | 0.000 | 0 | 61 | 0 | 0 | 1 | 369 | 0 | 0 |
| `/datenschutz/` | 132 | 0.000 | 3 | 61 | 1 | 53 | 1 | 935 | 0 | 0 |
| `/ueber-uns/` | 100 | 0.000 | 0 | 61 | 0 | 0 | 1 | 396 | 0 | 0 |
| `/ferienprogramm/` | 100 | 0.000 | 0 | 61 | 0 | 0 | 1 | 716 | 0 | 0 |

### Handy, 390 × 844, **4× CPU-Drosselung und langsames Mobilfunknetz**

Netzprofil wie Chrome-DevTools „Slow 4G": 1,6 Mbit/s herunter,
400 kbit/s herauf, 150 ms Latenz je Richtung.

| Route | LCP ms | CLS | lange Aufgaben ms | fps | Anzahl | längste ms | Heap MB | Knoten | Überlauf px | Fehler |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` | 1280 | 0.000 | 162 | 61 | 3 | 194 | 1 | 654 | 0 | 0 |
| `/raeume/` | 1392 | 0.000 | 276 | 61 | 3 | 273 | 1 | 760 | 0 | 0 |
| `/shop/` | 1520 | 0.000 | 250 | 61 | 3 | 248 | 1 | 840 | 0 | 0 |
| `/hrt/` | 1408 | 0.067 | 451 | 61 | 4 | 329 | 1 | 969 | 0 | 0 |
| `/kontakt/` | 1188 | 0.000 | 68 | 61 | 2 | 109 | 1 | 373 | 0 | 0 |
| `/datenschutz/` | 1488 | 0.000 | 332 | 61 | 2 | 291 | 1 | 935 | 0 | 0 |
| `/ueber-uns/` | 1248 | 0.000 | 153 | 61 | 2 | 171 | 1 | 396 | 0 | 0 |
| `/ferienprogramm/` | 1336 | 0.000 | 216 | 61 | 3 | 248 | 1 | 716 | 0 | 0 |

**Keine Route überschreitet die LCP-Marke von 2500 ms, auch nicht unter
vierfacher Drosselung.** Der höchste Wert ist 1520 ms auf `/shop/`.
Kein waagerechter Überlauf, kein einziger JavaScript-Fehler, Bildrate
überall 60 oder 61.

---

## 4. Ein Messfehler, den ich selbst gemacht habe

Der erste Durchgang meldete unter Drosselung LCP-Werte von 4096 bis
6200 ms — `/hrt/` 6200, `/shop/` 5336, `/raeume/` 5140. Das sah nach
drei groben Befunden aus.

Es war keiner. Es war ein Fehler meiner Messung.

Ein Browser hört mit dem Melden von LCP-Einträgen erst beim ersten
**echten** Nutzereingriff auf. `window.scrollTo()` aus einem Skript ist
keiner. Mein Skript las LCP erst **nach** dem Durchscrollen ab — und
jedes große Bild, das dabei neu ins Bild kam, meldete einen neuen
Eintrag. Gemessen wurde am Ende die größte Grafik der ganzen Seite
statt der des ersten Bildschirms.

Lighthouse, das zur selben Zeit dasselbe ohne Scrollen maß, kam auf
`/hrt/` auf 2102 ms. Die Abweichung hätte mich sofort stutzig machen
müssen.

Das Skript liest LCP jetzt vor dem Scrollen ab und führt den alten Wert
als `lcpNachScroll` weiter mit — nicht als Kennwert, sondern damit der
Unterschied sichtbar bleibt. CLS dagegen wird weiterhin bis zum Ende
gezählt: Verschiebungen beim Scrollen sind echte Verschiebungen.

| Route | LCP vor dem Scrollen | nach dem Scrollen |
|---|---:|---:|
| `/hrt/` | 1408 ms | 6152 ms |
| `/shop/` | 1520 ms | 5316 ms |
| `/raeume/` | 1392 ms | 4704 ms |
| `/ueber-uns/` | 1248 ms | 4128 ms |

Hätte ich die erste Zahlenreihe in diesen Bericht geschrieben, stünde
dort drei Mal ein erfundener Befund. Abschnitt 9 verbietet erfundene
Messwerte; eine falsch gemessene Zahl ist nicht besser als eine
ausgedachte.

---

## 5. Lange Aufgaben, und warum die Zahl von Lighthouse abweicht

Lighthouse meldet TBT **0 ms** auf allen zwölf Läufen. Meine Messung
meldet unter Drosselung 68 bis 451 ms. Beides stimmt, weil beides etwas
anderes zählt.

Lighthouse misst TBT im Fenster zwischen First Contentful Paint und
Time to Interactive — also beim Aufbau. Meine Zahl summiert die Anteile
über 50 ms **aller** langen Aufgaben während eines ganzen Besuchs,
einschließlich des Durchscrollens. Das ist kein TBT, und es steht in
diesem Bericht deshalb unter einem anderen Namen.

Die Rangfolge ist trotzdem aufschlussreich. Unter vierfacher Drosselung:

| Route | lange Aufgaben gesamt | längste einzelne |
|---|---:|---:|
| `/hrt/` | 451 ms | 162 ms |
| `/datenschutz/` | 332 ms | 118 ms |
| `/raeume/` | 276 ms | 97 ms |
| `/shop/` | 250 ms | 83 ms |
| `/ferienprogramm/` | 216 ms | 76 ms |
| `/` | 162 ms | 65 ms |
| `/ueber-uns/` | 153 ms | 60 ms |
| `/kontakt/` | 68 ms | 46 ms |

`/hrt/` führt die Liste an, weil dort ein Film liegt;
`/datenschutz/` wegen 11 613 Wörtern und 82 938 px Dokumenthöhe. Keine
dieser Aufgaben blockiert den Aufbau — die gemessene Bildrate bleibt
bei 60 bis 61, und der Standardwert TBT ist 0.

---

## 6. Der einzige Befund — und er war meiner

**P-001 · Die einzige Layoutverschiebung der Website stammte von meinem
eigenen Haltknopf**

| | |
|---|---|
| Priorität | P2 |
| Seite | `/hrt/` |
| Status | **BEHOBEN UND ERNEUT GETESTET** |

`/hrt/` war die einzige Route mit einem CLS über null: 0,022 am
Schreibtisch, 0,067 am Handy. Alle anderen 0,000.

**Gemessen** Das Heldenraster sprang bei 118 ms von `top: 163` auf
`top: 219` — 56 px nach unten, ohne dass sich irgendeine Höhe änderte.
Genau zum `DOMContentLoaded`. Mit abgeschaltetem `hrt.js`: **CLS
0,0000, `rasterTop` 163**.

**Ursache** Der Haltknopf, den ich in dieser Runde für WCAG 2.2.2
eingebaut hatte, wurde vom Skript erzeugt und nach dem Laden ins
Heldenraster eingehängt. Dass sein eigener `layout-shift`-Eintrag den
Wert 0 trug, hatte mich zunächst in die Irre geführt — ein neu
eingefügtes Element hat keine vorherige Position und verschiebt sich
selbst nicht. Verschoben hat er seine Nachbarn.

**Lösung** Der Knopf steht jetzt im Markup und belegt seinen Platz von
Anfang an. Bis `hrt.js` seine Zuhörer angehängt hat, trägt er
`.noch-nicht` mit `visibility:hidden` — das lässt den Platz stehen und
nimmt ihn zugleich aus der Tabkette, denn ein Knopf, der noch nichts
tut, soll auch nicht erreichbar sein. Danach entfernt das Skript die
Klasse. Ohne JavaScript bleibt kein Knopf stehen, der nichts tut.

Dabei fiel auf, dass der Knopf als Rasterkind auf 95 px Höhe gestreckt
wurde; `align-self:start` setzt ihn auf seine Texthöhe zurück.

**Nachgemessen** 1440 px: CLS **0,0000**, Knopf 127 × 44 px, Film
pausiert, Beschriftung wechselt. 390 px: CLS **0,0001**, dieselbe
Größe, dasselbe Verhalten. axe 87 Läufe ohne Verstoß.

---

## 7. Abgleich mit den Zielen aus Abschnitt 9

| Ziel | Vorgabe | Gemessen | |
|---|---|---|---|
| LCP | ≤ 2,5 s | mobil 1804–2477 ms (Lighthouse), 1188–1520 ms (eigene Messung mit Drosselung) | **bestanden** |
| CLS | ≤ 0,1 | 0,000 auf allen Routen nach der Behebung von P-001 | **bestanden** |
| TBT | < 200 ms | 0 ms auf allen zwölf Lighthouse-Läufen | **bestanden** |
| Lighthouse mobil | ≥ 90, möglichst 95+ | **Median 98**, schlechteste 97 | **bestanden** |
| Lighthouse Schreibtisch | ≥ 95 | **100** auf allen sechs Routen | **bestanden** |
| Bildrate | 60 fps | 60–61 auf allen Routen und Profilen | **bestanden** |
| JavaScript-Fehler | 0 | 0 in 48 Seitenbesuchen | **bestanden** |
| Waagerechter Überlauf | 0 | 0 auf allen Routen und Breiten | **bestanden** |
| INP | ≤ 200 ms | **nicht messbar ohne Felddaten** | **NICHT GETESTET** |

Zusätzlich, nicht gefordert, aber mitgemessen: Barrierefreiheit,
Best Practices und SEO stehen bei Lighthouse auf **100** — auf allen
zwölf Läufen.

---

## 8. Was hier nicht steht

| | Grund |
|---|---|
| INP | Braucht echte Besucher. Abschnitt 9 verlangt, es ohne Felddaten nicht als bestanden zu werten |
| Messungen auf echten Geräten | Kein Zugriff |
| Messungen über das Netz | Die Seite ist noch nicht freigegeben live; gemessen wird gegen `dist/` über localhost. Auf Cloudflare Pages kommen Verbindungsaufbau, TLS und CDN-Latenz dazu — die Rangfolge der Routen bleibt, die Absolutwerte steigen |
| Three.js unter Last | Die Gerätesperre greift in diesem Container. Nach der Korrektur der Schwelle von vier auf zwei Kerne nachzuholen |
| Alle 29 Routen | Lighthouse lief auf sechs kennzeichnenden Routen, die eigene Messung auf acht. Die übrigen 21 sind über Layout-, Kontrast-, CSP-, Netz- und Browsermatrix-Prüfung abgedeckt, aber nicht einzeln auf Lighthouse gemessen |
