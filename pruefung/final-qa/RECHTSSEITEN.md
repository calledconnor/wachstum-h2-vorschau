# Rechtsseiten: sichtbare Textbaustein-Reste und fehlende Struktur

Geprüft von der Hauptsitzung, 24.12.2026. Diesen Bereich hat kein
Agent bekommen, weil er weniger Messung als Lesen verlangt.

Methode: alle 30 gebauten Seiten mit elf Suchmustern nach
Redaktionsanweisungen, Platzhaltern, Template-Variablen und
Musterdaten durchsucht; jeder Treffer im Fließtext des `<main>`
geprüft, mit Umgebung ausgelesen und von Hand beurteilt.

Vorher bekannt waren drei betroffene Seiten. Es sind **sechs**.

---

## R1-001 · Die Widerrufsbelehrung enthält die Anweisung an den Händler

| | |
|---|---|
| Priorität | **P0** |
| Seiten | `/widerruf/` und `/widerruf_fuer_digitale_inhalte/` |
| Status | FEHLGESCHLAGEN — Freigabe von Nils nötig |
| Neu | ja |

**Was ein Kunde liest**

> Um Ihr Widerrufsrecht auszuüben, müssen Sie uns (**[Einsetzen:
> Namen/Firma, Anschrift, Telefonnummer und E-Mailadresse. Sie können
> auch den Shortcode** Wachstum² Akademie für Selbstbehauptung
> Fehmarnstraße 16 24782 Büdelsdorf **dafür verwenden, und die
> Adresse in den Einstellungen hinterlegen.]**) mittels einer
> eindeutigen Erklärung […] informieren.

Dieselbe Klammer ein zweites Mal im Muster-Widerrufsformular
derselben Seite:

> **[Einsetzen: Namen/Firma, Anschrift, E-Mailadresse und, sofern
> vorhanden, die Telefaxnummer]**

**Warum das mehr ist als ein Schönheitsfehler**

Die Widerrufsbelehrung muss Name, Anschrift, Telefonnummer und
E-Mail-Adresse des Unternehmers nennen (Art. 246a § 1 Abs. 2 EGBGB
mit Anlage 1). Hier stehen Name und Anschrift zwar da, aber eingebettet
in die Bauanleitung des Shop-Plugins — und Telefonnummer und E-Mail
fehlen ganz.

Eine fehlerhafte Widerrufsbelehrung lässt die Widerrufsfrist nicht
anlaufen. Nach § 356 Abs. 3 BGB endet sie dann erst zwölf Monate und
vierzehn Tage nach dem regulären Fristbeginn. Dazu ist es ein
geläufiger Abmahngrund.

**Was ich vorschlage**

Die Klammern samt Anweisungstext entfernen und die Pflichtangaben
einsetzen, die in `src/data/kontakt.json` hinterlegt und damit
bestätigt sind:

> Um Ihr Widerrufsrecht auszuüben, müssen Sie uns (Wachstum² Akademie
> für Selbstbehauptung, Fehmarnstraße 16, 24782 Büdelsdorf, Telefon
> 04331 13 400 64, E-Mail info@wachstum-h2.de) mittels einer
> eindeutigen Erklärung […] informieren.

Im Muster-Widerrufsformular entsprechend, ohne Telefaxnummer.

**Warum ich es nicht einfach mache**

Es ist ein Rechtstext. Ich entferne hier nicht nur Schrott, ich setze
Pflichtangaben in eine Belehrung ein. Dass die Angaben stimmen, weiß
ich; dass genau diese Formulierung gewollt ist, weiß nur Nils oder
wer die Texte erstellt hat. **Diese Freigabe fehlt.**

---

## R1-002 · Preisangaben stehen in Klammern, als wären sie Platzhalter

| | |
|---|---|
| Priorität | **P0** |
| Seiten | `/zahlungsweisen/`, `/versand__lieferung/` |
| Status | FEHLGESCHLAGEN — Sachfrage an Nils |
| Neu | ja für `/zahlungsweisen/` |

**Was ein Kunde liest**

Auf `/zahlungsweisen/`:

> Bei Nachnahme fallen zusätzlich **[6,50 EUR Nachnahmegebühren]** an
> […]
> Lastschrift […] **[Plus 2 Euro Gebühr]**
> Auf Rechnung […] **[Plus 2 Euro Gebühr]**

Auf `/versand__lieferung/`:

