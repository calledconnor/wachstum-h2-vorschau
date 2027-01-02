# R3 – Nutzerreisen: acht Wege durch die Seite

Unabhängige Nachprüfung, Runde 3. Nicht gelesener Code, sondern benutzte Seite:
geklickt, getippt, gescrollt, geschaut.

## Was geprüft wurde und womit

| | |
|---|---|
| Stand | Commit `2550b3b` auf `claude/relaxed-euler-00lcsx` |
| Gemessen gegen | das gebaute `dist/`, Kopie vom 28.12.2026 02:50 Uhr (Prüfsumme aller HTML-Dateien `c8d663e4…`), ausgeliefert über einen eigenen Messserver auf Port 8099 |
| Nachkontrolle | alle Hauptbefunde noch einmal gegen das `dist/` von 03:01 Uhr geprüft; sie gelten unverändert |
| Browser | Chromium 158.0.8127.36, Firefox 155, WebKit 26.6 (Playwright 1.63) |
| Breiten | 390 × 844 (Handy) und 1440 × 900 (Schreibtisch) |
| Umfang | 8 Reisen × 3 Browser × 2 Breiten, dazu ein Durchlauf über alle 26 Seiten je Browser und Breite |
| Formulare | vollständig ausgefüllt, einschließlich Auswahlfeldern und Haken, dann abgeschickt |
| Abgefangen | jede `mailto:`-Navigation über `page.route()`, dazu jede Anfrage an einen fremden Host. Es wurde keine echte Nachricht verschickt, keine Bestellung ausgelöst und kein Warenkorb aufgerufen |
| Geändert | keine einzige Projektdatei. Neu sind nur dieser Bericht und die Bildschirmfotos unter `pruefung/final-qa/screenshots/r3-reisen/` |

Eine Einschränkung, die zur Einordnung gehört: während der Messung hat ein
anderer Vorgang im selben Container mehrfach `npm run build` ausgeführt und
`dist/` ausgetauscht, zuletzt um 03:01 Uhr; zum Schluss lagen 14 geänderte
Quelldateien im Arbeitsverzeichnis. Deshalb die feste Kopie auf Port 8099.
Einzelne Befunde können inzwischen in Arbeit sein.

---

## Die acht Reisen

### Reise 1 – Elternteil, Selbstbehauptungskurs für ein achtjähriges Kind

**Weg, Schreibtisch (4 Klicks):** Startseite → „Wh2 defence" in der
Privatkunden-Liste → Sprungmarke „Kinder & Jugendliche" → „Kostenloses
Probetraining" → Formular ausgefüllt und abgeschickt.
**Weg, Handy (4 Klicks):** derselbe Weg, die Privatkunden-Liste steht auf der
Startseite bei y = 690 px, also knapp unter dem ersten Bildschirm.

**Ergebnis: MIT MÜHE.**

Die Angaben, die ein Elternteil braucht, stehen alle da und sind gut gemacht:
„Minis ab 6, Maxis ab 10", 32 € im Monat, 25 € Jahresbeitrag, „4 × zum
kostenlosen Probetraining", acht Orte, Montag bis Freitag. Die Übersicht
„Welches Training ist das richtige?" beantwortet Zielgruppe, Zeit und Preis
für fünf Gruppen auf einen Blick.

Was Mühe macht:

* Auf der Startseite steht über der Privatkunden-Liste der Satz „Sie
  interessieren sich für unsere Angebote für die ganze Familie?". Die Liste
  darunter enthält fünf Einträge – Wh2 defence, Wh2 selfness, Wh2 coaching,
  Wh2 Shop, Aktuelle Seminare – und **keinen einzigen Eintrag für Kinder oder
  Familie**. Ferienprogramm und Kindertanz & Yoga tauchen erst weiter unten im
  Fließtext bzw. in der Fußzeile auf.
* Der Abschnitt „Kinder & Jugendliche" auf `/defence/` **enthält keinen
  einzigen Link** (gemessen: 0 `<a>` im Abschnitt). Wer dort überzeugt ist,
  findet an Ort und Stelle keinen Weg zur Anfrage.
* Der nächste Anfrage-Knopf liegt am Handy **5408 px weiter unten** (Abschnitt
  bei y = 2221, nächster Knopf bei y = 7629 auf einer 12 905 px hohen Seite) –
  und es ist der falsche: „Kurs anfragen" führt zu `?thema=selbstverteidigungskurs`,
  also zu den Kompaktkursen, nicht zur Kindergruppe. Das passende „Kostenloses
  Probetraining" steht direkt daneben.
* Die ganze Seite `/defence/` hat nur **zwei** Kontakt-Knöpfe.

Bild: `n-defence-390-kinder.png`, `n-start-390-privatkunden.png`

---

### Reise 2 – Privatperson, Selbstverteidigung für Erwachsene: wann und was kostet es

**Weg (3 Klicks, Handy wie Schreibtisch):** Startseite → „Wh2 defence" →
Sprungmarke „Erwachsene" → Sprungmarke „Trainingszeiten".

**Ergebnis: ERREICHT.**

Die Antwort steht sogar schon vor dem dritten Klick: In der Übersicht steht
„Defence für Erwachsene – Dienstag, 18:45 bis 20:15 Uhr, Büdelsdorf – 49 € im
Monat", und zwar nach 1,5 Bildschirmen am Schreibtisch und 1,9 am Handy
(Preis bei y = 1360 bzw. 1612). Der vollständige Wochenplan darunter führt 26
Trainingszeiten an acht Orten auf. Das ist die beste Reise der acht.

Eine Kleinigkeit: im Ortsverzeichnis steht „Astrit-Lindgren Schule"; richtig
wäre „Astrid-Lindgren-Schule".

---

### Reise 3 – Behördenmitarbeiter, Deeskalationstraining, braucht ein Angebot

