# Masterprompt Fixrunde – Wachstum²

Du arbeitest in `calledconnor/wachstum-h2-vorschau`, Ausgangspunkt `cac48d212e1acaa0ee0b3b0a26035f82846e8894`; zuerst `docs/STAND.md`, `OFFEN.md`, `CHANGELOG.md`, `pruefung/audit/` dieses Auditbranches lesen. Der Audit ist statisch und teilweise, nicht abgeschlossen. Übernimm die Auditdateien per gezieltem Checkout/Cherry-pick des reinen Audit-Commits in deine lokale Arbeitskopie oder lies sie direkt vom Auditbranch. Keine zweite PR. PR #1 und Cloudflare-Production-Branch `claude/relaxed-euler-00lcsx` beachten: Push dorthin kann Vorschau deployen. Keine Live-Domain/DNS/Shop-Backend-Änderung, keine Zugangsdaten, keine Geheimnisse. Tag `vor-fix-audit-2026-12-17` auf tatsächlich aktuellem Startcommit, Abweichungen zur Audit-SHA dokumentieren; geschütztes Startbild unverändert. Runde-16-Verbote gelten. Keine neue Abhängigkeit außer notwendiger Dev-Tools. `brain` nicht verändern.

## F0 – audit nachholen (vor Änderungen)
Prüfe das reale Deployment (Commit/Cloudflare Headers), `npm ci`, `npm run build`, `astro check`, TypeScript und HTML-Validator; keine Tests als bestanden behaupten, wenn nicht ausgeführt. Nutze die bestehenden Werkzeuge und den Audit-Crawler, erweitere sie. 30 Seiten × 10 Viewports (360×740,375×667,390×844,430×932,768×1024,1024×768,1280×800,1440×900,1920×1080,844×390) × Chromium/WebKit/Firefox. Screenshots je Bildschirmhöhe, DOM-Messungen, Menü/Details/Filter/Anker, 200% Zoom. axe bei 390/1280 inkl. geöffnetem Menü/Dialog; Tastatur, Fokus, No-JS, reduced motion, Netzwerk, Cookies, Formulare nur abgefangen, Lighthouse je 3 Runs mobil/desktop, Median, LCP/CLS/TBT/Bytes, Coverage. Live/Shop nur lesend max 1/s, kein Warenkorb/Checkout-POST. Vollständiges Inventar + alte URL Matrix und fünf echte unabhängige Rollenprüfer, soweit verfügbar; keine erfundenen Zeiten/Belege. `AUDIT-BERICHT.md` ergänzen, IDs fortsetzen. Alle untenstehenden Befunde gegen aktuellen Stand nachprüfen; wenn bereits erledigt, Beleg statt Änderung.

## F1 Kritische Rechts- und Anfragewege
**Befunde:** B-001–004, B-008, B-011, B-019

**Umsetzung:** Widerruf: bestätigtes Shop-Ziel bzw. rechtlich freigegebener Handler; Datenschutz/Versand/Rechtstexte nicht ohne Fachfreigabe erfinden. `public/js/formular.js`, `src/pages/{kontakt,raeume,ferienprogramm}/index.astro`, `src/data/kontakt.json`, `Grundlayout` und `public/_headers`: echter freigegebener Endpoint, stabile Themen-Slugs und neutrale Defaultoption; Anfragen bleiben bei Fehler sichtbar, nur bestätigter Versand meldet Erfolg. Mailadresse Gutschein auf bestätigten zentralen Wert.

**Abnahme:** Jeder Themenlink wählt exakt erwartete Option; leer/falsche Mail/Honeypot/Netzfehler/Erfolg abgefangen getestet; kein Mailclient erforderlich für primären Weg; kein statischer Widerrufs-POST; keine Musterhinweise.

## F2 Fakten und Angebote
**Befunde:** B-005/006/014/015/016/022/026

**Umsetzung:** `src/data/{fakten,ferien,raeume,shop,kontakt}.json`, referenz/Nils-Preisliste und `FRAGEN-AN-NILS.md`: kläre Preise, Steuer, Versand, Altersgrenzen, Kalender, Namen, Raumdetails und Freigaben. Kein unbestätigter Kauf/Buchung; 2026 Archiv und tatsächliche 2027 Termine. Fotos nur bestätigt, B2B Sie, Privat Du, Kontakt neutral.

**Abnahme:** Jeder sichtbare Preis/Datum in bestätigter Datenquelle oder klar 'auf Anfrage'; gleiche Werte in JSON-LD/HTML; keine unbestätigten Termine oder Freigaben.

## F3 Datenpflege
**Befunde:** B-007/013/025

**Umsetzung:** HRT importiert `src/data/hrt-termine.json`; Event-Daten, Liste und Anfragen daraus. Shoppreise, Kontakt, Navigation und Teaser zentral; alte public-Generatoren aus aktiver Pflege entfernen; docs aktualisieren.

