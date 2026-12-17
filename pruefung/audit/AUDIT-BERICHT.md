# AUDIT-BERICHT – Wachstum²

**Status: statischer Teil-Audit, keine Livegangfreigabe.** 17.12.2026. Geprüfter Quellstand: `cac48d212e1acaa0ee0b3b0a26035f82846e8894` (`claude/relaxed-euler-00lcsx`). Alle Befunde sind statisch oder dokumentiert; kein eigener Browser-Messwert. Bei externen Systemen ist der Zustand nicht erneut bestätigt. Aufwand S <30 Min., M <2 Std., L größer; grob und ohne Kundenwartezeit.

## Zusammenfassung in zehn Sätzen
1. Der aktuelle Branch ist nicht main; die Cloudflare-Zuordnung ist dokumentiert, aber der ausgelieferte Commit nicht unabhängig bestätigt.
2. Die statisch kopierte Widerrufsfunktion braucht einen echten funktionierenden Zielweg.
3. Datenschutz und Versandtexte enthalten offene Musterhinweise.
4. Mailto-only ist kein nachweisbarer Versand und die Erfolgsmeldung täuscht einen geöffneten Mailclient vor.
5. Eine abweichende Mailadresse und dokumentierte Preisrisiken sind vor dem Livegang zu klären.
6. Die HRT-Terminpflege ist nach dem Astro-Umbau nicht an das Template angeschlossen.
7. Mehrere Shop-Kontaktparameter landen bei Probetraining statt beim eigentlichen Anliegen.
8. Mobilmenü, Touchflächen und Tabelle benötigen gezielte Bedienungsprüfung.
9. Alte URL-Weiterleitungen und echte Cloudflare-Header müssen nachgemessen werden.
10. Ein vollständiger Browser-Audit mit drei Engines bleibt zwingend, weshalb keine Livegangfreigabe erteilt wird.

## Befunde (30)
### B-001 · kritisch · Recht / Formulare · /vertrag-widerrufen/
**Was:** Kopiertes WordPress-Widerrufsformular: POST ohne action; fest eingebauter Zeitwert und German-Market-Feld. Astro ist statisch, kein Handler im Baum.

