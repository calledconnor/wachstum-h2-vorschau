# Befunde Runde 19

Stand: 23.12.2026 · geprüfter Commit `5c26bf0`

Spalte „Quelle": `CG` = Befund aus dem Masterprompt von ChatGPT, `R19` = in
diesem Audit selbst gefunden. Spalte „Stand": was die Nachprüfung am echten
Code ergeben hat, nicht was behauptet wurde.

## A · Bestätigt und zu beheben

| Nr | Quelle | Befund | Stand |
|---|---|---|---|
| B-R19-01 | R19 | **`.on-dark` greift nirgends.** Das Markup benutzt `.auf-dunkel`. Betroffen: `komponenten.css:155,181,1452,1453`, `basis.css:132`, `hilfen.css:56`. Folge: auf dunklen Abschnitten erbt Text keine helle Farbe, Dachzeilen bleiben `--copper-dim` (#A84413) statt `--copper-light`, und der Fokusrahmen bleibt dunkelrot auf Schwarz. | bestätigt per DOM-Matrix |
| B-R19-02 | R19 | **334 von 1 687 CSS-Selektoren (19,8 %) sind tot.** Siehe `DATEI-AUDIT.md` §3 und `css-tot.json`. | bestätigt per DOM-Matrix |
| B-R19-03 | R19 | `raster.css` (`.feld`, `.raster`, `.raster-erbt`, `.lesespalte`, Container-Queries) wird **von keiner einzigen Seite benutzt**. Das in Runde 16 gebaute Rastersystem ist nie in Betrieb gegangen; die Seiten liegen weiter auf Ad-hoc-Grids. | bestätigt |
| B-R19-04 | CG 1.14 | Pulsierender Punkt in der Navigation. **Der Code ist tot** (`.nav-pill` wird nie gerendert), der Widerspruch zur Verbotsliste besteht also nur im Stylesheet. Ersatzlos löschen. | entschärft, löschen |
| E02 | CG 1.2 | Kommentar in `public/_headers:19–22` behauptet, die Selbst-Auslieferung schließe „einen Lieferketten-Angriff aus". Falsch: Build-Abhängigkeiten bleiben ein Weg. | bestätigt |
| E03 | CG 1.3 | `/fonts/*` und `/assets/*` tragen `immutable`, die Dateinamen haben aber keinen Inhalts-Hash (`archivo-latin-wght-normal.woff2`). Ein Austausch erreicht Wiederkehrer ein Jahr lang nicht. | bestätigt |
| E04 | CG 1.4 | Die Cache-Regeln `/*.html` und `/` erfassen **keine** der 29 Verzeichnis-URLs (`/hrt/`, `/kontakt/` …). Diese Seiten bekommen gar keine `Cache-Control`-Zeile. | bestätigt, wichtig |
| E06 | CG 2.1 | `sofortFertig()` in `bewegung.ts` schreibt Style → liest `offsetHeight` → schreibt wieder. Im Scroll-Fangnetz über viele Elemente erzwingt das Layout-Durchläufe mitten im Frame. | bestätigt |
| E07 | CG 2.2 | Das Fangnetz macht pro Scroll-Frame `querySelectorAll('[data-aus]')` plus `getBoundingClientRect()` je Element. Keine Merkliste, der Listener wird nie entfernt. | bestätigt |
| E08 | CG 2.3 | `anker()` liest `location.hash.slice(1)` ohne `decodeURIComponent` und ruft zusätzlich `scrollIntoView()` nach der nativen Navigation. | bestätigt, gering |
| E09 | CG 2.4 | `abschnittsleiste()`: `document.querySelector(a.hash)` kann bei ungültigem Selektor werfen; „letzter Treffer gewinnt" statt „oberster"; `a.scrollIntoView({inline,block})` kann die Seite vertikal mitziehen. | bestätigt |
| E10 | CG 2.5 | `abschnittsleiste()` läuft auch bei `prefers-reduced-motion`; `matchMedia` wird nur einmal geprüft, ein Umschalten im laufenden Betrieb wirkt nicht. | bestätigt |
| E11 | CG 2.6 | `pageshow` mit `{once:true}` greift nur beim ersten Zurück. Jede weitere Wiederherstellung aus dem BFCache bleibt unbehandelt. | bestätigt |
| E12 | CG 2.7 | `lesefortschritt()` prüft die Mindesthöhe nur beim Start und begrenzt den Wert nicht auf 0…1. | bestätigt |
| E14 | CG 3.1 | `--ink-soft` (#1F1F1F) liegt 11 Helligkeitsstufen neben `--ink` (#141414) — als „zweite Textfarbe" wirkungslos. In `tokens.css` stehen außerdem noch Kommentare über Literata, das in Runde 18 entfernt wurde. | bestätigt |
| E15 | CG 3.2 | `--kopfhoehe: 76px` ist fest verdrahtet, die Kopfzeile ist es nicht. | bestätigt |
| E17 | CG 4.1 | JSON-LD liegt als von Hand escapter String im Frontmatter (`strukturdaten[0]`) statt als Objekt mit `JSON.stringify`. Kein Sicherheitsproblem (keine Nutzerdaten), aber fehleranfällig. Betrifft alle 30 Seiten. | bestätigt |
| E18 | CG 4.2 | `preloadVorn` wird als HTML-String per `set:html` durchgereicht; `js:[{defer:false}]` ist irreführend, weil die Skripte ohnehin am Body-Ende stehen. | bestätigt |
| E20 | CG 5.1 | „Aktuelle Seminare" steht im Startbild dreimal. HRT — das teuerste Produkt — fehlt in beiden Zielgruppenlisten. | bestätigt |
| E21 | CG 5.2 | „Womit die meisten bei uns anfangen" ist eine Popularitätsbehauptung ohne Beleg. „590 €" und „29 €" stehen hart im Markup statt in `fakten.json`. | bestätigt |
| E23 | CG 5.4 | Die 215-zeilige SVG-Szene steht inline im Seitenmarkup mit festen IDs (`szene-topf`, `szene-stamm` …). | bestätigt |
| E24 | CG 5.5 | Der Schlussabschnitt bietet nur das Probetraining an. Für eine Einrichtung endet die Startseite ohne Weg. | bestätigt |
| B-R19-05 | R19 | `public/js/script.js:81` schreibt bei **jedem** Klick `console.log('[track]', …)` in die Konsole, weil kein Analysewerkzeug eingebunden ist. | bestätigt |
| B-R19-06 | R19 | `public/js/formular.js:126` scrollt mit `behavior:'smooth'` — künstliches weiches Scrollen (Verbot 13) und ohne Rücksicht auf `prefers-reduced-motion`. | bestätigt |
| B-R19-07 | R19 | `public/js/interaktiv.js:233–251` steuert `.marken-grid`. Die Klasse gibt es im gesamten gebauten HTML nicht. Toter Code im ausgelieferten Skript. | bestätigt |
| B-R19-08 | R19 | `public/js/script.js:73` verweist auf `js/bewegung.js`; die Datei heißt seit Runde 16 `src/scripts/bewegung.ts`. | bestätigt |
| B-R19-09 | R19 | Jedes Foto der Seite läuft durch `grayscale(1)` plus eine `mix-blend-mode:color`-Schicht in Kupfer. **Alle Menschen auf der Seite haben dieselbe orangebraune Haut.** Das ist der stärkste einzelne Grund, warum die Seite „nach Baukasten" aussieht. | bestätigt |
| B-R19-10 | R19 | `.photo-loop.single img` läuft mit `kenBurns 26s infinite` dauerhaft — ein unbegrenzt laufender Compositing-Job hinter jedem Unterseiten-Hero, zusätzlich zu Graustufenfilter und Mischmodus. | bestätigt |
| B-R19-11 | CG 4.3 | `section { padding: clamp(44px,5.5vw,80px) }` gilt für **jeden** Abschnitt. Jeder Abschnitt bekommt gleich viel Luft, unabhängig davon, was er trägt. | bestätigt |
| B-R19-12 | R19 | `.quote-card p` setzt `--font-display` (Bricolage Grotesque) auf 1,05 rem. Bricolage ist eine Anzeigeschrift; bei 17 px wirkt sie gedrungen. Gleiches gilt für `.mobile-menu-cat > summary`. | bestätigt |

## B · Entkräftet oder anders als gemeldet

| Nr | Quelle | Gemeldet | Tatsächlich |
|---|---|---|---|
| E01 | CG 1.1 | CSP erlaubt kein `api.web3forms.com`, Formulare brechen | Die Formulare laufen über `mailto:`, nicht über Web3Forms. `connect-src 'self'` ist korrekt. **Falsch ist die Dokumentation** `docs/03_TECHNIK.md`, die Web3Forms nennt. |
| E05 | CG 1.5 | `X-Robots-Tag` für `*.pages.dev` syntaktisch zweifelhaft | **Nicht prüfbar.** Der Egress-Proxy dieser Umgebung sperrt `*.pages.dev`. Bleibt offen. |
| E13 | CG 2.8 | `szenenSichtbarkeit()` mit 150 px Vorlauf zu großzügig | Zutreffend, aber folgenlos: die Klasse `.im-bild` steuert nur CSS-Animationen, die ohnehin pausieren. Gering. |
| E16 | CG 3.3 | Unicode-Bereich der Schriften könnte Umlaute abschneiden | Entkräftet. `U+0000-00FF` plus `U+2000-206F` deckt Umlaute, „…" , „²" und „€" ab. Gemessen am gebauten HTML: kein Zeichen außerhalb. |
| E19 | CG 4.4 | 1-px-GIF im Startbild ist ein leerer Platzhalter (Verbot 11) | Technisch begründet: die Fläche nimmt den Bildwechsel auf, ohne Layout-Sprung. Kein Platzhalter im Sinne des Verbots. Bleibt. |
| E22 | CG 5.3 | Kundenstimmen ohne Beleg | Das IBAF-Zitat trägt zwei echte Namen und eine Einrichtung, „Bereits geschult" zwei echte Behörden. Das ist Beleg. Der Mangel ist die **Form** (370–450 Zeichen Blocktext), nicht die Substanz. |

## C · Offen, weil Fakten fehlen

Diese Punkte sind **nicht** von mir zu entscheiden (Masterprompt §0, Ergänzung §6).

| Nr | Punkt | Wer entscheidet |
|---|---|---|
| P0-1 | `/datenschutz/` zeigt sichtbar „Stand: Noch anzupassen: XX.XX.20XX" | Nils / Fachjurist |
| P0-2 | `/versand__lieferung/` enthält sichtbare Redaktionsanweisungen an den Händler | Nils / Fachjurist |
| P0-3 | `/vertrag-widerrufen/` zeigt „Page URI" und unformatierte Formularfelder | Nils / Fachjurist |
| P0-4 | Vier Rechtsseiten sind nicht verlinkt, aber indexierbar | Nils |
| H-1…H-4 | siehe `OFFEN.md` | Nils |
| B-001 … B-029 | 12 Faktenfragen aus Runde 16/17, siehe `OFFEN.md` | Nils |
