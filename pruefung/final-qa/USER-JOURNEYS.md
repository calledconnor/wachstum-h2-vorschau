# Abschnitt 16 · Vollständige Nutzerreisen

Prüfer: unabhängiger Website-Tester (kein Entwickler dieser Seite).
Stand: 24.12.2026 · Zweig `claude/relaxed-euler-00lcsx` · Commit `293e559`
Werkzeug: Playwright 1.63.0, Chromium (Gegenproben in Firefox und WebKit).
Server: `http://127.0.0.1:8097` auf `dist/`.

Bildschirme: **Handy 390 × 844, `hasTouch:true`, `isMobile:true`** und
**Schreibtisch 1440 × 900**.
Alle Reisen beginnen auf der Startseite. Geklickt wurde nur, was auf dem
Bildschirm zu sehen war; Bildschirmaufnahmen wurden bei jedem Schritt
gemacht und angesehen.

Aufnahmen: `pruefung/final-qa/screenshots/reisen/` (176 Dateien).

---

## Wie die Zeitangaben zu lesen sind

Gemessen wird die **Maschinenzeit** je Reise: die Summe aus Seitenladen,
Klickverarbeitung und einer festen Beruhigungspause von 450–600 ms je
Schritt. Das ist **keine** Zeit, die ein Mensch braucht — Lesezeit ist
nicht enthalten. Vergleichbar sind die drei harten Größen:

* **Schritte** (Klicks und Scrollvorgänge bis zum Ziel)
* **Scrollstrecke in Bildpunkten**
* **Entfernung einer Information in Bildschirmhöhen** (844 px bzw. 900 px)

Wo ich nicht messen konnte, steht `NICHT GETESTET` mit Grund.

---

## Übersicht der acht Reisen

| # | Reise | Handy | Schreibtisch | Note |
|---|---|---|---|---|
| 1 | Elternteil, Kind 9 Jahre | 15 Schritte · 2.100 px | 9 Schritte · 0 px | **4** |
| 2 | Privatkunde, Probetraining | 5 Schritte · 1.789 px | 5 Schritte · 0 px | **2** |
| 3 | Behördenmitarbeiter, HRT | 9 Schritte · 6.200 px | 3 Schritte · 0 px | **4** |
| 4 | Schulleitung, Gewaltprävention | 6 Schritte · 3.200 px | 3 Schritte · 0 px | **3** |
| 5 | Yogalehrerin, Raum | 7 Schritte · 2.000 px | 3 Schritte · 0 px | **2** |
| 6 | Shop-Kunde | 7 Schritte · 2.800 px | 3 Schritte · 2.000 px | **3** |
| 7 | Bestandskunde | 2–4 Schritte · 0–7.400 px | 1 Schritt · 0 px | **3** |
| 8 | Erstbesucher, erster Bildschirm | — | — | Handy **4**, Schreibtisch **2** |

Note 1 = ich hätte sofort angefragt. Note 5 = ich hätte die Seite verlassen.

---

# Reise 1 · Elternteil sucht ein Angebot für ein 9-jähriges Kind

**Ziel:** Alter, Termin und Preis verstehen und eine Anfrage stellen.
**Startpunkt:** `/` (Startseite)

## 1a · Handy 390 × 844

| Schritt | Was ich gesehen habe | Worauf ich geklickt habe | Warum |
|---|---|---|---|
| 1 | Erster Bildschirm: „Wachstum²", „die Akademie für Selbstbehauptung", dann sofort der Block **Geschäftskunden** mit sechs Links (Fortbildungen, Gewaltprävention, Deeskalation im Amt, Sozialkompetenz, Teamberatung, Seminare). Nichts für Kinder. | — | Ich bin Elternteil und sehe nur Angebote für Behörden. Ich scrolle. |
| 2 | Bei 700 px: **Privatkunden** mit defence, selfness, coaching, Shop, Seminare. Kein Wort „Kinder", kein „Ferien". | — | Keiner der fünf Punkte sagt mir, ob mein Kind gemeint ist. Weiterscrollen. |
| 3 | Bei 1.400 px: Zeitstrahl 2001/2023/heute, erst hier **„Büdelsdorf"** und „Schleswig-Holstein". Danach HRT-Block. | — | Immer noch nichts für Kinder. |
| 4 | Bei 2.100 px: **„Ferienprogramm — … Acht Angebote für Kinder, Jugendliche und Erwachsene. Termine je Ferienzeit"** | „Ferienprogramm" | Erster Treffer für Kinder, nach 2.100 px. |
| 5 | `/ferienprogramm/`: sehr gute Seite. Kicker „Ferien in Büdelsdorf", zwei Knöpfe („Angebote ansehen", „Direkt zur Anmeldung"), Eckdaten „8 Angebote", **„ab 4 Jahren"**, „Fehmarnstraße 16". | „Angebote ansehen" | Ich will wissen, was es für einen Neunjährigen gibt. |
| 6 | Filter „Alle / Kinder und Jugendliche / Eltern und Erwachsene" | „Kinder und Jugendliche" | Einengen. |
| 7 | **Drei** Angebote: KiYo (Kinder **4 bis 8** Jahre), „Mitschnacken durch Fremde" (keine Altersangabe), „Muay Thai" (keine Altersangabe). Darunter trotz Filter die Überschrift **„Eltern und Erwachsene · 5 Angebote" ohne jeden Eintrag**. | „Mitschnacken durch Fremde" | Mein Kind ist 9, KiYo endet bei 8. Also bleibt nur das hier. |
| 8 | Aufgeklappter Text: „Was tun, wenn Fremde ansprechen? Altersgerechtes Präventionstraining …", Ort „Wachstum²-Akademie, Büdelsdorf", Knopf „Platz sichern". **Kein Alter, kein Termin, keine Dauer.** | „Platz sichern" | Ich will anfragen, weil ich die Antwort auf der Seite nicht finde. |
| 9 | Sprung zu `#anmeldung`, Formular „In zwei Minuten den Platz sichern". **„Welches Angebot?" steht auf „Bitte wählen"** — die Vorauswahl aus Schritt 8 ist verloren. | Angebot erneut wählen | Muss ich, sonst geht es nicht weiter. |
| 10–15 | Nach Wahl eines Kinderangebots erscheinen zusätzlich **„Name des Kindes"** und **„Alter des Kindes"** — sehr gut gelöst. Einwilligungshaken. „Anmeldung senden". | „Anmeldung senden" | Ziel. |

**Schritte bis zum Ziel:** 15 (davon 3 Scrollvorgänge)
**Scrollstrecke:** 2.100 px auf der Startseite + rund 3.200 px auf `/ferienprogramm/`
**Maschinenzeit:** 9.067 ms (enthält 450–600 ms feste Pause je Schritt)
**Technische Fehler unterwegs:** 1 unbehandelter JS-Fehler beim Seitenwechsel (siehe J-012). Formularabsendung erzeugt `mailto:` → in der Messung `net::ERR_ABORTED`.

### Wo ich gezögert habe
* Schritte 1–3: 2.100 px lang war nicht erkennbar, dass es überhaupt etwas für Kinder gibt. „Wh2 defence – Selbstschutz & Kampfkunst" sagt einem Elternteil nicht, ob Kinder gemeint sind.
* Schritt 7: Ich musste raten, ob „Mitschnacken durch Fremde" für einen Neunjährigen passt.
* Schritt 9: Ich dachte kurz, ich sei im falschen Formular, weil mein Angebot nicht vorausgewählt war.

