# Maßstab aus dem Brain

Quelle: Vault-Export im Gehirn-Artefakt BRAIN, Stand **15.12.2026**, 290 Notizen,
Vault-Commit `18870eb`. Der Vault selbst (`C:\Brain\Vault`) war aus dieser Sitzung
nicht erreichbar — gelesen wurde die mobile Kopie.

Vier Notizen sind für diese Runde bindend:

| Notiz | Bereich | Stand | was sie vorgibt |
|---|---|---|---|
| Website-Workflow von Briefing bis Livegang | Werkzeuge | 14.09.2026 | Reihenfolge, lokales SEO, Insider-Regeln |
| Build-Workflow und Anti-Slop-Regeln | Werkzeuge | 12.09.2026 | fünf Anti-Slop-Regeln, Leistungstor |
| Agent-Setup und Parallelisierung | Werkzeuge | 12.09.2026 | wie parallel gearbeitet wird |
| Rückwärts-vom-Zielzustand-Prinzip | Wissen | 10.08.2026 | wie ein Auftrag formuliert wird |

## 1. Die fünf Anti-Slop-Regeln

1. **Design-System vor Code.** Farben, Typoskala, Abstände, Raster stehen fest,
   bevor gebaut wird. Die Ausführung entscheidet nicht über die Gestaltung.
2. **Keine Standardschrift.** Inter, Poppins, Montserrat sind Slop-Marker.
   Die Schriftwahl trägt rund 40 % des Eindrucks.
3. **Referenz statt Wunsch.** Nicht „moderner Startbereich", sondern eine
   benannte Mechanik mit der eigenen Skala.
4. **Eine Idee pro Seite.** Slop ist, wenn alles animiert.
   Ein starker Moment schlägt zwölf mittelmäßige.
5. **Leistungstor.** Lighthouse Mobile über 85, anfängliches Bündel unter 300 kB,
   LCP unter 2,5 s — sonst fliegt etwas raus.

Kernsatz der Notiz: *Die KI liefert Ausführungsgeschwindigkeit. Der Geschmack muss
vom Auftraggeber kommen, sonst kommt heraus, was alle anderen auch bekommen.*

## 2. Lokales SEO (Checkliste der Notiz, wörtlich übernommen)

- Google-Unternehmensprofil — bringt oft mehr Anfragen als die Website selbst
- Name, Adresse, Telefon überall exakt gleich
- pro Hauptleistung eine Seite mit Ort im Titel
- Title höchstens 60 Zeichen, Meta höchstens 155, **eine** h1
- Bilder als WebP mit Alt-Text
- LCP unter 2,5 s
- strukturierte Daten LocalBusiness
- Sitemap in der Google Search Console
- Leistungsseiten untereinander verlinken
- nach dem Livegang 3 bis 5 echte Bewertungen
- erste Wirkung nach 4 bis 12 Wochen

## 3. Insider-Regeln, die dieses Projekt betreffen

- **Schriften lokal einbinden.** Google Fonts direkt von Google geladen führte in
  Deutschland zu Abmahnungen (LG München I, Januar 2022). → erfüllt, beide
  Schnitte liegen unter `public/fonts/`.
- **Kontaktformular mit echter Adresse testen — stille Formulare sind der
  häufigste Fehler.** → Gegenstand der Formularprüfung dieser Runde.
- **Preise immer gegen die Preisliste des Kunden prüfen, nicht gegen seine alte
  Website.** Die Notiz nennt als Quelle ausdrücklich dieses Projekt:
  *„gelernt bei WH2, Faktor-10-Abweichungen"*. → deshalb stehen die
  Preiswidersprüche in `FRAGEN-AN-NILS.md` und werden nicht selbst entschieden.
- **Keine KI-Bilder als „unser Team" oder „unsere Arbeit".** Echte Fotos schlagen
  jedes KI-Bild.

## 4. Schreibregeln

Aus dem Prompt „Seitenplan und Texte" der Notiz:

- Sie-Form, kurze Sätze, konkrete Zahlen
- keine Floskeln (die Notiz nennt „innovativ", „maßgeschneidert")
- keine Gedankenstriche
- höchstens 60 Wörter je Abschnitt
- Title höchstens 60, Meta höchstens 155 Zeichen
- **fehlende Fakten als `[FEHLT]` markieren, nicht erfinden**

Und der Satz, der über allem steht:
**Erst Texte, dann Design.** Wer mit dem Design anfängt, baut Abschnitte für
Texte, die es nie gibt. Das ist der größte Unterschied zwischen einer Seite, die
nach KI aussieht, und einer, die verkauft.

## 5. Wie gearbeitet wird

Aus „Agent-Setup und Parallelisierung": parallele Arbeit braucht Isolation, sonst
überschreibt der letzte Commit still die Arbeit des anderen. Messende Agenten
dürfen sich ein Verzeichnis teilen, schreibende nicht.

Aus „Rückwärts-vom-Zielzustand-Prinzip": nicht die Schrittfolge beschreiben,
sondern den messbaren Zielzustand — dann die kleinste Komponentenliste, die ihn
erzeugt, dann erst die Reihenfolge. Verboten sind Vorschläge, die den Zielzustand
erweitern, und Abstraktionen „für später".

## 6. Was das Brain nicht entscheidet

Die Notiz zur NAO-App (15.12.2026) hält ausdrücklich fest, dass Milchglas und
Inter Slop-Marker bleiben, auch wenn eine bewunderte App sie benutzt, und dass
man den Durchschnitt bekommt, wer nur die Oberfläche übernimmt. Übernommen wird
das **System** (Neutralbasis, eine Farbwelt je Kategorie, Flächenkontrast statt
Schatten), nicht das Aussehen.
