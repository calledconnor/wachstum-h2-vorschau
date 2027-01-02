# Nachpruefung der Fixrunde

Grundlage: `pruefung/audit/Masterprompt_Fixrunde.md` und `AUDIT-BERICHT.md`
vom Zweig `audit-2026-12-17`, 30 Befunde (B-001 bis B-030).

**Ausgangscommit der Fixrunde:** `90ea178`. Der Fixprompt nennt `cac48d2`;
der Arbeitszweig stand tatsaechlich zwei Commits weiter:

| Commit | Inhalt |
|---|---|
| `cac48d2` | Schnelllauf prueft auch auf eingefrorene Zeitleisten |
| `90ea178` | Wachstums-Szene: Ersatzweg fuer aeltere Browser |

Beide betreffen nur die Wachstums-Szene und ihre Pruefwerkzeuge. Der
verlangte Tag `vor-fix-audit-2026-12-17` liegt lokal auf `90ea178`;
**er konnte nicht zum Server geschoben werden** — die Umgebung lehnt
Tag-Pushes mit HTTP 403 ab (Richtlinie, kein Netzfehler). Deshalb steht
der Ausgangscommit hier, eingecheckt.

## Wichtig zur Einordnung des Audits

Der Audit lief **rein statisch**. Er sagt das selbst: kein Clone, kein
`npm ci`, kein Build, keine Browser-Engine, keine Screenshots, kein axe,
kein Lighthouse, keine Header, kein Nachweis welcher Commit deployt ist.
Seine Befunde sind damit **Hypothesen aus dem Quelltext**, die der
Fixprompt ausdruecklich nachzupruefen verlangt: „Alle untenstehenden
Befunde gegen aktuellen Stand nachpruefen; wenn bereits erledigt, Beleg
statt Aenderung."

Genau das steht in der Spalte **Nachgeprueft**.

## F0 · Belege aus dem laufenden Stand

Gemessen am gebauten `dist/` ueber den lokalen Messserver, nicht
geschaetzt. Stand `0585611`.

| Pruefung | Werkzeug | Ergebnis |
|---|---|---|
| Build | `npm run build` | 30 Seiten, fehlerfrei |
| TypeScript | `tsc --noEmit --strict` | 0 Fehler |
| HTML | `html-validate dist/**/*.html` | 0 Fehler |
| Text-Waechter | `werkzeuge/text-waechter.py` | 0 Befunde |
| Interne Links | `werkzeuge/links-pruefen.py` | 30 Seiten, 0 Befunde |
| Fakten | `werkzeuge/fakten-pruefen.py` | 95 Werte belegt, 4 geduldet |
| Layout | `werkzeuge/layout-pruefen.cjs` | 29 Seiten x 6 Breiten, 0 Befunde |
| Bewegung | `werkzeuge/bewegung-pruefen.cjs` | 29 Seiten, 0 Befunde |
| Zeitleisten | `werkzeuge/zeitleisten-pruefen.cjs` | 0 eingefrorene |
| axe-core | `werkzeuge/axe-pruefen.cjs` | 58 Laeufe, 0 Verstoesse |
| Klickflaechen | dto. | alle >= 44 x 44 px |
| Netz | `werkzeuge/netz-pruefen.cjs` | keine fremden Server, keine Konsolenfehler |
| JS-Haushalt | `werkzeuge/js-budget.cjs` | ohne 3D 9 KB (Grenze 150), 3D 228 KB (Grenze 400) |
| Bildrate | `werkzeuge/fps-pruefen.cjs` | 5 Seiten, ruhig und scrollend, 4x CPU-Drossel: **durchweg 60 FPS** (Grenze 30) |
| Lighthouse mobil | `werkzeuge/lighthouse-runde16.cjs` | `/` 100/100/100/100 · `/raeume/` 100 · `/hrt/` 100 |
| Auslieferung | `gh api .../check-runs` | „Cloudflare Pages", completed, **success** |