**Weg (3 Klicks):** Startseite → „Deeskalation im Amt" in der
Geschäftskunden-Liste → „Konzept anfragen" → Formular ausgefüllt und
abgeschickt.

**Ergebnis: MIT MÜHE.**

Der Weg selbst ist kurz und der Knopf macht genau das Richtige: das Formular
steht auf `/kontakt/?thema=fortbildung` mit vorbelegtem Betreff
„Fortbildung/Konzept für Einrichtung anfragen".

Was fehlt, ist alles, was ein Amt für eine Beschaffung braucht. Gemessen auf
`/deeskalation-amt/` (2987 px Schreibtisch, 4080 px Handy): **kein Preis, kein
Eurozeichen, keine Teilnehmerzahl, kein Kasten „Auf einen Blick"**. Eine
Dauerangabe gibt es, sonst nichts. Der Mitarbeiter muss also jede einzelne
Rahmenzahl erfragen, bevor er intern überhaupt etwas vorlegen kann.

Bild: `n-deeskalation-1440-mitte.png`

---

### Reise 4 – Schulleitung, Gewaltprävention für drei Klassen, will die Rahmendaten

**Weg (3 Klicks):** Startseite → „Wh2-Gewaltprävention" → „Jetzt anfragen" →
Formular ausgefüllt und abgeschickt.

**Ergebnis: MIT MÜHE.**

Der Kasten „Auf einen Blick" auf `/gewaltpraevention/` nennt Zielgruppe,
Einzugsgebiet, Optionales und „Konzept auf Anfrage". Er nennt **keine Dauer,
keinen Preis, keine Gruppengröße und keinen Vorlauf**. Eine Schulleitung, die
drei Klassen plant, bekommt daraus weder einen Termin- noch einen
Haushaltsansatz.

Zweitens bricht der Knopf den Faden ab: „Jetzt anfragen" führt auf das nackte
`/kontakt/` **ohne `?thema=`**. Das Pflichtfeld Betreff steht dann auf „Bitte
auswählen", und unter den 17 Optionen gibt es **keine für Gewaltprävention**.
Die Schulleitung muss sich für ein Thema entscheiden, das ihr Anliegen nicht
trifft. Dasselbe gilt für fünf weitere Knöpfe (siehe Befund B-6).

Bilder: `n-gewaltpraevention-1440-aufeinenblick.png`, `n-kontakt-1440-betreff-leer.png`

---

### Reise 5 – Yogalehrerin, Raum zur Miete: Größe, Preis, Verfügbarkeit

**Weg, Schreibtisch (4 Klicks):** Startseite → Navigation „Räume mieten" →
„Raum für meinen Kurs" → „Freie Kurszeit anfragen" → Formular ausgefüllt und
abgeschickt.
**Weg, Handy (5 Klicks):** zusätzlich das Burger-Menü öffnen.

**Ergebnis: ERREICHT, mit einer Lücke.**

Größe und Preis sind vollständig: 66 m², 39 € für 60 Minuten, 60 € für 120,
85 € für 180, 212 € für den Tag. Das Anfrageformular hat elf Felder und einen
Pflichthaken, es prüft die Eingaben (ein Termin in der Vergangenheit wird
zurückgewiesen, der Haken ist erzwungen) und meldet nach dem Absenden sauber
zurück. Auf dieser Seite liegt der Anfrage-Knopf auch nah dran: 639 px nach
dem Abschnitt, und es gibt 18 Kontaktgelegenheiten.

Die Lücke ist die Verfügbarkeit. Die einzige Aussage dazu lautet sinngemäß
„gerade vormittags ist noch Platz", dazu „Freie Kurszeit anfragen" und „wir
merken dich gern vor". **Es gibt keinen Kalender, keine freien Zeitfenster,
keine belegten Zeiten.** Wer einen festen wöchentlichen Kurstermin plant,
kann vorher nicht sehen, ob ihr Wunschslot überhaupt in Frage kommt.

Dazu ein Widerspruch in den eigenen Zahlen: die Kennzahl nennt „6 Räume auf
drei Etagen", die Übersicht darunter listet **sieben** (Großer Kursraum,
Lagerraum, Kleiner Kursraum, Konferenzraum, Küche, Coachingraum, Baumhaus).

Bild: `n-raeume-1440-verfuegbarkeit.png`

---

### Reise 6 – Shop-Kunde: Produkt finden, Preis sehen, bis vor den Warenkorb

**Weg, Schreibtisch (3 Klicks):** Startseite → Navigation „Shop" → Filter
„Kids" → „Größe wählen" am gewünschten Artikel. Dort endet die Prüfung
vereinbarungsgemäß.
**Weg, Handy (4 Klicks):** zusätzlich das Burger-Menü.

**Ergebnis: ERREICHT.**

Das ist die handwerklich sauberste Strecke. Gemessen auf `/shop/`:

* 16 Produktkarten, **alle 16 mit Foto und gefülltem Alternativtext**.
* Preis steht auf der Karte, mit „inkl. MwSt., zzgl. Versand" und einem Link
  zu `/versand__lieferung/` – 17-mal im Inhalt verlinkt.
* Die Größen stehen auf der Karte.
* Die Filterleiste arbeitet korrekt, `aria-pressed` wird umgesetzt; „Kids"
  lässt sechs Karten stehen.
* Die Behauptung „18 Artikel sind im Shop bestellbar" stimmt: 16 Karten plus
  zwei Artikel (Becher 9,60 €, Schlüsselband 9,00 €), die ehrlich angekündigt
  werden mit „Von diesen beiden gibt es noch kein Foto. Bestellen kannst du
  sie trotzdem." Ein weiterer Block ist offen als „Angekündigt, noch nicht
  bestellbar" gekennzeichnet.
* Die Grenze wurde eingehalten: keine Anfrage an `shop.wachstum-hoch-zwei.de`
  ist durchgelassen worden.

Zu den geänderten Rechtsseiten, die auf diesem Weg liegen:

