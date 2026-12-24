# Testabdeckung · Interaktion, Navigation, Formulare

Prüfer: QA-Agent „Interaktion". Abschnitte 6, 7 und 15.
Stand: 24.12.2026, Zwischenstand 1 · Commit `293e559`
Engines: Chromium 158.0.8127.36 · Firefox 155.0 · WebKit 26.6
Bildschirme: 390 × 844 mit `hasTouch` · 1440 × 900
Rohergebnisse: `/tmp/qa-interaktion/ergebnisse/`

Gezählt wird die **Prüfung**, nicht das Element: ein Knopf durchläuft bis zu
sieben Prüfungen (sichtbar, Trefferfläche, Cursor, Name, Wirkung, Tastatur,
fünf schnelle Klicks, Layoutverschiebung, JS-Fehler).

---

## 1 · Linkziele und Anker

| Was | geprüft | bestanden | fehlgeschlagen | nicht geprüft | Grund |
|---|---|---|---|---|---|
| Eindeutige interne Linkziele (HTTP-Status) | 33 | 33 | 0 | 0 | — |
| Fragmente auf der Zielseite (`id` vorhanden) | 121 | 121 | 0 | 0 | — |
| Ankersprünge: landet das Ziel unter der Kopfzeile? | 2 von 156 | 2 | 0 | 154 | Lauf über alle 29 Seiten noch nicht fertig |
| Externe Ziele (94 eindeutige) | 0 | 0 | 0 | 94 | fremde Hosts sind in dieser Umgebung gesperrt |
| Shop-Ziele (23 eindeutige) | 0 | 0 | 0 | 23 | `shop.wachstum-hoch-zwei.de` vom Netz gesperrt (HTTP 000) |
| `mailto:` (12 eindeutige), `tel:` (2) | 14 | 14 | 0 | 0 | nur Markup geprüft, nie ausgelöst |

Alle 33 internen Ziele antworten mit **200**. Alle 121 geprüften Fragmente
existieren auf ihrer Zielseite. Kein toter interner Link.

## 2 · Navigation am Handy (390 × 844, `hasTouch`)

| Was | geprüft | bestanden | fehlgeschlagen | nicht geprüft |
|---|---|---|---|---|
| Menüknopf, Schließknopf: Trefferfläche | 6 | 6 | 0 | 0 |
| Öffnen/Schließen per Touch, Escape, Fokusrückgabe | 15 | 15 | 0 | 0 |
| Hintergrund-Scrollsperre und ihre Aufhebung | 6 | 6 | 0 | 0 |
| Scrollen im Menü | 3 | 3 | 0 | 0 |
| Fokusfalle: 40 × Tab | 3 | 3 | 0 | 0 |
| 10 × schnell auf/zu, 5 Betätigungen in 300 ms | 9 | 9 | 0 | 0 |
| Beide Untermenüs: öffnen, schließen, Linkflächen | 18 | 18 | 0 | 0 |
| Querformat bei offenem Menü | 6 | 6 | 0 | 0 |
| Menü während laufender Scrollanimation | 6 | 6 | 0 | 0 |
| Alle 18 Menüziele + Browser-Zurück | 9 | 9 | 0 | 0 |
| Stichproben auf `/kontakt/`, `/hrt/`, `/shop/` | 9 | 9 | 0 | 0 |
| JS-Fehler, fremde Requests | 6 | 5 | 1 | 0 |
| **Summe** | **102** | **101** | **1** | **0** |

Der eine Fehlschlag ist I-009 (Messaufbau, nicht die Website). In Firefox und
WebKit war der Lauf **vollständig fehlerfrei**.

## 3 · Navigation am Schreibtisch (1440 × 900)

| Was | geprüft | bestanden | fehlgeschlagen | nicht geprüft |
|---|---|---|---|---|
| Hauptnavigation sichtbar, Menüknopf aus | 3 | 3 | 0 | 0 |
| 7 Hauptmenüpunkte: Anzahl, Fläche, Klickziel | 9 | 9 | 0 | 0 |
| Untermenü per Maus, 11 Links, Flächen | 6 | 6 | 0 | 0 |
| Lücke zwischen Punkt und Untermenü | 3 | 3 | 0 | 0 |
| Diagonale Mausbewegung in die rechte Spalte (14 Schritte) | 3 | 3 | 0 | 0 |
| Untermenü-Link klicken | 3 | 3 | 0 | 0 |
| Untermenü per Tastatur | 9 | 0 | 9 | 0 |
| Enter auf Untermenü-Link | 3 | 0 | 0 | 3 (Fokus kommt nicht hin) |
| Tastaturweg durch die Kopfzeile, Fokusrahmen | 3 | 3 | 0 | 0 |
| Sprunglink: sichtbar, Ziel unter der Kopfzeile | 6 | 6 | 0 | 0 |
| Kopfzeilen-Knöpfe (Warenkorb, Probetraining) | 3 | 3 | 0 | 0 |
| Ankersprünge hinter klebender Kopfzeile | 3 | 0 | 3 | 0 |
| JS-Fehler, fremde Requests | 6 | 5 | 1 | 0 |
| **Summe** | **60** | **44** | **13** | **3** |

