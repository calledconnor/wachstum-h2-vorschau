# HRT-Seite pflegen

Die Seite `/hrt/` wird **nicht von Hand bearbeitet**. Sie entsteht aus
einem Skript, damit Inhalt, strukturierte Daten und Navigation nicht
auseinanderlaufen. Wer `public/hrt/index.html` direkt aendert, verliert
die Aenderung beim naechsten Lauf.

Alles, was sich im Alltag aendert, steht in zwei kleinen Textdateien.

---

## 1. Offene Seminartermine

**Datei:** `data/hrt-termine.json`

Solange die Liste leer ist, steht auf der Seite:

> Neue Termine folgen – jetzt unverbindlich vormerken.

Das ist der gewollte Zustand, kein Fehler. Es erscheint nie ein
Platzhalter wie `[DATUM]`; das Bauskript bricht ab, falls doch einer
hineingeraet.

### Einen Termin eintragen

```json
{
  "termine": [
    {
      "datum_iso": "2026-03-12T09:00",
      "datum_text": "Do, 12. März 2026",
      "titel": "Tagesseminar HRT kompakt",
      "beschreibung": "9 bis 16 Uhr · alle sechs Module · Fehmarnstraße 16, Büdelsdorf",
      "preis": "225 €",
      "preis_zahl": "225"
    }
  ]
}
```

| Feld | Bedeutung |
|---|---|
| `datum_iso` | Fuer Google, Format `JJJJ-MM-TTThh:mm`. Keine Umlaute, keine Worte. |
| `datum_text` | Was der Mensch liest. Frei formulierbar. |
| `titel` | Erscheint fett und steht spaeter im Betreff der Anfrage-Mail. |
| `beschreibung` | Eine Zeile: Uhrzeit, Umfang, Ort. |
| `preis` | Mit Euro-Zeichen, zum Beispiel `125 €`. Das liest der Mensch. |
| `preis_zahl` | Derselbe Preis als blanke Zahl, `"125"`. Das liest Google. Punkt als Dezimaltrennzeichen, kein Euro-Zeichen. |

Mehrere Termine: weitere Bloecke mit Komma dazwischen, in der
Reihenfolge, in der sie auf der Seite stehen sollen.

Aus jedem Eintrag entsteht automatisch:

* eine Zeile in der Terminliste mit Knopf **Platz anfragen**
  (oeffnet eine Mail an `info@wachstum-h2.de` mit dem Titel im Betreff),
* ein `Event`-Eintrag in den strukturierten Daten, damit Google den
  Termin als Veranstaltung erkennen kann.

### Einen Termin entfernen

Den Block loeschen. Ist danach kein Termin mehr uebrig, steht wieder
der Vormerk-Satz da.

---

## 2. Die drei Karten auf der Startseite

**Datei:** `data/teaser.json`

Darin stehen die drei Angebotskarten (HRT, Ferienprogramm, Shop), die
auf der Startseite ueber dem Abschnitt „Ueber uns" liegen.

* `"sichtbar": false` blendet eine Karte aus, ohne etwas zu loeschen.
* `eyebrow`, `titel`, `text`, `hinweis`, `knopf` sind der sichtbare Text.
* `ziel` ist die Adresse, `bild` und `alt` das Foto und sein
  Alternativtext.

Die Reihenfolge in der Datei ist die Reihenfolge auf der Seite.

---

## 3. Nach jeder Aenderung: neu bauen

```bash
python3 werkzeuge/hrt-bauen.py
```

```bash
python3 werkzeuge/teaser-bauen.py
```

Das erste Skript baut `/hrt/` neu, das zweite die Karten auf der
Startseite. Beide sind wiederholbar: zweimal laufen lassen aendert
nichts.

---

## 4. Woher die uebrigen Teile kommen

| Was | Woher |
|---|---|
| Marke im Kopfbereich | Zwei Ebenen. Hinten die Distanzringe, die `werkzeuge/hrt-bauen.py` als SVG direkt in die Seite zeichnet. Davor Nils' Logo-Animation als Film: `public/assets/hrt/marke.mp4` (848x480, ohne Ton, 40 KB) mit Standbild `marke-poster.webp`. Das Original liegt unter `referenz/hrt/logo-animation.mp4`. |
| Film neu erzeugen | `ffmpeg -i referenz/hrt/logo-animation.mp4 -an -vf scale=848:-2 -c:v libx264 -crf 30 -movflags +faststart public/assets/hrt/marke.mp4`, Standbild aus dem letzten Einzelbild. Der Film traegt **kein** `autoplay`; `public/js/hrt.js` startet ihn nur, wenn der Besucher keine reduzierte Bewegung eingestellt hat. |
| Helle Fassung des Schriftzugs | `werkzeuge/hrt-marke-bauen.py` — hellt die Buchstaben auf die Farben auf, die Nils in seinem eigenen Logo-Video benutzt (Creme `#F7EDDB`, Unterzeile `#C1CBCC`), und baut daraus auch das Teilen-Bild `og/hrt-og.jpg`. Nur noetig, wenn sich das Logo aendert. |
| Fotos und Logos | `werkzeuge/hrt-medien.py` — loest die Bilder aus Nils' Entwurf heraus und legt sie in drei Groessen ab. |
| Eintrag in der Navigation | `werkzeuge/navigation-aktualisieren.py` — setzt HRT in allen Seiten ins Menue. |
| Texte der Module, Distanzen, Ablauf, FAQ | stehen als Konstanten oben in `werkzeuge/hrt-bauen.py`. Wortlaut aus dem Entwurf, nicht erfunden. |

Der Entwurf selbst liegt unveraendert unter `referenz/hrt/` und wird
nicht ausgeliefert.
