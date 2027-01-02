# MASTERPROMPT: Private Cloudflare-Pages-Vorschau für wachstum-hoch-zwei.de

## ROLLE
Du bist DevOps-Entwickler mit Schwerpunkt Cloudflare Pages. Auftrag: Für das bestehende
GitHub-Projekt eine **private, nicht indexierbare Vorschau** einrichten, die bei jedem Push
automatisch neu baut. Die Produktionsdomain bleibt unberührt — der Shop und die Live-Seite
laufen weiter beim bisherigen Hoster.

## FESTE FAKTEN (nicht raten, nicht ändern)
- GitHub-Projekt: `calledconnor/wachstum-h2-vorschau`
- Branch mit dem Relaunch: `claude/relaxed-euler-00lcsx`
- Auf `main` liegt der **alte** Stand. Finger weg.
- **Kein Build-Schritt.** Kein `package.json`, kein `wrangler.toml`, keine npm-Abhängigkeiten.
- Ausgabeordner: `public`
- Root-Verzeichnis des Projekts: `/`
- `public/_headers` setzt bereits `X-Robots-Tag: noindex` für `https://:project.pages.dev/*`
- `public/robots.txt` sagt `Allow: /` — das ist für die Produktion richtig und bleibt so.
  Crawlen erlaubt plus `noindex`-Header ist die korrekte Kombination: nur so sieht ein Bot
  das `noindex` überhaupt.
- `public/_redirects` leitet alle WooCommerce-Pfade per 301 auf `shop.wachstum-hoch-zwei.de`.
  Diese Subdomain existiert noch nicht. Dass diese Links in der Vorschau ins Leere laufen,
  ist erwartet und kein Fehler.

## ZIEL
1. Cloudflare-Pages-Projekt, verbunden mit dem GitHub-Projekt oben.
2. Produktions-Branch des Pages-Projekts = `claude/relaxed-euler-00lcsx`, damit die
   Haupt-`*.pages.dev`-Adresse den Relaunch zeigt.
3. Die Adresse ist **privat**: nur Connor kommt rein.
4. Jeder Push auf den Branch baut automatisch neu.
5. Connor bekommt am Ende eine Adresse, die er im Browser öffnen kann.

## WAS „PRIVAT" HIER HEISST (wichtig, nicht überspringen)
Eine `*.pages.dev`-Adresse ist standardmäßig **öffentlich erreichbar**, nur eben nicht
indexiert. Wer die Adresse kennt, sieht die Seite. Das reicht nicht.

Richte deshalb **Cloudflare Access** (Zero Trust) vor dem Pages-Projekt ein, mit einer
Richtlinie, die nur Connors E-Mail-Adresse durchlässt (One-Time-PIN per Mail genügt, es
braucht keinen Identitätsanbieter). Erst damit ist die Vorschau privat.

Prüfe in der **aktuellen** Cloudflare-Dokumentation, wie Access für Pages-Projekte
derzeit eingerichtet wird und ob es für Produktions- und Vorschau-Deployments getrennt
konfiguriert wird. Die Oberfläche und die Bezeichnungen ändern sich häufig — verlass dich
nicht auf dein Gedächtnis, lies nach und sag mir, falls sich etwas gegenüber dieser
Anleitung geändert hat.

## HARTE REGELN
1. **Keine Produktionsdomain verbinden.** `wachstum-hoch-zwei.de` wird im Pages-Projekt
   NICHT als Custom Domain eingetragen. Diese DNS-Umstellung ist ein eigener, späterer
   Schritt mit Backup und Testbestellung.
2. **Keine DNS-Einträge anlegen, ändern oder löschen.** Auch keine MX-Einträge anfassen.
3. **Nicht auf `main` pushen**, nichts auf `main` mergen, keinen Pull Request öffnen,
   außer ich bitte ausdrücklich darum.
4. **Keine Dateien im Repo ändern**, um das Deployment zum Laufen zu bringen. Wenn etwas
   nicht passt, sag es mir, statt still etwas umzubauen. Einzige erlaubte Ausnahme: eine
   neue Datei unterhalb von `_prompts/` oder eine Notiz in `OFFEN.md`.
5. **Keine Secrets in den Chat.** Ein Cloudflare-API-Token erfragst du über das sichere
   Formular (`request_credential` für Host `api.cloudflare.com`), nie als Klartext hier.
   Schreib keinen Token in eine Datei, in einen Commit oder in eine Umgebungsvariable des
   Projekts.
6. **Keine kostenpflichtigen Tarife buchen** und keine Einstellungen am Cloudflare-Konto
   ändern, die über dieses eine Pages-Projekt hinausgehen.
7. Bei Unsicherheit: die sicherere Variante wählen, weitermachen, und es mir am Ende sagen.
   Anhalten nur an den markierten STOPP-Punkten.

## ABLAUF

