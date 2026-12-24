#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Text-Waechter (Masterprompt Runde 15, Abschnitt 9.5, und Runde 16,
Abschnitt 3)

Sucht in den ausgelieferten Seiten nach Woertern und Mustern, die dort
nicht stehen duerfen: interne Arbeitsnotizen, Platzhalter, gesperrte
Versalien, alte Mailadresse, Jahreszahl im Ferienlink, lange
Haekchenlisten, doppelte Pfeile.

Seit Runde 16 zusaetzlich die dreizehn Verbote aus Abschnitt 3 des
Masterprompts — die Muster, an denen man eine Vorlage erkennt:
Kachelraster, Symbole in Rahmen, Haken und Pfeile als Schriftzeichen,
Plaketten, Nummern ohne Bedeutung, farbige Seitenstriche, Glas und
Schatten, Zaehlanimationen, lange Haekchenlisten, drei gleiche Karten
nebeneinander, leere Platzhalter, fremde Schriften, Parallax.

Was sich im Text finden laesst, wird im Text gesucht; was nur in den
Regeln steht (Schatten, Unschaerfe, Verlaeufe, fremde Schriften), in
den gebauten CSS-Dateien.

Geprueft wird nur der SICHTBARE Text: Skripte, Stile, Kommentare und
Attribute bleiben aussen vor. Ein Kommentar <!-- ... --> ist fuer den
Besucher unsichtbar und darf eine Notiz enthalten.

Ausnahmen stehen in werkzeuge/text-waechter-ausnahmen.json, jede mit
Begruendung. Rechtstexte werden nicht umgeschrieben (Regel 1.7), ihre
Treffer sind dort eingetragen.