### Was gefehlt hat
1. **Termin.** Auf der ganzen Seite kein Datum für ein einziges Kinderangebot. Die Ferienzeiten stehen da (Ostern 30.03.–09.04.2027, Sommer 03.07.–14.08.2027), dazu aber wörtlich: „Welche Angebote in dieser Zeit laufen, legen wir fest, sobald die Trainerplanung steht."
2. **Alter.** Nur 1 von 3 Kinderangeboten nennt eine Altersspanne — und die (4–8) schließt mein Kind aus.
3. Dauer und Umfang („1 Stunde" steht nur bei Muay Thai).

### Wo ich abgebrochen hätte
Realistisch bei Schritt 7. Wenn ich für den einzigen Termin in den Ferien weder Datum noch Alter erfahre, rufe ich nicht an — ich suche die nächste Schule, die beides auf der Seite stehen hat.

### Note: 4
Begründung, konkret: Von den drei Fragen (Alter, Termin, Preis) beantwortet die Seite genau eine — den Preis. Dazu kommt die leere Gruppenüberschrift „Eltern und Erwachsene · 5 Angebote", die bei gesetztem Kinderfilter 290 px Leerraum erzeugt (gemessen, siehe J-006).

### Verbesserungen, nach Wirkung sortiert
1. Bei jedem Kinderangebot eine **Altersspanne** angeben (wie bei KiYo).
2. Mindestens einen **nächsten Termin** oder ein „Nächster Termin: wird im Februar bekanntgegeben" statt der Prozessbeschreibung.
3. Beim Klick auf „Platz sichern" das Angebot im Formular **vorauswählen** (auf `/raeume/` kann die Seite das bereits, siehe Reise 5 — die Technik ist also vorhanden).
4. Auf der Startseite einen Kinder-Einstieg **oberhalb von 900 px**.
5. Gruppenüberschriften ohne Inhalt ausblenden.

## 1b · Schreibtisch 1440 × 900

| Schritt | Beobachtung |
|---|---|
| 1 | Erster Bildschirm zeigt die volle Navigation, beide Zielgruppenspalten und den Knopf „Kostenloses Probetraining". Deutlich besser als am Handy. |
| 2 | „Leistungen ▾" öffnet ein zweispaltiges Menü („Für Einrichtungen, Schule & Unternehmen" / „Für Privatpersonen"). **Zwei Einträge laufen rechts aus dem weißen Panel heraus** und stehen dunkel auf dunklem Heldenbild: „Wh2-defence Selbstverteidig**ung**" (23 px außerhalb) und „Wh2-Kindertanz & Kinderyog**a**" (7 px außerhalb). Gerade der Kindertanz-Eintrag ist damit für mich als Elternteil unlesbar. → **J-001** |
| 3 | „Ferienprogramm" im Menü → `/ferienprogramm/`. Ab hier identisch zur Handyreise. |

**Schritte bis zum Ziel:** 9 · **Scrollstrecke:** 0 px (alles über Anker und Menü)
**Maschinenzeit:** 8.651 ms
Note Schreibtisch: **3** — der Weg ist kürzer, die inhaltlichen Lücken (Alter, Termin) bleiben.

---

# Reise 2 · Privatkunde will ein kostenloses Probetraining

**Startpunkt:** `/`

## 2a · Handy

| Schritt | Beobachtung |
|---|---|
| 1 | Erster Bildschirm: nur Logo und Burgersymbol in der Kopfzeile. Kein Knopf, keine Telefonnummer. |
| 2 | Burger öffnen. Menü zeigt Home, Über uns, Räume mieten, Für Privatpersonen ▾, Für Einrichtungen & Unternehmen ▾, Shop, Warenkorb, Aktuelle Seminare, Kontakt. **Der orange Knopf „Kostenloses Probetraining" liegt bei y = 865 px und damit 21 px unter der Bildschirmkante** — beim Öffnen unsichtbar. Das Menü lässt sich um genau 107 px rollen; danach ist der Knopf da, aber das Schließkreuz ist nach oben aus dem Bild gewandert (gemessen: `top = −82 px`). |
| 3 | Knopf → `/kontakt/?thema=probetraining`. Erster Bildschirm zeigt Adresse, E-Mail, Telefon, Antwortzeit („1–2 Werktage") und den Formularanfang. Sehr gut. |
| 4 | Im Formular ist **„Worum geht es?" korrekt mit „Kostenloses Probetraining" vorbelegt**. Das funktioniert. |
| 5 | „Nachricht senden" → `mailto:`. |

**Schritte:** 5 · **Scrollstrecke:** 1.789 px · **Maschinenzeit:** 4.453 ms

## 2b · Schreibtisch

Ein einziger Klick vom ersten Bildschirm: der Knopf „Kostenloses Probetraining"
steht oben rechts in der Kopfzeile (y = 28 px). Betreff vorbelegt.

**Schritte:** 1 bis zum Formular (5 inkl. Ausfüllen) · **Scrollstrecke:** 0 px · **Maschinenzeit:** 3.338 ms

### Gegenprobe: gibt es am Handy noch einen zweiten Weg?
Ja. Auf der Startseite steht bei y = 6.590 px (7,8 Bildschirme) der Knopf
„Probetraining vereinbaren" → `/kontakt/?thema=probetraining`, direkt unter dem
Satz „Das Probetraining ist kostenlos" (y = 6.378 px). Wer nicht ins Menü geht,
findet ihn also — nach fast acht Bildschirmen. Im Handymenü selbst gibt es
weder Telefonnummer noch E-Mail-Adresse (gemessen: 0 `tel:`- und 0
`mailto:`-Verweise im Menü-Markup).

### Was gefehlt hat
Auf `/kontakt/?thema=probetraining` erfahre ich nichts über das Probetraining
selbst: nicht, wann es stattfindet, wie lange es dauert, was ich mitbringen
soll, ob es für Kinder und Erwachsene gilt. Die Überschrift heißt schlicht
„Kontakt". Der Satz „Das Probetraining ist kostenlos" steht auf der Startseite
bei y = 6.378 px (7,6 Bildschirme) — also dort, wo ihn fast niemand liest.

### Wo ich abgebrochen hätte
Nirgends — aber nach dem Absenden. Siehe **J-003**: das Formular verschwindet
und die Seite behauptet, mein Mailprogramm sei geöffnet. In meinem Test war es
das nicht, und mein Text war weg.

### Note: 2
Begründung: Der Weg ist am Schreibtisch ein Klick und das Thema ist vorbelegt —
vorbildlich. Punktabzug für den unter der Kante liegenden Knopf am Handy und
für das Verhalten nach dem Absenden.

### Verbesserungen
1. Formularzustand nach dem Absenden nicht vernichten (J-003).
2. Auf `/kontakt/?thema=probetraining` drei Zeilen zum Probetraining selbst.
3. Den Knopf im Handymenü über die Kante holen (oben im Menü oder als fester Fußbalken).

---

# Reise 3 · Behördenmitarbeiter will HRT verstehen, vergleichen, anfragen

**Startpunkt:** `/`

## 3a · Handy

| Schritt | Beobachtung |
|---|---|
| 1 | Erster Bildschirm: sechs Geschäftskunden-Links — **HRT ist nicht darunter**. |
| 2–3 | Nach 1.400 px: „Im Fokus — HRT – Handlungsorientiertes Ressourcentraining. Sechs Module für Ämter, Schulen, soziale Dienste und Betriebe. **Videokurs ab 590 € pro Team**" mit Knopf „Zum HRT". Guter Anreißer mit Preis. |
| 4 | `/hrt/`. Sehr starker erster Bildschirm: Überschrift, Erklärtext, Knopf „Passendes Angebot finden", **Telefonnummer direkt darunter**, drei Stichpunkte. |
| 5 | **Die Seite ist 23.459 px hoch — 27,8 Bildschirme.** Der Vergleich „Drei Wege ins HRT" beginnt bei y = 7.015 px (8,3 Bildschirme). |
| 6 | Der Knopf springt zu `#auswahl` (scrollY 6.803). Dort alles, was ich brauche: Weg 1 online 590 €/Team, Weg 2 vor Ort 1.800 €/Tag, Weg 3 in Büdelsdorf 225 €/Person, dazu je ein Knopf und „Alle Preise zzgl. USt., falls anfallend." **Das ist gut gemacht.** |
| 7 | Über dem Vergleich klebt ein Abschnittsband. Es hat **sechs** Einträge, von denen bei 390 px nur 2,8 sichtbar sind (gemessen: `scrollWidth 776`, `clientWidth 390`). Der aktive Eintrag „Angebot finden" ist am rechten Rand um 4 px beschnitten. Dass es noch „Videokurs", „Live vor Ort" und „Offene Seminare" gibt, habe ich erst beim Messen bemerkt. |
| 8 | Anfrage stellen: **Die Seite `/hrt/` hat kein einziges Formular** (gemessen: `document.querySelectorAll('form').length === 0`). Alle fünf Anfrageknöpfe sind rohe `mailto:`-Links. |
| 9 | Klick auf „Videokurs anfragen": **sichtbar passiert nichts.** Kein Dialog, kein Hinweis, keine Zustandsänderung. |

**Schritte bis zum Vergleich:** 4 · **bis zur Anfrage:** 9
**Scrollstrecke:** 6.200 px · **Maschinenzeit:** 5.442 ms (Teilstrecke `/hrt/`: 3.080 ms)

## 3b · Schreibtisch

Drei Klicks: „Leistungen ▾" → „HRT – Handlungsorientiertes Ressourcentraining"
→ „Passendes Angebot finden" (scrollY 5.803). Seitenhöhe 17.144 px = 19
Bildschirme. Kein Band-Überlauf. Formularlage identisch: keines.

**Schritte:** 3 · **Scrollstrecke:** 0 px · **Maschinenzeit:** 4.699 ms

### Wo ich abgebrochen hätte
Bei Schritt 9. Ich sitze auf einem Behördenrechner. Dort ist `mailto:` in der
Regel entweder nicht verknüpft oder öffnet einen Client, den ich nicht nutze.
Ich klicke zweimal, es passiert nichts, und ich schließe den Tab. Für ein
Angebot zu 1.800 € pro Tag ist das der teuerste Fehler der ganzen Seite.

### Note: 4
Begründung, konkret: Inhalt und Preisvergleich sind ausgezeichnet — drei Wege,
drei Preise, Nettohinweis, alles auf einem Bildschirm. Aber die Umwandlung
hängt an fünf `mailto:`-Links ohne jede Rückmeldung, auf einer Seite ohne
Formular.

### Verbesserungen, nach Wirkung sortiert
1. **Ein Formular auf `/hrt/`** (oder wenigstens `/kontakt/?thema=hrt-videokurs` statt `mailto:`).
2. Wenn `mailto:` bleibt: sichtbare Rückmeldung nach dem Klick plus Telefonnummer und kopierbare Adresse daneben.
3. HRT in die Geschäftskundenliste auf der Startseite aufnehmen.
4. Abschnittsband: andeuten, dass es nach rechts weitergeht, und den aktiven Eintrag vollständig einblenden.

---

# Reise 4 · Schulleitung sucht Gewaltprävention für eine 7. Klasse

**Startpunkt:** `/`

## 4a · Handy

| Schritt | Beobachtung |
|---|---|
| 1 | „Wh2-Gewaltprävention" steht auf dem **ersten Bildschirm** in der Geschäftskundenliste. Kein Scrollen nötig. Sehr gut. |
| 2 | `/gewaltpraevention/` (5.068 px = 6 Bildschirme). Klare Seite. |
| 3 | „Auf einen Blick": Zielgruppe **Kita, Grundschule, weiterf. Schulen**, Einzugsgebiet Rendsburg-Eckernförde / ganz S-H, Optional Elternworkshops, Konzept **auf Anfrage**. |
| 4 | Video mit Zwei-Klick-Lösung („Das Video wird erst nach dem Klick von YouTube geladen"). Sauber. |
| 5 | Kundenzitat (bekannter Punkt R-02, nicht neu gemeldet). |
| 6 | „Konzept für Ihre Einrichtung anfragen" → Knopf „Jetzt anfragen" → `/kontakt/` **ohne** `?thema=`. |

**Schritte:** 6 · **Scrollstrecke:** 3.200 px · **Maschinenzeit:** 4.584 ms

## 4b · Schreibtisch

Drei Klicks (Leistungen ▾ → Wh2-Gewaltprävention → Jetzt anfragen). 3.636 px
Seitenhöhe. **Maschinenzeit:** 4.629 ms.

### Was gefehlt hat
* **Kein Preis, keine Preisspanne, kein „ab".** Für eine Schulleitung, die einen
  Haushaltstitel braucht, ist das die erste Frage.
* Kein Umfang: wie viele Termine, wie lang, wie viele Kinder pro Gruppe.
* Keine Jahrgangsstufen. „weiterf. Schulen" lässt offen, ob eine 7. Klasse das
  Richtige ist.
* Auf `/kontakt/` muss ich mein Anliegen neu auswählen, obwohl die Auswahlliste
  genau die passende Position „Fortbildung/Konzept für Einrichtung anfragen"
  (Kennung `fortbildung`) enthält. Der Zusammenhang geht verloren → **J-010**.

### Wo ich gezögert habe
Bei „Konzept auf Anfrage". Das ist ehrlich, hilft bei einer Haushaltsplanung
aber nicht weiter.

### Note: 3
Begründung: Der Weg ist kurz und die Seite beantwortet „für wen" und „wo"
klar. Sie beantwortet „was kostet es" und „wie lange dauert es" gar nicht,
und der Anfrageknopf verliert das Thema.

### Verbesserungen
1. Eine Preisspanne oder ein „Projekttag ab … €" in „Auf einen Blick".
2. Umfang in Stunden/Terminen und Gruppengröße ergänzen.
3. `Jetzt anfragen` auf `/kontakt/?thema=fortbildung` zeigen lassen.

---

# Reise 5 · Yogalehrerin sucht einen Raum

**Startpunkt:** `/`

## 5a · Handy

| Schritt | Beobachtung |
|---|---|
| 1 | Burger öffnen → **„Räume mieten"** steht an dritter Stelle, sofort sichtbar. |
| 2 | `/raeume/` (12.062 px). Zwei Einstiegsknöpfe: „Raum für meinen Kurs", „Fester Standort". |
| 3 | `#kursraum`: Großer Kurs- und Bewegungsraum. **Größe 66 m²**, Preise gestaffelt: 39 € / 60 Min., 60 €, 85 € / 180 Min., **212 € pro Tag (8 bis 18 Uhr)**. Bildergalerie mit Bildunterschrift „Der Raum ohne Möblierung – 66 m² für Bewegung." |
| 4 | Weitere Räume mit m², Ausstattung und Preis: Kleiner Kursraum 28 m² ab 25 €, Konferenzraum 20 m² ab 45 €, Coachingraum 14 m² ab 50 €, Baumhaus 22,45 m², Lagerraum 14 m², Küche 16 m², Event-Areal. Dazu ein Lageplan „Wo welcher Raum liegt" und „Platz fürs Fahrzeug". |
| 5 | „Drei Schritte bis zum eigenen Zeitfenster: Anfragen – Besichtigen – Loslegen". |
| 6 | Knopf „Freie Kurszeit anfragen" springt zum Formular `#anfrage`. **Dort sind „Wofür suchst du einen Raum? → Regelmäßiger Kurs" und „Welcher Raum? → Großer Kurs- und Bewegungsraum" bereits richtig vorbelegt.** Geprüft für alle neun Raum-Knöpfe: die Raumauswahl stimmt jedes Mal. |
| 7 | Weitere Felder: Wunschtermin (`<input type=date>` mit `min="2026-12-24"`, Vergangenheit gesperrt), Rhythmus, Besichtigung. |

**Schritte:** 7 · **Scrollstrecke:** 2.000 px · **Maschinenzeit:** 6.230 ms

## 5b · Schreibtisch

Drei Klicks: „Räume mieten" in der Hauptnavigation → „Raum für meinen Kurs" →
„Freie Kurszeit anfragen". **Scrollstrecke 0 px, Maschinenzeit 3.931 ms.**

### Doppelt geprüft, ob es wirklich glatt lief
Ja, mit zwei Einschränkungen, die ich erst beim Nachmessen gefunden habe:

* Das Feld „Wofür suchst du einen Raum?" ist **immer** auf „Regelmäßiger Kurs"
  vorbelegt — auch wenn der Besucher den Knopf unter „Sonderveranstaltung",
  „Event-Areal" oder einem der vier Stellplätze gedrückt hat. Es gibt keine
  neutrale erste Position. Für mich als Yogalehrerin ist der Wert zufällig
  richtig; für einen Workshopveranstalter ist er falsch → **J-014**.
* „Besichtigung?" ist auf „Ja, gern" vorbelegt, ohne neutrale Option.

### Was gefehlt hat
**Verfügbarkeit.** Die Seite nennt Größe, Ausstattung und Preis vollständig,
aber kein einziges freies Zeitfenster. Der Formularvorspann sagt: „Je mehr du
schon weißt, desto schneller können wir dir einen freien Platz nennen." Das ist
ehrlich, zwingt mich aber zum Anfragen, bevor ich weiß, ob der Dienstagabend
überhaupt frei ist.

### Note: 2
Begründung, konkret: Drei von vier Fragen (Größe, Ausstattung, Preis) sind
lückenlos beantwortet, inklusive m²-Angabe, Fotos und Lageplan, und das
Formular ist korrekt vorbelegt. Nur die Verfügbarkeit fehlt, und die ist bei
einer Raumvermietung die vierte Frage.

### Verbesserungen
1. Wenigstens grob: „Montag- und Mittwochabend sind belegt, Dienstag und Donnerstag frei."
2. Erste Position „Bitte wählen" bei „Wofür suchst du einen Raum?" (J-014).

---

# Reise 6 · Shop-Kunde sucht ein Produkt und die richtige Variante

**Startpunkt:** `/`

## 6a · Handy

| Schritt | Beobachtung |
|---|---|
| 1–2 | Burger → „Shop" (sechste Position). `/shop/` ist 14.544 px hoch. |
| 3 | Abschnittsband „Starterpakete · Bekleidung · Ausrüstung · Freizeit · Versand". |
| 4 | Filter: „Alle / T-Shirts / Hoodies & Westen / Hosen & Shorts / Kids". |
| 5 | Nach „Kids" erscheint eine Hilfe: **„Welches Kids-Shirt gehört zu welchem Schülergrad?"** mit „Grad 1–4 / 5–8 / 9–10". Genau die Frage, die ein Shop-Kunde hier hat. Sehr gut. |
| 6 | Produktkacheln mit Foto, Name, Preis (z. B. 35,00 €) und Knopf „Größe wählen". |
| 7 | „Größe wählen" führt zu `https://shop.wachstum-hoch-zwei.de/product/…`. |

**Schritte:** 7 · **Scrollstrecke:** 2.800 px · **Maschinenzeit:** 5.838 ms

## 6b · Schreibtisch

Drei Klicks, 2.000 px Scrollstrecke, 3.644 ms. Seitenhöhe 10.058 px.

### Technische Befunde
* Alle **36** externen Shoplinks haben `target="_self"` und kein `rel`. Der
  Besucher verlässt die Seite im selben Tab, ohne Hinweis, dass eine andere
  Domain kommt.
* **Zurück zerstört den Filter.** Gemessen: mit „Kids" + „Grad 1–4" ist die
  Liste 10.637 px hoch; nach Besuch der Produktseite und „Zurück" steht der
  Filter wieder auf „Alle", die Liste ist 14.544 px hoch, die Scrollposition
  wird aber auf dieselben 2.400 px zurückgesetzt. Ich lande also bei einem
  ganz anderen Produkt → **J-011**. Beim Vergleichen von Varianten muss ich
  den Filter jedes Mal neu setzen.
* Der aktive Filter ist hier ein **schwarz gefüllter Knopf**, auf
  `/ferienprogramm/` ein **orange umrandeter**. Zwei Bauweisen für dieselbe
  Sache → **J-017**.

### Nicht getestet
Ob die 18 Produkt-URLs tatsächlich die richtige Produktseite liefern, konnte
ich **nicht** prüfen: `shop.wachstum-hoch-zwei.de` ist aus dieser Umgebung
nicht erreichbar (drei Stichproben mit je 1,5 s Abstand, alle HTTP `000`,
Verbindungsaufbau scheitert). **NICHT GETESTET**, Grund: Netzsperre der
Prüfumgebung. Das betrifft auch den URL-Eintrag
`…/product/wh%c2%b2-sport-shorts-defence/`, der ein kodiertes `²` enthält und
deshalb am ehesten brechen könnte.

### Note: 3
Begründung, konkret: Katalog, Preise, Filter und die Schülergrad-Hilfe sind
gut. Der Varianten-Vergleich — der Kern dieser Reise — bricht am
Zurück-Verhalten: jeder Rückweg kostet mich zwei Klicks, um Filter und Grad
neu zu setzen.

### Verbesserungen
1. Filterzustand in der URL ablegen (`?kategorie=kids&grad=1-4`), dann
   überlebt er „Zurück".
2. Externe Produktlinks als extern kennzeichnen.
3. Aktiven Filterzustand im ganzen Projekt gleich aussehen lassen.

---

# Reise 7 · Bestandskunde sucht Trainingszeiten, Telefonnummer, Adresse

**Startpunkt:** `/`

## 7a · Telefonnummer und Adresse — Handy

Burger → „Kontakt". **2 Schritte, 0 px Scrollstrecke, 2.729 ms.**
Auf dem **ersten Bildschirm** von `/kontakt/` stehen Adresse
(Fehmarnstraße 16, 24782 Büdelsdorf), E-Mail mit „kopieren"-Knopf, Telefon
`04331 / 13 400 64` mit „kopieren"-Knopf und die Antwortzeit. Das ist
vorbildlich.

Am Schreibtisch: **1 Klick** („Kontakt" in der Hauptnavigation), 2.062 ms.

> Gegenprobe: Im Handymenü selbst gibt es **keine** Telefonnummer. Auf der
> Startseite steht sie bei y = 6.671 px, also 7,9 Bildschirme unten.

## 7b · Trainingszeiten — Handy

Kürzester Weg, den ich gefunden habe:

| Schritt | Beobachtung |
|---|---|
| 1 | Burger öffnen. Es gibt **keinen** Menüpunkt „Trainingszeiten" oder „Trainingsplan". |
| 2 | „Aktuelle Seminare" (geraten). Die Seite heißt in der Navigation „Aktuelle Seminare", trägt aber die Überschrift **„Wann und wo trainieren wir?"** mit dem Kicker „Trainingsplan & Fortbildungen". Der Name in der Navigation verrät das nicht. |
| 3 | 7.400 px scrollen (8,8 Bildschirme) bis „Laufendes Training". Dort **keine** Zeiten, sondern zwei Knöpfe: „Trainingsplan defence →" und „Trainingsplan selfness →". |
| 4 | „Trainingsplan defence" → `/defence/#trainingszeiten`, landet exakt richtig bei scrollY 7.605. Dort: Tagesfilter (Ganze Woche / Mo / Di / Mi / Do / Fr), „26 Trainingszeiten in der Woche", je Eintrag Kurs, Ort und Uhrzeit. **Inhaltlich ausgezeichnet.** |

**Schritte:** 4 · **Scrollstrecke:** 7.400 px · **Maschinenzeit:** 4.260 ms

Ohne den Umweg über `/aktuelle-kurse/` liegt derselbe Plan auf `/defence/` bei
y = 8.329 px, also 9,9 Bildschirme unter dem Seitenanfang.

### Technischer Befund unterwegs
Die beiden Knöpfe „Trainingsplan defence" und „Trainingsplan selfness" liegen
**ohne jeden Abstand** übereinander (gemessen: Unterkante des ersten 7.535 px,
Oberkante des zweiten 7.535 px → 0 px) und sind 3 px unterschiedlich breit
(245 px / 248 px). Die beiden 1-px-Rahmen verschmelzen zu einer doppelten
Linie, die wie ein Darstellungsfehler aussieht → **J-016**.

### Note: 3
Begründung, konkret: Telefonnummer und Adresse sind in zwei Schritten ohne
Scrollen da — sehr gut. Die Trainingszeiten kosten vier Schritte und 7.400 px
und erfordern, dass ich errate, dass sie hinter „Aktuelle Seminare" liegen. Der
Plan selbst ist, wenn man ihn gefunden hat, der beste Teil der ganzen Seite.

### Verbesserungen
1. „Trainingszeiten" als eigenen Menüpunkt (oder die Navigation „Trainingsplan & Seminare" nennen).
2. Auf `/defence/` und `/selfness/` einen Sprunglink zu `#trainingszeiten` im ersten Bildschirm.
3. Abstand zwischen den beiden Trainingsplan-Knöpfen (J-016).

---

# Reise 8 · Erstbesucher: nur der erste Bildschirm

Kein Scrollen, kein Klick. Aufnahmen `R8-mobil-01-start.png` und
`R8-desktop-01-start.png`, beide angesehen.

## 8a · Handy 390 × 844

**Was ich nach fünf Sekunden weiß**
* Die Firma heißt Wachstum² und nennt sich „die Akademie für Selbstbehauptung".
* Es gibt Geschäftskunden-Angebote: Fortbildungen, Gewaltprävention,
  Deeskalation im Amt, Sozialkompetenz-Training, Systemische Teamberatung,
  Aktuelle Seminare.
* Die Zielgruppe sind „Schulen, Kitas, Jugendhilfe, Eingliederungshilfe,
  Unternehmen, Ämter & Behörden".

**Was ich nach fünf Sekunden nicht weiß**
| Frage | Antwort auf dem ersten Bildschirm |
|---|---|
| Was bietet das Unternehmen an? | Halb. Sechs abstrakte Programmnamen, kein Wort „Selbstverteidigung", „Kampfsport", „Kinder" oder „Muay Thai". |
| Für wen? | Nur Geschäftskunden. Der Block „Privatkunden" beginnt erst bei 900 px. |
| **Wo?** | **Gar nicht.** „Büdelsdorf" erscheint erstmals bei y = 1.331 px (1,6 Bildschirme), „Rendsburg" bei 3.418 px (4,0), die Telefonnummer bei 6.671 px (7,9). |
| Was soll ich als Nächstes tun? | **Keine Handlungsaufforderung sichtbar.** Kein Knopf, keine Nummer, nur eine Linkliste und ein Burgersymbol. |

**Note Handy: 4.** Begründung, konkret: Von den vier Orientierungsfragen
beantwortet der erste Bildschirm eine ganz und eine halb. Ein Privatkunde, der
„Selbstverteidigung Rendsburg" gesucht hat, sieht als Erstes eine Liste für
Ämter und Behörden und keinen Ort.

## 8b · Schreibtisch 1440 × 900

**Was ich nach fünf Sekunden weiß**
* Name, Untertitel, volle Navigation (Home, Über uns, Räume mieten,
  Leistungen ▾, Shop, Aktuelle Seminare, Kontakt, Warenkorb).
* **Beide** Zielgruppen nebeneinander, mit „Wh2 defence – Selbstschutz &
  Kampfkunst" sichtbar — damit wird klar, dass es auch um Selbstverteidigung geht.
* Ein oranger Knopf oben rechts: **„Kostenloses Probetraining"** — eine klare,
  kostenlose erste Handlung.
* Am unteren Rand angeschnitten: „2023 Gründung der Akademie in Büdelsdorf",
  „heute Präsenzangebote in ganz Schleswig-Holstein".

**Was fehlt**
* Der Ort ist nur angeschnitten lesbar (erste volle Nennung bei y = 867 px).
* Die größte Schaltfläche in der Mitte heißt **„Aktuelle Seminare"** — als
  Hauptangebot für einen Erstbesucher die schwächste denkbare Wahl. Sie führt
  auf eine Seite, die mit „Fachkraft für systemische Gewaltprävention" und
  „Fort- und Weiterbildungsprogramm 2026" beginnt.

**Note Schreibtisch: 2.** Begründung: drei von vier Fragen in fünf Sekunden
beantwortet, mit klarer, kostenloser nächster Handlung oben rechts.

### Verbesserungen
1. **Ort auf den ersten Bildschirm**, am Handy zuerst — eine Zeile
   „Büdelsdorf bei Rendsburg · Schleswig-Holstein" unter dem Untertitel.
2. Am Handy mindestens eine sichtbare Handlung im ersten Bildschirm
   (Probetraining oder Telefonnummer).
3. Die Reihenfolge Geschäftskunden/Privatkunden am Handy prüfen — oder beide
   als zwei knappe Einstiege nebeneinander.
4. Den Hauptknopf von „Aktuelle Seminare" auf etwas für Erstbesucher ändern.

---

# Befunde

### J-001 · Menüeinträge laufen aus dem Ausklappmenü heraus und werden dunkel auf dunkel unlesbar

| | |
|---|---|
| Priorität | **P1 hoch** |
| Seite | `/` und alle Seiten mit Kopfnavigation |
| Komponente | `.sub-menu` (Ausklappmenü „Leistungen"), Spalte „Für Privatpersonen" |
| Browser | Chromium |
| Bildschirm | 1280 / 1440 / 1600 / 1920 × 900 (alle geprüft) |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/` bei 1440 × 900 öffnen.
2. In der Kopfzeile auf „Leistungen" klicken.
3. Rechte Spalte „Für Privatpersonen" ansehen.

**Erwartet** Alle Menübeschriftungen stehen vollständig auf der weißen Fläche.
**Tatsächlich** Zwei Beschriftungen ragen rechts über die Panelkante hinaus
(`overflow: visible`) und stehen mit ihren letzten Zeichen in dunkler Schrift
auf dem dunklen Heldenbild. „Wh2-defence Selbstverteidigung" endet in „…ung",
„Wh2-Kindertanz & Kinderyoga" in „…oga" — beides praktisch unlesbar.
**Gemessen** Panel: `left 392 px, right 952 px, width 560 px` (fest, bei jeder
Fensterbreite gleich). Rechte Kante der Links: „Wh2-defence Selbstverteidigung"
**976 px → 23 px außerhalb**; „Wh2-Kindertanz & Kinderyoga" **960 px → 7 px
außerhalb**. Identisch bei 1280, 1440, 1600 und 1920 px Fensterbreite.
**Vermutete Ursache** Feste Breite `560px` auf `.sub-menu` bei zweispaltigem
Raster; die längsten Beschriftungen der rechten Spalte passen nicht hinein.
**Beleg** `screenshots/reisen/BEFUND-dropdown-ueberhang-1440.png`,
`screenshots/reisen/R1v-desktop-02-nav-leistungen-oeffnen.png`

---

### J-002 · `/hrt/` hat kein Formular; alle fünf Anfrageknöpfe sind rohe `mailto:`-Links ohne Rückmeldung

| | |
|---|---|
| Priorität | **P1 hoch** |
| Seite | `/hrt/` (ebenso `/coaching/`, `/deeskalation-amt/`, `/sozialkompetenz/`, `/aktuelle-kurse/`) |
| Komponente | Anfrage-Knöpfe der HRT-Seite |
| Browser | Chromium |
| Bildschirm | 390 × 844 und 1440 × 900 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/hrt/` öffnen, zu y = 9.282 px scrollen.
2. „Videokurs anfragen" klicken.
3. Die Seite beobachten.

**Erwartet** Entweder öffnet sich ein Formular, oder es erscheint eine
sichtbare Rückmeldung mit Alternativen (Telefon, kopierbare Adresse).
**Tatsächlich** Es passiert sichtbar nichts. Kein Hinweis, keine
Zustandsänderung, kein Fokuswechsel. Ohne verknüpftes Mailprogramm endet die
Reise hier.
**Gemessen** `/hrt/`: `document.querySelectorAll('form').length === 0`.
Fünf `mailto:`-Knöpfe bei y = 9.282 / 16.124 / 17.919 / 19.066 / 19.981 px.
Netzwerkprotokoll nach dem Klick: `mailto:info@wachstum-h2.de?subject=HRT-Videokurs%20anfragen :: net::ERR_ABORTED`.
DOM vor und nach dem Klick identisch.
Die ganze Seite hat **3 echte Formulare** auf der Website: `/kontakt/`,
`/ferienprogramm/`, `/raeume/`. Alle übrigen Leistungsseiten haben keines.
**Vermutete Ursache** Bewusste Entscheidung für `mailto:`-Links statt
`/kontakt/?thema=…`. Die Auswahlliste auf `/kontakt/` hätte passende
Positionen (`fortbildung`, `coaching`).
**Beleg** `screenshots/reisen/R3f-mobil-03-videokurs-anfragen.png`,
`screenshots/reisen/R3f-mobil-04-was-passiert.png` (identisch)

---

### J-003 · `/kontakt/` versteckt nach dem Absenden das Formular und behauptet, das Mailprogramm sei geöffnet

| | |
|---|---|
| Priorität | **P1 hoch** |
| Seite | `/kontakt/` |
| Komponente | Kontaktformular, Statusmeldung „Fast geschafft: …" |
| Browser | Chromium |
| Bildschirm | 390 × 844 und 1440 × 900 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/kontakt/?thema=probetraining` öffnen.
2. Name, E-Mail und eine Nachricht eintragen.
3. „Nachricht senden" klicken.

**Erwartet** Das Formular bleibt mit den Eingaben stehen, oder der Hinweis
nennt für den Fall, dass sich nichts geöffnet hat, einen zweiten Weg.
**Tatsächlich** Das Formular wird ausgeblendet und durch den Satz ersetzt:
„Fast geschafft: Dein Mailprogramm ist geöffnet und die Nachricht steht fertig
darin." Die Seite behauptet etwas als Tatsache, das sie nicht wissen kann.
In meinem Test war **kein** Mailprogramm geöffnet. Der eingegebene Text ist
nicht mehr sichtbar und nicht kopierbar; zurück zum Formular kommt man nur
durch Neuladen, was alles löscht.
**Gemessen** Vor dem Absenden: `form` sichtbar, Höhe > 0.
Nach dem Absenden: `form` vorhanden, aber `getBoundingClientRect().height === 0`;
Feldwerte noch im DOM (`name=Testperson`, `nachricht=Bitte um Probetraining am …`),
für den Nutzer unsichtbar. Dokumenthöhe 1.645 px → 1.417 px.
Die Meldung trägt weder `role="status"` noch `aria-live`.
Netzwerk: `mailto:… :: net::ERR_ABORTED`.
**Mildernd** Der Kontaktblock darüber (Adresse, E-Mail, Telefon, je mit
„kopieren") bleibt sichtbar. Auf `/ferienprogramm/` und `/raeume/` ist das
nicht so — siehe J-004.
**Beleg** `screenshots/reisen/R2v-desktop-06-senden.png`

---

### J-004 · Nach dem Absenden verliert der Hinweistext genau die Notnummer, die er bräuchte

| | |
|---|---|
| Priorität | **P1 hoch** |
| Seite | `/ferienprogramm/`, `/raeume/` |
| Komponente | `p.form-note` |
| Browser | Chromium |
| Bildschirm | 390 × 844 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/ferienprogramm/` öffnen, zum Formular `#anmeldung` springen.
2. Den Text unter dem Absendeknopf lesen.
3. Pflichtfelder ausfüllen und „Anmeldung senden" klicken.
4. Denselben Text erneut lesen.

**Erwartet** Der Ausweichweg wird nach dem Absenden eher besser als schlechter,
weil genau jetzt klar wird, ob das Mailprogramm aufgegangen ist.
**Tatsächlich** Vorher: „Der Knopf öffnet dein Mailprogramm mit der fertigen
Nachricht. Öffnet sich nichts, schreib direkt an **info@wachstum-h2.de** oder
ruf an: **04331 / 13 400 64**." — mit zwei anklickbaren Verweisen.
Nachher: „Dein Mailprogramm öffnet sich mit der fertigen Nachricht. Falls
nicht: schreib direkt an info@wachstum-h2.de." — **ohne jeden Verweis und ohne
Telefonnummer**.
**Gemessen** `p.form-note` vor dem Absenden: 2 `<a>` (`mailto:info@wachstum-h2.de`,
`tel:+4943311340064`). Nach dem Absenden: **0** `<a>`, Telefonnummer vollständig
entfernt. Gleiches Verhalten auf `/raeume/` (dort bleibt das Formular immerhin
sichtbar, Höhe 1.342 px). Die Meldung hat kein `aria-live`.
**Vermutete Ursache** Der Statustext wird als reiner Textknoten gesetzt und
überschreibt das Markup des Ausgangshinweises.
**Beleg** `screenshots/reisen/R1v-mobil-16-absenden-versuch.png`

---

### J-005 · Ferienprogramm nennt für kein Kinderangebot einen Termin, für zwei von drei keine Altersspanne

| | |
|---|---|
| Priorität | **P1 hoch** |
| Seite | `/ferienprogramm/` |
| Komponente | Angebots-Ziehharmonika, Abschnitt „Wann die Ferien liegen" |
| Browser | Chromium |
| Bildschirm | 390 × 844 und 1440 × 900 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/ferienprogramm/` öffnen, Filter „Kinder und Jugendliche" setzen.
2. Alle drei Einträge aufklappen.

**Erwartet** Je Angebot Altersspanne, nächster Termin und Preis.
**Tatsächlich** Nur der Preis ist überall da.

| Angebot | Alter | Termin | Preis |
|---|---|---|---|
| KiYo: Kindertanz und Yoga | **4 bis 8 Jahre** | Mo/Mi 14:15–15:15 und 15:30–16:30 | 35 € / Monat |
| Mitschnacken durch Fremde | **fehlt** | **fehlt** | 9 € / Person |
| Muay Thai | **fehlt** | **fehlt** (nur „1 Stunde") | 10 € / Termin |

Zu den Ferienzeiten steht wörtlich: „Die Ferientermine stehen. Welche Angebote
in dieser Zeit laufen, legen wir fest, sobald die Trainerplanung steht."
Für ein 9-jähriges Kind bleibt damit kein Angebot übrig, von dem der Elternteil
weiß, dass es passt — das einzige mit Altersangabe endet bei 8.
**Gemessen** Volltext aller drei aufgeklappten Einträge ausgelesen; keine
Zeichenkette mit Jahresangabe oder Datum außer bei KiYo.
**Hinweis** Das ist möglicherweise eine Geschäftsfrage (die Trainerplanung
steht wirklich noch nicht) und keine reine Umsetzungsfrage.
**Beleg** `screenshots/reisen/R1c-mobil-04-inhalt-lesen.png`,
`screenshots/reisen/R1-mobil-07-fp-s2.png`

---

### J-006 · Gefilterte Angebotsliste lässt eine leere Gruppenüberschrift stehen

| | |
|---|---|
| Priorität | **P2 mittel** |
| Seite | `/ferienprogramm/` |
| Komponente | Filter der Angebotsliste |
| Browser | Chromium |
| Bildschirm | 390 × 844 und 1440 × 900 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/ferienprogramm/` öffnen, zu `#angebote` springen.
2. Filter „Kinder und Jugendliche" klicken.
3. Unter das letzte Kinderangebot scrollen.

**Erwartet** Nur die Gruppe mit Inhalt wird angezeigt.
**Tatsächlich** Die Überschrift „**Eltern und Erwachsene · 5 Angebote**" bleibt
stehen, darunter kein einziger Eintrag, dann rund 290 px Leerraum bis zum
nächsten Abschnitt. Die Überschrift verspricht fünf Angebote, die nicht da sind.
Spiegelbildlich bleibt bei Filter „Eltern und Erwachsene" die Überschrift
„Kinder und Jugendliche · 3 Angebote" stehen.
**Gemessen** Überschrift sichtbar (`height 28 px`) bei y = 2.310 px; alle fünf
zugehörigen `<details>` haben `display:none`. Dokumenthöhe 6.340 → 5.797 px.
Berührt Designverbot 11 („Leere Platzhalter").
**Beleg** `screenshots/reisen/BEFUND-leere-gruppe-ferien.png`

---

### J-007 · „Platz sichern" überträgt das gewählte Angebot nicht ins Formular

| | |
|---|---|
| Priorität | **P2 mittel** |
| Seite | `/ferienprogramm/` |
| Komponente | Knopf „Platz sichern" in jedem Angebot, `select#f-programm` |
| Browser | Chromium |
| Bildschirm | 390 × 844 und 1440 × 900 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/ferienprogramm/` öffnen, „Mitschnacken durch Fremde" aufklappen.
2. „Platz sichern" klicken.
3. Das Feld „Welches Angebot?" ansehen.

**Erwartet** „Mitschnacken durch Fremde" ist vorausgewählt.
**Tatsächlich** Das Feld steht auf „Bitte wählen". Der Besucher muss das
Angebot ein zweites Mal suchen und auswählen.
**Gemessen** Nach dem Sprung zu `#anmeldung` ist `#f-programm.value === ""`.
Alle acht „Platz sichern"-Knöpfe zeigen auf dasselbe `#anmeldung` ohne
Parameter. Auf `/raeume/` funktioniert die Vorauswahl für alle neun Raumknöpfe
korrekt — die Technik ist im Projekt vorhanden.
**Beleg** `screenshots/reisen/R1d-mobil-04-platz-sichern.png`

---

### J-008 · Erster Bildschirm am Handy nennt weder Ort noch Handlung noch das Privatkundenangebot

| | |
|---|---|
| Priorität | **P2 mittel** |
| Seite | `/` |
| Komponente | Startbild und Kopfzeile am Handy |
| Browser | Chromium |
| Bildschirm | 390 × 844 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/` bei 390 × 844 laden, nicht scrollen.
2. Die Fragen beantworten: Was? Für wen? Wo? Was nun?

**Erwartet** Ein Erstbesucher erkennt binnen fünf Sekunden Angebot, Zielgruppe,
Ort und die nächste Handlung.
**Tatsächlich** Sichtbar sind nur Firmenname, Untertitel und sechs
Geschäftskunden-Links. Kein Ort, keine Telefonnummer, keine Schaltfläche.
**Gemessen** Erste Nennungen auf `/` bei 390 × 844:

| Information | y | in Bildschirmen |
|---|---|---|
| Privatkunden-Angebote | 843 px | 1,0 |
| „Büdelsdorf" | 1.331 px | 1,6 |
| „Rendsburg" | 3.418 px | 4,0 |
| „Probetraining" (Text) | 6.378 px | 7,6 |
| Telefonnummer | 6.671 px | 7,9 |
| „info@wachstum-h2.de" | 7.764 px | 9,2 |

Zum Vergleich 1440 × 900: „Kostenloses Probetraining" bei y = 28 px,
„Büdelsdorf" bei 867 px.
**Hinweis** Der Aufbau des Startbilds ist laut Briefing abgenommen. Dieser
Befund betrifft nicht den Aufbau, sondern die fehlende Ortsangabe und die
fehlende Handlung am Handy.
**Beleg** `screenshots/reisen/R8-mobil-01-start.png`, `R8-desktop-01-start.png`

---

### J-009 · Hauptknopf „Kostenloses Probetraining" liegt im Handymenü unter der Kante; das Schließkreuz rollt mit weg

| | |
|---|---|
| Priorität | **P2 mittel** |
| Seite | alle (Kopfzeile) |
| Komponente | `.mobile-menu` |
| Browser | Chromium |
| Bildschirm | 390 × 844 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/` bei 390 × 844 laden, Burgersymbol antippen.
2. Nach dem Knopf „Kostenloses Probetraining" suchen.
3. Im Menü nach unten wischen und nach dem Schließkreuz suchen.

**Erwartet** Die wichtigste Handlung ist beim Öffnen sichtbar; das Schließen
ist immer möglich.
**Tatsächlich** Der Knopf steht bei y = 865 px, 21 px unter der Bildschirmkante.
Nach dem Rollen ist er sichtbar, aber das Schließkreuz steht dann bei
`top = −82 px`, also außerhalb. Ein Antippen neben dem Panel schließt nicht
(das Panel ist bei 390 px volle Breite, es gibt keinen Hintergrund zum
Antippen). `Escape` schließt zuverlässig — auf dem Telefon gibt es keine
Escape-Taste.
**Gemessen** `.mobile-menu`: `scrollHeight 951 px`, `clientHeight 844 px`,
maximaler Rollweg **107 px**. Zwischen Logozeile und erstem Eintrag „Home"
stehen rund 85 px ungenutzte Fläche. `body { overflow: hidden }` ist gesetzt,
die Seite dahinter bleibt also stehen — das ist korrekt.
**Mildernd** Der Rollweg beträgt nur 107 px; das Schließkreuz ist nie weiter
als 107 px entfernt.
**Beleg** `screenshots/reisen/R2-mobil-02-burger-oeffnen.png`,
`screenshots/reisen/DIAG-menu-nach-rad.png`

---

### J-010 · Drei verschiedene Anfragewege ohne erkennbare Regel; der Zusammenhang geht verloren

| | |
|---|---|
| Priorität | **P2 mittel** |
| Seite | alle Leistungsseiten |
| Komponente | Anfrage-Knöpfe |
| Browser | Chromium |
| Bildschirm | beide |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. Auf `/defence/` den Knopf „Kurs anfragen" ansehen → `/kontakt/?thema=selbstverteidigungskurs`.
2. Auf `/gewaltpraevention/` „Jetzt anfragen" → `/kontakt/` (ohne Thema).
3. Auf `/deeskalation-amt/` „Konzept anfragen" → `mailto:`.

**Erwartet** Ein Muster. Jeder Anfrageknopf landet im Formular, mit
vorbelegtem Thema.
**Tatsächlich** Drei Muster nebeneinander:

| Muster | Seiten |
|---|---|
| `/kontakt/?thema=…` (Thema vorbelegt) | `/defence/`, `/shop/` (3×) |
| `/kontakt/` ohne Thema | `/gewaltpraevention/`, `/kindertanz-yoga/`, `/nextlevel/`, `/aktuelle-kurse/`, `/selfness/`, `/teamberatung/`, `/ueber-uns/` |
| rohes `mailto:` | `/hrt/` (5×), `/coaching/` (3×), `/deeskalation-amt/`, `/sozialkompetenz/`, `/aktuelle-kurse/` |

**Gemessen** Die Auswahlliste auf `/kontakt/` enthält bereits die passenden
Positionen: `probetraining`, `frage`, `coaching`, `fortbildung`,
`starterpaket`, `ausruestung`, `polo`, `akademie`. Für HRT, Gewaltprävention,
Deeskalation, Sozialkompetenz, Nextlevel und Teamberatung werden sie nicht
genutzt.
**Wirkung** Der Besucher muss sein Anliegen ein zweites Mal formulieren, und
der Betreiber erfährt nicht, von welcher Seite die Anfrage kam.

---

### J-011 · Zurück aus dem externen Shop verwirft den Filter, stellt aber die alte Scrollposition her

| | |
|---|---|
| Priorität | **P2 mittel** |
| Seite | `/shop/` |
| Komponente | Produktfilter |
| Browser | Chromium |
| Bildschirm | 390 × 844 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/shop/` öffnen, zu y = 2.400 px scrollen.
2. „Kids" und dann „Grad 1–4" wählen.
3. Ein Produkt öffnen (führt auf `shop.wachstum-hoch-zwei.de`).
4. Zurück zur vorigen Seite.

**Erwartet** Der Filter ist noch gesetzt, und ich stehe wieder bei demselben
Produkt.
**Tatsächlich** Der Filter steht wieder auf „Alle", die Scrollposition wird
aber auf exakt 2.400 px zurückgesetzt. Da die ungefilterte Liste viel länger
ist, lande ich bei einem völlig anderen Produkt.
**Gemessen** Gefiltert: `aria-pressed` auf „Kids" und „Grad 1–4" = `true`,
Dokumenthöhe **10.637 px**. Nach „Zurück": „Alle" = `true`, alle übrigen
`false`, Dokumenthöhe **14.544 px** (+3.907 px), `scrollY` = 2.400 px.
**Vermutete Ursache** Der Filterzustand steht nur im Arbeitsspeicher, nicht in
der URL, und überlebt die Rückkehr aus dem Verlauf nicht.

---

### J-012 · Jeder interne Seitenwechsel wirft in Chromium einen unbehandelten JavaScript-Fehler

| | |
|---|---|
| Priorität | **P2 mittel** |
| Seite | alle |
| Komponente | `src/styles/global.css:30` — `@view-transition { navigation: auto; }` |
| Browser | **Chromium** (Firefox und WebKit nicht betroffen) |
| Bildschirm | beide |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/` in Chromium öffnen, Entwicklerkonsole beobachten.
2. Einen beliebigen internen Link klicken.

**Erwartet** Keine unbehandelten Ausnahmen.
**Tatsächlich** Bei **jedem** Seitenwechsel genau eine:
`Transition was aborted because of invalid state. ViewTransition opt-in disabled`
**Gemessen** Drei Navigationen → drei `pageerror`-Ereignisse in Chromium.
Dieselbe Folge in Firefox: 0. In WebKit: 0. Beim ersten Laden: 0.
Die Navigation selbst funktioniert weiter; sichtbare Auswirkungen habe ich
keine gefunden. Die Abnahmekriterien schließen unbehandelte JS-Fehler
allerdings ausdrücklich aus.
**Vermutete Ursache** Der dokumentübergreifende Übergang wird abgebrochen,
weil das Zieldokument zum Abbruchzeitpunkt nicht (mehr) als teilnehmend gilt.
**Hinweis** Dieser Befund liegt außerhalb der Nutzerreisen und wird
wahrscheinlich auch von anderen Prüfern gemeldet.

---

### J-013 · Trainingszeiten sind ohne Vorwissen nicht zu finden

| | |
|---|---|
| Priorität | **P2 mittel** |
| Seite | Navigation, `/aktuelle-kurse/`, `/defence/`, `/selfness/` |
| Komponente | Hauptnavigation, Abschnitt „Laufendes Training" |
| Browser | Chromium |
| Bildschirm | 390 × 844 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/` am Handy öffnen, Menü öffnen.
2. Die Trainingszeiten der laufenden Woche suchen.

**Erwartet** Ein erkennbarer Weg in höchstens zwei Schritten.
**Tatsächlich** Weder Navigation noch Fußzeile enthalten „Trainingszeiten"
oder „Trainingsplan". Der Weg führt über „Aktuelle Seminare" — eine Seite, die
in der Navigation so heißt, aber die Überschrift „Wann und wo trainieren wir?"
trägt. Dort stehen 7.400 px weiter unten zwei Knöpfe, die auf
`/defence/#trainingszeiten` und `/selfness/#trainingszeiten` zeigen.
**Gemessen** Kürzester gefundener Weg: 4 Schritte, **7.400 px** Scrollstrecke
(8,8 Bildschirme), 4.260 ms. Direkt auf `/defence/` liegt der Plan bei
y = 8.329 px (9,9 Bildschirme). Die Anker funktionieren einwandfrei (Landung
bei scrollY 7.605).
**Positiv** Der Plan selbst ist sehr gut: Tagesfilter Mo–Fr, „26
Trainingszeiten in der Woche", je Eintrag Kurs, Ort und Uhrzeit.

---

### J-014 · Raumformular belegt „Wofür suchst du einen Raum?" immer mit „Regelmäßiger Kurs" vor

| | |
|---|---|
| Priorität | **P2 mittel** |
| Seite | `/raeume/` |
| Komponente | `select#raum-zweck`, `select#raum-besichtigung` |
| Browser | Chromium |
| Bildschirm | 390 × 844 und 1440 × 900 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/raeume/` öffnen, zum Abschnitt „Sonderveranstaltung" scrollen.
2. Dessen Anfrageknopf klicken.
3. Das Feld „Wofür suchst du einen Raum?" ansehen.

**Erwartet** Leere oder passende Vorauswahl.
**Tatsächlich** „Regelmäßiger Kurs" — auch bei „Sonderveranstaltung",
„Event-Areal", „Lagerraum", „Küche" und den vier Stellplätzen. Es gibt keine
erste Position „Bitte wählen", die Anfrage geht also mit dem falschen Zweck
raus, wenn der Besucher es nicht bemerkt.
**Gemessen** Alle neun Raumknöpfe geprüft: `raum-wahl` ist jedes Mal **korrekt**
vorbelegt, `raum-zweck` jedes Mal `Regelmäßiger Kurs`.
`<select id="raum-zweck">` hat drei Positionen ohne Leerwert:
Regelmäßiger Kurs / Einzelner Workshop oder Seminar / Fester Standort (Monatsmiete).
`<select id="raum-besichtigung">` hat zwei ohne Leerwert und steht auf
„Ja, gern" — der Besucher ist also ungefragt für eine Besichtigung angemeldet.
**Beleg** `screenshots/reisen/R5-mobil-07-kurszeit-anfragen.png`

---

### J-015 · Abschnittsband am Handy: die Hälfte der Einträge ist unsichtbar, der aktive ist angeschnitten

| | |
|---|---|
| Priorität | **P3 klein** |
| Seite | `/hrt/`, `/defence/`, `/aktuelle-kurse/`, `/shop/` |
| Komponente | `.abschnitte-band` (Wischleiste) |
| Browser | Chromium |
| Bildschirm | 390 × 844 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/hrt/` am Handy öffnen, bis y = 8.000 px scrollen.
2. Die klebende Leiste oben ansehen.

**Erwartet** Erkennbar, dass es nach rechts weitergeht; der aktive Eintrag ganz
sichtbar.
**Tatsächlich** Von sechs Einträgen sind 2,8 zu sehen. Der aktive Eintrag
„Angebot finden" endet bei 394 px, also 4 px außerhalb der 390 px breiten
Ansicht. Dass es „Videokurs", „Live vor Ort" und „Offene Seminare" gibt, habe
ich auf der Reise nicht bemerkt.
**Gemessen** `.abschnitte-band`: `scrollWidth 776 px`, `clientWidth 390 px`,
Überlauf **386 px** — genau die Hälfte. Rechte Kanten der Einträge:
122 / 257 / 394 / 498 / 609 / 756 px.
Gleicher Zuschnitt auf `/defence/` („Erwa…") und `/aktuelle-kurse/` („Kör…").
**Hinweis** Die Wischleiste selbst ist laut Briefing abgenommen („bleibt,
optimiert"). Gemeldet wird hier die fehlende Andeutung und der angeschnittene
aktive Eintrag.

---

### J-016 · Zwei Knöpfe stehen ohne Abstand aufeinander und verschmelzen zu einer Doppellinie

| | |
|---|---|
| Priorität | **P3 klein** |
| Seite | `/aktuelle-kurse/` |
| Komponente | Abschnitt „Laufendes Training", Knöpfe „Trainingsplan defence" / „Trainingsplan selfness" |
| Browser | Chromium |
| Bildschirm | 390 × 844 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/aktuelle-kurse/` am Handy öffnen, zu y = 7.400 px scrollen.

**Erwartet** Zwei getrennte Knöpfe mit Abstand.
**Tatsächlich** Unterkante des ersten und Oberkante des zweiten liegen exakt
aufeinander. Die beiden 1-px-Rahmen bilden eine doppelte Trennlinie, und weil
die Knöpfe unterschiedlich breit sind, springt die rechte Kante.
**Gemessen** Knopf 1: `top 7.482`, `bottom 7.535`, `left 20`, `right 245`.
Knopf 2: `top 7.535`, `bottom 7.588`, `left 20`, `right 248`.
Vertikaler Abstand **0 px**, Breitenunterschied **3 px**.
**Beleg** `screenshots/reisen/R7e-mobil-02-laufendes-training.png`

---

### J-017 · Aktiver Filterzustand sieht an zwei Stellen unterschiedlich aus

| | |
|---|---|
| Priorität | **P3 klein** |
| Seite | `/ferienprogramm/` und `/shop/` |
| Komponente | Filterknöpfe |
| Browser | Chromium |
| Bildschirm | beide |
| Status | FEHLGESCHLAGEN |

**Erwartet** Dieselbe Bedienung sieht gleich aus.
**Tatsächlich** Auf `/ferienprogramm/` ist der aktive Filter weiß mit orangem
Rahmen und oranger Schrift. Auf `/shop/` ist er schwarz gefüllt mit weißer
Schrift. Auf `/defence/` (Tagesfilter) ebenfalls schwarz gefüllt.
**Gemessen** Nur optisch verglichen, nicht in CSS-Werten — dies ist ein
**Urteil**, kein Messwert.
**Beleg** `screenshots/reisen/R1b-mobil-03-filter-kinder.png` gegen
`screenshots/reisen/R6-mobil-07-filter-kids.png`

---

### J-018 · Gewaltprävention nennt weder Preis noch Umfang noch Jahrgangsstufen

| | |
|---|---|
| Priorität | **P2 mittel** |
| Seite | `/gewaltpraevention/` |
| Komponente | Abschnitt „Auf einen Blick" |
| Browser | Chromium |
| Bildschirm | beide |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/gewaltpraevention/` öffnen und die ganze Seite lesen.

**Erwartet** Eine Schulleitung kann abschätzen, ob das Angebot in den Haushalt
und in den Stundenplan passt.
**Tatsächlich** „Auf einen Blick" nennt Zielgruppe (Kita, Grundschule,
weiterf. Schulen), Einzugsgebiet, „Optional: Elternworkshops" und „Konzept: auf
Anfrage". Kein Preis, keine Preisspanne, keine Anzahl Termine, keine Dauer,
keine Gruppengröße, keine Jahrgangsstufen.
**Gemessen** Auf der ganzen Seite (5.068 px am Handy, 3.636 px am Schreibtisch)
kein einziger Betrag in Euro außer in der Fußzeile. Zum Vergleich: `/hrt/`
nennt drei Preise im ersten Drittel, `/raeume/` neun.
**Hinweis** Möglicherweise eine Geschäftsentscheidung („Konzept auf Anfrage").
Dann wäre wenigstens eine Spanne hilfreich.

---

### J-019 · `/hrt/` ist 23.459 px hoch; der Preisvergleich steht erst nach 8,3 Bildschirmen

| | |
|---|---|
| Priorität | **P2 mittel** |
| Seite | `/hrt/` |
| Komponente | Seitenaufbau |
| Browser | Chromium |
| Bildschirm | 390 × 844 (am Schreibtisch 17.144 px) |
| Status | FEHLGESCHLAGEN |

**Erwartet** Die Kaufentscheidung (drei Wege, drei Preise) steht weit oben.
**Tatsächlich** „Drei Wege ins HRT" beginnt bei y = 7.015 px, die drei Preise
bei 8.388–8.517 px. Der Knopf „Passendes Angebot finden" im ersten Bildschirm
springt korrekt dorthin — wer ihn übersieht, scrollt 8,3 Bildschirme.
**Gemessen** Handy: Dokumenthöhe **23.459 px = 27,8 Bildschirme**.
Schreibtisch: 17.144 px = 19,0 Bildschirme.
31 sichtbare Überschriften (H1–H3).
**Positiv** Der Sprungknopf im ersten Bildschirm und das Abschnittsband federn
das weitgehend ab. Der Befund ist deshalb kein Blocker, sondern ein Risiko.

---

### J-020 · „Aktuelle Seminare" heißt auf der Seite anders und zeigt zuerst das Programm 2026

| | |
|---|---|
| Priorität | **P3 klein** |
| Seite | `/aktuelle-kurse/` |
| Komponente | Navigationsbeschriftung gegen H1 |
| Browser | Chromium |
| Bildschirm | beide |
| Status | FEHLGESCHLAGEN |

**Erwartet** Beschriftung und Überschrift passen zusammen.
**Tatsächlich** Navigation, Brotkrume und der größte Knopf der Startseite sagen
„Aktuelle Seminare". Die H1 lautet „**Wann und wo trainieren wir?**". Der erste
Inhalt sind „Fachkraft für systemische Gewaltprävention" und „Fort- und
Weiterbildungsprogramm 2026".
**Gemessen** Prüfdatum 24.12.2026. Auf der Seite steht dreimal „2026"
(y = 681, 1.234, 5.259 px) und „Programm 2026" als Eintrag im Abschnittsband.
Nur „Körpereinklang 2027 – neue Termine in Planung" weist nach vorn.
Ein Programm, das in sieben Tagen abläuft, ist der sichtbarste Inhalt hinter
dem Hauptknopf der Startseite.
**Hinweis** Ob das Programm 2027 schon existiert, ist eine Geschäftsfrage.

---

### J-022 · Die Ferienzeiten-Grafik kostet am Handy 1.061 px und wiederholt nur, was darunter als Text steht

| | |
|---|---|
| Priorität | **P3 klein** |
| Seite | `/ferienprogramm/` |
| Komponente | `figure.jahresband` (Zeitstrahl „Wann die Ferien liegen") |
| Browser | Chromium |
| Bildschirm | 390 × 844 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/ferienprogramm/` am Handy öffnen, bis zum Abschnitt „Wann die Ferien liegen" scrollen.
2. Die Grafik mit der Liste direkt darunter vergleichen.

**Erwartet** Eine Grafik zeigt etwas, das der Text nicht zeigt.
**Tatsächlich** Der Zeitstrahl nennt genau dieselben zwei Zeiträume
(30.03.–09.04.2027 und 03.07.–14.08.2027), die zwölf Monatsnamen und die Marke
„heute". Dieselben zwei Zeiträume stehen 1.061 px weiter unten noch einmal als
Liste. Ein Elternteil scrollt also eineinhalb Bildschirme für Information, die
er anschließend noch einmal bekommt.
**Gemessen** `figure`: y = 1.316 px, Höhe **1.061 px** (1,26 Bildschirme),
darin ein SVG von 656 px. Die Textliste darunter: y = 2.004 px, Höhe 373 px.
Der Osterferien-Balken ist bei 390 px Breite **13,1 × 17,9 px** groß, der
Sommerferien-Balken 13,1 × 75,5 px.
**Ausdrücklich geprüft und in Ordnung** Die Balken bauen sich beim Scrollen
auf. Sie erscheinen auch dann vollständig, wenn man direkt in die Grafik
springt (3 s gewartet: 17,9 px und 75,5 px) und ebenso mit
`prefers-reduced-motion: reduce`. Ein anfänglicher Verdacht auf einen
fehlenden Balken hat sich **nicht** bestätigt.

---

### J-021 · Externe Produktseiten des Shops — NICHT GETESTET

| | |
|---|---|
| Priorität | — |
| Seite | `/shop/` → `shop.wachstum-hoch-zwei.de` |
| Komponente | 18 externe Produktverweise |
| Browser | — |
| Bildschirm | — |
| Status | **NICHT GETESTET** |

**Grund** `shop.wachstum-hoch-zwei.de` ist aus dieser Prüfumgebung nicht
erreichbar. Drei lesende Stichproben mit je 1,5 Sekunden Abstand ergaben alle
HTTP `000` (Verbindungsaufbau scheitert). Es wurde kein Warenkorb- oder
Kassenaufruf gemacht.
**Offen bleibt** Ob alle 18 Produkt-URLs die richtige Seite liefern,
insbesondere `…/product/wh%c2%b2-sport-shorts-defence/` mit kodiertem `²`.

---

## Was ich geprüft habe und was nicht

**Geprüft**
* Acht Nutzerreisen, jede am Handy (390 × 844, `hasTouch`) und am Schreibtisch
  (1440 × 900), jeweils schrittweise mit Bildschirmaufnahme und Sichtprüfung.
* Alle drei Formulare der Seite (`/kontakt/`, `/ferienprogramm/`, `/raeume/`)
  inklusive Absenden — Absendungen wurden mit `page.route()` abgefangen, es
  wurde keine echte Nachricht verschickt.
* Waagerechter Überlauf auf 17 Seiten in beiden Bildschirmgrößen: **nirgends**
  (`scrollWidth === clientWidth` überall).
* JavaScript-Fehler in Chromium, Firefox und WebKit.
* Vorauswahl aller neun Raum-Knöpfe und aller acht Ferien-Knöpfe.
* Externe Shoplinks: Attribute, Anzahl, Verhalten bei „Zurück".
* Tagesfilter des Trainingsplans auf `/defence/`: funktioniert einwandfrei,
  der Zähler schreibt korrekt „4 Trainingszeiten am Mittwoch" um.

**Zwei Verdachtsmomente, die sich beim Nachmessen nicht bestätigt haben**
(bewusst nicht als Befund gemeldet)
* Das Pflichtfeld „Ort (bitte frei lassen)" im Anmeldeformular ist eine
  Spam-Falle und für den Nutzer **nicht** sichtbar: `.feld-falle` liegt bei
  `left: -9999px`, 1 × 1 px, `overflow: hidden`.
* Das Datumsfeld auf `/raeume/` zeigte in meiner Prüfumgebung `mm/dd/yyyy`.
  Das ist die Spracheinstellung meines Browsers, kein Seitenfehler:
  `html lang="de"` ist gesetzt, und das Feld hat ein korrektes
  `min="2026-12-24"`, sperrt also die Vergangenheit.

**Nicht geprüft**
* Externe Shop-Produktseiten — Netzsperre (J-021).
* Die Vorschau-Adresse `*.pages.dev` — laut Briefing gesperrt.
* Echte Geräte, echte Netzwerkgeschwindigkeit, echte Fingerbedienung
  (Playwright-Emulation mit `hasTouch`, kein physisches Gerät).
* `prefers-reduced-motion`, Tastaturbedienung, Bildschirmleser — gehören zu
  anderen Prüfabschnitten.
* Die bekannten offenen Punkte aus `pruefung/r19/RESTPUNKTE.md` und `OFFEN.md`
  wurden nicht erneut gemeldet.

---

Zusammenfassung: 22 Befunde (P0: 0, P1: 5, P2: 11, P3: 5, dazu 1 NICHT GETESTET). Geprüft: acht vollständige Nutzerreisen auf 390 × 844 und 1440 × 900 in Chromium, mit Gegenproben in Firefox und WebKit, alle drei Formulare bis zum Absendeversuch, waagerechter Überlauf auf 17 Seiten. Nicht geprüft: die externen Shop-Produktseiten, weil `shop.wachstum-hoch-zwei.de` aus dieser Umgebung nicht erreichbar ist (drei Stichproben, alle HTTP 000), und echte Geräte, weil nur Browser-Emulation zur Verfügung stand.
