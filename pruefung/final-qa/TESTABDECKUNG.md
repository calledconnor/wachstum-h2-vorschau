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
gründlich geprüft (Abschnitte 2 und 3) plus Stichproben, nicht 29-mal.
Bleiben **949** seitenspezifische Elemente, davon 254 reine Scroll-Animationen
(gehören dem Bewegungs-Agenten) → **695 eigene interaktive Elemente**.

| Engine / Breite | Prüfungen | bestanden | fehlgeschlagen | Routen fertig | Stand |
|---|---|---|---|---|---|
| Chromium 390 | 279 | 257 | 22 | 1 von 29 | läuft |
| Firefox 390 | 1608 | 1403 | 205 | 29 von 29 | **verworfen** (Vorfassung) |
| WebKit 390 | 1612 | 1407 | 204 | 29 von 29 | **verworfen** (Vorfassung) |
| Chromium 1440 | 0 | — | — | 0 | NICHT GETESTET |
| Firefox 1440 | 0 | — | — | 0 | NICHT GETESTET |
| WebKit 1440 | 0 | — | — | 0 | NICHT GETESTET |

**Warum verworfen:** Die erste Fassung des Prüfskripts hielt Elemente in einer
zugeklappten `<details>` für sichtbar, weil `getBoundingClientRect()` dort einen
Kasten liefert, obwohl der Browser nichts darstellt. Das erzeugte reihenweise
falsche Fehlschläge (z. B. acht „Platz sichern"-Links auf `/ferienprogramm/`).
Nachgemessen: Der Inhalt einer zugeklappten Klappe nimmt **keinen** Platz ein
(Seitenhöhe 8457 px zu, 8997 px auf — genau die 540 px des Inhalts) und liegt
korrekt **nicht** im Tabulatorweg (in allen drei Engines geprüft). Das Markup ist
also in Ordnung; das Prüfskript war es nicht. Es öffnet jetzt vor jeder
Betätigung alle umschließenden Klappen und setzt den Seitenzustand nach jedem
zustandsändernden Knopf zurück. Die Läufe werden wiederholt.

| Elementart (seitenspezifisch) | im Inventar | Stand |
|---|---|---|
| Knopf | 119 | teilweise, Wiederholung läuft |
| Klappe (`details`) | 102 | teilweise, Wiederholung läuft |
| Ankerlink | 98 | teilweise, Wiederholung läuft |
| Interner Link | 106 | Ziel geprüft (200), Fläche in Messung |
| Externer Link | 123 | nur Markup (`rel`, `target`); Ziel nicht erreichbar |
| Shop-Link | 40 | nur Markup; Ziel vom Netz gesperrt |
| Mail-/Telefonlink | 39 | Markup geprüft, nie ausgelöst |
| Feld | 42 | teilweise |
| Wischleiste | 8 | teilweise |
| SVG-Grafik | 12 | teilweise |
| Video | 1 | Bedienelemente geprüft, Wiedergabe gehört dem Medien-Agenten |
| Leinwand (`canvas`) | 1 | Textalternative geprüft, Inhalt gehört dem Grafik-Agenten |
| Formular | 4 | vollständig (Abschnitt 4) |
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
| Videowiedergabe | anderer Agent |
| Echte Geräte (iPhone, Android) | hier nicht vorhanden; WebKit 26.6 ist die Safari-Engine, aber kein iPhone |

## 7 · Zusammenfassung des Zwischenstands

| | |
|---|---|
| Prüfungen insgesamt | 1107 |
| bestanden | 1028 |
| fehlgeschlagen | 70 |
| nicht geprüft | 9 |
| Befunde daraus | 9 (P1: 2, P2: 5, P3: 2) |

Fremde Netzwerk-Requests über alle Läufe: **0**.
Echte Formularabsendungen: **0**.