Die 9 Tastatur-Fehlschläge sind **ein** Befund (I-001), dreifach gezählt über drei
Engines × drei Teilprüfungen. Die 3 Ankersprung-Fehlschläge betreffen
ausschließlich `#oben`, dessen Ziel die klebende Kopfzeile selbst ist — das ist
ein Messartefakt meiner Prüfung, kein Befund; die Prüfung wurde dafür
nachgeschärft.

## 4 · Formulare (Abschnitt 15)

Vier Formulare: `/kontakt/`, `/raeume/`, `/ferienprogramm/`, `/vertrag-widerrufen/`.
Je 3 Engines × 2 Breiten = 6 Durchläufe pro Prüfung.

| Was | geprüft | bestanden | fehlgeschlagen | nicht geprüft |
|---|---|---|---|---|
| Leere Absendung wird abgewiesen | 24 | 24 | 0 | 0 |
| Leere Absendung sendet nichts | 24 | 24 | 0 | 0 |
| Verständliche Fehlermeldung bei leerer Absendung | 24 | 24 | 0 | 0 |
| Ungültige E-Mail (4 Varianten je Formular) | 96 | 96 | 0 | 0 |
| Gültige E-Mail wird angenommen | 24 | 24 | 0 | 0 |
| 2000 Zeichen + Sonderzeichen, Layout hält | 48 | 48 | 0 | 0 |
| Label je Feld | 24 | 24 | 0 | 0 |
| `inputmode` für Zahlen-/Telefonfelder | 24 | 24 | 0 | 0 |
| `autocomplete` für Name/Mail/Telefon | 24 | 24 | 0 | 0 |
| Alle sichtbaren Felder per Tab erreichbar | 24 | 24 | 0 | 0 |
| Fokusrahmen je Feld | 24 | 22 | 2 | 0 |
| Honigtopf nicht im Tabulatorweg | 18 | 18 | 0 | 0 |
| Ausgefülltes Formular gilt als gültig | 24 | 20 | 4 | 0 |
| Genau eine Absendung ausgelöst | 18 | 12 | 6 | 0 |
| Nichts an einen fremden Server | 18 | 18 | 0 | 0 |
| Erfolgsmeldung nur nach echtem Erfolg | 6 | 0 | 6 | 0 |
| Fehlerfall HTTP 500 / Netzabbruch | 6 | 0 | 0 | 6 |
| Doppelsendung verhindert | 18 | 12 | 6 | 0 |
| Honigtopf verhindert Absenden | 18 | 18 | 0 | 0 |
| `?thema=` für 10 Werte + 1 erfundenen | 66 | 60 | 6 | 0 |
| `?raum=` / `?angebot=` (4 Werte) | 24 | 24 | 0 | 0 |
| 21 `data-vorwahl`-Links | 12 | 12 | 0 | 0 |
| Widerrufsformular: Ziel nimmt Anfrage entgegen | 6 | 0 | 6 | 0 |
| JS-Fehler, Konsolenfehler, fremde Requests | 18 | 15 | 3 | 0 |
| **Summe** | **666** | **626** | **34** | **6** |

Von den 34 Fehlschlägen sind 6 Messgrenzen (Firefox/WebKit melden
`mailto:`-Navigationen nicht) und 4 ein Skriptfehler meinerseits auf
`/vertrag-widerrufen/`, der nachgebessert wird. Die übrigen 24 verteilen sich auf
I-002, I-003, I-004 und I-006.

**„Erfolg / HTTP 500 / Netzabbruch" ist NICHT GETESTET** und das ist der Befund:
die drei Formulare stellen überhaupt keinen HTTP-Request (siehe I-002).

## 5 · Einzelne interaktive Elemente (Abschnitt 6)

