# Fehler und Behebungen — Abschlussprüfung

**Stand** 24.12.2026 · **Zweig** `claude/relaxed-euler-00lcsx`
**Geprüfter Ausgangsstand** `293e559` („Runde 19: Navigation und Fusszeile am Handy")

Dieses Dokument führt zusammen, was in der Abschlussprüfung gefunden,
behoben und nachgemessen wurde. Die ausführliche Beweisführung zu jedem
einzelnen Befund steht in den Fachberichten; hier steht, was daraus
geworden ist.

Statuswerte nach Abschnitt 22 des Auftrags: **BESTANDEN**,
**FEHLGESCHLAGEN**, **BEHOBEN UND ERNEUT GETESTET**, **BLOCKIERT**,
**NICHT GETESTET**, **NICHT ANWENDBAR**.

---

## 1. Zahlen

| Bericht | Befunde | Zeilen |
|---|---:|---:|
| `CODEQUALITAET.md` | 39 | 1788 |
| `DESKTOP-AUDIT.md` | 33 | 1158 |
| `USER-JOURNEYS.md` | 22 | 1197 |
| `WEBGL-AUDIT.md` | 18 | 1072 |
| `MOBILE-AUDIT.md` | 17 | 956 |
| `BARRIEREFREIHEIT.md` | 16 | 910 |
| `FEHLER-INTERAKTION.md` | 14 | 778 |
| `ANIMATIONS-AUDIT.md` | 12 | 1306 |
| `RECHTSSEITEN.md` | 7 | 345 |
| **Summe** | **178** | **9510** |

Dazu ohne eigene Befundnummern: `BROWSER-MATRIX.md` (348 Läufe, 0
Befunde), `TESTABDECKUNG.md`, `MASTER-TESTPLAN.md`,
`INTERAKTIONS-INVENTAR.json` (29 Routen, 3063 Elemente).

---

## 2. Behoben und erneut getestet

Jede Zeile nennt, womit nachgemessen wurde. Kein Eintrag steht hier,
der nicht nach der Behebung noch einmal ausgeführt worden ist.

### Zweiter Commit — `acca1a3`

| Befund | Was war | Nachmessung |
|---|---|---|
| **D-001** | Die Kategorienleiste des Shops lag hinter der Kopfzeile, ihre Knöpfe waren nicht erreichbar | Leiste 77–155 px, Kopf endet 77 px, Klick trifft `A` in der Leiste; Ankersprung bei 268 px, nicht verdeckt |
| **M-001** | Der Menüknopf stand bei 200 % Zoom außerhalb des Fensters | 195/232/255/280/320/390 px: alle `drin=true trifft=true` |
| **M-012** (P0) | Shop-Titel 7 Zeilen à 1938 px breit | 320–390 px: Titel 135–176 px breit, 41 px hoch; `/ferienprogramm/` unverändert |
| **B-001 / I-001** | Das Untermenü „Leistungen" war nur mit der Maus zu öffnen | 11 von 11 Links in der Tabkette, Escape schließt, drei Engines 12/12 |
| **B-002** | Der Film auf `/hrt/` lief ohne jede Steuerung (WCAG 2.2.2) | Knopf 44 × 121 px, pausiert, Beschriftung über die Zeit korrekt; axe wieder ohne Verstoß |
| **J-012** | Bei jedem Seitenwechsel vier JS-Fehler (`@view-transition` ohne CSP-Freigabe) | vorher Chromium 4 Fehler; nachher 0 in allen drei Engines |
| **C-001** | Dieselbe 209-Zeilen-SVG dreimal im Quelltext, mit dreifach gleichen IDs | 114 Pfade auf allen drei Seiten, eindeutige Kennungen |
| **C-002** | Derselbe Trainingsplan zweimal als Markup, 53 Zeilen doppelt | 5 Tage, 26 Kurse, 4 Neu-Marken auf beiden Seiten |
| **W-001/002/003/005/006/007/015** | Gebäudemodell: keine Grundspreizung, keine Etagenbeschriftung, kein Ausrichten, kein `webglcontextlost`, kein Aufräumen | Build grün, Szene lädt bei 390 px gar nicht mehr |

### Dritter Commit — `8de76f2`

| Befund | Was war | Nachmessung |
|---|---|---|
| **J-003 / I-002** | Das Kontaktformular blendete sich nach dem Absenden aus und meldete Erfolg, den niemand bestätigt hatte | 3 Formulare: Formular bleibt sichtbar, Eingaben noch da (2–4), Meldung „vorbereitet", `role=status` vorhanden; 18/18 in drei Engines |
| **J-004** | `hinweis.textContent` löschte den Ausweichhinweis samt Telefonnummer | `noteLinks` 2 vorher **und** nachher |
| **J-002 / J-010** | Acht Anfrageknöpfe waren rohe `mailto:`-Links; ohne Mailprogramm geschah nichts | 15 Themen wählen richtig vor, unbekannte Kennung ändert nichts |
| **J-001** | Im Untermenü ragten zwei Beschriftungen über die Panelkante ins dunkle Heldenbild | 1100–2560 px: Überhang 0 px, Panel 680 px, immer im Fenster |

### Vierter Commit — `304bc65`

| Befund | Was war | Nachmessung |
|---|---|---|
| **R1-005** | AGB: 2564 Wörter, **null** Überschriftenelemente, Inhaltsverzeichnis unverlinkt | 0 → 14 Überschriften, 12 Sprungziele, 0 tote Links, keine Ebenensprünge |
| **R1-006** | `/widerruf/` 2667 Wörter ohne eine Überschrift; vier Belehrungen ununterscheidbar | 0 → 26 Überschriften; `/widerruf_fuer_digitale_inhalte/` 0 → 5 |
| **R1-004** | Das Widerrufsformular war ein WordPress-Rest ohne `action` — es schickte nichts ab | 5 Felder behalten Eingaben, Statusmeldung erscheint, Formular bleibt stehen |

### Fünfter Commit — `746d027`

| Befund | Was war | Nachmessung |
|---|---|---|
| **A-006** | Nach einem Tabwechsel standen die 20 Falter dauerhaft still | neu beobachten setzt `.im-bild` wieder; Build grün |
| **A-001** | Die Chronik-Linie zeichnete sich nicht, sie sprang (`scaleY` auf 1 px) | richtige Richtung in derselben Verschachtelung wiederhergestellt |
| **A-005 / A-009** | Der Zoom des Heldenfotos lief auch unten auf der Seite und im versteckten Tab | sichtbar `running`, unten `paused`, versteckter Tab `paused` |
| **I-010** (P1) | Von keinem Seitenende führte ein Weg zurück nach oben | drei Engines: 6000 → 0 px; Knopf 44 × 44, klickbar, Klick → 0 px |
| **I-007** | Scheiterte das Kopieren, blieb „kopieren" stehen — 78 unbehandelte Fehler | drei Engines: „bitte selbst kopieren", 0 `pageerror` |
| **W-006/W-007 Nachbesserung** | Meine eigene Sperre `hardwareConcurrency <= 4` schaltete die Szene für normale Notebooks ab | Schwelle auf 2 Kerne, Szene wieder prüfbar |

---

## 3. Zurückgezogen — meine eigenen Fehlbefunde

Der Auftrag verlangt in Abschnitt 22 ausdrücklich keine erfundenen
Tests. Dazu gehört auch, einen Befund zurückzunehmen, der sich beim
Beheben als falsch herausstellt.

| Befund | Was ich behauptet hatte | Was stimmt |
|---|---|---|
| **R1-007** | `/datenschutz/` habe kein Inhaltsverzeichnis | Die Seite trägt 23 Sprunglinks, **alle funktionieren** (0 tote Links gegen die vorhandenen `id`-Attribute). Mein erster Lauf suchte nach einem Muster, das die WordPress-Form nicht trifft. Status: **NICHT ANWENDBAR** |

Außerdem von den Agenten selbst verworfen: zwei Fehlalarme des
Mobile-Agenten (dichtekorrigiertes `naturalWidth`, programmatisches
`scrollLeft`), und 1699 von 2363 Fehlschlägen des Interaktions-Agenten
als Messartefakte seiner eigenen Skripte — jede Gruppe ist in Abschnitt
5 von `FEHLER-INTERAKTION.md` einzeln aufgelöst. Der Fehler
„ViewTransition opt-in disabled" entsteht allein durch
`Cache-Control: no-store` des Prüfservers und ist kein Seitenfehler
(I-009).

---

## 4. Blockiert — Rückfrage nach Abschnitt 25 nötig

Diese Punkte kann ich nicht beheben, ohne Fakten zu erfinden oder eine
geschützte Entscheidung zu überschreiben. Abschnitt 25 des Auftrags
verlangt hier ausdrücklich eine Rückfrage.

| Befund | Priorität | Warum blockiert |
|---|---|---|
| **R1-001** | **P0** | `/widerruf/` und `/widerruf_fuer_digitale_inhalte/` tragen im Fließtext der Widerrufsbelehrung die Anweisung des Plugins an den Händler („[Einsetzen: Namen/Firma, Anschrift, Telefonnummer und E-Mailadresse …]"). Telefonnummer und E-Mail fehlen ganz — Pflichtangabe nach Art. 246a § 1 Abs. 2 EGBGB. Eine fehlerhafte Belehrung lässt die Widerrufsfrist nach § 356 Abs. 3 BGB erst nach zwölf Monaten und vierzehn Tagen enden. **Rechtstext, Fachfreigabe nötig** |
| **R1-002** | **P0** | Versand- und Zahlungsgebühren stehen in eckigen Klammern („[6,50 EUR Nachnahmegebühren]", „[Plus 2 Euro Gebühr]", „[2,- Euro]"), eine Versandkostenpauschale ist gar nicht ausgefüllt, und zwei Seiten widersprechen sich bei der Nachnahmegebühr. **Geschäftliche Zahlen, nur Nils kennt sie** |
| **R1-003** | P1 | `/datenschutz/` trägt „Stand: Noch anzupassen: XX.XX.20XX" und zwei weitere „Noch anzupassen"-Blöcke im Text. **Rechtstext** |
| **3-D-Szene auf `/raeume/`** | — | Der WebGL-Bericht urteilt in § 5, die Szene bringe einem Mietinteressenten nicht mehr als die vorhandene SVG-Zeichnung: „Das Einzige, was das Modell über die Liste hinaus beiträgt, ist erfunden" (`lage_geprueft: false`). Er empfiehlt, stattdessen die SVG-Zeichnung zur Navigation zu machen. Den empfohlenen Mindestumfang habe ich gebaut; **das Entfernen wäre eine geschützte Gestaltungsentscheidung** |
| **D-002 / M-004** | P1 | `/wh2-selfness-b2b/` ist ein ungestalteter CMS-Auszug, der zu 53,2 % mit `/sozialkompetenz/` übereinstimmt, darunter ein 365 Zeichen langer identischer Block. Ob die Seite bleiben, verschmelzen oder weichen soll, ist eine **inhaltliche Entscheidung** |

---

## 5. Noch offen, von mir behebbar

Diese Befunde sind bestätigt und liegen in meiner Hand. Sie stehen hier,
damit nichts verschwiegen wird — der Auftrag verlangt keine Freigabe
allein aufgrund eines erfolgreichen Builds (Abschnitt 24).

| Befund | Priorität | Kurz |
|---|---|---|
| **I-013 / I-014** | P2 | Dieselbe Brotkrume unter drei Klassennamen mit drei Trefferflächen; 27 von 28 unter 44 px. Dazu das Inhaltsverzeichnis auf `/datenschutz/` (32 px, 0–6 px Abstand), die Sprungliste auf `/defence/` (22 px), anklickbare Kontaktdaten (16–19 px) |
| **I-003** | P2 | `/raeume/`: fünf von fünf Absendungen in Chromium und WebKit lösen eine Doppelsendung aus |
| **I-005** | P2 | Vier Anker zeigen auf die alte Live-Domain statt auf die eigene Seite |
| **I-004** | P2 | `data-slug="selbstverteidigungskurs"` fehlt |
| **D-003 / M-009** | P3 | Fünf Fotos ohne `srcset`-Varianten, auf einem 2×-Schirm sichtbar weich (1,23× bis 1,46×). Die `-480`/`-800`/`-1200`-Dateien existieren für diese fünf nicht |
| **A-002, A-003** | P2/P3 | Ruhezustand in Firefox bei zwei Animationen unvollständig |
| **B-003 bis B-015** | P2/P3 | Barrierefreiheit, kleinere Punkte |
| **C-003 bis C-039** | P2/P3 | Codequalität, kleinere Punkte |
| **D-004 bis D-020** | P2/P3 | Desktop, kleinere Punkte |

---

## 6. Nicht getestet, mit Grund

Abschnitt 22 verlangt, Nichtgetestetes als solches zu kennzeichnen statt
als bestanden.

| Was | Grund |
|---|---|
| 94 externe und 23 Shop-Ziele | Netzzugang gesperrt, Shop antwortet mit HTTP 000. Der Auftrag verbietet außerdem Warenkorb- und Checkout-Anfragen |
| Echte Geräte | Kein Zugriff. Alle Messungen laufen in Chromium 158, Firefox 155 und WebKit 26.6 unter Playwright |
| **INP (Interaction to Next Paint)** | Braucht Felddaten echter Besucher. Abschnitt 9 verlangt ausdrücklich, INP ohne Felddaten **nicht** als bestanden zu werten. Gemessen wird ersatzweise TBT und die Antwortzeit einzelner Elemente |
| Three.js-Speicher über 10 Seitenwechsel | Die Sperre greift in diesem Container mit vier Kernen. Nach der Korrektur auf zwei Kerne nachzuholen |
| Echte Formularabsendungen | Abschnitt 15: keine echten Kundenanfragen ohne ausdrückliche Freigabe. Alle `mailto:`-Navigationen wurden über `page.route()` abgefangen |
