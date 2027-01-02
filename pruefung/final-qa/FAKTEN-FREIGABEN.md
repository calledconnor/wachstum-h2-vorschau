# Faktenfreigaben

**Stand:** Zweig `claude/relaxed-euler-00lcsx`
**Grundlage:** Masterprompt Runde 19 · §25 des Auftrags „Final Quality
Assurance"

> „Keine Fakten erfinden. Jede Zahl, jedes Datum, jeder Preis muss aus
> `data/*.json`, aus Nils' Texten oder aus diesem Prompt stammen."

Dieses Blatt trennt drei Dinge: was **belegt** ist, was **geduldet** wird,
und was **Nils oder Connor entscheiden müssen**. Es enthält keine Zahl,
die ich selbst gewählt habe.

---

## 1 · Woher die Fakten kommen

| Quelle | Umfang |
|---|---|
| `src/data/fakten.json` | 7 Schlüssel |
| `src/data/kontakt.json` | 19 Schlüssel |
| `src/data/shop.json` | 10 Schlüssel |
| `src/data/ferien.json` | 10 Schlüssel |
| `src/data/raeume.json` | 9 Schlüssel |
| `src/data/team.json` | 6 Schlüssel |
| `src/data/hrt-termine.json` | 2 Schlüssel |
| `src/data/trainingsplan.json` | 5 Einträge |
| `src/data/teaser.json` | 2 Schlüssel |
| `referenz/nils/*` | Nils' Entwürfe und die Preisliste |
| `public/assets/shop/*` | Stand des Live-Shops |

Keine andere Quelle. Kein Wert aus dem Web, keiner aus meiner Erinnerung.

---

## 2 · Belegt und geprüft

Die Faktenprüfung ist Schritt 4 der Prüfsuite und läuft bei jedem
Abnahmelauf mit. Sie findet jede Zahl vor einem Euro-Zeichen auf jeder
gebauten Seite und verlangt für jede einen Beleg; „29 €", „29,- €" und
„29,00 €" gelten dabei als derselbe Wert.

**Ergebnis am aktuellen Stand:**

> Faktenprüfung: alle Preise belegt (**82 bekannte Werte**), keine neuen
> Widersprüche (4 geduldet).

Dazu zwei Angaben, die nicht aus einer Datei kommen, sondern gemessen
wurden — und die in der Datenschutzerklärung eine Rolle spielen:

| Angabe | gemessen |
|---|---|
| Cookies, die die Seite setzt | **0** |
| fremde Server, die die Seite aufruft | **keiner** (Schritt 15, alle drei Engines) |

---

## 3 · Geduldet: vier Widersprüche mit offener Antwort

Die Prüfung meldet sie bei jedem Lauf, bricht aber nicht ab, weil sie
Nils' Texten entstammen und nicht meiner Hand:

| Seite | Text | Schlüssel |
|---|---|---|
| `/hrt/` | „seit über 25 Jahren" | `trainer_seit` |
| `/` | „Erfahrung aus über 20 Jahren" | `trainer_seit` |
| `/ueber-uns/` | „Erfahrung aus über 20 Jahren" | `trainer_seit` |
| `/ueber-uns/` | „25 Jahren Berufserfahrung" | `trainer_seit` |

**Frage an Nils:** Sind es über 20 oder über 25 Jahre? Beides steht auf
derselben Website, auf `/ueber-uns/` sogar in einem Abschnitt. Ich ändere
keine der vier Stellen, bevor die Antwort da ist — eine falsche Zahl
zweimal zu schreiben ist schlimmer, als sie einmal zu schreiben.

---

## 4 · Muss entschieden werden, bevor es live geht

Vollständig in `OFFEN.md`. Hier nur, was eine **Rechtsfolge** hat:

### 4a · Preise und Zahlarten — dringend

| | |
|---|---|
| **Zahlarten** | `/zahlungsweisen/` nennt sieben. Welche gelten wirklich? |
| **Gebühren** | „6,50 EUR Nachnahmegebühren" steht gegen „2,- Euro" und zweimal „Plus 2 Euro Gebühr" |
| **Versand** | „Kostenloser Versand innerhalb Deutschlands" steht neben 6,90 Euro |
| **Bruttopreise** | German Market muss auf Bruttopreise umgestellt werden (Entscheidung Connors: brutto statt netto) |

Preisangaben binden. Solange sich zwei Angaben widersprechen, ist eine
davon falsch — und ich kann nicht wissen, welche.

### 4b · Datenschutz und Impressum — dringend

| | |
|---|---|
| **Mustertexte** | Die Datenschutzerklärung enthält unausgefüllte Hinweise in eckigen Klammern |
| **Umfang** | Welche Passagen treffen zu? Genannt sind Bonitätsprüfung, Newsletter, Webanalyse, Onlinemarketing, Plugins, Kundenkonto, soziale Netzwerke, Auftragsverarbeitungsvertrag — **gemessen setzt die Seite 0 Cookies und ruft keinen fremden Server auf** |
| **Datenschutzbeauftragter** | Ist einer bestellt (§ 38 BDSG)? |
| **Datum** | Welches Datum trägt die Erklärung? |
| **USt-IdNr.** | „48 034 729 156" hat 11 Ziffern und kein `DE` davor |
| **Steuersatz** | Bleibt „Weitere Steuern oder Kosten fallen nicht an." stehen? |

Eine Erklärung, die mehr behauptet, als geschieht, ist genauso falsch wie
eine, die zu wenig nennt.

### 4c · Inhaltliche Widersprüche ohne Rechtsfolge

Aus `R3-INHALT-UND-FAKTEN.md`, alle gemessen:

| | |
|---|---|
| Kindertanz | drei verschiedene Altersangaben: 4–8, 6–10, 4–10 |
| Probetraining | einmal „1 ×", einmal „4 ×" |
| Coaching | 70 € gegen 90 € in Präsenz |
| HRT-Tagessatz | 1.800 € gegen 1.250 / 3.000 € |
| Räume | „6 Räume" neben sieben gezählten |
| Ferienpreise | sechs unbelegte Preise stehen als `Offer` mit `availability: InStock` in den strukturierten Daten |
| AGB | zwei verschiedene Dokumente tragen denselben Namen |

### 4d · Bildmaterial

15 Fotos sind kleiner, als sie dargestellt werden — die schlimmsten
Hochrechnungen: 533 %, 406 %, 361 %, 361 %, 301 %. Für vier davon habe
ich kleinere Fassungen ergänzt, was am Handy 66 KB spart; größer machen
kann ich sie nicht. **Frage an Nils:** Gibt es die Kamera-Originale?

---

## 5 · Was ich selbst entschieden habe — und was nicht

**Selbst entschieden** (technisch, ohne Faktenfolge): Trennstellen für 76
Wörter, Bildzuschnitte, Rasterschwellen, Animationsspannen,
Trefferflächen, Dateinamen.

**Nicht selbst entschieden, und das bleibt so:** jeder Preis, jedes Datum,
jede Jahreszahl, jede Rechtsaussage, jede Leistungszusage. Wo zwei
Angaben sich widersprechen, steht beides in `OFFEN.md` — nicht meine
Auswahl auf der Seite.
