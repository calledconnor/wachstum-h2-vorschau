#!/usr/bin/env python3
"""
Baut aus /public eine Vorschau-Fassung mit RELATIVEN Pfaden.

Warum: /public nutzt wurzelrelative Pfade (/css/styles.css, /defence/).
Das ist richtig fuer Cloudflare Pages unter einer eigenen Domain. Wird die
Seite aber unter einem Unterpfad ausgeliefert (Claude-Artifact, GitHub Pages
unter /repo-name/), zeigen diese Pfade ins Leere - die Seite kommt dann ohne
CSS und ohne Bilder an.

Dieses Skript schreibt deshalb eine Kopie nach /_vorschau, in der
  /css/styles.css   ->  css/styles.css      (Wurzelseite)
                    ->  ../css/styles.css   (Unterseite)
  /defence/         ->  defence/index.html  (kein Verzeichnis-Index noetig)

/public bleibt unveraendert. /_vorschau steht in .gitignore.

Aufruf:  python3 werkzeuge/vorschau-bauen.py
"""
import os, re, shutil, glob, sys

QUELLE, ZIEL = 'public', '_vorschau'

def main():
    if not os.path.isdir(QUELLE):
        sys.exit(f'{QUELLE}/ nicht gefunden - bitte im Projektordner ausfuehren.')
    shutil.rmtree(ZIEL, ignore_errors=True)
    shutil.copytree(QUELLE, ZIEL)
    for weg in ('_headers', '_redirects'):           # nur fuer Cloudflare
        p = os.path.join(ZIEL, weg)
        if os.path.exists(p): os.remove(p)

    seiten = {p[len(ZIEL)+1:] for p in glob.glob(f'{ZIEL}/**/index.html', recursive=True)}

    for f in sorted(glob.glob(f'{ZIEL}/**/*.html', recursive=True)):
        tiefe = os.path.relpath(f, ZIEL).count(os.sep)
        hoch  = '../' * tiefe
        s = o = open(f, encoding='utf-8').read()

        def pfad(m):
            attr, url = m.group(1), m.group(2)
            if url.startswith('//'): return m.group(0)
            p = url.lstrip('/') or 'index.html'
            if p.endswith('/') and (p + 'index.html') in seiten:
                p += 'index.html'
            return f'{attr}="{hoch}{p}"'

        s = re.sub(r'(href|src)="(/(?!/)[^"#?]*)"', pfad, s)

        # srcset: eine Liste aus "Pfad Breite", durch Kommas getrennt.
        # Wird das vergessen, waehlt der Browser einen wurzelrelativen
        # Kandidaten und das Bild bleibt im Unterpfad leer.
        def srcset(m):
            teile = []
            for kand in m.group(1).split(','):
                kand = kand.strip()
                if not kand: continue
                stueck = kand.split()
                url = stueck[0]
                if url.startswith('/') and not url.startswith('//'):
                    url = hoch + url.lstrip('/')
                teile.append(' '.join([url] + stueck[1:]))
            return 'srcset="' + ', '.join(teile) + '"'
        s = re.sub(r'srcset="([^"]+)"', srcset, s)
        s = re.sub(r'(href)="/#([^"]*)"', lambda m: f'{m.group(1)}="{hoch}index.html#{m.group(2)}"', s)

        def mit_anker(m):
            attr, p, rest, trenner = m.group(1), m.group(2).lstrip('/'), m.group(4), m.group(3)
            if (p + 'index.html') in seiten: p += 'index.html'
            return f'{attr}="{hoch}{p}{trenner}{rest}"'
        s = re.sub(r'(href)="(/[^"#?]*/)([#?])([^"]*)"', mit_anker, s)

        if s != o: open(f, 'w', encoding='utf-8').write(s)

    # Schriften und Bilder, die aus dem CSS heraus geladen werden
    for f in glob.glob(f'{ZIEL}/css/*.css'):
        s = o = open(f, encoding='utf-8').read()
        for ordner in ('fonts', 'assets'):
            s = s.replace(f"url('/{ordner}/", f"url('../{ordner}/").replace(f'url("/{ordner}/', f'url("../{ordner}/')
        if s != o: open(f, 'w', encoding='utf-8').write(s)

    # Kontrolle: loest jeder Pfad auf?
    fehlend = []
    for f in sorted(glob.glob(f'{ZIEL}/**/*.html', recursive=True)):
        basis = os.path.dirname(f)
        inhalt = open(f, encoding='utf-8').read()
        adressen = [m.group(1) for m in re.finditer(r'(?:href|src)="([^"]+)"', inhalt)]
        for m in re.finditer(r'srcset="([^"]+)"', inhalt):      # jeder Kandidat einzeln
            adressen += [k.strip().split()[0] for k in m.group(1).split(',') if k.strip()]
        for u in adressen:
            if u.startswith(('http', 'mailto:', 'tel:', 'data:', '#')): continue
            ziel = os.path.normpath(os.path.join(basis, u.split('#')[0].split('?')[0]))
            if not os.path.exists(ziel):
                fehlend.append((os.path.relpath(f, ZIEL), u))

    anzahl = sum(len(fs) for _, _, fs in os.walk(ZIEL))
    print(f'{ZIEL}/ gebaut: {anzahl} Dateien')
    if fehlend:
        print(f'ACHTUNG - {len(fehlend)} Pfade loesen nicht auf:')
        for s_, u in fehlend[:15]: print(f'   {s_}: {u}')
        sys.exit(1)
    print('Alle Pfade loesen auf.')

if __name__ == '__main__':
    main()
