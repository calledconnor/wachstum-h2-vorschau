# Einweisung für alle Prüfagenten

Lies das vollständig, bevor du anfängst. Es gilt für jeden Agenten
dieser Abschlussprüfung.

---

## Projekt

Statische Astro-Seite für **Wachstum² – Akademie für Selbstbehauptung**,
Nils Hadenfeld, Fehmarnstraße 16, 24782 Büdelsdorf.
Telefon 04331 13 400 64, info@wachstum-h2.de.

- Arbeitsverzeichnis: `/home/user/wachstum-h2-vorschau`
- Zweig: `claude/relaxed-euler-00lcsx`
- 30 gebaute Seiten unter `dist/`

## Testserver

Läuft meist schon auf Port 8097. Prüfen und notfalls starten:

```bash
curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:8097/
```

Gibt das nicht `200`, dann:

```bash
cd /home/user/wachstum-h2-vorschau && (nohup python3 werkzeuge/mess-server.py dist 8097 > /dev/null 2>&1 &) ; sleep 3
```

Die Klammern sind Pflicht, sonst stirbt der Server mit der Shell.
Baue **nicht** neu (`npm run build`) — andere Agenten arbeiten
gleichzeitig gegen dasselbe `dist/`.

## Browser

Playwright 1.63.0 liegt unter `/opt/node-tools/node_modules/playwright`.
Verwende es so:

```js
const { chromium, firefox, webkit } = require('/opt/node-tools/node_modules/playwright');
const b = await chromium.launch({ args: ['--no-sandbox'] });   // Chromium braucht --no-sandbox
const f = await firefox.launch();
const w = await webkit.launch();
```

`playwright install` **nie** aufrufen. Alle drei Engines sind da.

Schreibe deine Prüfskripte in dein eigenes Unterverzeichnis unter
`/tmp/`, nicht ins Projekt.

## Harte Grenzen

1. **Du änderst keine Datei unter `src/`, `public/` oder `astro.config.*`.**
   Diese Runde ist Befunderhebung. Das Beheben übernimmt die
   Hauptsitzung zentral, weil mehrere Agenten sonst in denselben
   CSS-Dateien kollidieren.
2. **Keine Git-Befehle.** Kein commit, kein push, kein checkout,
   kein stash.
3. **Kein Formular wirklich absenden.** Fange Requests mit
   `page.route()` ab. Es gibt echte Empfängeradressen im Markup.
4. **Keine Anfragen an fremde Server.** Der Shop
   (`shop.wachstum-hoch-zwei.de`) wird nur gelesen, höchstens einmal
   pro Sekunde, nie ein Warenkorb- oder Kassen-POST.
5. **Keine erfundenen Messwerte.** Wenn du etwas nicht messen konntest,
   schreibst du das hin, mit Grund. Ein nicht durchgeführter Test ist
   `NICHT GETESTET`, nie `BESTANDEN`.

## Die 13 Designverbote

Sie sind vom Auftraggeber gesetzt und gelten weiter. Wenn du einen
Verstoß findest, ist das ein Befund:

1. Kachelraster.
2. Symbole in Kästen oder Kreisen.
3. Emojis oder Zeichen als Grafik (✓ ✔ ✗ ★ ☆ → ➜ » •). Pfeile und
   Haken nur als SVG aus `Glyphe.astro`, höchstens fünf Glyphen.
   **Ausnahme:** die » vor den Links im Startbild.
4. Plaketten, Pillen.
5. Dekorative Nummerierung 01/02/03. (Eine inhaltlich bedeutsame
   Reihenfolge wie die fünf Distanzen ist keine Dekoration.)
6. Farbige Seitenstriche.
7. Glas, Unschärfe, Leuchten, Farbverläufe auf Text oder Knöpfen,
   Neon, Schatten unter Karten.
8. Zählanimationen.
9. Häkchenlisten mit mehr als drei Punkten.
10. Drei oder mehr gleiche Karten nebeneinander.
11. Leere Platzhalter.
12. Die Schriften Inter, Poppins, Montserrat, Roboto, Open Sans.
13. Parallax auf Fotos, Partikel, Cursor-Effekte, Ladeanimationen,
    Scroll-Übernahme, künstliches weiches Scrollen.

## Geschützte Entscheidungen

Diese sind abgenommen und **keine** Befunde:

- Das Startbild (Hero) der Startseite bleibt im Aufbau unverändert.
- Kein React.
- Eckige Knöpfe.
- Schriften Bricolage Grotesque und Archivo.
- Shop-Preise brutto.
- „Nils Hadenfeld" wenn es um den Gründer geht, sonst spricht die Firma
  als „wir".
- Die Wischleiste bleibt, optimiert.
- Die Cookie-Tabelle auf `/cookie-richtlinie-eu/` hält 24 px
  Trefferfläche statt 44 — bewusste Entscheidung aus Runde 17.

## Bekannte offene Punkte — nicht neu melden

Stehen in `pruefung/r19/RESTPUNKTE.md` und `OFFEN.md`. Lies beide,
bevor du Befunde schreibst. Kurz:

- Drei Rechtsseiten tragen sichtbare Platzhalter
  (`/datenschutz/` „Stand: Noch anzupassen: XX.XX.20XX",
  `/versand__lieferung/`, `/vertrag-widerrufen/`). Rechtstexte,
  Fachfreigabe nötig.
- `akademie-halle.webp` ist ein Stockfoto eines fremden Studios.
- Widerspruch „über 20" gegen „25 Jahre Berufserfahrung".
- Die Vorschau-Adresse `*.pages.dev` ist vom Netz dieser Umgebung
  gesperrt und nicht prüfbar.

Wenn du dazu etwas **Neues** findest, melde es. Den bekannten Punkt
selbst nicht wiederholen.

## Form deiner Befunde

Schreibe eine Markdown-Datei an den Pfad, den dein Auftrag nennt.
Jeder Befund so:

```
### <ID> · <Kurztitel in einer Zeile>

| | |
|---|---|
| Priorität | P0 kritisch / P1 hoch / P2 mittel / P3 klein |
| Seite | /pfad/ |
| Komponente | src/… oder Klassenname |
| Browser | Chromium / Firefox / WebKit |
| Bildschirm | 390 × 844 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. …

**Erwartet** …
**Tatsächlich** …
**Gemessen** konkrete Zahlen, keine Eindrücke
**Vermutete Ursache** Datei und Zeile, wenn du sie findest
```

Priorität ehrlich vergeben. P0 ist etwas, das einen Besucher daran
hindert, sein Ziel zu erreichen — ein toter Knopf, ein Formular, das
nicht absendet, unlesbarer Text. Ein zu großer Abstand ist P3.

Trenne klar zwischen **gemessen** und **beurteilt**. Beides ist
wertvoll, aber ein Urteil ist kein Messwert.

Am Ende deiner Datei eine Zeile:

```
Zusammenfassung: X Befunde (P0: a, P1: b, P2: c, P3: d). Geprüft: …. Nicht geprüft: … weil ….
```

## Berichte knapp zurück

Dein Abschlussbericht an die Hauptsitzung soll kurz sein: die Zahl der
Befunde nach Priorität, die drei wichtigsten in je einem Satz, und der
Pfad deiner Datei. Die Einzelheiten stehen in der Datei, nicht im
Bericht.
