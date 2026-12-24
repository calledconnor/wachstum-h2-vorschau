# Barrierefreiheit von Hand · WCAG 2.2 AA

Stand: 24.12.2026 · Zweig `claude/relaxed-euler-00lcsx` · Commit `293e559`
Auftrag: Abschnitt 19 des Abschlussauftrags
Geprüft: 29 Routen, lokal gebaute Seite auf `127.0.0.1:8097`

---

## 0. Was diese Prüfung ist — und was sie nicht ist

**Kein Screenreader.** NVDA, JAWS und VoiceOver laufen in dieser
Umgebung nicht. Geprüft wurde der **Barrierebaum**, den Chromium
aufbaut (über CDP `Accessibility.getFullAXTree`). Das ist die
Grundlage, auf der ein Vorleseprogramm arbeitet, aber nicht sein
Verhalten. Wo unten „im Barrierebaum" steht, ist das gemessen; wo
„ein Vorleseprogramm würde" stünde, steht es nicht — solche Sätze
habe ich bewusst weggelassen.

**Firefox und WebKit haben keinen auslesbaren Barrierebaum.** Playwrights
`ariaSnapshot()` rechnet die Namen in eigenem JavaScript aus und liefert
deshalb in allen drei Engines dieselbe Antwort — es zeigt also gerade
keine Engine-Unterschiede. Semantikfragen sind darum **nur in Chromium**
belastbar. Tastaturreihenfolge, Reflow und Verdeckung sind in allen drei
Engines gemessen.

**axe-core ist der Ausgangspunkt, nicht der Nachweis.** Der Projektlauf
(`werkzeuge/axe-pruefen.cjs`) ist bestätigt sauber: 87 Läufe, keine
Verstöße, alle Klickflächen ≥ 44 × 44 px. Er läuft allerdings mit den
Tags `wcag2a, wcag2aa, wcag21a, wcag21aa, best-practice` — die
**WCAG-2.2-Regeln sind dort nicht eingeschaltet**. Ich habe deshalb
einen zusätzlichen Lauf mit `wcag22a, wcag22aa` und den AAA-Tags gegen
alle 29 Routen bei 390 und 1280 px gefahren (axe-core 4.14.1):

| Lauf | Verstöße |
|---|---|
| WCAG 2.2 A + AA (u. a. `target-size`, `focus-not-obscured`) | **keine** |
| AAA (`wcag2aaa`, `wcag21aaa`, `wcag22aaa`) | 58 × `color-contrast-enhanced` (7:1, AAA — kein AA-Mangel) |
| unvollständig | 58 × `color-contrast-enhanced`, 7 × `identical-links-same-purpose` |

Alles Weitere unten ist von Hand geprüft.

**Die ID-Reihe B-001 ff. dieser Datei ist eigenständig.** `OFFEN.md`
führt eine andere Reihe B-1 bis B-9 (Entscheidungsfragen an Connor).
Keine Überschneidung beabsichtigt.

**Der Stand hat sich während der Prüfung bewegt.** Die Hauptsitzung hat
parallel an `src/` gearbeitet und `dist/` neu gebaut (`komponenten.css`
10:38:49, Neubau 10:39:30 UTC). Ich habe meine Befunde danach gegen den
**neuen** Stand nachgeprüft:

| Befund | gegen den neuen Stand |
|---|---|
| B-001 Untermenü mausgebunden | **behoben**, nachgemessen, Restbefund zum Tastaturtempo bleibt |
| B-002 Video ohne Steuerung | besteht (`public/js/hrt.js:69` unverändert `film.play()`) |
| B-005 Feldrand 1,77:1 | besteht (`komponenten.css:554` unverändert `rgba(20,20,20,.26)`) |
| B-006 `.nach-oben` unsichtbar fokussierbar | besteht (`komponenten.css:1526` unverändert) |
| B-007 `aria-describedby` | besteht (0 Vorkommen in `/kontakt/` und `/raeume/`) |
| B-011 Statusmeldungen | besteht (0 × `role="status"` in `/ferienprogramm/` und `/raeume/`) |

Die übrigen Befunde beruhen auf Messungen am Stand vor dem Neubau und
sollten nach Abschluss der Fixrunde noch einmal durchlaufen werden.
Die Messskripte liegen unter
`/home/user/wachstum-h2-vorschau/pruefung/final-qa/messwerte/barrierefreiheit/`
(Rohwerte) und die Fokusaufnahmen unter
`/home/user/wachstum-h2-vorschau/pruefung/final-qa/screenshots/fokus/`.

---

## 1. WCAG 2.2 AA — Kriterium für Kriterium

Stufe A und AA vollständig. AAA nur dort, wo gemessen wurde.
`BESTANDEN` steht nur, wo ich wirklich gemessen habe.

### Wahrnehmbar

| Nr. | Kriterium | Stufe | Status | Beleg |
|---|---|---|---|---|
| 1.1.1 | Nicht-Text-Inhalt | A | **FEHLGESCHLAGEN** | B-003: 5 Sprite-Icons je Seite ohne `aria-hidden` stehen als namenlose Grafik im Baum. 64 `<img>`: alle mit `alt`, 12 davon leer und sämtlich in `aria-hidden`-Hüllen (dekorativ, korrekt) |
| 1.2.1 | Nur-Audio / Nur-Video (aufgezeichnet) | A | **FEHLGESCHLAGEN** | B-002: `marke.mp4` auf `/hrt/` ohne Textalternative |
| 1.2.2 | Untertitel (aufgezeichnet) | A | NICHT ANWENDBAR | einziges Video ist tonlos (`mozHasAudio` false, keine Tonspur) |
| 1.2.3 | Audiodeskription o. Volltext | A | **FEHLGESCHLAGEN** | wie 1.2.1 |
| 1.2.4 | Untertitel (live) | AA | NICHT ANWENDBAR | keine Live-Medien |
| 1.2.5 | Audiodeskription | AA | **FEHLGESCHLAGEN** | wie 1.2.1 |
| 1.3.1 | Info und Beziehungen | A | BESTANDEN mit Vorbehalt | Überschriftenbaum auf allen 29 Seiten sauber (genau ein `h1`, keine übersprungene Stufe); Landmarks eindeutig; Tabellen mit `scope`. Vorbehalt: B-004 (HRT-Tabelle ≤ 760 px verliert die Spaltenkopf-Zuordnung) |
| 1.3.2 | Bedeutungstragende Reihenfolge | A | BESTANDEN | Tabwanderung auf 29 Routen × 3 Engines, kein `tabindex > 0`, keine Umsortierung per CSS, die die Lesefolge bricht |
| 1.3.3 | Sensorische Eigenschaften | A | BESTANDEN | keine Anweisung der Art „der Knopf rechts" gefunden |
| 1.3.4 | Ausrichtung | AA | BESTANDEN | keine `@media (orientation: …)`-Sperre im gesamten CSS |
| 1.3.5 | Zweck der Eingabe bestimmen | AA | BESTANDEN | `autocomplete` auf allen Feldern, für die ein Token existiert (`name`, `email`, `tel`); Honigtopf `off` |
| 1.4.1 | Benutzung von Farbe | A | **FEHLGESCHLAGEN** | B-007: Fehlerzustand der Felder nur über Randfarbe |
| 1.4.2 | Audio-Steuerung | A | NICHT ANWENDBAR | keine Tonwiedergabe |
| 1.4.3 | Kontrast (Minimum) | AA | BESTANDEN | axe sauber; zusätzlich `werkzeuge/kontrast-foto.cjs`: 104 Textstellen an echten Bildpunkten über Fotos gemessen, keine Unterschreitung |
| 1.4.4 | Textgröße ändern | AA | BESTANDEN | `<meta viewport>` ohne `user-scalable=no` und ohne `maximum-scale`; 320 px ohne Verlust (s. 1.4.10) |
| 1.4.5 | Schriftgrafiken | AA | BESTANDEN | Fließtext nirgends als Bild; Logo ist Ausnahme nach Kriterium |
| 1.4.10 | Reflow | AA | BESTANDEN | 29 Routen bei 320 px in Chromium **und** WebKit: `scrollWidth == clientWidth == 320` auf jeder Seite, 0 abgeschnittene Textkästen. Zusätzlich 320 × 256 px (= 1280 × 1024 bei 400 %): ebenfalls kein waagerechter Überlauf |
| 1.4.11 | Nicht-Text-Kontrast | AA | **FEHLGESCHLAGEN** | B-005 (Feldränder 1,77:1). Fokusringe dagegen bestanden, s. 2.4.7 |
| 1.4.12 | Textabstand | AA | BESTANDEN | mit `line-height:1.5`, `letter-spacing:.12em`, `word-spacing:.16em`, `margin-bottom:2em` auf allen 29 Routen: weiterhin `scrollWidth == 320`, 0 abgeschnittene Kästen |
| 1.4.13 | Inhalt bei Hover oder Fokus | AA | BESTANDEN (nachgeprüft) | B-001 war fehlgeschlagen und wurde während meiner Prüfung behoben: Untermenü öffnet jetzt auch bei `:focus-within`, Escape schließt es und gibt den Fokus zurück. Restbefund zum Tastaturtempo s. B-001 |

