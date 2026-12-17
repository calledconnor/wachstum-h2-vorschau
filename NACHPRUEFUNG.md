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
| B-007 | HRT-Termine nicht importiert | offen | Reiner Code, ohne Nils machbar. Naechstes Paket. |
| B-008 | Themen-Slugs der Formulare | offen | Reiner Code, ohne Nils machbar. Naechstes Paket. |
| B-009 | Menue ohne Fokusfalle/Escape | offen | Reiner Code, ohne Nils machbar. Naechstes Paket. |
| B-010 | Klickflaechen 40 statt 44 px | **erledigt** | `.nav-toggle` jetzt 44 x 44, gemessen bei 390/768/1024 px. Der „nach oben"-Knopf war bereits in Runde 16 auf 44 x 44 gesetzt. |
| B-011 | Impressum nennt § 5 TMG | **erledigt** | Jetzt § 5 DDG; das TMG ist seit Mai 2024 abgeloest. Die inhaltliche Vollstaendigkeit bleibt Fachfrage. |
| B-012 | alte URLs / 301-Matrix | wartet auf Nils | Braucht Export aus Search Console und der alten Sitemap. |
| B-013 | Daten doppelt gepflegt | offen | Teilweise mit B-004 begonnen (Mail aus zentraler Quelle). Shoppreise und Navigation folgen. |
| B-014 | Programm 2026 neben 2027 | wartet auf Nils | Braucht bestaetigte Termine. |
| B-015 | Raumpreise und Raumdaten | wartet auf Nils | 39 vs 29 EUR ungeklaert, steht seit Runde 16 in `OFFEN.md`. |
| B-016 | Freigaben fuer Fotos und Zitate | wartet auf Nils | Persoenlichkeitsrechte, besonders Kinderfotos. |
| B-017 | Dauerbewegung / Hero | **teils erledigt** | Die Wachstums-Szene ist neu gebaut: Falter fliegen in Dauerschleife aus dem Bild — **ausdruecklicher Wunsch von Connor am 17.12.2026**, der dem Runde-16-Verbot dekorativer Dauerschleifen vorgeht. Bei reduzierter Bewegung, ohne JavaScript und im Ausdruck steht alles still, gemessen. 60 FPS bei 4x Drossel. Hero unangetastet. Die uebrigen Dauerschleifen (Ken Burns, Foto-Loop) sind noch zu sichten. |
| B-018 | Navigation Desktop/Mobil | offen | Teilweise Geschmacksfrage, mit Connor abzustimmen. |
| B-019 | Formularfelder ohne autocomplete | offen | Reiner Code, ohne Nils machbar. Naechstes Paket. |
| B-020 | Tabellen auf schmalen Geraeten | offen | Reiner Code, ohne Nils machbar. |
| B-021 | Titel und Beschreibungen | offen | Grossteils ohne Nils machbar. |
| B-022 | Anrede und doppelte Ueberschriften | teils Nils | Markenschreibweise steht als F-13 in `OFFEN.md`. |
| B-023 | CSP und npm audit | offen | `npm audit` und das Straffen der CSP sind ohne Nils machbar. |
| B-024 | Cache-Regeln | offen | Echte Header erst nach dem naechsten Deploy messbar. |
| B-025 | STAND.md widersprichtsich | teils erledigt | Abschnitt 3.8 ist seit Runde 16 als veraltet markiert, 0j/0k sind neu. Eine eigene Umzugsanleitung fehlt noch. |
| B-026 | HRT ohne B2B-Anfrageweg | teils Nils | Der Weg ist baubar, Preis und Gruppengroesse muss Nils bestaetigen. |
| B-027 | Raeume: Modell vor Angebot | offen | Reihenfolge ist baubar. |
| B-028 | literaler Pfeil im Shop | **erledigt** | `→` ersetzt durch `<Glyphe art="pfeil">`. Im gebauten `dist/shop/index.html` jetzt **0** literale Pfeile. |
| B-029 | zwei AGB-Fassungen | wartet auf Nils | Welche Fassung gilt, ist eine Rechtsfrage. |
| B-030 | Schriftgroessen mobil | offen | Braucht ein Computed-Style-Inventar; Werkzeug ist noch zu bauen. |

## Was den Livegang weiter sperrt

Unveraendert die vier Rechts- und Anfragethemen: **B-001, B-002, B-003,
B-005**. Ohne bestaetigte Rechtstexte und einen echten, nachweisbaren
Anfrageweg gibt es keine Freigabe. Dazu die fehlende Weiterleitungsmatrix
**B-012** vor einem Domainwechsel.