**Wo / Beleg:** src/pages/vertrag-widerrufen/index.astro:31–113 (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Ein Verbraucher kann einen Widerruf vermeintlich auslösen, ohne dass die statische Seite ihn verarbeitet. Rechtsrisiko; von Fachperson prüfen lassen.

**Vorschlag:** Alte URL entweder per 301 auf den vom Betreiber bestätigten funktionsfähigen Widerrufsweg des Shops führen oder rechtlich abgestimmten echten Endpunkt implementieren. Keine Testabsendung; Request abfangen.

**Aufwand:** M · **Anforderung:** A-06,A-12

### B-002 · kritisch · Recht · /datenschutz/, /versand__lieferung/
**Was:** Öffentliche Bearbeitungshinweise, XX.XX.20XX, eckige Versandplatzhalter, Händleranweisungen; Datenschutzerklärung behauptet Analytics und Maps.

**Wo / Beleg:** src/pages/datenschutz/index.astro:34–35,70,156,276,351; src/pages/versand__lieferung/index.astro:31–40; OFFEN.md A-2/B-3 (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Unfertiger Rechtsauftritt und möglicherweise falsche Diensteangaben. Von Fachperson prüfen lassen.

**Vorschlag:** Finale Rechtstexte von Nils/Fachperson, tatsächliche Netzwerk-/Speicherprüfung, identische Versandangaben; keine Musterhinweise im dist. Nicht einfach löschen ohne Ersatz.

**Aufwand:** L · **Anforderung:** A-12,A-10

### B-003 · kritisch · Anfragen · /kontakt/, /raeume/, /ferienprogramm/
**Was:** Alle drei Formulare öffnen nur mailto. Kontaktformular wird danach ausgeblendet und behauptet geöffnetes Mailprogramm; kein Nachweis des Öffnens/Versands, formular:gesendet wird trotzdem ausgelöst.

**Wo / Beleg:** src/data/kontakt.json: formular_ziel leer; public/js/formular.js:69–114; Kontakt:69–102; Räume:300–353; Ferien:227–261 (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Auf Arbeits-PC oder Browser ohne Mailclient gehen Anfragen verloren; Eltern und B2B-Kunden können nicht zuverlässig anfragen. Offen aus Runde 15 P8/R16 B4.

**Vorschlag:** Mit Betreiber freigegebenem Endpoint, echte Erfolg-/Fehlerzustände, Daten erhalten, Retry, serverseitiger Spamschutz, Datenschutz und CSP passend. Bis dahin mailto explizit als E-Mail vorbereiten, nie Formular ausblenden, Text kopierbar.

**Aufwand:** L · **Anforderung:** A-07,A-08,A-11

### B-004 · kritisch · Fakten / E-Mail · /aktuelle-kurse/
**Was:** Gutscheintext und Anmeldeknopf verwenden info@wachstum-hoch-zwei.de statt info@wachstum-h2.de.

**Wo / Beleg:** src/pages/aktuelle-kurse/index.astro:192–193 vs src/data/kontakt.json (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Abweichung von vereinbarter Mailadresse, mögliche verlorene Anfrage; Erreichbarkeit beider Adressen unbekannt.

**Vorschlag:** Nils bestätigt Hauptadresse/Alias, sichtbaren Text und mailto zusammen auf zentrale Quelle umstellen; sämtliche Adressen im gebauten HTML prüfen.

**Aufwand:** S · **Anforderung:** A-07

### B-005 · kritisch · Fakten / Shop · /shop/ und externer Shop
**Was:** Dokumentierter Netto-/Bruttopreiskonflikt (37,82 vs 45 EUR beim Hoodie) und widersprüchliche Versand-/Starterpreise; Live-Shop hier nicht erreichbar. Status extern nicht erneut verifiziert.

**Wo / Beleg:** OFFEN.md A-1,A-3,A-13,E-4; src/pages/shop/index.astro:126,168–169,451–459 (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Preisabweichung beim Kauf, Vertrauensverlust und mögliches Rechtsrisiko. Fachperson prüfen lassen.

**Vorschlag:** Brutto- und Steuerhinweis vom Shop-Betreiber bestätigen; alle Produktvarianten und Versandtexte read-only abgleichen; vorläufige Produkte klar als Anfrage ohne Kauf darstellen.

**Aufwand:** L · **Anforderung:** A-05,A-10,A-12

### B-006 · kritisch · Fakten / Ferien · /ferienprogramm/
**Was:** Sechs Preise laut Datenkommentaren nicht eindeutig belegt (9,10,15,49,25,49 EUR); trotzdem als Preis und 'Platz sichern' ausgegeben, obwohl keine konkreten Ferienangebote terminiert sind.

**Wo / Beleg:** src/data/ferien.json Angebote _klaeren; src/pages/ferienprogramm/index.astro:126,137,233,260; OFFEN.md E-17/F-9 (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Anmelde- und Preisversprechen ohne bestätigte Basis; keine Buchbarkeit erfinden.

**Vorschlag:** Bestätigte Preise/Zeiten/Altersgrenzen je Termin, andernfalls 'unverbindlich vormerken' und Preis auf Anfrage. Laufende Kurse klar separat.

**Aufwand:** M · **Anforderung:** A-01,A-10,A-11

### B-007 · hoch · Datenpflege / HRT · /hrt/
**Was:** Seite importiert hrt-termine.json nicht. Terminleerzustand und JSON-LD stehen fest im Template; Eintragen eines neuen Termins kann nicht automatisch angezeigt werden.

**Wo / Beleg:** src/pages/hrt/index.astro:1–36,490–498; src/data/hrt-termine.json; docs/HRT-PFLEGE.md:14,53–55 (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Anforderung an Pflege und Event-SEO nach Astro-Migration gebrochen.

**Vorschlag:** Termine typisiert importieren, sortieren, sichtbare Liste und Event-JSON-LD aus derselben Quelle rendern, leeren Zustand beibehalten; Testtermin in temporärer Kopie, danach löschen.

**Aufwand:** M · **Anforderung:** A-03,A-11

### B-008 · hoch · Formulare / Wege · /shop/ → /kontakt/
**Was:** thema=starterpaket, ausruestung, polo, akademie haben keine passenden Optionen; Matcher lässt bei Nichttreffer erste Option Kostenloses Probetraining stehen.

**Wo / Beleg:** src/pages/shop/index.astro:132,432,436; src/pages/kontakt/index.astro:82–87; public/js/formular.js:24–50 (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Falsche Zuordnung; Besucher muss Anliegen erneut formulieren.

**Vorschlag:** Stabile Slugs statt Teilwort-Matcher, explizite Optionen und neutrale Default-Auswahl. Produkt/Paket optional übergeben, unbekannte Slugs sicher ignorieren. Jede CTA-URL automatisiert prüfen.

**Aufwand:** M · **Anforderung:** A-05,A-08,A-11

### B-009 · hoch · Barrierefreiheit / Mobil · alle Seiten ≤1100 px
**Was:** Menü setzt Fokus und sperrt Body-Scroll, aber weder Fokusfalle noch Hintergrund-inert, kein Klick-außerhalb-Handler. Mobiles Menü ist ohne JS inert; CSS versteckt Desktopnav.

**Wo / Beleg:** public/js/script.js:14–44; src/layouts/Grundlayout.astro:124–163 (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Tastatur kann hinter das offene Menü gelangen, No-JS-Navigation möglicherweise nicht bedienbar.

**Vorschlag:** Progressive Navigation mit dialog oder kontrolliertem Focus-Trap, Escape, Rückfokus, Hintergrund inert, Scrollrestaurierung; sinnvoller No-JS-Fallback. Außenklick nur bei vorhandenem Backdrop; Vollbild braucht sichtbaren Schließweg.

**Aufwand:** M · **Anforderung:** A-09,A-13

### B-010 · hoch · Mobil / Klickziele · alle Seiten
**Was:** Nav-Toggle CSS 40×40 statt explizit verlangter 44×44. Back-to-top laut STAND ebenfalls 40×40 am Desktop.

**Wo / Beleg:** src/styles/komponenten.css:103–104; docs/STAND.md B4 (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Schlechtere Treffbarkeit; Abweichung vom Projektstandard, nicht automatisch WCAG-AA-Verstoß.

**Vorschlag:** 44×44 bei interaktiven Icons, Abstand 8 px prüfen; Back-to-top im Footer mobil beibehalten, keine schwebende Überdeckung.

**Aufwand:** S · **Anforderung:** A-09,A-13

### B-011 · hoch · Recht · /impressum/
**Was:** Impressum nennt § 5 TMG statt aktuellem § 5 DDG.

**Wo / Beleg:** src/pages/impressum/index.astro:44 (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Veraltete Rechtsreferenz; inhaltliche Vollständigkeit von Fachperson prüfen lassen.

**Vorschlag:** Rechtlich freigegebenen Stand einschließlich Rechtsform, Kontaktdaten und ggf. USt-ID verwenden.

**Aufwand:** S · **Anforderung:** A-12

### B-012 · hoch · SEO / Migration · alle alten URLs
**Was:** Alte-URL-Pflegedatei leer, statisches Inventar vorhanden. Tatsächliche 301-Ziele/HTTP-Status nicht nachgewiesen; Shop nicht erreichbar.

**Wo / Beleg:** docs/alte-urls.txt:1–4 (nur Vorlage); URL-INVENTAR.md Stand 30.11.; public/_redirects (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Ranking, Produktlinks und bestehende Nutzerpfade riskant bei Domainwechsel. Kein bestätigter 404-Befund.

**Vorschlag:** Alte Sitemap/Links und Search Console exportieren, jede URL inklusive kodiertem ², Varianten, Query und Endstatus prüfen; kein pauschales Redirect auf Home. Livegang sperren bis Matrix vollständig.

**Aufwand:** L · **Anforderung:** A-06

### B-013 · hoch · Pflegbarkeit · global, HRT, Shop
**Was:** Anleitung verweist auf alten Generator/public und data/ statt src/data. Shoppreise stehen zugleich im JSON und Astro-Markup. kontakt.json verspricht zentralen Endpoint, formular.js liest ihn nicht aus.

**Wo / Beleg:** docs/HRT-PFLEGE.md:3–14; docs/STAND.md:91–95; src/pages/shop/index.astro:126,168,180; src/data/shop.json:85,98,112,129,148 (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Änderungen in Daten wirken nicht überall oder erzeugen verwaiste HTML-Dateien.

**Vorschlag:** Datenimport für sämtliche Preise, Kontaktdaten, Navigation/Teaser und Termine; alte Generatoren stilllegen/archivieren, neue Pflegeanleitung mit testbarem Build; Quellwert-Tests.

**Aufwand:** L · **Anforderung:** A-10,A-11

### B-014 · hoch · Inhalte / Aktualität · /aktuelle-kurse/
**Was:** Programm 2026 weiterhin prominent neben 2027-Ausblick; laut OFFEN kein einziges konkretes aktuelles Seminardatum.

**Wo / Beleg:** src/pages/aktuelle-kurse/index.astro:39,56,167–176,186; OFFEN.md F-16 (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Am 17.12.2026 nicht allein wegen Jahreszahl falsch, aber kurz vor 2027 verliert 'aktuell' seinen Nutzen.

**Vorschlag:** Aktuelle bestätigte Termine zuerst; Programm 2026 klar als Archiv, falls nötig; barrierefreie HTML-Liste statt ausschließlich Bildplan; Vormerkung mit Thema.

**Aufwand:** M · **Anforderung:** A-01,A-11

### B-015 · hoch · Fakten / Räume · /raeume/
**Was:** 39 EUR Einstieg und sechs Räume derzeit gewählte Datenbasis; ältere 29-EUR-Angabe, Raumnamen, Lage/Etagen, Podcast-Studio und Preise sind dokumentiert ungeklärt.

**Wo / Beleg:** src/data/raeume.json:19,255–292; src/data/fakten.json:101–105,138–141; OFFEN.md E-11,E-12,E-14,E-15,F-6 (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Mieter entscheiden nach falschen Raum-/Preisdetails, wenn ungeprüfte Angaben verbindlich wirken.

**Vorschlag:** Bestätigung einholen; Raumdaten inkl. Buchungseinheiten, Kapazität, Maße, Stellplätze und Lage zentral. Unbestätigte Modellteile nicht als Tatsache darstellen.

**Aufwand:** M · **Anforderung:** A-04,A-10

### B-016 · hoch · Vertrauen / Referenzen · /hrt/, /ueber-uns/, /nextlevel/, /ferienprogramm/
**Was:** Referenzzitate und Personenfotos vorhanden; Freigaben nicht nachgewiesen, einzelne Fotomotive/Zuordnungen laut OFFEN ungeklärt. HRT-Dozent ohne Foto trotz Porträt auf Über-uns.

**Wo / Beleg:** src/pages/hrt/index.astro:516–545; src/pages/ueber-uns/index.astro:145–157; OFFEN.md D-5,F-7,F-11,F-12 (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Vertrauen und Persönlichkeitsrechte; insbesondere Kinderfotos. Kein Befund einer tatsächlich fehlenden Einwilligung, nur Nachweis offen.

**Vorschlag:** Schriftliche Freigaben/Zuordnungen einholen; nur bestätigtes Porträt und zutreffende Bildtexte nutzen; keine Stock/KI-Ersatzbilder.

**Aufwand:** M · **Anforderung:** A-09,A-12

### B-017 · hoch · Gestaltung / Bewegung · Hero und gemeinsame Komponenten
**Was:** Dauerhafte Foto-/Ken-Burns-Animationen vorhanden; weitere Animationen und alte service-card/tag-list Regeln im CSS. Sichtbare Nutzung und Startbild-Ausnahme nicht vollständig belegt.

**Wo / Beleg:** src/styles/komponenten.css:224,232; src/styles/seiten/home.css:50,71; src/styles/seiten/hrt.css:110–137 (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Dauerbewegung kann ablenken, Akku kosten und dem Runde-16-Verbot widersprechen. Keine pauschale Löschung des geschützten Heroes.

**Vorschlag:** Aktive DOM-Verwendung je Route erfassen, Hero visuell gegen Referenz schützen. Außerhalb davon ein erzählerischer Bewegungsmoment; dekorative Dauerschleifen beenden; Pause/Reduce testen.

**Aufwand:** M · **Anforderung:** A-02,A-09,A-13

### B-018 · mittel · Navigation / UX · alle Seiten
**Was:** Desktop gruppiert B2B/Privat, mobiles Menü mischt elf Angebote in einem Details-Block; Kontakt steht doppelt im Desktopkopf. Ferienprogramm tief, kein Telefon im Mobilkopf laut OFFEN.

**Wo / Beleg:** src/layouts/Grundlayout.astro:83–124,134–161; OFFEN.md F-18,F-19 (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Eltern und Institutionen müssen auf kleinem Bildschirm mehr suchen; Desktop kann überfüllt sein.

**Vorschlag:** Mobil innerhalb Leistungen zwei kurze Zielgruppenlisten, Ferien/aktuelle Angebote sichtbar priorisieren; Telefon mit 44px nur wenn Platz, sonst im ersten Menübereich. Desktop Kontakt nur einmal, B2B-HRT klar. Hero-Inhalt unverändert.

**Aufwand:** M · **Anforderung:** A-02,A-08,A-09

### B-019 · mittel · Formulare / Accessibility · /kontakt/, /raeume/, /ferienprogramm/
**Was:** Kontakt: kein autocomplete, keine Honigfalle/Datenschutzinfo im Formular, keine feldbezogene Fehler-/aria-live-Logik; Räume: Datum ohne min und Gruppengröße text/numeric.

**Wo / Beleg:** src/pages/kontakt/index.astro:69–103; public/js/formular.js:75,101–114; Räume:321–334 (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Browservalidierung reicht nicht für komfortable Anfragen; mögliche Eingabefehler. Rechtsgrundlage für Kontakt nicht mit erzwungener Einwilligung verwechseln.

**Vorschlag:** Sichtbare Labels beibehalten; autocomplete, sinnvolle Eingabegrenzen, verständliche Fehler mit Fokus und aria-describedby, status live. Datenschutztext fachlich abstimmen; Honigfalle am echten Backend testen.

**Aufwand:** M · **Anforderung:** A-11,A-13

### B-020 · mittel · Mobil / Tabellen · /shop/, /hrt/
**Was:** Shop-Tabellen mit min-width 520/460px erzwingen interne horizontale Navigation auf schmalen Geräten, nicht notwendigerweise Seitenoverflow. HRT-Vergleich hat drei Angebotswege.

**Wo / Beleg:** src/styles/seiten/shop.css:87,102; src/pages/hrt/index.astro:226–274 (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Preise und Unterschiede können auf Mobile außerhalb der Ansicht liegen.

**Vorschlag:** Mobile: gestapelte Paket-/Angebotsvergleichszeilen oder beschriftete scrollbare Tabelle mit klarer Wischhilfe, erster Spalte sichtbar, Tastaturbedienung. Desktop Tabelle beibehalten.

**Aufwand:** M · **Anforderung:** A-03,A-05,A-09

### B-021 · mittel · SEO / Texte · / , /shop/, /aktuelle-kurse/, /kindertanz-yoga/, /deeskalation-amt/, /gewaltpraevention/, /sozialkompetenz/, /teamberatung/
**Was:** Mehrere Titles sehr kurz ohne Ort/Suchintention (Shop · Wachstum²; Aktuelle Kurse · Wachstum²), HRT-Title sehr lang. H1 Selbstness/Next Level teilweise generisch.

**Wo / Beleg:** jeweils src/pages/.../index.astro:12 bzw. Start:15 Shop:54 Ferien:26; HRT:23 (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Schwächere lokale Relevanz; Zeichenzahl nur Heuristik, nicht Rankinggarantie.

**Vorschlag:** Individuelle präzise Titel/Descriptions und klare H1; Suchanfragen je Angebot mit Büdelsdorf/Rendsburg wo sinnvoll, keine Keyword-Stapel. Metadaten nach Build automatisch inventarisieren.

**Aufwand:** M · **Anforderung:** A-06

### B-022 · mittel · Inhalte / Anrede · /kontakt/, /selfness/, /coaching/, /deeskalation-amt/
**Was:** Kontakt duzt auch B2B; doppelte H1/H2-Wortlaute auf Selfness/Coaching/Deeskalation; Markenvarianten Wh2/WH², B2B-Dauer/Preis nicht durchgehend bestätigt.

**Wo / Beleg:** Kontakt:32; Selfness:32,41; Coaching:31,40; Deeskalation:31,40; OFFEN.md F-14,F-15 (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Hierarchie und Zielgruppensprache schwächer; kein zwangsläufiger Rechtsfehler.

**Vorschlag:** Neutrale Kontakt-Anrede oder dynamische Formulierung, Leistungsnutzen statt wiederholter Titel, Markenwörterliste mit Nils; Dauer/Preis nur bestätigt.

**Aufwand:** M · **Anforderung:** A-01,A-09,A-10

### B-023 · mittel · Security / Betrieb · global
**Was:** CSP erlaubt Inline-Styles weiter und blockiert externes fetch-Ziel. Code setzt JS-Styles; nicht automatisch unsicher, kein Exploit nachgewiesen. Header-Kommentar behauptet Lieferkettenangriff ausgeschlossen.

**Wo / Beleg:** public/_headers: style-src 'unsafe-inline', connect-src 'self', form-action 'self' mailto:; src/scripts/bewegung.ts:46–51,97,150 (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Sicherheitsannahme zu stark; künftiger Web3Forms-Endpunkt kann ohne abgestimmte CSP nicht funktionieren.

**Vorschlag:** CSP im gebauten/deployten Stand testweise straffen; Style-Attribute/CSSOM separat testen, erlaubte Endpunkte minimal, keine unsafe-inline scripts. Kommentare korrigieren, npm audit durchführen.

**Aufwand:** M · **Anforderung:** A-11,A-13

### B-024 · mittel · Caching / Betrieb · global
**Was:** Bilder/Schriften mit stabilen Namen als immutable, HTML-Regel für Ordner-URLs nicht explizit flächendeckend.

**Wo / Beleg:** public/_headers: Cache /assets/* 1 Jahr immutable; /gebaut/* gehasht; / und /*.html kurze Regeln (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Aktualisierte Produktbilder/Logo können in Browsercache veraltet bleiben; tatsächliche Headers nicht gemessen.

**Vorschlag:** Geänderte Assets versionieren/haschen oder kürzere Cachezeit; HTML-Cache der Unterseiten auf Preview und Live verifizieren; Noindex hostgebunden prüfen.

**Aufwand:** M · **Anforderung:** A-06,A-11

### B-025 · mittel · Betrieb / Dokumentation · global
**Was:** Aktueller Kopf meldet Runde 16 fertig, alte Tabellen melden dieselben Pakete offen/Shop nicht umgesetzt; keine vollständige separate Umzugsanleitung im docs-Baum.

**Wo / Beleg:** docs/STAND.md:3,1383–1389,1472–1476; docs/ Baum: HRT-PFLEGE, STAND, alte-urls, lighthouse (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Gefahr falscher Branch-/Build-/DNS-Entscheidungen; alte Abschnitte nicht als historisch klar markiert.

**Vorschlag:** Aktuellen Status konsolidieren; historische Messungen mit Datum/Commit. Cutover/rollback-Dokument: Cloudflare production branch, dist, Node22, DNS inkl. MX/SPF/DKIM/DMARC/Autodiscover, Noindex, GSC, Shop.

**Aufwand:** M · **Anforderung:** A-06,A-07,A-11

### B-026 · mittel · Conversion / HRT · /hrt/
**Was:** Preise und Maximalgröße vorhanden; kein formulierter Weg für konkrete B2B-Anfrage mit 15 Teilnehmenden, Terminleerzustand nur Mail. Steuerzusatz nicht final bestätigt.

**Wo / Beleg:** src/pages/hrt/index.astro:266–274,386,490–510; OFFEN.md D-1,F-17 (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Teamleiter braucht belastbaren Preis/Rahmen und nächsten Schritt, ohne offene Gruppe mit exklusivem Training zu verwechseln.

**Vorschlag:** Preisvergleich im ersten kompakten Orientierungsblock, klare B2B-CTA 'Teamseminar anfragen', Felder Teamgröße/Ort/Zeitraum; Steuer und Gruppengröße bestätigen.

**Aufwand:** M · **Anforderung:** A-03,A-11

### B-027 · mittel · Conversion / Räume · /raeume/
**Was:** Gebäudemodell vor detailliertem Raumangebot; Formular Rhythmus/Dauer Freitext, kein strukturierter Wochentag/Endzeit.

**Wo / Beleg:** src/pages/raeume/index.astro:140–164,320–335; OFFEN.md F-6 (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Wiederkehrende Yogakursmiete benötigt verlässliche Kosten, Lage und Zeitraum; 3D ist nicht primärer Buchungsweg.

**Vorschlag:** Mobil Preis/Fläche/Kapazität/Anfrage zuerst sichtbar, Modell als freiwillige Vertiefung; Desktop Text links, Fotos/Modell rechts. Regelmäßigen Rhythmus und Start/Ende strukturiert, keine Verfügbarkeitsbehauptung.

**Aufwand:** M · **Anforderung:** A-04,A-09

### B-028 · mittel · Gestaltung / KI-Look · /shop/, /defence/, /selfness/, /nextlevel/ und global
**Was:** Verbliebene Karten-/Pillen-/Icon-Regeln und literaler Pfeil auf Online-Akademie (aria-hidden). CSS-Regel allein beweist keine sichtbare Nutzung. Letzter Pfeil ist konkret außerhalb Hero vorhanden.

**Wo / Beleg:** src/styles/komponenten.css:301–312,347,374–405; src/pages/shop/index.astro:439 (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Uneinheitlicher Markenauftritt möglich; dekoratives Zeichen widerspricht wörtlicher Verbotsliste.

**Vorschlag:** DOM/Screenshot-Abgleich je Seite, wiederkehrende Indexzeilen/Preisleisten statt Karten wo sinnvoll; SVG-Glyphe statt literalem Pfeil; Ausnahmen dokumentieren. Keine flächendeckende Neuinterpretation.

**Aufwand:** M · **Anforderung:** A-09

### B-029 · mittel · SEO / Recht · /agb/, /allgemeine_geschaeftsbedingungen/, /bestellung_bestaetigen__absenden/, /widerruf_fuer_digitale_inhalte/
**Was:** Zwei AGB-Fassungen und alte Shop-Funktions-/Digitalinhaltsseiten ohne robots-Prop; Sitemap filtert nur 404.

**Wo / Beleg:** Dateibaum und URL-INVENTAR.md Abschnitt 2; OFFEN.md B-4 (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Doppelte/veraltete Dokumente oder unnütze Suchtreffer; Entscheidung über Indexierung ist fachlich, keine automatische Löschung.

**Vorschlag:** Gültige Rechtsfassung und Shop-Ziele bestätigen, 301/canonical/noindex nach tatsächlicher Funktion, Sitemap nur kanonische indexierbare 200-Routen.

**Aufwand:** M · **Anforderung:** A-05,A-06,A-12

### B-030 · niedrig · Feinschliff / Mobile · / und globale Leistungsseiten
**Was:** Einige Beschreibungstexte/Teamrollen CSS .82rem (~13px bei 16px root), obwohl Basis 17px. Ob sichtbarer Fließtext betroffen, im Browser prüfen.

**Wo / Beleg:** src/styles/komponenten.css:311,379–380,392; src/styles/tokens.css; docs/STAND.md B2 (Commit oben; statische Quelle, keine gemessene Bildschirmbreite).

**Warum wichtig:** Kleinteilige Textflächen erschweren Lesen mobil; Beschriftungen dürfen kleiner sein als Fließtext.

**Vorschlag:** Computed-Style-Inventar; echte Absätze mindestens 16px mobil, Zeilenlänge 45–75 Zeichen auf Desktop, Labels bewusst unterscheiden.

**Aufwand:** S · **Anforderung:** A-09,A-13

## Gesamturteil nach Prüfbereich
4.1 Mobil: konkrete CSS-/Menübefunde; 30×10×3 Matrix nicht gelaufen. 4.2 Gestaltung: Codestruktur und markenbezogene Risiken; keine visuellen Urteile als Tatsache. 4.3 Animation: Quelleninventar, keine Frames/FPS. 4.4 Accessibility: statische Bedienungsbefunde, axe/Screenreader offen. 4.5 Leistung: nur historische Dokumentation. 4.6 SEO: Metadaten/Redirect-Quellen, live Status offen. 4.7 Sicherheit: statische Header und Code, kein Netztrace/audit. 4.8 Recht: Blocker, fachlich freigeben. 4.9 Inhalte: Preis- und Mailkonflikte, vollständiges Lektorat offen. 4.10 Formulare: statische Wege analysiert, keine realen Sendungen. 4.11 Betrieb: statische Architektur/Pflege geprüft, Build/Test offen. 4.12 Rollen: keine Sub-Agenten verfügbar; Rollen-Hypothesen in SEITEN-UX.md, nicht als unabhängige Testergebnisse ausgeben.