* `/zahlungsweisen/`: das erfundene Bankkonto (Demoshop GmbH & Co.KG, IBAN
  DE12345678910111213) und die erfundene Abholadresse sind **weg**. Stattdessen
  steht dort die echte Anschrift der Akademie und „Die Bankverbindung für die
  Überweisung teilen wir dir mit der Bestellbestätigung mit."
* `/versand__lieferung/` beginnt jetzt mit den Preis- und Versandangaben, nicht
  mehr mit Anweisungen an den Händler.
* Bestätigt, nicht als neuer Fehler gemeldet (H-5 in OFFEN.md, wartet auf
  Kundenantwort): `/zahlungsweisen/` listet weiterhin sieben Zahlarten, und die
  Nachnahmegebühr widerspricht sich zwischen den beiden Seiten –
  `[6,50 EUR Nachnahmegebühren]` auf `/zahlungsweisen/` gegen `[2,- Euro]` auf
  `/versand__lieferung/`, beide noch in eckigen Klammern, dazu zweimal
  `[Plus 2 Euro Gebühr]` und einmal `[Weitere Steuern oder Kosten fallen nicht
  an.]`.

Zwei kleinere Dinge auf dem Weg, die nicht zu H-5 gehören: alle 36
Shop-Produktlinks öffnen ohne `target="_blank"` und ohne Hinweis im selben
Tab, führen aber auf eine andere Domain; und das Warenkorb-Symbol in der
Kopfzeile ist bei 390 px auf 0 × 0 px zusammengefallen, am Handy führt nur das
Burger-Menü dorthin.

---

### Reise 7 – Bestandskunde, nächster HRT-Termin und Anmeldung

**Weg, Schreibtisch (4 Klicks):** Startseite → „Aktuelle Seminare" →
Leistungen → „HRT" → „Offene Seminare" → „Zu den Terminen".
**Weg, Handy (7 Klicks):** Burger-Menü, „Aktuelle Seminare", Burger-Menü,
Menügruppe „Für Einrichtungen & Unternehmen" aufklappen, „HRT", „Offene
Seminare", „Zu den Terminen".

**Ergebnis: GESCHEITERT.**

Der naheliegende Weg führt ins Leere. „Aktuelle Seminare" ist ein eigener
Punkt in der Hauptnavigation; die Seite dahinter **erwähnt HRT im Inhalt
nicht** (nur Navigation und Fußzeile nennen es) und enthält **keine einzige
konkrete Datumsangabe**, dafür siebenmal „in Planung", „neue Termine" oder
„folgen".

Der zweite Weg über Leistungen → HRT endet genauso. Unter der Überschrift
„Termine / Nächste offene Seminare" steht ein gestrichelt umrandeter Kasten
mit genau einem Satz – „Neue Termine folgen – jetzt unverbindlich vormerken."
–, einem Knopf „Per Mail vormerken" und darunter der Fußnote „Preise pro
Person.", die sich auf Preise bezieht, die gar nicht dastehen. Drei
Bedienelemente heißen „Termine" oder „Zu den Terminen" und führen alle in
diesen leeren Kasten. Die HRT-Seite ist dabei 17 168 px hoch am Schreibtisch
und 23 519 px am Handy.

Ein Bestandskunde, der nach dem nächsten Termin sucht, verlässt die Seite ohne
Datum, ohne Preis und ohne Anmeldung.

Bilder: `n-hrt-1440-termine-leer.png`, `n-hrt-390-termine-leer.png`,
`n-aktuelle-kurse-1440.png`

---

### Reise 8 – Erstbesucher, 30 Sekunden auf der Startseite

**Weg: 0 Klicks.** Gemessen wurde, was ohne Scrollen im Bild steht.

**Ergebnis: ERREICHT am Schreibtisch, MIT MÜHE am Handy.**

Die Seite ist schnell: das `load`-Ereignis nach 108 ms (Chromium), 198 ms
(Firefox), 421 ms (WebKit) am Schreibtisch.

Am Schreibtisch steht im ersten Bild alles Nötige: Logo, sieben
Navigationspunkte, „Wachstum²" in 66 px, „die Akademie für Selbstbehauptung"
in 18 px, und darunter **beide** Spalten – Geschäftskunden mit sechs und
Privatkunden mit fünf Angeboten. Dazu die Zeitleiste mit „Gründung der
Akademie in Büdelsdorf". Nach 30 Sekunden weiß man, was angeboten wird, für
wen und wo.

Am Handy sind im ersten Bild nur 14 Textstellen sichtbar. Die Überschrift
„Privatkunden" beginnt bei y = 690 px, also am unteren Rand der 844 px hohen
Ansicht; ein privater Besucher sieht zuerst sechs B2B-Einträge. Der Ort
Büdelsdorf steht am Handy **nicht** im ersten Bild. Und zwei der fünf
Privatkunden-Einträge – „Wh2 selfness" und „Wh2 coaching" – stehen ohne jede
Erläuterung da; aus dem Namen allein ist nicht zu erraten, was dahintersteckt.

