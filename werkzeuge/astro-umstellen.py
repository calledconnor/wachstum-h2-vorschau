#!/usr/bin/env python3
"""Wandelt die bisherigen HTML-Seiten aus public/ in Astro-Seiten um.

Runde 16, Paket A. Der Rumpf (<main> ... </main>) wird unveraendert
uebernommen; Kopfangaben, zusaetzliche Stylesheets, Skripte, Sprite-Symbole
und JSON-LD wandern in das Frontmatter beziehungsweise in Slots.

Aufruf:  python3 werkzeuge/astro-umstellen.py [quellverzeichnis]

Nach dem Umbau liegen die alten HTML-Dateien nicht mehr in public/. Zum
Nachvollziehen laesst sich ein Verzeichnis mit den alten Dateien uebergeben
(zum Beispiel ein Auszug aus dem Tag vor-runde-16).
"""
from __future__ import annotations

import html
import json
import re
import sys
from pathlib import Path

QUELLE = Path(sys.argv[1]) if len(sys.argv) > 1 else Path('public')
ZIEL = Path('src/pages')

# fonts.css steht auf jeder Seite an erster Stelle und bleibt im Grundlayout.
# Alle uebrigen Stylesheets werden in genau der Reihenfolge weitergereicht, in
# der sie bisher im Kopf standen - die Seiten binden bausteine.css und
# bewegung.css naemlich nicht einheitlich ein.
SCHRIFT_CSS = '/css/fonts.css'
SCHRIFT_PRELOAD = '/fonts/manrope-latin-'


def eins(muster: str, text: str) -> str | None:
    """Liest einen Wert aus dem Kopf und macht HTML-Entitaeten rueckgaengig.

    Astro maskiert Werte aus dem Frontmatter selbst. Ohne das Rueckgaengigmachen
    wuerde aus einem "&amp;" in der Quelle ein "&amp;amp;" in der Ausgabe."""
    treffer = re.search(muster, text, re.S)
    return html.unescape(treffer.group(1)) if treffer else None


def route(pfad: Path) -> Path:
    rel = pfad.relative_to(QUELLE)
    if rel.name == '404.html':
        return ZIEL / '404.astro'
    if rel.parent == Path('.'):
        return ZIEL / 'index.astro'
    return ZIEL / rel.parent / 'index.astro'


def js_literal(wert) -> str:
    """JSON ist gueltiges JS; so bleiben Umlaute und Anfuehrungszeichen heil."""
    return json.dumps(wert, ensure_ascii=False)