**Noch nicht gelaufen** und darum nicht behauptet: die volle Matrix aus
30 Seiten x 10 Breiten x 3 Engines (bisher Chromium, 6 Breiten), WebKit
und Firefox, 200 % Zoom, Screenreader, echter Formularversand, npm audit,
gemessene Cloudflare-Header, fuenf unabhaengige Rollenpruefer.

## Stand je Befund

Legende: **erledigt** = geaendert und belegt · **war schon erledigt** =
Befund trifft auf den aktuellen Stand nicht zu, Beleg statt Aenderung ·
**wartet auf Nils** = fachliche oder kaufmaennische Freigabe fehlt, darf
nicht erfunden werden · **offen** = machbar, noch nicht gemacht.

| ID | Thema | Stand | Beleg / naechster Schritt |
|---|---|---|---|
| B-001 | Widerrufsformular ohne Handler | wartet auf Nils | Rechtsweg und Shop-Ziel muessen bestaetigt werden. Kein Endpunkt erfinden. |
| B-002 | Datenschutz/Versand mit Musterhinweisen | wartet auf Nils | Rechtstexte nur von Fachperson. |
| B-003 | Formulare nur per mailto | wartet auf Nils | Braucht freigegebenen Endpunkt. Zwischenstand ist bewusst die mailto-Weiche mit sichtbarem Hinweis und Rufnummer. |
| B-004 | falsche Mailadresse Gutschein | **erledigt** | `0585611`+. Im gebauten HTML jetzt **94x** `info@wachstum-h2.de`, **0x** die alte Adresse. Kommt aus `src/data/kontakt.json`. Nils bestaetigt, ob die alte Adresse weiter Post empfaengt. |
| B-005 | Shop netto/brutto | wartet auf Nils | Entscheidung Connor 30.11. war brutto; Shop-Betreiber muss bestaetigen. |
| B-006 | Ferienpreise unbelegt | wartet auf Nils | Sechs Preise ohne Quelle. |
| B-007 | HRT-Termine nicht importiert | **erledigt** | `abda8e4`. Sichtbare Liste und die Event-Angaben fuer Google kommen aus `src/data/hrt-termine.json`, nach Datum sortiert. Mit zwei Testterminen in umgekehrter Reihenfolge geprueft: Liste sortiert, zwei gueltige Event-Bloecke im Kopf. Nach dem Entfernen steht der Vormerk-Hinweis unveraendert da. |
| B-008 | Themen-Slugs der Formulare | **erledigt** | `a65102d`. Jeder Punkt traegt `data-slug`, verglichen wird nur genau, vorn steht ein leerer Punkt. Vier Punkte fuer die vier Shop-Knoepfe dazu. Im Browser geprueft: `starterpaket`, `probetraining`, `akademie` treffen, `gibtesnicht` laesst leer. `links-pruefen.py` prueft jede Adresse. |
| B-009 | Menue ohne Fokusfalle/Escape | **erledigt** | `820192a`. Alles ausser dem Menue wird inert gesetzt. Gemessen bei 390 px: 25-mal Tabulator landen nur im Menue oder kurz auf dem Dokument, nie auf einem Bedienelement dahinter; nach Escape ist alles wieder wach und der Fokus auf dem Knopf. Ohne JavaScript ist der Knopf per noscript weg, die Navigation steht vollstaendig im Seitenfuss. |
| B-010 | Klickflaechen 40 statt 44 px | **erledigt** | `.nav-toggle` jetzt 44 x 44, gemessen bei 390/768/1024 px. Der „nach oben"-Knopf war bereits in Runde 16 auf 44 x 44 gesetzt. |
| B-011 | Impressum nennt § 5 TMG | **erledigt** | Jetzt § 5 DDG; das TMG ist seit Mai 2024 abgeloest. Die inhaltliche Vollstaendigkeit bleibt Fachfrage. |
| B-012 | alte URLs / 301-Matrix | wartet auf Nils | Braucht Export aus Search Console und der alten Sitemap. |
| B-013 | Daten doppelt gepflegt | offen | Teilweise mit B-004 begonnen (Mail aus zentraler Quelle). Shoppreise und Navigation folgen. |
| B-014 | Programm 2026 neben 2027 | wartet auf Nils | Braucht bestaetigte Termine. |
| B-015 | Raumpreise und Raumdaten | wartet auf Nils | 39 vs 29 EUR ungeklaert, steht seit Runde 16 in `OFFEN.md`. |
| B-016 | Freigaben fuer Fotos und Zitate | wartet auf Nils | Persoenlichkeitsrechte, besonders Kinderfotos. |
| B-017 | Dauerbewegung / Hero | **teils erledigt** | Die Wachstums-Szene ist neu gebaut: Falter fliegen in Dauerschleife aus dem Bild — **ausdruecklicher Wunsch von Connor am 17.12.2026**, der dem Runde-16-Verbot dekorativer Dauerschleifen vorgeht. Bei reduzierter Bewegung, ohne JavaScript und im Ausdruck steht alles still, gemessen. 60 FPS bei 4x Drossel. Hero unangetastet. Die uebrigen Dauerschleifen (Ken Burns, Foto-Loop) sind noch zu sichten. |
| B-018 | Navigation Desktop/Mobil | offen | Teilweise Geschmacksfrage, mit Connor abzustimmen. |
| B-019 | Formularfelder ohne autocomplete | **teils erledigt** | `a65102d`. Kontakt: autocomplete, Laengengrenzen, Honigfalle, Verweis auf die Datenschutzerklaerung, role/aria-live auf Erfolg und Fehler. Raeume: Wunschtermin nicht mehr in der Vergangenheit, Gruppengroesse als Zahl ab 1. **Offen bleibt der Datenschutztext selbst** (B-002, Fachperson) und die Honigfalle am echten Endpunkt (B-003). |
| B-020 | Tabellen auf schmalen Geraeten | **erledigt** | `8273fad`. Erste Spalte bleibt beim Wischen stehen (bei 390 px auf `sticky` gemessen), darueber steht unter 760 px der Hinweis, dass man wischen kann. Der Rahmen auf /hrt/ ist jetzt mit der Tastatur erreichbar und beschriftet. |
| B-021 | Titel und Beschreibungen | **erledigt** | `8273fad`. Neun Titel neu, jetzt 49 bis 59 Zeichen. Jeder Wortlaut stammt aus der Beschreibung oder der Ueberschrift der eigenen Seite. |
| B-022 | Anrede und doppelte Ueberschriften | teils Nils | Markenschreibweise steht als F-13 in `OFFEN.md`. |
| B-023 | CSP und npm audit | **teils erledigt** | `npm audit`: 4 moderate, **0 high, 0 critical**. Alle vier in der Kette `css-what` -> `css-select` -> `svgo` -> `astro`, alle betreffen das Parsen boesartiger CSS-Selektoren. `svgo` laeuft nur beim Bauen ueber eigene SVGs, es gibt keinen Angreiferinput. `npm audit fix --force` wuerde Astro brechen. Das Straffen der CSP steht noch aus. |
| B-024 | Cache-Regeln | offen | Echte Header erst nach dem naechsten Deploy messbar. |
| B-025 | STAND.md widersprichtsich | teils erledigt | Abschnitt 3.8 ist seit Runde 16 als veraltet markiert, 0j/0k sind neu. Eine eigene Umzugsanleitung fehlt noch. |
| B-026 | HRT ohne B2B-Anfrageweg | teils Nils | Der Weg ist baubar, Preis und Gruppengroesse muss Nils bestaetigen. |
| B-027 | Raeume: Modell vor Angebot | **erledigt** | `a65102d`. Das Modell steht hinter dem Angebot, der Querschnitt im Seitenkopf zeigt die Lage weiter sofort. Dauer und Rhythmus sind strukturiert: Anfang und Ende als Uhrzeit, Rhythmus als Auswahl. Keine Aussage ueber Verfuegbarkeit. |
| B-028 | literaler Pfeil im Shop | **erledigt** | `→` ersetzt durch `<Glyphe art="pfeil">`. Im gebauten `dist/shop/index.html` jetzt **0** literale Pfeile. |
| B-029 | zwei AGB-Fassungen | wartet auf Nils | Welche Fassung gilt, ist eine Rechtsfrage. |
| B-030 | Schriftgroessen mobil | **erledigt** | `8273fad`. Werkzeug gebaut: `werkzeuge/schrift-pruefen.cjs` misst bei 390 px jedes Element mit eigenem Text im Browser. Vorher 117 Absaetze unter 16 px, jetzt **0**, dazu 43 bewusst kleinere Beschriftungen, die das Werkzeug namentlich duldet. |