> […] werden **[2,- Euro]** fällig, die der Zusteller vor Ort erhebt.
> **[Weitere Steuern oder Kosten fallen nicht an.]**
> **[Hinweis an Händler: Der folgende Passus ist notwendig, wenn Sie
> eine Versandkostenpauschale angeben. Ansonsten können sie den Passus
> entfernen]**
> Die Versandkostenpauschale beträgt **[Wert Versandkostenpauschale
> angeben]** Euro.

**Zwei getrennte Probleme**

1. **Ein unausgefüllter Platzhalter in einer Preisangabe.** „Die
   Versandkostenpauschale beträgt [Wert Versandkostenpauschale
   angeben] Euro." Dort steht keine Zahl. Ein Kunde erfährt die
   Versandkosten auf der Seite, die sie nennen soll, nicht.
2. **Ein Widerspruch.** Die Nachnahmegebühr steht auf
   `/zahlungsweisen/` mit 6,50 EUR und auf `/versand__lieferung/` mit
   2,- Euro. Beide in Klammern. Eine der beiden Zahlen ist falsch,
   und welche, kann ich nicht wissen.

Die eckigen Klammern machen außerdem jede dieser Zahlen unverbindlich
wirkend — ein Kunde liest „vielleicht".

**Was ich brauche:** die tatsächliche Versandkostenpauschale, die
tatsächliche Nachnahmegebühr und die tatsächliche Gebühr für
Lastschrift und Rechnung. Dann sind es vier kleine Änderungen.

---

## R1-003 · Die Datenschutzerklärung trägt ihre eigene Bauanleitung

| | |
|---|---|
| Priorität | P1 |
| Seite | `/datenschutz/` |
| Status | FEHLGESCHLAGEN — Fachfreigabe nötig |
| Neu | teilweise (der Datumsplatzhalter war bekannt, der Rest nicht) |

> Stand: **Noch anzupassen: XX.XX.20XX** Noch anzupassen: Bitte geben
> Sie den Stand der Datenschutzerklärung an.

und weiter unten:

> **Noch anzupassen:** Falls Sie ein Cookie-Einwilligung-Banner nutzen
> (was zu empfehlen ist), können Sie an dieser Stelle die Möglichkeit
> zu dessen Aufruf eintragen (z. B. Link oder ein sog. [Shortcode],
> der von Ihrer Software automatisch in eine Schaltfläche/Link
> umgewandelt wird). **Noch anzupassen:** Hinweise zur Verarbeitung von
> Cookie-Daten auf Grundlage einer Einwilligung: Diese Option sollten
> Sie nur dann belassen (und sonst streichen), wenn Sie …

Der Generator hat seine Hinweise an den Betreiber im veröffentlichten
Text gelassen. Das Datum des Stands fehlt dadurch ganz.

Rechtstext, Fachfreigabe nötig.

---

## R1-004 · „Page URI" als Pflichtfeld im Widerrufsformular

| | |
|---|---|
| Priorität | P1 |
| Seite | `/vertrag-widerrufen/` |
| Status | FEHLGESCHLAGEN |
| Neu | nein, war bekannt |

Das Formular verlangt vom Kunden ein Pflichtfeld namens **„Page URI"**.
Das ist ein technisches Feld des alten Formular-Plugins, das die
Adresse der Seite mitschicken sollte. Es als Pflichtfeld einem
Verbraucher vorzulegen, der gerade seinen Vertrag widerrufen will, ist
eine Hürde vor einem gesetzlichen Recht.

Das Feld gehört versteckt und automatisch gefüllt, oder ganz weg. Das
ist **keine** Rechtsfrage, sondern Technik — ich kann es beheben,
sobald die Runde zum Beheben kommt.

---

## R1-005 · Die AGB haben kein einziges Überschriftenelement

| | |
|---|---|
| Priorität | P1 |
| Seite | `/allgemeine_geschaeftsbedingungen/` |
| Status | FEHLGESCHLAGEN — von mir behebbar, ohne Freigabe |
| Neu | ja |

**Gemessen**

| | |
|---|---|
| Wörter | 2564 |
| `<h2>` | 0 |
| `<h3>` | 0 |
| Abschnittstitel als `<p><strong>` | 13 |
| Seitenhöhe bei 320 px | 20 513 px (36 Bildschirme) |
| Verschachtelte leere `<div>` | 2 (vier Ebenen tief) |