**Abnahme:** Temporärer Testtermin erzeugt sichtbare Liste und gültiges Event-JSON-LD, Entfernen stellt Leerzustand wieder her; Testpreise propagieren an jede Ausgabe; keine doppelten divergierenden Werte.

## F4 Mobil und Wege
**Befunde:** B-009/010/018/020/027/030

**Umsetzung:** `Grundlayout`, `public/js/script.js`, `src/styles/komponenten.css`, `src/styles/seiten/{shop,hrt,raeume}.css`: Fokusfalle, Escape, Hintergrund inert, No-JS-Navigation, 44px Buttons, Zielgruppenstruktur, mobile lesbare Vergleichstabellen, Raumweg. SEITEN-UX.md pro Seite umsetzen soweit bestätigt; Hero unangetastet.

**Abnahme:** 0 horizontaler Seitenoverflow, 0 ungewollte Überlappungen, Text ohne Abschneiden in 30×10×3 Matrix; Tastaturfokus bleibt im Menü; sieben Wege max 3 Klicks bis zur Anfrage/Produktseite.

## F5 Bewegung, Accessibility und Design
**Befunde:** B-017/028/030 plus F0-Befunde

**Umsetzung:** Aktive CSS-Animationen und DOM-Nutzung ermitteln; `bewegung.ts`, `haus.ts`, grafik-Komponenten, HRT/Home CSS. Hero geschützt; keine unnötigen Dauerschleifen, literal Pfeil durch erlaubte Glyphe, keine KI-Standardkarten. Bewegungslose Alternativen, Tastatur/ARIA, kontrastreiche Textfarben.

**Abnahme:** axe 0 Verstöße; 4.5:1 normaler Text/3:1 große Schrift und Bedienelemente; No-JS und reduce vollständig sichtbar; Anker nach 100ms sichtbar; keine eingefrorenen Timelines; 60 FPS Ziel, niemals unter 30 im definierten Test, Messdaten sichern.

## F6 SEO und Migration
**Befunde:** B-012/021/029

**Umsetzung:** `public/_redirects`, `astro.config.mjs`, `src/data/sitemap-rang.js`, Metadaten/Layout; vollständige alte URL-Liste aus Sitemap/Search Console, Canonical und passende 301, kodierte Slugs, zwei AGB/Shopseiten nach Freigabe behandeln. Keine SEO-Garantie behaupten.

**Abnahme:** Jede alte wichtige URL direkt 200 oder eine passende 301→200; keine Ketten/Loops/soft404; Sitemap enthält nur indexierbare kanonische 200-Seiten; einzigartige Titel/Descriptions; korrekte OG, Breadcrumbs und Schema; Preview noindex, Live nicht.

## F7 Security, Leistung und Betrieb
**Befunde:** B-023/024/025 plus F0

**Umsetzung:** CSP und tatsächlichen Endpunkt abstimmen, keine unsafe-inline scripts; Netz-/Speichertrace, npm audit prod/dev, keine Geheimnisse, gehashte oder kurz gecachte Assets. Prüfe HSTS/Subdomains, 404, Header. Performancebudgets und Bildformate, LCP-Preload, lazy-load, Scene-Fallback, keine ungeprüfte CSS-Löschung.

**Abnahme:** Median Lighthouse mobile ≥90, a11y/SEO/BP 100 Ziel; LCP <2.5s, CLS <0.1, TBT <200ms; JS ohne 3D <150KB und Gesamt <1MB, 3D <400KB (komprimiert definieren); keine high/critical ungeklärten Abhängigkeiten, keine unerlaubten Requests; reale Header belegt.

## Haltepunkte und Livegang
Nach jedem Paket: Build, zugehörige Regressionstests, Screenshot vorher/nachher, Commit, `docs/STAND.md` aktualisieren; keine Website-Datei ändern, wenn nur Auditphase. Nicht bestätigte Nils-Punkte bleiben vorsichtig formuliert; Rechts-, Widerruf-, Versand- und Formularblocker verhindern Freigabe. `NACHPRUEFUNG.md`: jede B-ID, Status erledigt/offen/bewusst nicht, konkreter Nachweis, Commit. Erst nach F0–F7 und Fachfreigabe Domainwechsel: DNS-Zone sichern, MX/SPF/DKIM/DMARC/Autodiscover erhalten, Shop-SSL prüfen, Cloudflare Node22/dist/Production-Branch bestätigen, Live noindex entfernen falls vorhanden (Preview bleibt noindex), Sitemap Search Console, 301 und E-Mail-Empfang nach autorisierter echter Prüfung, Rückweg definieren. Keine externen Formulare im Audit absenden. Wenn Tests nicht möglich, keine Freigabe. 