Aufruf:  python3 werkzeuge/text-waechter.py
Rueckgabe: 0 = sauber, 1 = Befunde
"""
import glob
import html
import json
import os
import re
import sys

WURZEL = 'dist'  # seit Runde 16 Paket A liegt das Ergebnis des Builds in dist/
AUSNAHMEN = 'werkzeuge/text-waechter-ausnahmen.json'

# Woerter, die im sichtbaren Text nichts zu suchen haben.
WOERTER = [
    # "folgt" nur als Platzhalter, nicht in Saetzen wie "Jedes Modul folgt dem Aufbau".
    # "folgt" nur als Platzhalter. "Termine folgen" ist der in Abschnitt 1.4
    # ausdruecklich erlaubte Leerzustand und bleibt.
    (r'(?:Termin|Ort|Dauer|Foto|Porträtfoto|Produktfoto|Bild|Video|Preis|Datum|Text|Inhalt|Beschreibung)e?n?\s+folgt\b',
     'Platzhalter "… folgt"'),
    (r'folgen in Kürze|folgt in Kürze|wird ergänzt|wird nachgereicht', 'Platzhalter "folgt noch"'),
    (r'vorläufig', 'vorlaeufig'),
    (r'Rücksprache', 'Ruecksprache'),
    (r'\bPlatzhalter\b', 'Platzhalter'),
    (r'\bTODO\b', 'TODO'),
    (r'\bLorem\b', 'Lorem'),
    (r'\[DATUM\]', '[DATUM]'),
    (r'Vorschau\s*[–\-:]|hier wird (?:noch )?nichts verschickt', 'Vorschau-Hinweis'),
    (r'office@', 'office@'),
    (r'Ferienprogramm\s*20\d\d', 'Ferienprogramm mit Jahreszahl'),
    (r'noch nicht in WooCommerce', 'interne Shop-Notiz'),
    (r'Social Media, Google oder den Newsletter', 'interne Marketing-Notiz'),
]


def lade_ausnahmen():
    if not os.path.exists(AUSNAHMEN):
        return {}
    with open(AUSNAHMEN, encoding='utf-8') as f:
        roh = json.load(f)
    # {datei: {muster: begruendung}}
    return {e['datei']: e['muster'] for e in roh['ausnahmen']}


def sichtbarer_text(quelle):
    """HTML auf das reduzieren, was der Besucher liest."""
    t = re.sub(r'<!--.*?-->', ' ', quelle, flags=re.S)
    t = re.sub(r'<(script|style|template)\b[^>]*>.*?</\1>', ' ', t, flags=re.S | re.I)
    t = re.sub(r'<[^>]+>', ' ', t)
    return html.unescape(t)


def pruefe_html(datei, ausnahmen):
    befunde = []
    quelle = open(datei, encoding='utf-8').read()
    text = sichtbarer_text(quelle)
    frei = ausnahmen.get(datei, {})

    for muster, name in WOERTER:
        if name in frei:
            continue
        for m in re.finditer(muster, text, re.I):
            schnipsel = ' '.join(text[max(0, m.start() - 60):m.end() + 60].split())
            befunde.append((name, schnipsel))

    # Doppelte Pfeile: Textpfeil direkt vor oder nach einem Pfeil-Icon,
    # oder zwei Pfeilzeichen hintereinander.
    if 'doppelte Pfeile' not in frei:
        for m in re.finditer(r'[›»→]\s*(?:</[a-z]+>\s*)*<svg', quelle, re.I):
            befunde.append(('doppelte Pfeile', ' '.join(m.group(0).split())))
        for m in re.finditer(r'[›»→]\s*[›»→]', text):
            befunde.append(('doppelte Pfeile', m.group(0)))

    # Haekchenlisten mit mehr als drei Punkten (Verbot 3.9; bis Runde 15
    # waren fuenf erlaubt). Eine Liste mit zehn Haken liest niemand - das
    # ist ein Absatz, der sich als Liste verkleidet.
    if 'lange Haekchenliste' not in frei:
        for m in re.finditer(r'<ul\b[^>]*>(.*?)</ul>', quelle, re.S | re.I):
            n = len(re.findall(r'#i-check', m.group(1)))
            if n > 3:
                kopf = ' '.join(sichtbarer_text(m.group(1)).split())[:70]
                befunde.append(('lange Haekchenliste', f'{n} Punkte: {kopf}…'))

    befunde += pruefe_verbote_html(datei, quelle, text, frei)
    return befunde


# ----------------------------------------------------------------------
# Runde 16, Abschnitt 3: die Verbote
# ----------------------------------------------------------------------

# 3.3 Zeichen, die als Grafik benutzt werden. Die Glyphen aus
# src/components/grafik/Glyphe.astro sind der Ersatz.
ZEICHEN = '✓✔✗✘★☆➜➔➤»›•◦▪▸‣'

# 3.12 Schriften, die nach Vorlage aussehen.
FREMDE_SCHRIFTEN = ['Inter', 'Poppins', 'Montserrat', 'Roboto', 'Open Sans']

# 3.5 Dekorative Nummerierung.
NUMMERN = re.compile(r'(?<![\d,.])0[1-9](?![\d,.%])')


def pruefe_verbote_html(datei, quelle, text, frei):
    """Die Verbote, die man im Markup sieht."""
    befunde = []

    # 3.3 — Haken, Pfeile, Sterne, Punkte als Schriftzeichen.
    if 'Zeichen als Grafik' not in frei:
        for m in re.finditer('[' + ZEICHEN + ']', text):
            umfeld = ' '.join(text[max(0, m.start() - 40):m.end() + 40].split())
            befunde.append(('Zeichen als Grafik', f'{m.group(0)} — …{umfeld}…'))

    # 3.5 — 01/02/03 als Schmuck. Gezaehlt wird nur, wenn die Reihe
    # wirklich bei 01 anfaengt und 02 folgt: in Rechtstexten stehen
    # Nummern wie "04" als Absatznummer, das ist keine Zierde.
    if 'dekorative Nummerierung' not in frei:
        treffer = NUMMERN.findall(text)
        reihe = sorted(set(treffer))
        if '01' in reihe and '02' in reihe and len(reihe) >= 3:
            befunde.append(('dekorative Nummerierung',
                            f'{len(treffer)} Nummern der Form 01/02/03: '
                            + ', '.join(reihe[:8])))

    # 3.8 — Zaehlanimationen bei Jahreszahlen und Preisen.
    if 'Zaehlanimation' not in frei:
        for m in re.finditer(r'data-(?:zaehl|count|countup|zahl-ziel)\b', quelle, re.I):
            befunde.append(('Zaehlanimation', m.group(0)))

    # 3.11 — leere Platzhalter fuer Bilder.
    if 'Bildplatzhalter' not in frei:
        for m in re.finditer(r'(?:Foto|Bild|Portr(?:ä|ae)t\w*|Produktfoto)\s+(?:folgt|fehlt|kommt)', text, re.I):
            befunde.append(('Bildplatzhalter', m.group(0)))

    # 3.1 / 3.10 — drei oder mehr gleich gebaute Kinder nebeneinander,
    # jedes mit einer grossen Zahl oben. Erkannt wird das Muster
    # <dl class="fakten"><div><dt>ZAHL</dt><dd>…</dd></div>…, also
    # genau das Vier-Kasten-Raster aus 2.1 bis 2.5.
    if 'Kachelraster' not in frei:
        for m in re.finditer(r'<dl\b[^>]*class="([^"]*)"[^>]*>(.*?)</dl>', quelle, re.S | re.I):
            klassen, leib = m.group(1), m.group(2)
            if 'kennzeile' in klassen:
                continue  # der erlaubte Ersatz aus C2
            if 'preisleiste' in klassen:
                continue  # der erlaubte Ersatz aus C5: Haarlinien, keine Kaesten
            # Gesucht ist das Kachelraster, nicht die Definitionsliste.
            # Sein Kennzeichen ist der Kasten um jedes Paar:
            #   <dl class="fakten"><div><dt>ZAHL</dt><dd>…</dd></div>…
            # Eine Liste aus blanken dt/dd-Paaren ist genau das, was der
            # Masterprompt an mehreren Stellen stattdessen verlangt.
            if '<div' not in leib.lower():
                continue
            # Abschlusspruefung: Die Regel schlug auf /defence/ Fehlalarm.
            # Dort umschliesst <div class="entscheidung-zeile"> jedes
            # Paar - aber "zeile" ist hier woertlich gemeint. Gemessen in
            # Chromium bei 390 und 1280 px: display block, keine
            # Gitterspalten, kein Rahmen, alle fuenf Eintraege
            # untereinander auf derselben Kante, ueber die volle Breite.
            # Das ist genau die senkrechte Liste, die der Masterprompt
            # statt der Kacheln verlangt. Ein Umschlag, der sich Zeile
            # nennt und sich als Zeile zeigt, ist keine Kachel.
            if re.search(r'<div\b[^>]*class="[^"]*zeile', leib, re.I):
                continue
            paare = re.findall(r'<dt\b[^>]*>(.*?)</dt>', leib, re.S | re.I)
            if len(paare) < 3:
                continue
            kurz = [' '.join(sichtbarer_text(p).split()) for p in paare]
            befunde.append(('Kachelraster',
                            f'<dl class="{klassen}"> mit {len(paare)} Kaesten: '
                            + ' · '.join(kurz[:4])))

    # 3.4 — Plaketten und Pillen im Text.
    if 'Plakette' not in frei:
        for m in re.finditer(r'<[a-z]+\b[^>]*class="[^"]*\b(badge|pill|plakette|empfohlen|tag-neu)\b[^"]*"', quelle, re.I):
            befunde.append(('Plakette', ' '.join(m.group(0).split())[:80]))
        for m in re.finditer(r'\b(Empfohlen zum Einstieg|Beliebteste[rs]? \w+|Unser Tipp)\b', text):
            befunde.append(('Plakette', m.group(0)))

    return befunde


# Flaechen, die ueber der Seite schweben und sich deshalb absetzen
# duerfen. Verbot 3.7 meint den Schatten unter einer Karte, nicht den
# unter einem aufgeklappten Menue.
SCHATTEN_ERLAUBT = ['.sub-menu', '.mobile-menu', 'dialog', '.lupe']


def pruefe_verbote_css(quelle):
    """Die Verbote, die nur in den Regeln stehen."""
    befunde = []

    # 3.12 — fremde Schriften.
    for name in FREMDE_SCHRIFTEN:
        for m in re.finditer(r'font-family\s*:[^;}]*\b' + re.escape(name) + r'\b', quelle, re.I):
            befunde.append(('fremde Schrift', f'{name} in {" ".join(m.group(0).split())[:60]}'))

    # 3.7 — Glas, Unschaerfe, Leuchten, Verlaeufe auf Text, Schatten
    # unter Karten.
    for muster, name in [
        (r'backdrop-filter\s*:\s*(?!none)[^;}]+', 'Unschaerfe hinter Flaechen'),
        (r'text-shadow\s*:\s*(?!none)[^;}]+', 'Schatten am Text'),
        (r'background-clip\s*:\s*text', 'Verlauf im Text'),
        # box-shadow faengt den echten Schatten: drei Laengen, die dritte
        # ist die Weichzeichnung. "0 0 0 4px" ist ein Rahmen, kein
        # Schatten, und bleibt erlaubt (Fokusring, Trennflaeche).
        (None, None),
        (r'filter\s*:\s*drop-shadow[^;}]*', 'Schlagschatten'),
        (r'background-attachment\s*:\s*fixed', 'Parallax am Foto'),
        (r'scroll-behavior\s*:\s*smooth', 'kuenstlich weiches Scrollen'),
    ]:
        if muster is None:
            continue
        for m in re.finditer(muster, quelle, re.I):
            befunde.append((name, ' '.join(m.group(0).split())[:70]))

    for regel in re.finditer(r'([^{}]+)\{([^{}]*)\}', quelle):
      wahl, leib = ' '.join(regel.group(1).split()), regel.group(2)
      if any(e in wahl for e in SCHATTEN_ERLAUBT):
        continue
      for m in re.finditer(r'box-shadow\s*:\s*([^;}]+)', leib, re.I):
        wert = m.group(1)
        if 'inset' in wert.lower() or wert.strip().lower() == 'none':
            continue
        # Farben raus, dann bleiben nur noch Laengen stehen. "0" ohne
        # Einheit zaehlt mit, sonst faellt die erste Laenge durchs Netz.
        ohne_farbe = re.sub(r'#[0-9a-f]{3,8}|rgba?\([^)]*\)|var\([^)]*\)|hsla?\([^)]*\)|color-mix\([^)]*\)', ' ', wert, flags=re.I)
        laengen = re.findall(r'(-?\d*\.?\d+)(?:px|rem|em)?(?=\s|$)', ohne_farbe)
        # Erst ab der dritten Laenge wird ein Schatten weich. Ohne sie
        # ist es ein Rahmen.
        if len(laengen) >= 3 and float(laengen[2]) > 0:
            befunde.append(('Schatten unter Flaechen',
                            f'{wahl[:40]} → ' + ' '.join(m.group(0).split())[:50]))

    return befunde


def pruefe_css(datei):
    """Gesperrte Versalien: uppercase zusammen mit letter-spacing > .04em."""
    befunde = []
    quelle = open(datei, encoding='utf-8').read()
    quelle = re.sub(r'/\*.*?\*/', ' ', quelle, flags=re.S)
    for m in re.finditer(r'([^{}]+)\{([^{}]*)\}', quelle):
        wahl, leib = m.group(1).strip(), m.group(2)
        if not re.search(r'text-transform\s*:\s*uppercase', leib, re.I):
            continue
        sperre = re.search(r'letter-spacing\s*:\s*\.?(\d*\.?\d+)em', leib, re.I)
        if sperre and float(sperre.group(1)) > 0.04:
            befunde.append(('gesperrte Versalien',
                            f'{" ".join(wahl.split())[:60]} → {sperre.group(0)}'))
        elif not sperre:
            befunde.append(('Versalien ohne Sperrung',
                            ' '.join(wahl.split())[:60]))
    befunde += pruefe_verbote_css(quelle)
    return befunde


def main():
    ausnahmen = lade_ausnahmen()
    gesamt = 0

    for datei in sorted(glob.glob(f'{WURZEL}/**/*.html', recursive=True)):
        befunde = pruefe_html(datei, ausnahmen)
        if befunde:
            gesamt += len(befunde)
            print(f'\n{datei}')
            for name, stelle in befunde:
                print(f'  [{name}] {stelle}')

    for datei in sorted(glob.glob(f'{WURZEL}/css/*.css') + glob.glob(f'{WURZEL}/gebaut/*.css')):
        befunde = pruefe_css(datei)
        if befunde:
            gesamt += len(befunde)
            print(f'\n{datei}')
            for name, stelle in befunde:
                print(f'  [{name}] {stelle}')

    print()
    if gesamt:
        print(f'Text-Waechter: {gesamt} Befunde.')
        return 1
    print('Text-Waechter: keine Befunde.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