Die zwölf Abschnitte **haben** Titel — „1. Geltungsbereich",
„2. Angebote und Leistungsbeschreibungen" und so weiter. Sie stehen
als `<p><strong>…</strong><br>` da, nicht als Überschriften. Für
jemanden mit Screenreader hat diese Seite keine Gliederung, nur
2564 Wörter am Stück. Das verletzt WCAG 2.2 Erfolgskriterium 1.3.1
(Info and Relationships).

Noch deutlicher: Die Seite hat **ganz oben bereits ein
Inhaltsverzeichnis** — die zwölf Titel, untereinander, durch `<br>`
getrennt. Es ist nicht verlinkt. Eine Seite mit 36 Bildschirmen Länge
trägt ihr eigenes Inhaltsverzeichnis, und man kann nicht draufklicken.

**Der Fix erfindet nichts.** Aus

```html
<p><strong>1. Geltungsbereich</strong><br />1.1. Für die …</p>
```

wird

```html
<h2 id="agb-1">1. Geltungsbereich</h2>
<p>1.1. Für die …</p>
```

und aus der Titelliste oben wird eine `<nav>` mit zwölf Ankerlinks.
Dieselben Wörter, dieselbe Reihenfolge, nur richtig ausgezeichnet.
Dazu fliegen die vier verschachtelten leeren `<div>` raus, die noch
aus WordPress stammen.

Das mache ich in der Behebungsrunde, ohne Rückfrage: es ist Auszeichnung,
kein Text.

---

## R1-006 · Dieselbe Lücke auf vier weiteren Seiten

| Seite | Wörter | h2 | h3 | leere `<div>` |
|---|---|---|---|---|
| `/widerruf/` | 2667 | 0 | 0 | 0 |
| `/widerruf_fuer_digitale_inhalte/` | 552 | 0 | 0 | 0 |
| `/versand__lieferung/` | 250 | 0 | 0 | 0 |
| `/zahlungsweisen/` | 268 | 0 | 0 | 0 |
| `/agb/` | 482 | 1 | 0 | 5 |
| `/cookie-richtlinie-eu/` | 1108 | 10 | 8 | 7 |
| `/impressum/` | 99 | 6 | 1 | 5 |

`/widerruf/` ist der schwerste Fall: 2667 Wörter ohne eine einzige
Überschrift. Die Seite hat erkennbare Abschnitte („Widerrufsrecht",
„Folgen des Widerrufs", „Muster-Widerrufsformular"), aber keiner ist
als solcher ausgezeichnet.

Die verschachtelten leeren `<div>` auf `/agb/`, `/cookie-richtlinie-eu/`
und `/impressum/` sind reine WordPress-Rückstände: bis zu sieben Ebenen
`<div><div><div>` ohne Klasse, ohne Funktion.

Priorität P1, von mir behebbar.

---

## R1-007 · Die Datenschutzerklärung ist 82 938 Bildpunkte hoch

| | |
|---|---|
| Priorität | P1 |
| Seite | `/datenschutz/` |
| Status | FEHLGESCHLAGEN — von mir behebbar |
| Neu | ja |

**Gemessen** bei 390 × 844 in Chromium: 82 938 px Dokumenthöhe.
Das sind **98 Handybildschirme**. 11 613 Wörter, 23 `<h2>`,
5 `<h3>` — und kein Inhaltsverzeichnis.

Der Text selbst nennt eine „Inhaltsübersicht" und listet die
Abschnitte auf. Auch hier: nicht verlinkt.

Wer wissen will, wie lange seine Daten gespeichert werden, scrollt.
Die Abschnitte sind bereits korrekt als `<h2>` ausgezeichnet — es
fehlen nur `id`-Attribute und eine Sprungliste. Auch das ist
Auszeichnung, kein Text.

---

## Zusammenfassung

**7 Befunde (P0: 2, P1: 5, P2: 0, P3: 0).**

Geprüft: alle 30 gebauten Seiten, elf Suchmuster, Fließtext des
`<main>`, Überschriftenstruktur, Dokumenthöhe bei 320 und 390 px.

Nicht geprüft: ob die Rechtstexte inhaltlich aktuell und vollständig
sind. Das kann ich nicht beurteilen und maße es mir nicht an.

**Davon kann ich ohne Rückfrage beheben:** R1-004, R1-005, R1-006,
R1-007 — alles reine Auszeichnung und Technik.

**Dafür brauche ich Nils:** R1-001 (Widerrufsbelehrung), R1-002
(Versand- und Zahlungsgebühren), R1-003 (Datenschutzerklärung).
R1-001 ist der dringendste Punkt dieser ganzen Prüfrunde.
