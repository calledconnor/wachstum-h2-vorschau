# Anforderungen
Quelle aller A-01–A-11: beigestellter Audit-Masterprompt §2; A-12/13 aus §4–5. Teilstatus aus Quellprüfung, kein Livebeweis. Weitere Nils-Referenzen im Repo identifiziert (HRT/vermietung/shop/preisliste), nicht vollständig einzeln visuell oder inhaltlich abgeglichen.

| ID | Anforderung | Status | Beleg / offen |
|---|---|---|---|
| A-01 | Angebotsbereiche inkl. HRT, Räume, Shop, Ferien, Seminare, Über uns, Kontakt; Akademie nicht fertig | teilweise | 30 Astro-Quellen; /probetraining/ und /akademie/ offen R15 P8, Shop:437 im Aufbau, B-006/014 |
| A-02 | Geschützter Startbereich | nicht prüfbar | STAND R15 P1 sagt unverändert; Quellstruktur Start:34–68; kein Pixelvergleich |
| A-03 | HRT-Inhalte, Preise, Module, fünf Distanzen, Termine | teilweise | HRT:166,204,266–268,296,386,463–464,482–504; B-007/026 |
| A-04 | Räume, Preise, Stellplätze, Fotos, Anfrage | teilweise | raeume.json, Räume:140–164,300–353; B-015/027 |
| A-05 | Shop-Schaufenster mit gültigen Kauf-/Anfragelinks | teilweise | Shop:126,132,168–169,432–459; B-005/008/020 |
| A-06 | Ranking und alte URLs erhalten | teilweise | URL-INVENTAR, _redirects, astro.config; HTTP ungeprüft; B-012/021/029 |
| A-07 | E-Mail erhalten, konsistent | teilweise | kontakt.json; alte Gutscheinadresse B-004; DNS ungeprüft |
| A-08 | Kostenloses Probetraining klar, ein Ziel | teilweise | Grundlayout:122,161; Defence-CTA; R15 P8 offen; B-003/008 |
| A-09 | R16 Gestaltung, Manrope, Tokens, Grafiken, kein KI-Look | teilweise | src/styles, grafik-Komponenten; B-009/010/017/018/020/028/030; sichtbare Umsetzung offen |
| A-10 | Einheitliche bestätigte Fakten | teilweise | fakten.json, OFFEN, B-005/006/013/015 |
| A-11 | Pflegbarkeit ohne HTML, Formulare | teilweise | HRT-PFLEGE veraltet, Kontaktziel leer, kein navigation.json; B-003/007/013/025 |
| A-12 | Rechts-/Freigabeprüfung | fehlt | B-001/002/011/016/029; Fachperson |
| A-13 | 2027 Messlatte: responsive, performant, sicher, barrierefrei | nicht prüfbar | Quellbefunde B-009/010/019/023/024; echte Messmatrix offen |