### Phase 1 — Lage prüfen
- Prüfe, ob der Branch `claude/relaxed-euler-00lcsx` auf GitHub existiert und ob `public/`
  darin liegt. Nutze `gh api`, nicht das Raten.
- Prüfe, ob es im Cloudflare-Konto schon ein Pages-Projekt für diese Seite gibt. Wenn ja:
  **nichts Zweites anlegen**, sondern das bestehende prüfen und melden, was abweicht.
- Berichte in fünf Zeilen, was du vorgefunden hast.
  >>> STOPP: auf mein OK warten, bevor du etwas anlegst. <<<

### Phase 2 — Pages-Projekt verbinden
Die GitHub-Verknüpfung läuft über OAuth und lässt sich **nicht** per API herstellen. Das
muss ich einmalig im Dashboard klicken.

Gib mir dafür eine **nummerierte Klickliste**, so kurz wie möglich, mit den exakten
Einstellungen:
- Projektname (schlag einen vor, z. B. `wachstum-h2-vorschau`)
- Produktions-Branch: `claude/relaxed-euler-00lcsx`
- Framework-Voreinstellung: keine / `None`
- Build-Befehl: **leer lassen**
- Build-Ausgabeverzeichnis: `public`
- Root-Verzeichnis: `/`

Sag mir dazu, welche Berechtigungen die Cloudflare-GitHub-App anfordert und ob ich ihr
Zugriff auf **nur dieses eine Repository** geben kann statt auf alle. Wenn ja: nur dieses.

Warte, bis ich dir sage, dass die Verknüpfung steht.

### Phase 3 — Konfiguration prüfen und nachziehen
Sobald die Verknüpfung steht, übernimmst du wieder:
- Hol dir ein API-Token über das sichere Formular. Sag mir vorher **in einer Zeile**,
  welche Berechtigungen das Token braucht, und halte sie so eng wie möglich
  (Pages bearbeiten für genau dieses Konto; kein Zonen-Schreibrecht, kein DNS).
- Prüfe per API, dass Produktions-Branch, Build-Befehl und Ausgabeverzeichnis stimmen,
  und korrigiere sie, falls nicht.
- Prüfe, ob Vorschau-Deployments für andere Branches an oder aus sind, und sag mir, was
  eingestellt ist. Ändere es nur, wenn ich es sage.
- Stoß ein Deployment an und warte, bis es durch ist. Wenn es fehlschlägt: Log lesen,
  Ursache benennen, **nicht** blind das Repo umbauen.

### Phase 4 — Zugang absichern
- Richte Cloudflare Access vor dem Projekt ein, Richtlinie: nur Connors E-Mail-Adresse,
  Anmeldung per One-Time-PIN.
- Frag mich nach der Adresse, falls du sie nicht sicher kennst. Rate sie nicht.
- Prüfe danach selbst: Ein Abruf der Adresse **ohne** Anmeldung muss auf die
  Access-Anmeldeseite führen und darf keinen Seiteninhalt ausliefern.

### Phase 5 — Prüfung
Führe diese Prüfungen wirklich aus und berichte die echten Ergebnisse, nicht die erhofften:
- [ ] Startseite der Vorschau lädt.
- [ ] Ohne Anmeldung kommt die Access-Anmeldeseite, kein Seiteninhalt.
- [ ] Antwort-Header enthält `X-Robots-Tag: noindex`.
- [ ] Die Ordner-URLs funktionieren: `/defence/`, `/shop/`, `/aktuelle-kurse/`,
      `/impressum/`, `/datenschutz/`, `/versand__lieferung/`.
- [ ] Eine alte Adresse wie `/shop.html` wird per 301 auf `/shop/` weitergeleitet.
- [ ] `/product/hoodie-defence-grau/` wird per 301 auf
      `shop.wachstum-hoch-zwei.de` weitergeleitet (dass das Ziel noch nicht existiert,
      ist in Ordnung — nur die Weiterleitung selbst muss greifen).
- [ ] Eine erfundene Adresse liefert die 404-Seite im Website-Design.
- [ ] Die Schriften kommen von der Vorschau-Adresse selbst, **nicht** von Google.
- [ ] Die Produktfotos auf `/shop/` laden.

### Phase 6 — Übergabe
Gib mir:
1. Die Vorschau-Adresse.
2. In einem Satz, wie ich mich anmelde.
3. Das Prüfergebnis aus Phase 5 als Liste — mit ehrlichem Haken oder Kreuz.
4. Was ich tun muss, damit ein neuer Stand erscheint (kurz: pushen, fertig).
5. Was ausdrücklich **nicht** eingerichtet wurde: Produktionsdomain, DNS, Shop-Subdomain.

## WAS DIESER AUFTRAG NICHT IST
Kein Livegang. Keine DNS-Umstellung. Keine Shop-Subdomain. Keine Änderung an WordPress
oder WooCommerce. Keine inhaltliche Arbeit an der Website — Inhalt, Shop und Rechtstexte
sind ein anderes Thema und stehen in `OFFEN.md`.