Noch etwas fällt auf: die Startseite siezt auch die Privatkunden („Sie
interessieren sich…"), die Privatkundenseiten selbst duzen durchgehend („wenn
du bei uns trainierst"). Der Bruch liegt genau an der Stelle, an der der
Besucher umsteigt.

Bilder: `n-start-1440-oben.png`, `n-start-390-oben.png`

---

## Übersicht der Klickwege

| Reise | Schreibtisch | Handy | Ergebnis |
|---|---|---|---|
| 1 Eltern, Kind 8 Jahre | 4 | 4 | MIT MÜHE |
| 2 Erwachsene, Zeit und Preis | 3 | 3 | ERREICHT |
| 3 Amt, Angebot | 3 | 3 | MIT MÜHE |
| 4 Schule, drei Klassen | 3 | 3 | MIT MÜHE |
| 5 Yogalehrerin, Raum | 4 | 5 | ERREICHT (Verfügbarkeit fehlt) |
| 6 Shop bis vor den Warenkorb | 3 | 4 | ERREICHT |
| 7 HRT-Termin | 4 | 7 | GESCHEITERT |
| 8 Erstbesuch | 0 | 0 | ERREICHT / MIT MÜHE |

Die Zahlen sind in Chromium, Firefox und WebKit identisch.

---

## Befunde im Einzelnen

### B-1 (P1) – Die Datenschutzerklärung zeigt 23-mal die Anweisung des Generators

**Seite:** `/datenschutz/` · **Breiten:** 390 und 1440 · **Browser:** alle drei
(reiner Textbefund, gemessen in Chromium 158)

**Schritte:** Ein beliebiges Formular ausfüllen, vor dem Absenden auf
„Datenschutzerklärung" klicken – der Link steht unter jedem der drei Formulare.

**Erwartet:** Eine fertige Datenschutzerklärung.

**Tatsächlich, gemessen:** Gleich im zweiten Absatz steht „Stand: **Noch
anzupassen:** XX.XX.20XX", direkt darunter „**Noch anzupassen:** Bitte geben
Sie den Stand der Datenschutzerklärung an." Insgesamt 23 Stellen mit „Noch
anzupassen" auf einer 40 510 px hohen Seite, die erste bei y = 663. Dazu bei
y = 8576 der Satz „…z.B. Link oder ein sog. [Shortcode], der von Ihrer Software
automatisch in eine Schaltfläche/Link umgewandelt wird" und bei y = 14411 ein
nicht aufgelöstes `[Link]Datenschutzerklärung[/Link]`. An derselben Stelle
steht ein Mustertext über eine Bonitätsprüfung beim Kauf auf Rechnung.

**Vermutete Ursache:** Die Vorlage des Generators ist unverändert übernommen
worden; die an den Betreiber gerichteten Hinweise wurden nicht entfernt.

**Vorschlag:** Datum eintragen, alle „Noch anzupassen"-Hinweise löschen, die
beiden Platzhalter auflösen und die Abschnitte streichen, die auf diesen
Betrieb nicht zutreffen.

Bild: `p-datenschutz-noch-anzupassen.png`

---

### B-2 (P1) – „Zu den Terminen" führt zu einem Kasten ohne Termine

**Seite:** `/hrt/#termine` · **Breiten:** 390 und 1440 · **Browser:** alle drei

**Schritte:** Startseite → Leistungen → HRT → „Offene Seminare" → „Zu den
Terminen".

**Erwartet:** Termine.

**Tatsächlich, gemessen:** Der Abschnitt enthält als einzige Aussage „Neue
Termine folgen – jetzt unverbindlich vormerken.", einen Knopf „Per Mail
vormerken" und die Fußnote „Preise pro Person." ohne Preise darüber. Suche
nach Datumsangaben im Abschnitt: null Treffer. Drei Bedienelemente mit
„Termine" im Namen führen dorthin.

**Vermutete Ursache:** Der Terminabschnitt ist für gepflegte Daten gebaut, die
es noch nicht gibt.

**Vorschlag:** Entweder Termine eintragen, oder die Beschriftungen ehrlich
machen („Termine auf Anfrage", „Auf die Vormerkliste") und den leeren Kasten
samt verwaister Preisfußnote entfernen.

Bild: `n-hrt-1440-termine-leer.png`

---

### B-3 (P1) – „Aktuelle Seminare" enthält keine Termine und kein HRT

**Seite:** `/aktuelle-kurse/` · **Breiten:** 390 und 1440 · **Browser:** alle drei

**Erwartet:** Unter einem Hauptnavigationspunkt „Aktuelle Seminare" stehen
aktuelle Seminare.

**Tatsächlich, gemessen:** Keine einzige konkrete Datumsangabe im Inhalt,
dafür sieben Stellen mit „in Planung", „neue Termine" oder „folgen". HRT wird
im Seiteninhalt nicht genannt und nicht verlinkt (die Treffer im HTML stammen
aus Navigation und Fußzeile). Der erste Kontaktweg steht 1938 px (Schreibtisch)
bzw. 2100 px (Handy) unter dem Seitenanfang.

**Vorschlag:** Entweder Termine pflegen, oder den Navigationspunkt umbenennen
und die Seite als Übersicht der Formate führen, mit sichtbarem Verweis auf das
HRT-Angebot.

---

### B-4 (P1) – Das Kontaktformular verspricht einen Ersatzweg, den es nicht liefert

**Seite:** `/kontakt/` · **Breiten:** 390 und 1440 · **Browser:** alle drei

**Schritte:** Formular vollständig ausfüllen, „Nachricht senden" drücken.

**Erwartet:** Was der Hinweis verspricht.

**Tatsächlich, gemessen:** Das Formular wird nativ abgeschickt
(`action="mailto:info@wachstum-h2.de"`, `method="post"`,
`enctype="text/plain"`; das Absenden wird nicht abgefangen). Danach erscheint
sichtbar: „Deine Nachricht ist für dein Mailprogramm vorbereitet. … Öffnet sich
kein Mailprogramm, steht dein Text unten im Formular — kopier ihn und schick
ihn an info@wachstum-h2.de." **Unter dem Formular erscheint nichts.** Was
bleibt, ist der eigene Text im Nachrichtenfeld, ohne Name, ohne Mailadresse,
ohne Betreff. Kopierknöpfe gibt es nur für die Mailadresse und die
Telefonnummer, nicht für die Nachricht.

Wer kein eingerichtetes Mailprogramm hat – also die Mehrheit der
Webmail-Nutzer am Schreibtisch – sieht nach dem Absenden eine
Erfolgsmeldung, obwohl nichts verschickt wurde.

**Vermutete Ursache:** Der Hinweistext ist für einen Ersatzweg geschrieben,
der nicht gebaut wurde.

**Vorschlag:** Entweder nach dem Absenden einen vollständigen, kopierbaren
Text mit allen Feldern einblenden, samt Kopierknopf – oder den Text so
formulieren wie auf `/raeume/` und `/ferienprogramm/`, wo er korrekt lautet
„kopier den Text aus den Feldern — er steht noch da".

Bild: `n-kontakt-1440-nach-absenden.png`

---

### B-5 (P2) – Die Honigtopffalle verschluckt das Absenden ohne jede Rückmeldung

**Seiten:** `/kontakt/`, `/raeume/`, `/ferienprogramm/` · **Breiten:** 390 und
1440 · **Browser:** Chromium (Textverhalten identisch in allen dreien)

**Schritte:** Alle Pflichtfelder ausfüllen, zusätzlich das versteckte Feld
`ort` füllen (was ein Browser-Autoausfüller oder eine Erweiterung tun kann),
absenden.

**Erwartet:** Irgendeine Rückmeldung.

**Tatsächlich, gemessen:** Beide Hinweisfelder bleiben auf `display:none`
(`sichtbar: false`), die Adresse ändert sich nicht, es wird kein `mailto`
ausgelöst. Der Benutzer sieht gar nichts und glaubt, der Knopf sei kaputt.

Die Falle selbst ist korrekt versteckt: Wrapper `position:absolute`,
`height:1px`, `aria-hidden="true"`, das Feld bei `left:-9999px`,
`tabindex="-1"`, `autocomplete="off"` – ein Mensch füllt es im Normalfall
nicht aus.

**Vorschlag:** In diesem Fall denselben Erfolgshinweis zeigen wie sonst, so
wie es bei Honigtopffallen üblich ist; die Nachricht wird ohnehin nicht
verschickt.

---

### B-6 (P2) – Sechs Anfrage-Knöpfe verlieren den Betreff, zwei Themen fehlen ganz

**Seiten:** `/gewaltpraevention/`, `/teamberatung/`, `/nextlevel/`,
`/kindertanz-yoga/`, `/selfness/`, `/aktuelle-kurse/` · **Breiten:** beide ·
**Browser:** alle drei

**Erwartet:** Der Knopf nimmt das Thema mit, wie `/deeskalation-amt/` und
`/defence/` es vormachen.

**Tatsächlich, gemessen:** „Jetzt anfragen", „Jetzt schreiben", „Anfrage
senden", „Probestunde anfragen", „Kontakt aufnehmen" und „Hier anmelden"
führen auf das nackte `/kontakt/`. Das Pflichtfeld Betreff steht dann leer
(`select[name=betreff].value === ""`). Der Mechanismus funktioniert
einwandfrei – alle 15 geprüften `?thema=`-Werte belegen den Betreff korrekt
vor, ein unbekannter Wert fällt sauber auf „Bitte auswählen" zurück –, er wird
nur an diesen sechs Stellen nicht benutzt.

Dazu fehlen unter den 17 Optionen zwei Themen ganz: **Gewaltprävention** und
**Kindertanz & Kinderyoga**. Wer von dort kommt, muss ein falsches Thema
wählen.

**Vorschlag:** Die sechs Knöpfe mit dem passenden `?thema=` versehen und zwei
Optionen ergänzen.

---

### B-7 (P2) – Der Kinderabschnitt auf /defence/ hat keinen Weg zur Anfrage

**Seite:** `/defence/#kinder` · **Breiten:** beide · **Browser:** alle drei

**Tatsächlich, gemessen:** 0 Links im Abschnitt. Nächster Anfrage-Knopf am
Handy +5408 px (Abschnitt y = 2221, Knopf y = 7629, Seitenhöhe 12 905 px), am
Schreibtisch +3791 px. Der erste erreichbare Knopf ist „Kurs anfragen" mit
`?thema=selbstverteidigungskurs`, also das falsche Angebot für die
Kindergruppen. Die gesamte Seite hat zwei Kontakt-Knöpfe.

**Vorschlag:** In den Kinderabschnitt einen Knopf „Kostenloses Probetraining"
mit `?thema=probetraining` setzen, und dasselbe im Erwachsenenabschnitt.

---

### B-8 (P2) – /deeskalation-amt/ nennt keine einzige Rahmenzahl

**Seite:** `/deeskalation-amt/` · **Breiten:** beide · **Browser:** alle drei

**Tatsächlich, gemessen:** Kein Eurozeichen und kein Preis im Inhalt, keine
Teilnehmerzahl, kein Kasten „Auf einen Blick". Seitenhöhe 2987 px am
Schreibtisch, 4080 px am Handy – es wäre also Platz.

**Vorschlag:** Denselben Kasten wie auf `/gewaltpraevention/` aufnehmen, mit
Dauer, Gruppengröße, Vorlauf und wenigstens einem Preisrahmen oder einer
Tagessatzspanne.

---

### B-9 (P2) – „Auf einen Blick" auf /gewaltpraevention/ ohne Dauer, Preis, Gruppengröße

**Seite:** `/gewaltpraevention/` · **Breiten:** beide · **Browser:** alle drei

**Tatsächlich, gemessen:** Der Kasten führt Zielgruppe, Einzugsgebiet,
Optionales und „Konzept auf Anfrage". Im Inhalt kein Preis und keine Dauer für
ein Klassenprojekt.

**Vorschlag:** Dauer je Klasse, übliche Gruppengröße, Vorlauf in Wochen und
eine Preisspanne ergänzen; „auf Anfrage" allein reicht für eine Schulleitung
mit Haushaltsplan nicht.

---

### B-10 (P2) – Die Startseite verspricht Angebote für die Familie und listet keine

**Seite:** `/` · **Breiten:** beide, am Handy deutlicher · **Browser:** alle drei

**Tatsächlich, gemessen:** Über der Privatkunden-Liste steht „Sie interessieren
sich für unsere Angebote für die ganze Familie?". Die Liste darunter verlinkt
`/defence/`, `/selfness/`, `/coaching/`, `/shop/`, `/aktuelle-kurse/`.
Ferienprogramm erscheint erst bei y = 2346 im Fließtext, Kindertanz & Yoga nur
im Burger-Menü und in der Fußzeile (y = 7197 am Handy).

**Vorschlag:** „Wh2-Kindertanz & Kinderyoga" und „Ferienprogramm" in die
Privatkunden-Liste aufnehmen, oder den Familiensatz an die Stelle setzen, an
der diese Angebote stehen.

---

### B-11 (P3) – Einzelne Leistungsseiten haben genau einen Anfrage-Knopf, ganz unten

**Seiten und Messwerte (Handy):** `/nextlevel/` ein Knopf bei 9657 px von
10 975 px · `/ueber-uns/` erster Kontaktweg bei 6855 px von 8217 px ·
`/teamberatung/` ein Knopf bei 2085 px von 3631 px · `/kindertanz-yoga/` ein
Knopf bei 2081 px von 3399 px.

**Vorschlag:** Je einen Anfrage-Knopf nach dem ersten inhaltlichen Abschnitt
setzen, wie es `/raeume/` und `/ferienprogramm/` vormachen (dort 18 bzw. 14
Kontaktgelegenheiten, der erste nach 781 bzw. 486 px).

---

### B-12 (P3) – /raeume/ nennt sechs Räume und listet sieben

**Seite:** `/raeume/` · **Breiten:** beide · **Browser:** alle drei

Kennzahl „6 Räume auf drei Etagen"; die eigene Übersicht führt sieben auf:
Großer Kursraum, Lagerraum, Kleiner Kursraum, Konferenzraum, Küche,
Coachingraum, Baumhaus.

---

### B-13 (P3) – /raeume/ nennt keine freien Zeiten

**Seite:** `/raeume/` · **Breiten:** beide

Die einzige Verfügbarkeitsaussage ist „gerade vormittags ist noch Platz".
Für einen wöchentlichen Kurs ist das keine Entscheidungsgrundlage.

**Vorschlag:** Eine schlichte Wochenübersicht mit belegten und freien
Zeitfenstern, auch ohne Buchungssystem.

---

### B-14 (P3) – 36 Shop-Links wechseln ohne Hinweis die Domain

**Seite:** `/shop/` · **Breiten:** beide · **Browser:** alle drei

36 von 39 externen Links haben `target=null` und `rel=null` und führen auf
`shop.wachstum-hoch-zwei.de`. Nur die drei Links zu sozialen Netzwerken nutzen
`_blank` mit `rel="noopener"`. Der Besucher verlässt die Seite, ohne es zu
merken, und muss über „zurück" zurückfinden.

**Vorschlag:** Einheitlich behandeln – entweder alle im selben Tab mit einem
sichtbaren Hinweis „führt in unseren Shop", oder alle in einem neuen Tab mit
`rel="noopener"`.

---

### B-15 (P3) – Das Warenkorbsymbol ist am Handy 0 × 0 px groß

**Seite:** alle, Kopfzeile · **Breite:** 390 · **Browser:** alle drei

Am Schreibtisch ist der Knopf 55 × 44 px und trägt nur ein Symbol; bei 390 px
misst er 0 × 0 px. Am Handy führt nur der Umweg über das Burger-Menü zum
Warenkorb.

---

### B-16 (P3) – Die Shop-Filterleiste meldet dem Screenreader nichts

**Seite:** `/shop/` · **Breiten:** beide

`aria-pressed` wird korrekt umgesetzt, aber es gibt keinen Bereich mit
`aria-live`, der sagt, wie viele Artikel nach dem Filtern übrig sind.

---

### B-17 (P3) – Ein Ferienangebot für Mädchen blendet die Kinderfelder nicht ein

**Seite:** `/ferienprogramm/` · **Breiten:** beide

Bei „KiYo: Kindertanz und Yoga", „Mitschnacken durch Fremde" und „Muay Thai"
erscheinen Name und Alter des Kindes. Bei „Selbstschutz für Frauen und
Mädchen" bleiben sie ausgeblendet, obwohl Mädchen ausdrücklich angesprochen
sind.

---

### B-18 (P3) – /wh2-selfness-b2b/ ist von keiner Seite aus erreichbar

Keine der 29 gebauten Seiten verlinkt sie; in `sitemap-0.xml` steht sie. Falls
das eine Kampagnenseite sein soll, ist es so richtig – dann bitte vermerken.

---

### B-19 (P3) – Ansprache wechselt zwischen Startseite und Privatkundenseiten

Die Startseite siezt auch die Privatkunden, die Privatkundenseiten duzen.
Der Bruch liegt genau am Übergang.

---

### B-20 (P3) – Schreibfehler im Ortsverzeichnis

`/defence/`: „Astrit-Lindgren Schule" statt „Astrid-Lindgren-Schule".

---

## Geprüft und bestanden

Jeder Punkt mit dem Messwert, auf den er sich stützt.

* **Keine Konsolenfehler, keine JavaScript-Fehler, keine fehlgeschlagenen
  lokalen Anfragen** in allen acht Reisen, in allen drei Browsern, auf beiden
  Breiten. Die Zusammenfassungen zeigen durchgehend
  `konsole=[] js=[] kaputt=[]`.
* **Kein waagerechter Überlauf.** 26 Seiten × 2 Breiten × 3 Browser = 156
  Seitenaufrufe, jeweils `documentElement.scrollWidth === clientWidth` und
  `maxScrollX === 0`. Die Elemente, die rechnerisch über den Rand ragen, sind
  der versteckte Sprunglink (`left:-9999`), das versteckte Honigtopffeld, das
  geschlossene Mobilmenü, die absichtliche Chip-Wischleiste mit dem Hinweis
  „Seitlich wischen" und der beabsichtigt beschnittene Hintergrund der
  HRT-Kopfzeile (`header.hrt-hero` hat `overflow:clip`, das Element reicht bei
  1440 px bis 1450 px und ist damit sichtbar abgeschnitten, nicht scrollbar).
* **Kein Inhalt bleibt dauerhaft hinter einer Animation.** Nach langsamem
  Durchscrollen bis ans Seitenende sind nur noch verborgen: das geschlossene
  Mobilmenü, zugeklappte `<details>` auf `/aktuelle-kurse/` und Hinweise, die
  nur für die jeweils andere Breite gedacht sind. Die Einblendungen auf
  `/hrt/` erscheinen an ihrer Scrollposition (geprüft bei `scrollY ≈ 1317`).
* **Tastaturbedienung, Schreibtisch und Handy.** Erster Tabstopp ist der
  sichtbare Sprunglink „Zum Inhalt springen" (195 × 59 px), Enter setzt den
  Fokus auf `MAIN#inhalt`. Fokusrahmen `solid 2px rgb(168,68,19)` auf jedem
  geprüften Element. Das Untermenü „Leistungen" öffnet bei Tastaturfokus, die
  Einträge liegen in der Tabfolge. Das Burger-Menü öffnet mit Enter, der Fokus
  springt auf „Menü schließen", **Escape schließt es und gibt den Fokus an den
  Menüknopf zurück**. Die HRT-Seite ist am Handy nach 11 Tabs erreichbar. Das
  Kontaktformular ist vollständig per Tastatur bedienbar; nach dem Absenden
  wandert der Fokus auf den Hinweis, und der steht im Bild.
* **Nach dem Filtern im Shop liegt kein unsichtbares Element in der
  Tabfolge** – 25 Tabs nach dem Filterklick, davon 0 unsichtbar fokussiert.
* **Jede Seite hat einen funktionierenden Weg zurück.** Alle geprüften Seiten
  tragen `<nav class="brotkrume" aria-label="Sie sind hier">` mit einem Link
  „Start".
* **`/404.html` ist gut gemacht:** „Diese Seite gibt es nicht, oder nicht
  mehr", „Zur Startseite", „Kontakt aufnehmen" und sechs Vorschläge.
* **Das `?thema=`-Verfahren arbeitet korrekt** für alle 15 geprüften Werte;
  ein unbekannter Wert fällt sauber auf „Bitte auswählen" zurück.
* **Die Pflichthaken auf `/raeume/` und `/ferienprogramm/` werden erzwungen**
  (`ungueltig:["einwilligung"]`, der Fokus springt auf den Haken).
* **Die Datumsprüfung auf `/raeume/` greift:** ein Termin in der Vergangenheit
  wird in Firefox und WebKit abgelehnt, das Feld bekommt den Rahmen
  `rgb(155,44,18)` und den Fokus. Mit einem gültigen Datum geht das Formular
  durch und meldet zurück.
* **Die bedingten Felder im Ferienformular schalten richtig** – Kindername und
  Alter erscheinen bei den Kinderangeboten und bleiben bei Klangschalen,
  Senioren, Elternworkshops und Waldbaden aus (Ausnahme siehe B-17).
* **Die Shop-Grenze wurde eingehalten:** keine Anfrage an
  `shop.wachstum-hoch-zwei.de`, kein Warenkorb, kein Checkout.
* **Ladezeiten** (`load`-Ereignis, Startseite, Schreibtisch): Chromium 108 ms,
  Firefox 198 ms, WebKit 421 ms; am Handy 164 / 228 / 307 ms.

---

## Widerlegt – Befunde, die sich bei genauem Hinsehen auflösen

Diese Punkte sahen nach Fehlern aus und sind keine. Sie stehen hier, damit
niemand sie ein zweites Mal meldet.

1. **„Die Produktkarten im Shop haben keine Fotos."** Falsch, und es war mein
   eigener Messfehler: meine Kartenerkennung hatte den Bildcontainer
   abgeschnitten. Nachgezählt im Markup: 16 × `article.shop-card`, 16 ×
   `div.thumb` mit `<picture>`, **16 von 16 mit Bild und gefülltem
   Alternativtext**, kein einziges leeres `alt`.
2. **„Die Angabe ,18 Artikel' stimmt nicht."** Doch. 16 Karten plus zwei
   Artikel ohne Foto, die die Seite ausdrücklich so ankündigt – zusammen 18.
3. **„HRT ist im Mobilmenü nicht erreichbar."** Falsch. Das Menü ist ein
   Akkordeon; die Untergruppe „Für Einrichtungen & Unternehmen" muss erst
   aufgeklappt werden. Danach ist HRT per Maus und nach 11 Tabs auch per
   Tastatur erreichbar.
4. **„Nach dem Shop-Filter liegen 20 versteckte Elemente in der Tabfolge."**
   Falsch; mein Prüfkriterium hatte `display:none`-Vorfahren übersehen. Ein
   echter Tastaturdurchlauf über 25 Tabs findet 0.
5. **„`/hrt/` und `/ueber-uns/` haben keine Brotkrume."** Falsch; sie steht
   dort innerhalb von `<header>`, meine Einteilung hatte sie weggefiltert.
6. **„Auf `/hrt/` steht Text doppelt."** Falsch; das kam von überlappenden
   Bereichen in meinem eigenen Auslesebefehl.
7. **„Transiente 404 auf `/widerruf/`, `/versand__lieferung/`,
   `/zahlungsweisen/`, `/404.html` und ein interner Fehler in WebKit auf
   `/gewaltpraevention/`."** Kein Seitenfehler, sondern ein Nebeneffekt eines
   parallel laufenden `npm run build` im selben Container: `dist/index.html`
   wurde um 02:50:51 mitten in meinem Durchlauf neu geschrieben. Fünf direkte
   Abrufe je Seite danach: durchgehend 200. Gegen die feste Kopie auf Port
   8099 liefen alle 156 Seitenaufrufe sauber.
8. **„Firefox bricht Reise 7 am Handy ab."** Derselbe Neubau-Nebeneffekt.
   Gegen die feste Kopie läuft die Reise mit 7 Klicks durch, ohne Fehler.
9. **„Das Terminfeld auf `/raeume/` lehnt gültige Eingaben ab."** Mein
   Testdatum lag in der Vergangenheit; `min` wird zur Laufzeit auf heute
   gesetzt. Mit einem Datum in der Zukunft geht das Formular durch.
10. **„Die englische Fehlermeldung am Datumsfeld kommt von der Seite."**
    Nein, das ist die Browsermeldung in meiner Testumgebung mit englischer
    Spracheinstellung.
11. **Die eckigen Klammern auf `/zahlungsweisen/` und `/versand__lieferung/`**
    sind kein neuer Fund, sondern der bekannte offene Punkt H-5. Bestätigt:
    sieben Zahlarten, `[6,50 EUR Nachnahmegebühren]` gegen `[2,- Euro]`.
    Ebenfalls bestätigt: das erfundene Bankkonto und die erfundene
    Abholadresse sind entfernt.

---

## Nicht getestet, mit Begründung

* **Warenkorb, Kasse, Bestellung, Zahlung, Widerruf.** Ausdrücklich
  ausgeschlossen. Die Reise endet bei „Größe wählen".
* **Echter Mailversand.** Jede `mailto:`-Navigation wurde abgefangen. Ob eine
  abgeschickte Nachricht tatsächlich ankommt, ist damit nicht geprüft.
* **Fremde Hosts** (`*.pages.dev`, `www.youtube-nocookie.com`,
  `shop.wachstum-hoch-zwei.de`) waren gesperrt. Das Verhalten des externen
  Shops und das Einbetten der Videos ist nicht geprüft.
* **Das Ausliefern von `dist/404.html` bei unbekannten Adressen.** Der
  Messserver liefert dafür seine eigene Fehlerseite; das ist eine Eigenschaft
  des Testservers, keine der Seite. `/404.html` selbst wurde direkt geprüft.
* **Echte Geräte, echte Screenreader, echte Mobilfunkverbindungen.** Gemessen
  wurde mit Playwright auf Container-Hardware.
* **Zwischenbreiten** außer den vier Stichproben auf `/hrt/` (768, 1024, 1280,
  1440). Der Auftrag nannte 390 und 1440.
* **Der Zustand nach dem letzten Neubau um 03:01 Uhr** wurde nur noch im Text
  nachgeprüft, nicht mehr vollständig durchgeklickt. Alle Hauptbefunde gelten
  dort unverändert.

---

## Die drei Stellen, die die meisten Anfragen kosten

### 1. Das Kontaktformular verspricht etwas, das es nicht einlöst

Fünf der acht Reisen enden hier, und an dieser Stelle hat der Besucher sich
bereits entschieden. Das Formular schickt über `mailto:`. Wer Webmail benutzt
und kein Mailprogramm eingerichtet hat – am Schreibtisch die Mehrheit –, sieht
die Meldung „Deine Nachricht ist für dein Mailprogramm vorbereitet", es
passiert nichts weiter, und der versprochene Ersatzweg („steht dein Text unten
im Formular") existiert nicht. Der Besucher hält die Anfrage für gestellt. Sie
ist nie angekommen, und niemand erfährt davon – weder er noch die Akademie.
Dazu kommt der Fall der Honigtopffalle, der das Absenden ganz ohne Rückmeldung
verschluckt. Das ist der teuerste Punkt, weil der Verlust unsichtbar ist: es
gibt keine Fehlermeldung, die jemand melden könnte.

### 2. Es gibt nirgends einen Termin

„Aktuelle Seminare" steht in der Hauptnavigation, enthält aber kein einziges
Datum, sondern siebenmal „in Planung" oder „folgen". Drei Bedienelemente auf
`/hrt/` heißen „Termine" und führen in einen leeren, gestrichelt umrandeten
Kasten mit dem Satz „Neue Termine folgen". Ein Bestandskunde, der genau
deswegen gekommen ist, verlässt die Seite ohne Datum, ohne Preis und ohne
Anmeldung. Wer einmal erlebt hat, dass hinter „Termine" nichts steht, kommt
nicht wieder nachsehen. Das trifft genau die Gruppe, die ohnehin kaufbereit
ist.

### 3. Der Weg vom Interesse zur Anfrage ist zu lang und verliert unterwegs den Anlass

Wo der Besucher überzeugt wird, steht kein Knopf. Der Kinderabschnitt auf
`/defence/` enthält null Links, der nächste Knopf liegt am Handy 5408 px
weiter und ist der falsche. `/nextlevel/` hat genau einen Anfrage-Knopf, bei
9657 px von 10 975 px. Und wenn der Besucher den Knopf endlich findet, verliert
er bei sechs von ihnen den Betreff: „Jetzt anfragen" auf `/gewaltpraevention/`
landet auf dem leeren Kontaktformular, und unter den 17 Themen gibt es keines
für Gewaltprävention. Eine Schulleitung muss dann ein Thema wählen, das ihr
Anliegen nicht trifft – oder sie lässt es. Die Technik dafür ist vorhanden und
funktioniert tadellos; sie wird an diesen Stellen nur nicht benutzt.

**Knapp dahinter**, und für Behörden und Schulen womöglich sogar davor: die
Datenschutzerklärung. Sie ist unter jedem Formular verlinkt, also genau dort,
wo ein vorsichtiger Anfragender vor dem Absenden hinschaut. Er findet im
zweiten Absatz „Stand: Noch anzupassen: XX.XX.20XX" und auf dem Rest der Seite
22 weitere Anweisungen des Textgenerators an den Betreiber. Wer beruflich
Daten verantwortet, bricht an dieser Stelle ab.