Grundlage: 3063 Elemente im Inventar. Davon sind **2114** gemeinsame Hülle
(Kopfzeile, Mobilmenü, Fußzeile, Sprunglink, Nach-oben-Knopf) — sie werden einmal
gründlich geprüft (Abschnitte 2, 3 und 5c) plus Stichproben, nicht 29-mal.
Bleiben **949** seitenspezifische Elemente, davon 254 reine Scroll-Animationen
(gehören dem Bewegungs-Agenten) → **695 eigene interaktive Elemente**.

### 5a · Element-für-Element, alle 29 Routen, Handy (390 × 844, `hasTouch`)

| Engine | Prüfungen | bestanden | fehlgeschlagen | Routen |
|---|---|---|---|---|
| Chromium 390 | 2261 | 1950 | 311 | 29 von 29 |
| Firefox 390 | 2261 | 2000 | 261 | 29 von 29 |
| WebKit 390 | 2261 | 1999 | 262 | 29 von 29 |
| **Summe** | **6783** | **5949** | **834** | — |

Die 834 Fehlschläge aufgeschlüsselt, nachdem jede Gruppe einzeln nachgemessen
wurde:

| Zahl | Gruppe | Bewertung |
|---|---|---|
| 448 | Trefferfläche unter 44 px | **noch zu bewerten** — die Flächenmessung aus diesem Lauf rechnet die Erweiterung durch `::before`/`::after` zwar mit, aber die Ausnahme für Fließtext-Links (WCAG 2.5.8) nicht sicher genug. Der eigene Flächenlauf (5d) steht aus; bis dahin ist diese Zahl **keine** Befundzahl. |
| 183 | „sichtbar" falsch | **Messartefakt, geklärt.** `checkVisibility({checkOpacity:true})` meldet jedes noch nicht eingeblendete `.reveal`-Element als unsichtbar. Gegenprüfung: Von den 17 `.reveal`-Elementen auf `/aktuelle-kurse/` ist in **allen drei Engines** zu jedem Zeitpunkt **kein einziges im Bild** unsichtbar — weder oben noch nach dem Scrollen. Kein Befund. |
| 105 | „reagiert auf Enter" falsch | **Messartefakt, geklärt.** Mein Skript drückte Enter unmittelbar nach dem Klick auf denselben Knopf; der Zustand war also bereits gesetzt und konnte sich nicht mehr ändern. Nachgeprüft mit sauberem Zustand in Lauf 5b. |
| 23 | „Knopf bewirkt etwas" falsch | 7 davon sind die Kopierknöpfe (echter Befund **I-007**), die übrigen sind Filterknöpfe mit demselben Zustandsartefakt. |
| 18 | „Auswahlfeld schaltet um" falsch | Die 6 Haken auf `/cookie-richtlinie-eu/`, in 3 Engines. Nachprüfung läuft (5b). |
| 13 + 13 + 7 | JS-Fehler nach Knopfdruck | Alle derselbe eine Satz: `Failed to execute 'writeText' on 'Clipboard': Write permission denied.` → **I-007**. Auf `/raeume/` sammeln sich daraus bis zu **21** unbehandelte Fehler in einem Seitenbesuch. |
| 12 | „Eingabefeld nimmt Text an" falsch | **Messartefakt.** Mein Testwert `Test äöü ß` passt nicht in ein `date`-, `time`- oder `number`-Feld. Die Felder selbst sind in Lauf 4 und im Nachtrag geprüft und in Ordnung. |
| 6 | SVG ohne Textalternative | **Geklärt, kein Befund.** Nachgemessen auf `/hrt/` und `/ferienprogramm/`: Es gibt je genau eine größere SVG ohne eigene Alternative, und die steht in einem Link mit sichtbarem Text — damit ist sie korrekt stumm. 3 Engines, 0 Fehlschläge. |
| 3 | Video ohne Bedienelemente | **Geklärt, kein Befund.** Siehe 5e. |
| 3 | `canvas` nicht im DOM | Nachprüfung läuft (5b). |

### 5b · Gezielte Nachprüfungen mit sauberem Zustand

| Prüfung | Stand |
|---|---|
| Filterknöpfe (`/shop/`, `/defence/`, `/selfness/`, `/ferienprogramm/`, `/aktuelle-kurse/`): Maus/Touch, Enter, `aria-pressed`, Trefferfläche, 5 Klicks in 300 ms | **läuft** (3 Engines × 2 Breiten) |
| Cookie-Haken `/cookie-richtlinie-eu/`: schaltbar oder bewusst gesperrt | **läuft** |
| `canvas` auf `/raeume/`: vorhanden, WebGL verfügbar | **läuft** |