### Bedienbar

| Nr. | Kriterium | Stufe | Status | Beleg |
|---|---|---|---|---|
| 2.1.1 | Tastatur | A | BESTANDEN (nachgeprüft) | B-001 war fehlgeschlagen (11 Links unerreichbar) und wurde während meiner Prüfung behoben. Nachgemessen: **11 von 11** Untermenülinks in 22 Tabs erreicht. Restbefund: bei 0 ms Tastenabstand wird das Untermenü übersprungen (B-001) |
| 2.1.2 | Keine Tastaturfalle | A | BESTANDEN | 1604 Fokusstopps (1280 px) + 1378 (390 px) durchlaufen, keine Falle; die eine gewollte Falle im Mobilmenü ist sauber (B-010) |
| 2.1.4 | Tastenkürzel aus Einzelzeichen | A | NICHT ANWENDBAR | kein `accesskey`, keine Einzeltastenbindung |
| 2.2.1 | Zeiteinteilung anpassbar | A | NICHT ANWENDBAR | keine Zeitbegrenzung |
| 2.2.2 | Pausieren, Stoppen, Ausblenden | A | **FEHLGESCHLAGEN** | B-002: `marke.mp4`, 6,4 s, startet von selbst, keine Steuerung |
| 2.3.1 | Dreimaliges Blitzen | A | BESTANDEN | keine blitzenden Inhalte im Animationsinventar |
| 2.4.1 | Blöcke umgehen | A | BESTANDEN | Sprunglink `#inhalt` ist auf allen 29 Routen der erste Tabstopp, sichtbar bei Fokus (gemessen: 8 / 8 px, 195 × 59 px, Ring 2 px bei 5,50:1), springt in `<main id="inhalt">` |
| 2.4.2 | Seite mit Titel | A | BESTANDEN | 29 eigene `<title>` |
| 2.4.3 | Fokus-Reihenfolge | A | BESTANDEN mit Vorbehalt | Reihenfolge folgt der Leserichtung; die Rückwärtssprünge sind Spaltenwechsel in zweispaltigen Listen. Vorbehalt: B-006 (unsichtbarer Tabstopp) |
| 2.4.4 | Linkzweck (im Kontext) | A | BESTANDEN mit Vorbehalt | kein Link ohne zugänglichen Namen. Vorbehalt: B-008 (16 × „Größe wählen", 4 × „Mehr dazu") |
| 2.4.5 | Verschiedene Wege | AA | BESTANDEN | Hauptnavigation + Brotkrumen + vollständige Fußzeilennavigation + Abschnittsnavigation |
| 2.4.6 | Überschriften und Beschriftungen | AA | BESTANDEN mit Vorbehalt | Überschriften beschreiben ihren Abschnitt; Vorbehalt B-012 (132 gleichlautende `h5` auf `/cookie-richtlinie-eu/`) |
| 2.4.7 | Fokus sichtbar | AA | **FEHLGESCHLAGEN** | B-006: `.nach-oben` bekommt Fokus bei `opacity: 0`. Sonst überall sichtbar, an Bildpunkten gemessen (Tabelle in §3) |
| 2.4.11 | Fokus nicht verdeckt (Minimum) | AA | BESTANDEN | 1445 Fokusstopps (Chromium 1280), 1298 (Chromium 390), 1343 (WebKit 390) je einzeln gegen alle `fixed`/`sticky`-Elemente gerechnet: **kein** Stopp außerhalb der Kopfzeile ist ganz verdeckt. Einziger Teiltreffer: `.hrt-vergleich` auf `/hrt/`, 77 px von 1591 px = 5 % unter der Kopfzeile |
| 2.4.12 | Fokus nicht verdeckt (erweitert) | AAA | **FEHLGESCHLAGEN** | derselbe Teiltreffer verletzt die AAA-Fassung („gar nicht verdeckt") |
| 2.4.13 | Fokusdarstellung | AAA | BESTANDEN | Umriss durchgehend 2 CSS-px (an Bildpunkten bei `deviceScaleFactor: 3` nachgemessen: 6 Gerätepunkte), Kontrast 3,10 – 5,50:1 |
| 2.5.1 | Zeigergesten | A | BESTANDEN | keine Pfad- oder Mehrpunktgeste; die Wischleisten sind gewöhnliche Scrollbereiche des Browsers |
| 2.5.2 | Zeigerabbruch | A | BESTANDEN | kein `mousedown`-, `pointerdown`- oder `touchstart`-Handler im ausgelieferten JavaScript |
| 2.5.3 | Beschriftung im Namen | A | BESTANDEN | sichtbarer Text ist überall im zugänglichen Namen enthalten |
| 2.5.4 | Bewegungsaktivierung | A | NICHT ANWENDBAR | keine Geräte-Bewegungssteuerung |
| 2.5.7 | Ziehbewegungen | AA | BESTANDEN | keine ziehpflichtige Bedienung. Wischleiste `/hrt/` bei 320 px gemessen: der letzte von 6 Punkten liegt bei x = 617 außerhalb des 320 px breiten Bandes; nach `focus()` scrollt das Band auf `scrollLeft: 456`, der Punkt steht bei x = 161 **vollständig im Bild**. Bildlupe über Enter bedienbar (B-016) |
| 2.5.8 | Zielgröße (Minimum) | AA | BESTANDEN | Projektwerkzeug: alle Klickflächen ≥ 44 × 44 px; axe `target-size` (wcag22aa) zusätzlich ohne Treffer. Bekannte Ausnahme Cookie-Tabelle 24 px (Runde 17, abgenommen) |

### Verständlich

| Nr. | Kriterium | Stufe | Status | Beleg |
|---|---|---|---|---|
| 3.1.1 | Sprache der Seite | A | BESTANDEN | `lang="de"` auf allen 29 Routen |
| 3.1.2 | Sprache von Teilen | AA | BESTANDEN | kein fremdsprachiger Abschnitt gefunden, der eine Auszeichnung bräuchte |
| 3.2.1 | Bei Fokus | A | BESTANDEN | kein Kontextwechsel bei Fokus (1604 Stopps durchlaufen, keine Navigation ausgelöst) |
| 3.2.2 | Bei Eingabe | A | BESTANDEN | `change` am Ferien-Auswahlfeld blendet nur Zusatzfelder ein, kein Kontextwechsel |
| 3.2.3 | Konsistente Navigation | AA | BESTANDEN | identische Kopf- und Fußnavigation auf allen 29 Routen, identische Tabfolge der ersten 11 Stopps |
| 3.2.4 | Konsistente Erkennung | AA | BESTANDEN | gleiche Bauteile tragen gleiche Namen |
| 3.2.6 | Konsistente Hilfe | A | BESTANDEN | Reihenfolge der Hilfsangebote auf allen 29 Routen erhoben: 28 Seiten tragen exakt `Kopf:/kontakt/ > Kopf:/kontakt/?thema=probetraining > Fuss:/kontakt/ > Fuss:mailto > Fuss:tel`. `/hrt/` **ergänzt** eine Rufnummer in der Kopfzeile, ändert aber die relative Reihenfolge der wiederkehrenden Angebote nicht — das Kriterium bleibt erfüllt |
| 3.3.1 | Fehlererkennung | A | BESTANDEN mit Vorbehalt | Browser-eigene Prüfung greift auf allen 4 Formularen (gemessen über `validity` und `validationMessage`). Vorbehalt: B-007, nach Wegklicken der Blase bleibt nur Farbe |
| 3.3.2 | Beschriftungen oder Anweisungen | A | BESTANDEN mit Vorbehalt | alle 42 Felder mit `<label for>`. Vorbehalt: B-009 (Pflichtfelder optisch nicht gekennzeichnet) |
| 3.3.3 | Fehlerempfehlung | AA | BESTANDEN | Browsertexte nennen die nötige Korrektur |
| 3.3.4 | Fehlervermeidung (rechtlich …) | AA | NICHT ANWENDBAR | kein rechtsverbindlicher Abschluss auf dieser Seite; der Shop liegt auf fremder Domain |
| 3.3.7 | Redundante Eingabe | A | NICHT ANWENDBAR | kein mehrstufiger Vorgang |
| 3.3.8 | Barrierefreie Authentifizierung | AA | NICHT ANWENDBAR | keine Anmeldung |

### Robust

| Nr. | Kriterium | Stufe | Status | Beleg |
|---|---|---|---|---|
| 4.1.2 | Name, Rolle, Wert | A | BESTANDEN mit Vorbehalt | Barrierebaum aller 29 Routen: **kein** Knoten mit Rolle `link`, `button`, `checkbox`, `textbox`, `combobox`, `option` ohne zugänglichen Namen. Genau 29 × `banner`, 29 × `main`, 29 × `contentinfo` — keine doppelte Landmark. Klappelemente korrekt: 12 × `DisclosureTriangle` mit Namen und `expanded=false` auf `/hrt/`. Vorbehalt: B-016 (Lupendialog ohne Namen) |
| 4.1.3 | Statusmeldungen | AA | **FEHLGESCHLAGEN** | B-011: `/ferienprogramm/` und `/raeume/` schreiben die Bestätigung in einen stillen `<p>` |

**Bilanz Stufe A und AA:** 7 Kriterien noch fehlgeschlagen —
1.1.1, 1.2.1 / 1.2.3 / 1.2.5, 1.4.1, 1.4.11, 2.2.2, 2.4.7, 4.1.3.
Drei davon (1.2.1, 1.2.3, 1.2.5) und zusätzlich 2.2.2 gehen auf **eine
einzige Ursache** zurück: den Markenfilm auf `/hrt/`. Ein sichtbarer
Abspiel- und Pausenknopf dort — wie ihn `/gewaltpraevention/` bereits
hat — schließt vier der sieben auf einmal.

2.1.1 und 1.4.13 standen zu Prüfungsbeginn ebenfalls auf
fehlgeschlagen und sind während der Prüfung behoben und von mir
nachgemessen worden.

---

## 2. Befunde

### B-001 · Untermenü „Leistungen" war mausgebunden — während meiner Prüfung behoben, nachgeprüft, ein Rest bleibt

| | |
|---|---|
| Priorität | P1 hoch → **Rest P3** |
| Seite | alle 29 Routen (Kopfzeile) |
| Komponente | `src/styles/komponenten.css:98, 118–119` (vormals `:91`), `src/layouts/Grundlayout.astro:100–126` |
| Browser | Chromium, Firefox, WebKit |
| Bildschirm | ≥ 1000 px (Schreibtischnavigation) |
| Kriterien | 2.1.1 Tastatur (A), 1.4.13 Inhalt bei Hover oder Fokus (AA) |
| Status | **BEHOBEN UND ERNEUT GETESTET**, mit Restbefund |

> **Zum Ablauf, der Ehrlichkeit halber.** Ich habe diesen Befund an
> einem Stand gemessen, an dem er bestand. Während meiner Prüfung hat
> die Hauptsitzung `src/` geändert und `dist/` neu gebaut
> (`komponenten.css` 10:38:49, Neubau 10:39:30). Ich habe danach
> nachgeprüft. Was unten als Befund steht, ist nach dem Neubau erneut
> gemessen.

**Ursprünglicher Befund (jetzt behoben)**
`.site-nav .has-sub:hover .sub-menu{…}` war die einzige Öffnungsregel.
Tabkette von `/` bei 1280 px, Stopps 0–10: Sprunglink, Logo, Home,
Über uns, Räume mieten, Leistungen, Shop, Aktuelle Seminare, Kontakt,
Warenkorb, Probetraining — **kein** Untermenülink darin, in Chromium
wie in Firefox. 11 Links waren mit der Tastatur nicht erreichbar.

**Nachprüfung am neuen Stand — bestanden**

| Punkt | Messung |
|---|---|
| Öffnungsregel | `komponenten.css:118–119` öffnet jetzt bei `:hover` **und** `:focus-within` |
| Untermenü bei Fokus auf „Leistungen" | nach 600 ms `visibility: visible`, `opacity: 1` |
| Nächster Tabstopp | „Wh2-next Level Fortbildung" — **im Untermenü** |
| Alle Links erreichbar | **11 von 11** in 22 Tabs |
| Escape (1.4.13 Abweisbarkeit) | schließt das Untermenü (`data-untermenue-zu` wird gesetzt, `visibility: hidden`) und gibt den Fokus an „Leistungen" zurück |

2.1.1 und 1.4.13 sind damit erfüllt.

**Restbefund (P3): bei sehr schnellem Tabben wird das Untermenü übersprungen**

`.sub-menu` trägt `transition: opacity .2s, transform .2s,
**visibility 0s linear 0.2s**`. Die Sichtbarkeit springt also erst
**200 ms nach** dem Fokussieren um. Solange sie `hidden` ist, sind die
Links nicht fokussierbar, und der nächste Tabdruck geht daran vorbei.

Gemessen, Pause zwischen den beiden Tastendrücken:

| Pause | nächster Stopp nach „Leistungen" |
|---|---|
| **0 ms** | „Shop" — **Untermenü übersprungen** |
| 50 ms | „Wh2-next Level Fortbildung" ✓ |
| 100 / 150 / 200 / 300 / 500 ms | „Wh2-next Level Fortbildung" ✓ |

**Einordnung** Einzelne, bewusste Tastendrücke liegen über 100 ms
auseinander — da greift es. Kritisch ist die **gedrückt gehaltene
Tabtaste**: die Tastenwiederholung vieler Systeme liegt bei etwa
30 ms und damit unter der Schwelle. Wer sich so durch die Seite
bewegt, läuft am Untermenü vorbei.

**Vorschlag** `visibility` aus der Verzögerung herausnehmen, also
`transition: opacity .2s, transform .2s;` und `visibility` entweder
ohne Verzögerung schalten oder ganz weglassen und das Schließen über
`opacity` plus `pointer-events` lösen. Die Einblendung sieht
unverändert aus, die Fokussierbarkeit ist aber sofort da.

---

### B-002 · Der Markenfilm auf `/hrt/` startet von selbst, läuft 6,4 s und lässt sich nicht anhalten

| | |
|---|---|
| Priorität | P1 hoch |
| Seite | `/hrt/` |
| Komponente | `dist/js/hrt.js:65–72`, `<video class="hrt-film" data-film>` |
| Browser | Chromium (Firefox zusätzlich: eigener Tabstopp, s. B-013) |
| Bildschirm | alle |
| Kriterien | 2.2.2 Pausieren/Stoppen/Ausblenden (A), 1.2.1 / 1.2.3 / 1.2.5 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/hrt/` öffnen, ohne „Bewegung reduzieren" im Betriebssystem.
2. Nichts tun.

**Erwartet** Entweder läuft nichts ohne Zutun, oder es gibt einen
sichtbaren Weg, es anzuhalten.

**Tatsächlich** Der Film startet, sobald er geladen ist — nicht einmal
abhängig davon, ob er im Bild ist. Es gibt keine Steuerung und keinen
Knopf irgendwo auf der Seite, der ihn anhält.

**Gemessen**
- `video.duration = 6.4` s — **1,4 s über der 5-Sekunden-Grenze** von 2.2.2.
- `paused = false` 2,5 s nach dem Laden, `currentTime = 3.1`.
- `controls = false`, `loop = false`, `autoplay`-Attribut nicht gesetzt
  (JavaScript startet ihn), `muted = true`, keine Tonspur
  (`mozHasAudio = false`), 0 `<track>`.
- Kein Knopf auf der Seite, dessen Text oder Klasse auf
  Video/Pause/Stopp/Anhalten passt (Suche über alle `button` und
  `[role=button]`: 0 Treffer).
- `aria-label` des `<video>`: `null`. Damit ist auch keine
  Textalternative für ein reines Videoinhalt da (1.2.1).

**Was dafür spricht, dass es nicht schlimm ist** Tonlos, einmalig,
und unter `prefers-reduced-motion: reduce` **bleibt er stehen**
(gemessen: `paused = true`). Das ist sauber gebaut.

**Was den Befund trotzdem stehen lässt** 2.2.2 ist Stufe A und kennt
die Ausnahme „reduzierte Bewegung eingestellt" nicht. Die Mehrheit der
Besucher hat die Einstellung nicht.

**Vermutete Ursache** `dist/js/hrt.js:66–72` — `film.play()` ohne
jede Steuerungsmöglichkeit. `/gewaltpraevention/` macht es bereits
richtig: dort gibt es einen Knopf „Video abspielen"
(`src/pages/gewaltpraevention/index.astro:67`). Derselbe Weg würde
hier beide Kriterien auf einmal erledigen.

---

### B-003 · Fünf Sprite-Icons je Seite stehen als namenlose Grafik im Barrierebaum

| | |
|---|---|
| Priorität | P3 klein |
| Seite | alle 29 Routen |
| Komponente | `src/components/Sprite.astro`, `<svg class="icon">` |
| Browser | Chromium (einzige Engine mit auslesbarem Baum) |
| Bildschirm | 1280 × 900 |
| Kriterien | 1.1.1 Nicht-Text-Inhalt (A) |
| Status | FEHLGESCHLAGEN |

**Gemessen** Im vollständigen Barrierebaum (CDP) aller 29 Routen stehen
**165 Knoten mit Rolle `image`, ohne Namen und nicht ignoriert**.
Aufgelöst auf das DOM sind das je Seite:

| Icon | Ort | `aria-hidden` |
|---|---|---|
| `#i-cart` | Warenkorbknopf in der Kopfzeile | nicht gesetzt |
| `#i-facebook` | Fußzeile | nicht gesetzt |
| `#i-instagram` | Fußzeile | nicht gesetzt |
| `#i-youtube` | Fußzeile | nicht gesetzt |
| `#i-chevron` | Link „Leistungen" | nicht gesetzt |

Auf `/` kommen 11 × `#i-chevrons` der Indexliste dazu (16 statt 5).

**Erwartet** Dekorative Icons tragen `aria-hidden="true"` und
verschwinden aus dem Baum — so wie es **41 andere `.icon`-SVG** auf
derselben Seite bereits tun. Die Umsetzung ist also nur uneinheitlich,
nicht unbekannt.

**Warum axe das nicht findet** Die Regel `svg-img-alt` greift nur bei
`role="img"`. Ohne Rolle sieht axe nichts.

**Warum nur P3** Die umgebenden Links tragen alle einen Namen
(`aria-label="Facebook"`, `aria-label="Warenkorb im Shop öffnen"`).
Wie stark eine namenlose Grafik in einem benannten Link stört, hängt
vom Vorleseprogramm ab — das konnte ich hier nicht ausprobieren.

---

### B-004 · HRT-Vergleichstabelle ≤ 760 px: die Wegnamen kommen an, die Spaltenkopf-Zuordnung geht verloren

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/hrt/` |
| Komponente | `src/styles/seiten/hrt.css:634–675`, `src/pages/hrt/index.astro:413–…` |
| Browser | Chromium (Firefox/WebKit nicht prüfbar, s. u.) |
| Bildschirm | ≤ 760 px, gemessen bei 390 × 900 |
| Kriterien | 1.3.1 Info und Beziehungen (A) |
| Status | FEHLGESCHLAGEN (Teilaspekt), der bewusste Abtausch aus Runde 19 hält im Übrigen |

Dies ist der in Runde 19 bewusst eingegangene Abtausch. Er war zu
prüfen, nicht zu glauben. Ergebnis:

**Die gute Hälfte — gemessen, bestätigt.** `content: attr(data-weg)`
**landet tatsächlich im zugänglichen Namen**. Bei 390 px lauten die
Zellen im Barrierebaum:

```
row "Für wen  Weg 1 · online Ihr ganzes Team  Weg 2 · vor Ort …"
  rowheader "Für wen"
  cell "Weg 1 · online Ihr ganzes Team"
  cell "Weg 2 · vor Ort Ihr Team, mit Beispielen aus Ihrem Haus"
  cell "Weg 3 · in Büdelsdorf Sie allein, zu zweit oder mit …"
```

Die Behauptung im CSS-Kommentar („Die Wegnamen aus data-weg stehen im
Barrierebaum, weil erzeugte Inhalte dort landen") stimmt. Gemessen:
21 `StaticText`-Knoten mit Wegnamen bei 390 px gegenüber 6 bei 1280 px.

**Die zweite gute Nachricht.** `display: block` nimmt der Tabelle in
Chromium **nicht** die Tabellenrollen. Gemessen:

| | 1280 px | 390 px |
|---|---|---|
| `table` | 1 | 1 |
| `row` | 7 | 6 |
| `rowheader` | 6 | 6 |
| `cell` | 19 | 18 |
| `columnheader` | **3** | **0** |

**Der Verlust.** Die drei `columnheader` sind weg, weil
`.hrt-vergleich thead{ display:none }` greift. Damit hat die Tabelle
unter 760 px keine Spaltenköpfe mehr, die ein Vorleseprogramm per
Tabellennavigation ansagen könnte. Die Information ist nur noch im
*Namen* jeder Zelle — das trägt beim fortlaufenden Lesen, nicht beim
Springen von Zelle zu Zelle.

**Was ich nicht prüfen konnte, und das ist hier der Kern.** Dass
Chromium die Tabellenrollen trotz `display: block` behält, ist eine
**Eigenschaft von Chromium**. Firefox und WebKit geben ihren
Barrierebaum nur über Plattform-APIs heraus, die hier nicht laufen.
Ob die Tabelle dort zu `generic` wird und damit auch die `rowheader`
verliert, ist **NICHT GETESTET**. Das ist das eigentliche Risiko des
Abtauschs, und es bleibt offen.

**Vorschlag** `role="table"`, `role="row"`, `role="rowheader"`,
`role="cell"` explizit setzen. Der CSS-Kommentar nennt als Grund
dagegen, dass `html-validate` sie als überflüssig anmeckert — das ist
eine Werkzeugmeinung über statisches Markup, kein Argument gegen die
Nutzer. Die Regel lässt sich für diese Tabelle abschalten.

---

### B-005 · Formularfeldränder haben 1,77:1 — zu wenig, um das Feld zu erkennen

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/kontakt/`, `/ferienprogramm/`, `/raeume/`, `/bestellung_bestaetigen__absenden/` |
| Komponente | `src/styles/komponenten.css:517–527` (`.field-input`) |
| Browser | Chromium |
| Bildschirm | 1280 × 900 |
| Kriterien | 1.4.11 Nicht-Text-Kontrast (AA) |
| Status | FEHLGESCHLAGEN |

**Erwartet** Mindestens 3:1 zwischen dem Feldrand und seiner Umgebung —
der Rand ist das Einzige, was ein Eingabefeld als Eingabefeld ausweist.

**Gemessen**

| | Wert |
|---|---|
| Rand | `rgba(20,20,20,.26)`, 1 px → ergibt `rgb(187,187,186)` auf Papier |
| Umgebung `--paper` `#F5F5F4` | **1,77:1** |
| Umgebung `--paper-soft` `#EDEDEB` | **1,76:1** |
| Betroffen | 20 sichtbare Felder auf 4 Formularen |

Die Füllung des Feldes ist `#fff` gegen `--paper` `#F5F5F4` — das sind
**1,02:1** und trägt zur Erkennbarkeit nichts bei. Es bleibt allein der
Rand.

**Vermutete Ursache** `src/styles/komponenten.css:525`:
`border:1px solid rgba(20,20,20,.26); background:#fff;`
Der Kommentar darüber hält fest, dass 12 % zu wenig waren und auf 26 %
erhöht wurde. Der Schritt war richtig, reicht aber nicht: für 3:1 auf
`#F5F5F4` braucht es etwa **48 % Deckkraft** (`rgba(20,20,20,.48)`,
rechnerisch 3,05:1) oder eine feste Farbe um `#767676`.

**Hinweis** Der Fokuszustand ist davon nicht betroffen — fokussiert
liegt ein 2-px-Umriss in `--copper-dim` mit 5,50:1 um das Feld
(an Bildpunkten nachgemessen, s. §3).

---

### B-006 · „Zurück nach oben" bekommt den Fokus, obwohl der Knopf unsichtbar ist

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | 21 der 29 Routen (alle mit `.nach-oben`, ab 1120 px Breite) |
| Komponente | `src/styles/komponenten.css:1490–1505` |
| Browser | Chromium |
| Bildschirm | ≥ 1120 px, gemessen bei 1280 × 800 |
| Kriterien | 2.4.7 Fokus sichtbar (AA), 2.4.3 Fokus-Reihenfolge (A) |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/aktuelle-kurse/` bei 1280 px öffnen, nicht scrollen.
2. Tab drücken, bis der Fokus den Knopf erreicht (gemessen: 64. Stopp).

**Erwartet** Entweder ist der Knopf zu sehen, wenn er den Fokus hat,
oder er ist nicht in der Tabfolge.

**Tatsächlich** Der Fokus landet auf einem Knopf, von dem nichts zu
sehen ist. `Enter` funktioniert trotzdem und springt nach oben
(gemessen: `scrollY` 6269 → 0).

**Gemessen**

| Zustand | `opacity` | `display` | `pointer-events` | in der Tabfolge |
|---|---|---|---|---|
| `scrollY = 0` | `0` | `grid` | `none` | **ja** |
| `scrollY = 1500` | `0` | `grid` | `none` | **ja** |
| `scrollY = 2500` (Klasse `.sichtbar`) | `1` | `grid` | `auto` | ja |

- Betroffen: 21 Routen. Auf 12 davon ist er beim Erreichen noch ganz
  unsichtbar, auf 9 gerade im Übergang (gemessen `opacity: 0.2648`).
- `aria-hidden` nicht gesetzt, `tabindex` nicht gesetzt, `inert` nicht
  gesetzt — es gibt also nichts, was ihn aus dem Baum oder der Tabfolge
  nähme.
- Am Handy tritt es nicht auf: unter 1120 px ist `display: none`, und
  die Fußzeile trägt stattdessen `.foot-oben`.

**Vermutete Ursache** `src/styles/komponenten.css:1497`:
`opacity:0; … pointer-events:none;` — `opacity: 0` nimmt ein Element
nicht aus der Tabfolge. Nötig wäre zusätzlich `visibility: hidden`
(und beim Einblenden `visibility: visible`) oder `inert`.

---

### B-007 · Der Fehlerzustand eines Feldes wird nur über die Randfarbe gezeigt

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/kontakt/`, `/ferienprogramm/`, `/raeume/` |
| Komponente | `src/styles/komponenten.css:534` (`.field-input:user-invalid`) |
| Browser | Chromium |
| Bildschirm | 1280 × 900 |
| Kriterien | 1.4.1 Benutzung von Farbe (A), 3.3.1 Fehlererkennung (A, mit Vorbehalt) |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/kontakt/` öffnen, nichts ausfüllen, „Nachricht senden" drücken.
2. Die Blase des Browsers wegklicken.

**Erwartet** Nach dem Wegklicken ist weiter erkennbar, welche Felder
fehlen — nicht nur an der Farbe.

**Tatsächlich** Es bleibt allein ein rötlicher Rand.

**Gemessen** (Absenden war durch `page.route()` blockiert, es ging
nichts hinaus)
- 4 von 4 Pflichtfeldern melden `validity.valid = false` mit einer
  `validationMessage`. Die Browserprüfung greift also.
- `aria-invalid`: auf **keinem** Feld gesetzt — weder vor noch nach dem
  Absenden.
- `aria-describedby`: auf **keinem** Feld gesetzt. Es gibt im gesamten
  Markup der drei Formulare kein einziges `aria-describedby`.
- Kein Fehlertext im DOM (`.fehler`, `.error`, `[data-fehler]`: 0 Knoten).
- Klassen der Felder nach dem Absenden unverändert `field-input`.
- Der Fokus springt korrekt auf das erste ungültige Feld
  (gemessen: `input#name`).
- Farbwechsel `rgba(20,20,20,.26)` → `#9B2C12`: **3,94:1** zueinander.
  Als *Zustandswechsel* nach 1.4.11 also ausreichend — als *einziges*
  Mittel nach 1.4.1 nicht.

**Hinweis zur Einordnung** 3.3.1 ist durch die Browserblase erfüllt,
solange sie steht. Sie ist flüchtig, und danach bleibt nur Farbe. Ein
`aria-invalid="true"` plus ein Fehlertext mit `aria-describedby` würde
beide Kriterien dauerhaft erfüllen.

**Nebenbefund zur Sprache** In dieser Umgebung lauten die Blasentexte
„Please fill out this field." Das ist **kein Mangel der Seite**: die
Sprache der Blase folgt der Oberflächensprache des Browsers, nicht dem
`lang` der Seite. Bei einem deutsch eingestellten Browser steht dort
Deutsch. Ich führe es nur auf, damit die Messung nachvollziehbar ist.

---

### B-008 · Sechzehnmal „Größe wählen", viermal „Mehr dazu"

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/shop/`, `/nextlevel/`, `/hrt/`, `/wh2-selfness-b2b/` |
| Komponente | Produktkarten in `src/pages/shop/`, Verweise in `src/pages/nextlevel/` |
| Browser | Chromium |
| Bildschirm | 1280 × 900 |
| Kriterien | 2.4.4 Linkzweck im Kontext (A, grenzwertig), 2.4.9 Linkzweck allein (AAA, verfehlt) |
| Status | FEHLGESCHLAGEN (2.4.9), BESTANDEN mit Vorbehalt (2.4.4) |

**Gemessen** Links mit gleichem Namen und verschiedenen Zielen:

| Seite | Name | Anzahl | Ziele |
|---|---|---|---|
| `/shop/` | „Größe wählen" | **16** | 16 verschiedene Produktseiten |
| `/shop/` | „Versand" | 17 | `#lieferung` und `/versand__lieferung/` |
| `/nextlevel/` | „Mehr dazu" | 4 | `#gewaltdynamik`, `#sdk`, `/gewaltpraevention/`, `/deeskalation-amt/` |
| `/hrt/` | „Zu den Terminen" | 2 | `#offen`, `#termine` |
| `/coaching/` | „schreibe uns" | 2 | zwei `mailto:` mit verschiedenem Betreff |

**Erwartet** Wer sich die Linkliste einer Seite ausgeben lässt — eine
der häufigsten Arbeitsweisen mit einem Vorleseprogramm —, kann die
Links auseinanderhalten.

**Tatsächlich** Auf `/shop/` stehen dort 16 identische Einträge
„Größe wählen" und 17 identische „Versand".

**Einordnung** 2.4.4 erlaubt ausdrücklich den Kontext (die Produktkarte
mit der Überschrift darüber), ist also formal erfüllt. „Mehr dazu" auf
`/nextlevel/` ist der schwächste Fall: die vier Links führen an vier
sehr verschiedene Orte, zwei davon auf andere Seiten.

**Vorschlag** `aria-label="Größe wählen für Hoodie DEFENCE Grau"`.
Der sichtbare Text bleibt, wie er ist — das Gestaltungsbild ändert
sich nicht.

---

### B-009 · Pflichtfelder sind optisch nicht als solche gekennzeichnet

| | |
|---|---|
| Priorität | P3 klein |
| Seite | `/raeume/`, `/ferienprogramm/` |
| Komponente | `.field-group label` |
| Browser | Chromium |
| Bildschirm | 1280 × 900 |
| Kriterien | 3.3.2 Beschriftungen oder Anweisungen (A) |
| Status | FEHLGESCHLAGEN (schwach) |

**Gemessen** Auf `/raeume/` sind 3 von 13 Feldern `required`
(`raum-name`, `raum-mail`, `raum-ok`), 10 nicht. Kein einziges Label
trägt einen Stern, das Wort „Pflicht", „erforderlich" oder sonst eine
Kennzeichnung (geprüft über `/\*|pflicht|erforderlich|notwendig/i`:
0 Treffer auf allen 42 Feldern aller 4 Formulare).

Gekennzeichnet ist nur das Gegenteil, und auch das uneinheitlich:
„Telefon (freiwillig)" auf `/ferienprogramm/`, sonst nichts.

**Was funktioniert** Das `required`-Attribut steht im Markup und damit
im Barrierebaum. Wer vorlesen lässt, erfährt es.

**Was fehlt** Wer sieht, erfährt es erst beim Absenden. Auf `/kontakt/`
ist das harmlos (alle vier Felder sind Pflicht), auf `/raeume/` mit
3 von 13 nicht.

**Kein Farbfehler** Es ist nicht so, dass die Kennzeichnung nur farblich
wäre — sie fehlt ganz. Das ist der mildere, aber eben auch ein Mangel.

---

### B-010 · Mobilmenü — geprüft und sauber, mit einer kleinen Beobachtung

| | |
|---|---|
| Priorität | P3 klein |
| Seite | alle 29 Routen |
| Komponente | `src/layouts/Grundlayout.astro:140 ff.` |
| Browser | Chromium |
| Bildschirm | 390 × 844 |
| Kriterien | 2.1.2 (A), 4.1.2 (A) |
| Status | im Kern BESTANDEN |

Jeder geforderte Punkt einzeln gemessen:

| Punkt | Messung | Urteil |
|---|---|---|
| `aria-expanded` am Knopf | `false` → `true` → nach Escape `false` → nach Schließknopf `false` | BESTANDEN |
| `aria-controls` | `"mobilmenue"` | BESTANDEN |
| `inert` am Menü, wenn zu | `true`, dazu `aria-hidden="true"`, `visibility: hidden` | BESTANDEN |
| Hintergrund beim Öffnen | `<main>` **und** `.site-header` bekommen `inert`; `body { overflow: hidden }` | BESTANDEN |
| Fokus geht hinein | nach `Enter` auf `button.mobile-menu-close` | BESTANDEN |
| Fokusfalle | 30 × Tab: 28 Stopps im Menü, 2 auf `body` beim Umlauf, **nie** im Hintergrund | BESTANDEN |
| Shift+Tab | 8 Schritte rückwärts, 7 im Menü, 1 auf `body` | BESTANDEN |
| Escape schließt | ja | BESTANDEN |
| Fokus kommt zurück | nach Escape **und** nach Schließknopf auf `button.nav-toggle` | BESTANDEN |
| Erreichbarkeit des Knopfes | 3. Tabstopp ab Seitenanfang | BESTANDEN |

**Die Beobachtung** Das Menü trägt weder `role="dialog"` noch
`aria-modal` noch einen Namen (`aria-label` ist leer). Funktional ist
das in Ordnung — `inert` auf dem Hintergrund leistet dasselbe und
robuster als `aria-modal`. Es fehlt nur die Ansage, worin man sich
gerade befindet. `aria-label="Hauptmenü"` am Container wäre ein
Einzeiler.

**Zum Zwischenstopp auf `body`** Bei 2 von 30 Tabs liegt der Fokus
kurz auf `document.body`. Das ist der normale Umlauf des Browsers am
Kettenende; der nächste Tab ist wieder im Menü, und in den Hintergrund
kommt man nicht, weil `main` und `header` `inert` sind. Kein Mangel,
nur der Vollständigkeit halber gemessen.

---

### B-011 · Zwei Formulare bestätigen das Absenden in einem stillen Absatz

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/ferienprogramm/`, `/raeume/` |
| Komponente | `dist/js/formular.js:130–132`, `<p class="form-note">` |
| Browser | Chromium |
| Bildschirm | 1280 × 900 |
| Kriterien | 4.1.3 Statusmeldungen (AA) |
| Status | FEHLGESCHLAGEN |

**Erwartet** Nach dem Absenden wird die Bestätigung angesagt, ohne dass
der Fokus verschoben werden muss.

**Tatsächlich** Auf `/kontakt/` geschieht genau das. Auf
`/ferienprogramm/` und `/raeume/` nicht.

**Gemessen**

| Formular | `data-erfolg` | Statusbereich im Formular |
|---|---|---|
| `#kontakt-form` | `#kontakt-form-success` | `role="status" aria-live="polite"` **und** ein `role="alert"` für den Fehlerfall |
| `#signup-form` (`/ferienprogramm/`) | **nicht gesetzt** | 1 × `.form-note`, `role="status"` 0 ×, `aria-live` 0 × |
| `#raum-form` (`/raeume/`) | **nicht gesetzt** | 1 × `.form-note`, `role="status"` 0 ×, `aria-live` 0 × |

Der Ersatzweg in `dist/js/formular.js` lautet:

```js
} else if (hinweis) {
  hinweis.textContent = 'Dein Mailprogramm öffnet sich mit der fertigen Nachricht. …';
}
```

`hinweis` ist `form.querySelector('.form-note')` — ein gewöhnlicher
`<p>`. Ein `textContent`-Wechsel darin wird nicht angesagt. Das
Formular bleibt außerdem stehen, es gibt also auch optisch kaum ein
Signal.

**Was auf `/kontakt/` gut gelöst ist** Dort wird das Formular
ausgeblendet, die Meldung eingeblendet, bekommt `tabindex="-1"` und den
Fokus. Fokusverschiebung *und* `aria-live` — mehr geht nicht. Genau
das fehlt den anderen beiden.

**Nebenbefund** Ist der Honigtopf gefüllt, bricht
`dist/js/formular.js:106` nach `e.preventDefault()` mit `return` ab:
kein Versand, keine Rückmeldung. Das betrifft eher die
Interaktionsprüfung als die Barrierefreiheit, gehört aber in dieselbe
Zeile Code.

---

### B-012 · 132 gleichlautende `h5` machen die Überschriftennavigation auf `/cookie-richtlinie-eu/` unbrauchbar

| | |
|---|---|
| Priorität | P3 klein |
| Seite | `/cookie-richtlinie-eu/` |
| Komponente | erzeugter Rechtstext |
| Browser | Chromium |
| Bildschirm | 1280 × 900 |
| Kriterien | 2.4.6 Überschriften und Beschriftungen (AA) |
| Status | FEHLGESCHLAGEN (schwach) |

**Gemessen** 174 Überschriften: 1 × `h1`, 14 × `h2`, 8 × `h3`,
19 × `h4`, **132 × `h5`**. Die `h5` heißen durchweg „Name",
„Ablaufdatum", „Funktion" — pro Cookie dieselben drei. Die Hierarchie
selbst ist formal fehlerfrei (keine übersprungene Stufe).

**Einordnung** Das ist erzeugter Text des Cookie-Generators und gehört
inhaltlich zu `RESTPUNKTE.md` R-01. Ich melde nur den
Barrierefreiheits-Teil: die Überschriftenliste dieser Seite besteht zu
76 % aus drei sich wiederholenden Wörtern und taugt damit nicht mehr
zur Orientierung. Eine Definitionsliste wäre die richtige Form.

---

### B-013 · Firefox setzt einen zusätzlichen Tabstopp auf den steuerlosen Film

| | |
|---|---|
| Priorität | P3 klein |
| Seite | `/hrt/` |
| Komponente | `<video class="hrt-film">` |
| Browser | **nur Firefox** |
| Bildschirm | 1280 × 800 |
| Kriterien | 2.4.3 Fokus-Reihenfolge (A) |
| Status | FEHLGESCHLAGEN (schwach, engine-spezifisch) |

**Gemessen** Vergleich der Tabketten aller 29 Routen:

| Vergleich | abweichende Seiten |
|---|---|
| Chromium 1280 ↔ Firefox 1280 | **2** von 29 |
| Chromium 390 ↔ WebKit 390 | **1** von 29 (reine Messartefakte) |

Die einzige echte Abweichung: auf `/hrt/` hat Firefox 88 Stopps,
Chromium 87. Erste Abweichung beim 11. Stopp — Firefox fokussiert das
`<video>`, Chromium nicht. Das Element hat `controls = false` und
keinen Namen: ein Tabstopp, an dem nichts zu bedienen und nichts
anzusagen ist.

Wird B-002 durch ein sichtbares `controls` gelöst, verschwindet dieser
Befund mit.

---

### B-014 · Fokusringe auf dunklem Grund bleiben bei 3,10:1, obwohl eine hellere Farbe vorgesehen ist

| | |
|---|---|
| Priorität | P3 klein |
| Seite | alle 29 Routen (Fußzeile), `/hrt/` (Abschnitt `.hrt-dunkel`) |
| Komponente | `src/styles/komponenten.css:573–586`, `src/styles/hilfen.css:48–52`, `src/styles/global.css:7` |
| Browser | Chromium |
| Bildschirm | 1280 × 900, `deviceScaleFactor: 3` |
| Kriterien | 1.4.11 (AA) — bestanden, aber mit sehr kleinem Abstand |
| Status | FEHLGESCHLAGEN als Codefehler, BESTANDEN als Kriterium |

**Befund** Drei Fokusregeln in `komponenten.css` sind wirkungslos, weil
`src/styles/global.css:7` die Schichtreihenfolge
`@layer reset, tokens, basis, komponenten, seiten, hilfen` festlegt —
`hilfen` kommt zuletzt und gewinnt damit **unabhängig von der
Spezifität**:

| Regel in `komponenten.css` | gedacht | tatsächlich wirksam |
|---|---|---|
| `:573` `a,button,…:focus-visible{ outline:3px solid var(--copper) }` | 3 px, `#E8631F` | 2 px, `#A84413` |
| `:584–586` `.hero a, footer a, .mobile-menu a:focus-visible{ outline-color:var(--copper-light) }` | `#F0854A`, 7,7:1 auf Dunkel | `#A84413` |
| `:531` `.field-input:focus{ outline:none }` | kein Umriss am Feld | Umriss ist da (was gut ist) |

Es gewinnt durchgehend `src/styles/hilfen.css:48`:
`:focus-visible{ outline:2px solid var(--copper-dim); outline-offset:3px }`.

**An Bildpunkten nachgemessen** (Screenshot bei dreifacher Auflösung,
waagerechter Schnitt, Ringbreite jeweils 6 Gerätepunkte = **2 CSS-px**):

| Stelle | Ring | Umfeld | Kontrast |
|---|---|---|---|
| Kopfnavigation „Über uns" | `rgb(168,68,19)` | `rgb(245,245,244)` | **5,50:1** |
| Primärknopf | `rgb(168,68,19)` | `rgb(245,245,244)` | **5,50:1** |
| Warenkorbknopf | `rgb(168,68,19)` | `rgb(245,245,244)` | **5,50:1** |
| Formularfeld | `rgb(168,68,19)` | `rgb(245,245,244)` | **5,50:1** |
| Sprunglink | `rgb(168,68,19)` | `rgb(245,245,244)` | **5,50:1** |
| Fußzeile „Impressum" | `rgb(168,68,19)` | `rgb(10,10,10)` | **3,30:1** |
| `/hrt/`, Abschnitt `.hrt-dunkel` | `rgb(168,68,19)` | `rgb(8,21,23)` | **3,10:1** |

Alles über 3:1, 1.4.11 und 2.4.13 sind also erfüllt. Aber 3,10:1 ist
ein Abstand von 0,10 zur Grenze. Die vorgesehene Farbe `--copper-light`
`#F0854A` käme dort auf 7,7:1 — die Absicht war richtig, nur die
Kaskade lässt sie nicht durch.

**Warum `.auf-dunkel` nicht hilft** `hilfen.css:52` sieht
`.auf-dunkel :focus-visible, .marken :focus-visible{ outline-color:var(--copper-light) }`
vor. Die Fußzeile in `Grundlayout.astro:193` trägt aber nur
`<footer aria-label="Seitenfuß">`, keine dieser beiden Klassen. Der
Abschnitt `.hrt-dunkel` ebenfalls nicht.

---

### B-015 · Bei 400 % Zoom nimmt die angeheftete Kopfzeile 30 % der Höhe

| | |
|---|---|
| Priorität | P3 klein |
| Seite | alle 29 Routen |
| Komponente | `.site-header` |
| Browser | Chromium |
| Bildschirm | 320 × 256 (= 1280 × 1024 bei 400 %) |
| Kriterien | 1.4.10 (AA) — bestanden, Beobachtung |
| Status | BESTANDEN, aber unbequem |

**Gemessen** Bei 320 × 256 px: `scrollWidth == clientWidth == 320` auf
allen 29 Routen, kein `position: fixed`-Element. Die Kopfzeile ist
`position: sticky`, **77 px hoch** — das sind 30 % der 256 px
Fensterhöhe. Zum Lesen bleiben 179 px.

1.4.10 begrenzt die Höhe angehefteter Leisten nicht, das Kriterium ist
erfüllt. Für jemanden, der auf 400 % angewiesen ist, geht trotzdem
knapp ein Drittel des Bildschirms dauerhaft verloren. Auf `/hrt/` kommt
die Abschnittsleiste mit 65 px dazu, wenn sie klebt.

**Hinweis zur Methode** Ein erster Versuch über CDP
`Emulation.setPageScaleFactor(4)` war **untauglich** und ist verworfen:
das ist eine Lupe wie das Zusammenziehen mit zwei Fingern und ändert
den Layout-Viewport nicht (`scrollWidth` blieb 1280). Gültig ist allein
die Messung über die Fenstergröße 320 × 256.

---
### B-016 · Die Bildlupe ist sauber gebaut, trägt aber keinen Namen

| | |
|---|---|
| Priorität | P3 klein |
| Seite | `/hrt/` (3 ×), `/aktuelle-kurse/` (4 ×) |
| Komponente | `dist/js/interaktiv.js` (`.zoombar`, `dialog.lupe`) |
| Browser | Chromium |
| Bildschirm | 1280 × 900 |
| Kriterien | 4.1.2 Name, Rolle, Wert (A) |
| Status | im Kern BESTANDEN, ein Punkt offen |

Das ist der zweite Dialog der Seite neben dem Mobilmenü. Jeder Punkt
einzeln gemessen:

| Punkt | Messung | Urteil |
|---|---|---|
| Auslöser mit Tastatur erreichbar | `<img>` mit `tabindex="0"`, von `interaktiv.js` zur Laufzeit mit `role="button"` versehen — im Barrierebaum **`role=button`, `focusable=true`** | BESTANDEN |
| Name des Auslösers | „Bild vergrößern: Schulungsraum mit Stuhlreihen und Leinwand" — nennt das Bild, nicht nur die Funktion | BESTANDEN |
| Öffnen mit Enter | ja | BESTANDEN |
| Modal | `dialog.open = true`, `:modal` trifft zu → `showModal()`, also Fokusfalle und Escape vom Browser | BESTANDEN |
| Fokus geht hinein | `button.lupe-zu` „Schließen" | BESTANDEN |
| Fokusfalle | 8 × Tab: wechselt zwischen `button.lupe-zu` und dem Umlauf über `body`, verlässt den Dialog nie | BESTANDEN |
| Escape schließt | ja | BESTANDEN |
| Fokus kommt zurück | auf `img.zoombar`, also den auslösenden Knopf | BESTANDEN |
| Bild im Dialog | behält seinen `alt` | BESTANDEN |
| **Name des Dialogs** | `aria-label` **leer**, `aria-labelledby` **leer** | **fehlt** |

**Der eine offene Punkt** Ein modaler Dialog ohne Namen sagt nicht,
worin man gelandet ist. `aria-label` mit demselben Text wie der
Auslöser würde reichen.

**Nebenbei** Auslöser und Dialog entstehen erst durch JavaScript; im
ausgelieferten HTML kommt weder `zoombar` noch `<dialog>` vor. Ohne
JavaScript fehlt die Vergrößerung, das Bild selbst bleibt sichtbar —
saubere schrittweise Verbesserung, kein Mangel.

---


## 3. Was gemessen wurde — Umfang

| Prüfung | Umfang | Werkzeug |
|---|---|---|
| Tabwanderung | 29 Routen × (Chromium 1280, Chromium 390, Firefox 1280, WebKit 390) | Tastendruck für Tastendruck, Zustand nach jedem Stopp ausgelesen |
| Fokusring, Verdeckung, Hintergrund | 1604 Stopps (Chromium 1280) + 1378 (Chromium 390) | je Stopp: Umrissfarbe/-breite, Hintergrundkette, 42-Punkt-Rasterabtastung mit `elementFromPoint` |
| Fokus nicht verdeckt (2.4.11) | 1445 + 1298 + 1343 Stopps | Überlappung mit jedem `fixed`/`sticky`-Element in px |
| Barrierebaum | 29 Routen, vollständig | CDP `Accessibility.getFullAXTree` |
| Überschriften, Landmarks, Bilder, SVG, Tabellen | 29 Routen × 2 Breiten | DOM-Erhebung |
| Formulare | 4 Formulare, 42 Felder, Validierung ausgelöst | `page.route()`-Sperre, nichts versandt |
| Mobilmenü | 10 Einzelpunkte | je Punkt eigene Messung |
| Bildlupe (`dialog.lupe`) | 10 Einzelpunkte | je Punkt eigene Messung |
| Klappelemente | 14 `<details>` auf `/hrt/` | DOM + Barrierebaum |
| Wischleiste mit der Tastatur | `/hrt/` bei 320 px | Scrollposition vor und nach `focus()` |
| Konsistente Hilfe (3.2.6) | 29 Routen | Reihenfolge der Hilfsangebote je Seite verglichen |
| Reflow 320 px | 29 Routen × Chromium, WebKit | `scrollWidth`, abgeschnittene Kästen |
| Reflow 320 × 256 px | 29 Routen | wie oben |
| Textabstand 1.4.12 | 29 Routen | CSS eingespritzt, dann gemessen |
| Reduzierte Bewegung | 29 Routen × `reduce` und `no-preference` | Sichtbarkeitsvergleich |
| Nicht-Text-Kontrast | 482 Elemente in 30 Gruppen | Feldränder, Knopfränder, Icons, Trennlinien |
| Text auf Fotos | 104 Textstellen | `werkzeuge/kontrast-foto.cjs` |
| axe WCAG 2.2 + AAA | 29 Routen × 2 Breiten | axe-core 4.14.1 |
| Fokusaufnahmen | 7 Stellen, hell und dunkel, dreifache Auflösung | Bildpunkte ausgelesen |

### Nicht geprüft, mit Grund

| Was | Grund |
|---|---|
| Verhalten echter Vorleseprogramme (NVDA, JAWS, VoiceOver) | laufen in dieser Umgebung nicht |
| Barrierebaum in Firefox und WebKit | nur über Plattform-APIs zugänglich; `ariaSnapshot()` rechnet engine-unabhängig und zeigt gerade keine Unterschiede |
| Ob die HRT-Tabelle in Firefox/WebKit ≤ 760 px ihre Tabellenrollen behält | siehe Zeile darüber — **das offene Risiko von B-004** |
| Bedienung mit Spracheingabe (Dragon, Voice Control) | nicht verfügbar |
| Vergrößerungssoftware (ZoomText) | nicht verfügbar |
| Echte Geräte (iPhone, Android) | nur Engines in einem Linux-Container |
| Die Vorschauadresse `*.pages.dev` | vom Netz dieser Umgebung gesperrt (bekannter Punkt) |
| Kognitive Verständlichkeit der Texte | keine Prüfung mit Nutzern |

---

Zusammenfassung: 16 Befunde (P0: 0, P1: 1, P2: 6, P3: 9 — B-001 war P1 und ist während der Prüfung behoben worden, geblieben ist davon ein P3-Rest). Geprüft: Tastaturnavigation und Fokusreihenfolge auf 29 Routen in drei Engines, Fokussichtbarkeit an Bildpunkten, Fokusverdeckung an 4086 Stopps, Barrierebaum aller 29 Routen, die gestapelte HRT-Tabelle, 4 Formulare mit ausgelöster Validierung, Mobilmenü und Bildlupe in je 10 Einzelpunkten, Klappelemente, Wischleiste mit der Tastatur, Reflow bei 320 und 320 × 256 px, Textabstand nach 1.4.12, reduzierte Bewegung, 482 Nicht-Text-Kontraste, 104 Textstellen auf Fotos, konsistente Hilfe über alle 29 Routen. Nicht geprüft: das Verhalten echter Vorleseprogramme und der Barrierebaum von Firefox und WebKit, weil beides in dieser Umgebung nicht läuft — davon hängt das offene Restrisiko von B-004 ab.