def seite_bauen(pfad: Path) -> tuple[Path, str]:
    s = pfad.read_text(encoding='utf-8')
    kopf = s[: s.find('</head>')]

    titel = eins(r'<title>(.*?)</title>', kopf)
    beschreibung = eins(r'<meta name="description" content="(.*?)">', kopf)
    canonical = eins(r'<link rel="canonical" href="(.*?)">', kopf)
    robots = eins(r'<meta name="robots" content="(.*?)">', kopf)
    og_bild = eins(r'<meta property="og:image" content="(.*?)">', kopf)
    og_masse = '<meta property="og:image:width"' in kopf
    tw_bild = eins(r'<meta name="twitter:image" content="(.*?)">', kopf)

    preloads = re.findall(r'<link rel="preload"[^>]*>', kopf)
    schrift = [p for p in preloads if SCHRIFT_PRELOAD in p]
    assert len(schrift) == 2, f'{pfad}: unerwartete Schrift-Preloads'
    erste_schrift = kopf.index(schrift[0])
    vorn = [p for p in preloads if SCHRIFT_PRELOAD not in p and kopf.index(p) < erste_schrift]
    hinten = [p for p in preloads if SCHRIFT_PRELOAD not in p and kopf.index(p) > erste_schrift]

    css = [c for c in re.findall(r'<link rel="stylesheet" href="([^"]+)"', kopf) if c != SCHRIFT_CSS]
    skripte = [
        {'src': m.group(1), 'defer': bool(m.group(2).strip())}
        for m in re.finditer(r'<script src="([^"]+)"([^>]*)></script>', s)
    ]

    # Nur das Sprite vor <main> gehoert ins Grundlayout. /hrt/ bringt im
    # Inhalt noch eigene Symbole mit; die bleiben dort, wo sie stehen.
    vor_main = s[: s.find('<main')]
    sprite = re.findall(r'<symbol id="([^"]+)"', vor_main)
    # Manche Seiten tragen ihre Strukturdaten am Ende des Rumpfes statt im Kopf.
    # Beide Stellen bleiben erhalten.
    grenze = s.find('<body')
    ld_kopf = re.findall(r'<script type="application/ld\+json">(.*?)</script>', s[:grenze], re.S)
    ld_fuss = re.findall(r'<script type="application/ld\+json">(.*?)</script>', s[grenze:], re.S)
    ld = ld_kopf + ld_fuss

    anfang = s.find('<main')
    ende = s.find('</main>') + len('</main>')
    assert anfang > 0 and ende > anfang, f'{pfad}: kein <main> gefunden'
    rumpf = s[anfang:ende]
    # Geschuetzte Leerzeichen als Entitaet schreiben. Astros compressHTML
    # behandelt das Zeichen U+00A0 sonst wie normalen Leerraum und faltet es
    # weg - auf /agb/ verschwanden dadurch die Abstaende zwischen den
    # Abschnitten (Seite 619 px kuerzer).
    rumpf = rumpf.replace('\u00a0', '&nbsp;')

    zeilen = ['---', "import Grundlayout from '%s';" % layout_pfad(pfad), '']
    if ld:
        zeilen.append('const strukturdaten = [')
        for block in ld:
            zeilen.append('  %s,' % js_literal(block.strip()))
        zeilen.append('];')
        zeilen.append('')
    zeilen.append('---')

    attrs = [
        '  titel={%s}' % js_literal(titel),
        '  beschreibung={%s}' % js_literal(beschreibung),
    ]
    if canonical:
        attrs.append('  canonical={%s}' % js_literal(canonical))
    if og_bild:
        attrs.append('  ogBild={%s}' % js_literal(og_bild))
    if og_bild and not og_masse:
        attrs.append('  ogBildMasse={false}')
    if tw_bild:
        attrs.append('  twitterBild={%s}' % js_literal(tw_bild))
    if robots:
        attrs.append('  robots={%s}' % js_literal(robots))
    if vorn:
        attrs.append('  preloadVorn={%s}' % js_literal('\n'.join(vorn)))
    if hinten:
        attrs.append('  preloadHinten={%s}' % js_literal('\n'.join(hinten)))
    if css:
        attrs.append('  css={%s}' % js_literal(css))
    if skripte:
        attrs.append('  js={%s}' % js_literal(skripte))
    if sprite:
        attrs.append('  sprite={%s}' % js_literal(sprite))

    zeilen.append('<Grundlayout')
    zeilen.extend(attrs)
    zeilen.append('>')
    for i, _ in enumerate(ld_kopf):
        zeilen.append(
            '  <script slot="kopf" type="application/ld+json" is:inline set:html={strukturdaten[%d]} />' % i
        )
    for i, _ in enumerate(ld_fuss):
        zeilen.append(
            '  <script slot="fuss" type="application/ld+json" is:inline set:html={strukturdaten[%d]} />'
            % (len(ld_kopf) + i)
        )
    zeilen.append('')
    zeilen.append(rumpf)
    zeilen.append('')
    zeilen.append('</Grundlayout>')
    zeilen.append('')
    return route(pfad), '\n'.join(zeilen)


def layout_pfad(pfad: Path) -> str:
    ziel = route(pfad)
    tiefe = len(ziel.relative_to(ZIEL).parts) - 1
    return '../' * (tiefe + 1) + 'layouts/Grundlayout.astro'


def main() -> None:
    seiten = sorted(QUELLE.rglob('*.html'))
    for pfad in seiten:
        ziel, inhalt = seite_bauen(pfad)
        ziel.parent.mkdir(parents=True, exist_ok=True)
        ziel.write_text(inhalt, encoding='utf-8')
        print(f'{pfad} -> {ziel}')
    print(f'{len(seiten)} Seiten umgestellt.')


if __name__ == '__main__':
    main()