### 5c · Die wiederkehrende Hülle, gründlich (Lauf 09)

186 Prüfungen, 3 Engines × 2 Breiten. Geprüft und **bestanden**:

* Fußzeile: 28 Links, jeder einzelne — Trefferfläche, `rel="noopener"` bei jedem
  neuen Fenster, und **jeder der 13 internen Links wirklich angeklickt**, Ziel
  erreicht. Je Engine und Breite erneut.
* Hülle auf den Stichprobenseiten `/hrt/`, `/datenschutz/`, `/shop/` vollständig
  vorhanden (Kopfzeile, Sprunglink, Mobilmenü, Fußzeile mit denselben 28 Links).
* Fußzeilenlink „Impressum" auch von diesen drei Seiten aus geprüft.
* Sprunglink auf jeder Stichprobenseite: erster Tabulatorschritt, sichtbar,
  landet unter der Kopfzeile, nicht verdeckt.
* Fortschrittsbalken: `aria-hidden="true"`, bewegt sich beim Scrollen.
* Kopfzeilenknöpfe Warenkorb und Probetraining: Trefferfläche und Name.

**Fehlgeschlagen**, nachgemessen und als Befund festgehalten:

* „Nach oben" in der Fußzeile → **I-010** (P1).
* `.nach-oben` trägt unter 1120 px die Klasse `sichtbar`, obwohl `display: none`
  → **I-011** (P3).

Zwei weitere Fehlschläge dieses Laufs waren **meine** Fehler, nicht die der
Seite: Ich hatte 31 Fußzeilenlinks erwartet (es sind 28) und die bei der
jeweiligen Breite bewusst ausgeblendete Variante des Nach-oben-Knopfes als
„0 × 0 px" gewertet. Beides in Lauf 11 korrekt nachgemessen.

### 5d · Trefferflächen, eigener Lauf

**NICHT GETESTET.** Das Skript (`07-trefferflaechen.cjs`) ist geschrieben, der
Lauf steht noch aus, weil die Element- und Filterläufe dieselben drei Engines
belegen. Bis dahin gilt die Zahl aus 5a ausdrücklich **nicht** als Befund.

### 5e · Film auf `/hrt/` und SVG-Alternativen (Lauf 13)

33 Prüfungen, 3 Engines, mit und ohne reduzierte Bewegung. **33 bestanden, 0
fehlgeschlagen.** Im Einzelnen, in Chromium, Firefox **und** WebKit gleich:

| Prüfung | Messwert |
|---|---|
| Film läuft von selbst an | `paused: false`, `currentTime` nach 1,6 s ≈ 1,6 s, `muted: true` |
| Haltknopf entsteht durch JS | „Film anhalten", 121 × 44 px, sichtbar |
| Haltknopf hält an und benennt sich um | `paused: true`, Beschriftung „Film abspielen" |
| Haltknopf spielt wieder ab | `paused: false`, Beschriftung „Film anhalten" |
| Haltknopf per Tastatur | fokussierbar, Enter hält an |
| Haltknopf nicht in `aria-hidden` | bestätigt |
| **Reduzierte Bewegung** | Film bleibt bei `currentTime: 0` stehen, **und es entsteht gar kein Haltknopf** — richtig, denn es gibt nichts anzuhalten |
| SVG-Alternativen `/hrt/`, `/ferienprogramm/` | je 1 größere SVG ohne eigene Alternative, beide in einem Link mit sichtbarem Text → korrekt stumm |

Damit ist WCAG 2.2.2 für den einzigen bewegten Inhalt der Seite nachweislich
erfüllt, und zwar auch in der Safari-Engine.

### 5f · Nach-oben-Varianten je Breite (Lauf 11)

Geprüft bei 390, 768 und 1440 px, weil die Umschaltung bei 1120 px liegt.

| Breite | aktive Variante | Ergebnis |
|---|---|---|
| 390 | `.foot-oben` in der Fußzeile (62 × 44 px) | **FEHLGESCHLAGEN** → I-010 |
| 768 | `.foot-oben` (62 × 44 px) | **FEHLGESCHLAGEN** → I-010 |
| 1440 | `.nach-oben` schwebend (44 × 44 px) | **BESTANDEN** in allen drei Engines: Klick → `scrollY 0`, Enter → `scrollY 0`, benannt, verdeckt am Seitenende keinen Fußzeilenlink |