## Was den Livegang weiter sperrt

Unveraendert die vier Rechts- und Anfragethemen: **B-001, B-002, B-003,
B-005**. Ohne bestaetigte Rechtstexte und einen echten, nachweisbaren
Anfrageweg gibt es keine Freigabe. Dazu die fehlende Weiterleitungsmatrix
**B-012** vor einem Domainwechsel.

## Stand nach der Fixrunde vom 17.12.2026

| | Befunde |
|---|---|
| erledigt | B-004, B-007, B-008, B-009, B-010, B-011, B-020, B-021, B-027, B-028, B-030 (11) |
| teils erledigt | B-013, B-017, B-019, B-023, B-025 (5) |
| wartet auf Nils oder eine Fachperson | B-001, B-002, B-003, B-005, B-006, B-012, B-014, B-015, B-016, B-022, B-026, B-029 (12) |
| offen, ohne Nils machbar | B-018 (Navigation, teils Geschmacksfrage), B-024 (Cache-Regeln, echte Header erst nach dem Deploy messbar) (2) |

Alle Belege stammen aus Messungen am gebauten `dist/` ueber den lokalen
Messserver, nicht aus Schaetzungen. Pruefkette nach der Fixrunde,
Commit `5e70eec`:

| Pruefung | Ergebnis |
|---|---|
| `npm run build` | 30 Seiten, fehlerfrei |
| `html-validate dist/**/*.html` | 0 Fehler |
| `werkzeuge/links-pruefen.py` | 30 Seiten, 0 Befunde (prueft jetzt auch jede `?thema=`-Adresse) |
| `werkzeuge/text-waechter.py` | 0 Befunde |
| `werkzeuge/fakten-pruefen.py` | 95 Werte belegt, 4 geduldet (`trainer_seit`) |
| `werkzeuge/zeitleisten-pruefen.cjs` | 28 Zeitleisten, 0 eingefroren |
| `werkzeuge/layout-pruefen.cjs` | 29 Seiten x 6 Breiten, 0 Befunde |
| `werkzeuge/bewegung-pruefen.cjs` | 29 Seiten, 0 Befunde |
| `werkzeuge/axe-pruefen.cjs` | 58 Laeufe, 0 Verstoesse, Klickflaechen alle ueber 44 x 44 px |
| `werkzeuge/netz-pruefen.cjs` | keine fremden Server, keine Konsolenfehler |
| `werkzeuge/js-budget.cjs` | ohne Szene 10 KB (Grenze 150), Szene 228 KB (Grenze 400) |
| `werkzeuge/schrift-pruefen.cjs` | 688 Fliesstext-Elemente bei 390 px, 0 unter 16 px, 43 geduldet |
| `npm audit` | 4 moderate, 0 high, 0 critical |

### Was diese Runde nicht geleistet hat

* Die Rechtstexte sind unveraendert. Datenschutz, Versand und Widerruf
  enthalten weiter Musterhinweise und Platzhalter. Das ist kein
  Versehen: ohne Fachfreigabe wird daran nichts geschrieben.
* Es wurde kein Formular an einen echten Empfaenger geschickt. Alle
  Formulare oeffnen weiter das Mailprogramm.
* Die Kopfzeilen vom Server (Cache, CSP in der Praxis) sind nicht
  gemessen; das geht erst am ausgelieferten Stand.
* B-018 (Navigation) ist nicht angefasst, weil dort Geschmack und
  Struktur zusammenhaengen — das gehoert vor die Umsetzung besprochen.