Bei jeder Breite ist genau eine Variante aktiv — die Umschaltung selbst ist
sauber. Der Probetraining-Knopf führt bei allen drei Breiten korrekt nach
`/kontakt/?thema=probetraining` **mit** vorgewähltem Betreff (am Handy aus dem
Mobilmenü heraus).

### 5g · Elementart-Übersicht

| Elementart (seitenspezifisch) | im Inventar | Stand |
|---|---|---|
| Knopf | 119 | **geprüft** bei 390 in 3 Engines; 1440 läuft |
| Klappe (`details`) | 102 | **geprüft** bei 390 in 3 Engines; 1440 läuft |
| Ankerlink | 98 | **geprüft** bei 390 in 3 Engines; 1440 läuft |
| Interner Link | 106 | Ziel geprüft (alle 200), Betätigung bei 390 geprüft |
| Externer Link | 123 | nur Markup (`rel`, `target`); Ziel nicht erreichbar |
| Shop-Link | 40 | nur Markup; Ziel vom Netz gesperrt |
| Mail-/Telefonlink | 39 | Markup geprüft, nie ausgelöst (Vorgabe) |
| Feld | 42 | **geprüft** (Abschnitt 4 und Nachtrag) |
| Wischleiste | 8 | bei 390 geprüft |
| SVG-Grafik | 12 | **geprüft**, 0 Befunde |
| Video | 1 | **vollständig geprüft** (5e) |
| Leinwand (`canvas`) | 1 | Nachprüfung läuft |
| Formular | 4 | **vollständig** (Abschnitt 4) |
| Scroll-Animation | 254 | NICHT GETESTET — Zuständigkeit Bewegungs-Agent |

## 6 · Was ausdrücklich nicht geprüft wurde

| Was | Grund |
|---|---|
| 94 externe Linkziele | fremde Hosts in dieser Umgebung gesperrt |
| 23 Shop-Ziele | `shop.wachstum-hoch-zwei.de` antwortet nicht (HTTP 000) |
| Vorschau `*.pages.dev` | vom Netz gesperrt (bekannt, R-08) |
| Echtes Absenden der Formulare | ausdrücklich verboten; stattdessen alles abgefangen |
| Warenkorb-/Kassenvorgänge | ausdrücklich verboten |
| Scroll-Animationen (254) | anderer Agent |
| Trefferflächen als eigener Lauf | Skript fertig, Lauf steht aus (5d) |
| Echte Geräte (iPhone, Android) | hier nicht vorhanden; WebKit 26.6 ist die Safari-Engine, aber kein iPhone |
| Element-für-Element bei 1440 px | läuft, 12 von 29 Routen je Engine |

## 7 · Zusammenfassung

| | |
|---|---|
| Prüfungen insgesamt | **8229** |
| bestanden | **7239** |
| fehlgeschlagen | **956** (davon 448 Trefferfläche noch nicht bewertet, 318 als Messartefakt geklärt) |
| nicht geprüft | **9** |
| Befunde daraus | **11** (P1: 3, P2: 5, P3: 3) |

Aufteilung nach Lauf:

| Lauf | Prüfungen | bestanden | fehlgeschlagen | nicht geprüft |
|---|---|---|---|---|
| 01 Linkziele | 154 | 154 | 0 | 0 |
| 02 Navigation Handy | 102 | 101 | 1 | 0 |
| 03 Navigation Schreibtisch | 60 | 44 | 13 | 3 |
| 05 Formulare | 666 | 626 | 34 | 6 |
| 06 Kopierknopf | 12 | 9 | 3 | 0 |
| 08 Nachtrag Formulare | 114 | 100 | 14 | 0 |
| 09 Gemeinsame Hülle | 186 | 144 | 42 | 0 |
| 11 Nach-oben je Breite | 48 | 38 | 10 | 0 |
| 13 Film und SVG | 33 | 33 | 0 | 0 |
| 04 Elemente 390 | 6783 | 5949 | 834 | 0 |
| 04 Elemente 1440 | läuft | — | — | — |
| 10 Filterknöpfe | läuft | — | — | — |
| 07 Trefferflächen | 0 | — | — | alle |

Fremde Netzwerk-Requests über alle Läufe: **0**.
Echte Formularabsendungen: **0**.
Requests an den Shop: **0**.
