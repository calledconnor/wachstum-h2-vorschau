#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Baut den Inhalt der Startseite (Masterprompt Runde 15, P1).

Alle Texte stammen aus der Live-Seite oder aus den Entwuerfen in
referenz/. Nichts ist erfunden. Wo ein Ziel noch fehlt, weil die Seite
erst in einem spaeteren Paket entsteht, steht das als
<!-- R15-ENTSCHEIDUNG: … --> im Ergebnis und in OFFEN.md E.

Kopf, Fuss und <head> der Seite bleiben unangetastet; ersetzt wird nur
der Bereich zwischen <main> und </main>.

Aufruf:  python3 werkzeuge/start-bauen.py
"""
import html
import json
import os
import pathlib
import re

from PIL import Image

ZIEL = 'public/index.html'
SZENE = 'werkzeuge/szene-wachstum.html'
HERO = 'werkzeuge/start-hero.html'


# ------------------------------------------------------------------
# Hilfen
# ------------------------------------------------------------------
def masse(pfad):
    with Image.open('public' + pfad) as im:
        return im.size


def bild(pfad, alt, sizes, lazy=True, klasse=''):
    """<img> mit srcset aus den vorhandenen Groessenvarianten."""
    w, h = masse(pfad)
    stamm, endung = os.path.splitext(pfad)
    quellen = [f'{stamm}-{b}{endung} {b}w' for b in (480, 800, 1200)
               if os.path.exists('public' + f'{stamm}-{b}{endung}')]
    quellen.append(f'{pfad} {w}w')
    laden = 'loading="lazy"' if lazy else 'fetchpriority="high"'
    k = f' class="{klasse}"' if klasse else ''
    return (f'<img{k} src="{pfad}" alt="{html.escape(alt, quote=True)}" '
            f'width="{w}" height="{h}" {laden} decoding="async" '
            f'srcset="{", ".join(quellen)}" sizes="{sizes}">')


def telefon(k):
    """Telefonnummer mit geschuetzten Leerzeichen, damit sie nicht umbricht."""
    return k['telefon_anzeige'].replace(' ', '&nbsp;')


def pfeil():
    return '<svg class="index-pfeil" aria-hidden="true"><use href="#i-arrow"/></svg>'


def index_zeile(ziel, titel, nutzen, rechts=None, rechts_stark=None):
    teile = [f'<a class="index-zeile" href="{ziel}">',
             f'<span class="index-titel">{titel}</span>',
             f'<span class="index-nutzen">{nutzen}</span>']
    if rechts or rechts_stark:
        inhalt = (rechts or '')
        if rechts_stark:
            inhalt += (' ' if inhalt else '') + f'<strong>{rechts_stark}</strong>'
        teile.append(f'<span class="index-rechts">{inhalt}</span>')
    teile.append(pfeil())
    teile.append('</a>')
    return '      <li>' + ''.join(teile) + '</li>'


def ringe(radien, klasse='ringe'):
    """Konzentrische Haarlinien als ruhiges Signet."""
    gr = max(radien) * 2 + 2
    kreise = ''.join(f'<circle cx="{gr/2:g}" cy="{gr/2:g}" r="{r:g}"/>' for r in radien)
    return (f'  <div class="{klasse}" aria-hidden="true">'
            f'<svg viewBox="0 0 {gr:g} {gr:g}">{kreise}</svg></div>')


# ------------------------------------------------------------------
# Inhalte  (Quelle jeweils im Kommentar)
# ------------------------------------------------------------------
# Live-Text: "… Kinder & Jugendliche, Eltern, Paedagogische Fachkraefte und
# Unternehmer*innen in ihrer Resilienz, Selbstbehauptung und
# Handlungskompetenz zu staerken."
HERO_SATZ = ('Wir stärken Kinder, Jugendliche, Eltern, pädagogische Fachkräfte '
             'und Unternehmen in Resilienz, Selbstbehauptung und Handlungskompetenz.')


# Alle vier Zahlen stehen woertlich im Live-Text.
FAKTEN = [
    ('seit 2001', 'Nils Hadenfeld als Trainer tätig'),
    ('über 20 Jahre', 'Erfahrung in Gewaltprävention, Kampfkunst und psychosozialer Arbeit'),
    ('2023', 'gegründet als Akademie für Selbstbehauptung'),
    ('Schleswig-Holstein', 'Präsenzangebote im ganzen Land, auch darüber hinaus'),
]

# Zitat von /nextlevel/, Quelle dort im Bildtext.
STIMME = {
    'text': ('Dank der Kooperation zwischen WH2 und dem IBAF wird das wichtige Thema '
             'der systemischen Gewaltprävention durch die vielfältigen Kompetenzen, '
             'die das Team von WH2 mitbringt, Fachkräften der EGH mit Begeisterung '
             'und Praxisnähe zugänglich gemacht.'),
    'wer': 'Maike Förster &amp; Dr. Lena Steidtmann',
    'wo': 'IBAF (Institut für berufliche Aus- und Fortbildung) – Fachbereich Sonderpädagogik',
}
GESCHULT = 'Ordnungsamt Rendsburg · Jobcenter Flensburg'

# Die vier Marken, Texte gekuerzt aus dem Live-Text.
MARKEN = [
    ('/defence/', 'marke-defence', 'Wh2-defence',
     'Realistischer Selbstschutz: neben den körperlichen Fähigkeiten schulen wir '
     'taktische Möglichkeiten, um eine Gefahrensituation einschätzen zu können. '
     'Ziel ist, die körperliche Auseinandersetzung gar nicht erst entstehen zu lassen. '
     'Als Kampfkunstsystem schulen wir Wing Chun.'),
    ('/selfness/', 'marke-selfness', 'Wh2-selfness',
     'Unterstützung im Alltag und auf dem Weg zur Selbstverantwortung: Körper und '
     'Geist die richtigen Bausteine für die Gesunderhaltung liefern. Für Kinder '
     'kreativer Kindertanz und Kinderyoga, für Erwachsene Yoga-Kurse sowie Kurse '
     'und Events rund um Achtsamkeit und Entspannung.'),
    ('/nextlevel/', 'marke-nextlevel', 'Wh2-next level',
     'Gewaltprävention an Schulen, Kitas und anderen Einrichtungen sowie unser '
     'Fortbildungsangebot für pädagogische Fachkräfte, Behörden und Unternehmen – '
     'Konfliktmanagement, Deeskalation und Stressmanagement.'),
    ('/coaching/', 'marke-coaching', 'Wh2-coaching',
     'Systemische Beratung für Teams in Unternehmen und pädagogischen Einrichtungen '
     'oder für Familien: Probleme aus einem anderen Blickwinkel betrachten und neue '
     'lösungsorientierte Ideen entwickeln.'),
]


# ------------------------------------------------------------------
# Abschnitte
# ------------------------------------------------------------------
def hero():
    """Kopfbereich unveraendert aus werkzeuge/start-hero.html.

    Foto-Ueberblendung beim Zeigen auf einen Listeneintrag, Ken-Burns-
    Fahrt und das Aufziehen von Titel und Unterzeile bleiben so, wie sie
    waren. Hier wird nichts erzeugt, nur eingesetzt — damit der Hero
    nicht versehentlich durch einen Generatorlauf anders wird.
    """
    return pathlib.Path(HERO).read_text(encoding='utf-8').rstrip() + '\n'


def fakten():
    zeilen = '\n'.join(
        f'        <div><dt>{html.escape(zahl)}</dt><dd>{html.escape(text)}</dd></div>'
        for zahl, text in FAKTEN)
    return f'''
  <section class="start-fakten">
    <div class="wrap">
      <dl class="fakten">
{zeilen}
      </dl>
    </div>
  </section>
'''


def fokus():
    d = json.load(open('src/src/data/teaser.json', encoding='utf-8'))
    karten = [k for k in d['karten'] if k.get('sichtbar', True)]
    gross = next((k for k in karten if k['id'] == 'hrt'), None)
    rest = [k for k in karten if k is not gross]
    if not karten:
        return ''

    teile = ['\n  <section class="start-fokus" id="fokus">', '    <div class="wrap">',
             '      <div class="kopf">',
             '        <span class="kicker">Im Fokus</span>',
             '        <h2>Womit die meisten bei uns anfangen</h2>',
             '      </div>']
    if gross:
        teile.append(f'''      <div class="split split--7-5 start-fokus-gross">
        <div>
          <p class="start-fokus-kicker">{html.escape(gross["eyebrow"])}</p>
          <h3>{html.escape(gross["titel"])}</h3>
          <p>{html.escape(gross["text"])}</p>
          <p class="preis preis--klein"><strong>{html.escape(gross["hinweis"])}</strong></p>
          <p><a class="btn btn-outline" href="{gross["ziel"]}">{html.escape(gross["knopf"])}</a></p>
        </div>
        <figure>
          {bild(gross["bild"], gross["alt"], "(max-width: 840px) 100vw, 38vw")}
        </figure>
      </div>''')
    if rest:
        zeilen = '\n'.join(
            index_zeile(k['ziel'], html.escape(k['titel']), html.escape(k['text']),
                        html.escape(k['hinweis']))
            for k in rest)
        teile.append(f'      <ul class="index start-fokus-liste">\n{zeilen}\n      </ul>')
    teile += ['    </div>', '  </section>', '']
    return '\n'.join(teile)


def stimmen():
    return f'''
  <section class="start-stimmen auf-dunkel">
    <div class="wrap">
      <figure class="stimme">
        <blockquote>„{STIMME["text"]}"</blockquote>
        <figcaption><b>{STIMME["wer"]}</b>{STIMME["wo"]}</figcaption>
      </figure>
      <p class="start-geschult">Bereits geschult: {GESCHULT}</p>
    </div>
  </section>
'''


def bereiche():
    karten = []
    for ziel, logo, name, text in MARKEN:
        karten.append(f'''        <article class="start-marke reveal">
          {bild(f"/assets/bilder/{logo}.webp", name, "(max-width: 760px) 70vw, 300px", klasse="start-marke-logo")}
          <p>{text}</p>
          <p class="start-marke-link"><a href="{ziel}">Mehr über {name}
            <svg class="index-pfeil" aria-hidden="true"><use href="#i-arrow"/></svg></a></p>
        </article>''')
    return f'''
  <section class="start-bereiche" id="bereiche">
    <div class="wrap">
      <div class="kopf">
        <span class="kicker">Unsere vier Bereiche</span>
        <h2>Wofür Wachstum² steht</h2>
      </div>
      <div class="start-marken">
{chr(10).join(karten)}
      </div>
    </div>
  </section>
'''


def ueber_uns():
    szene = pathlib.Path(SZENE).read_text(encoding='utf-8').rstrip()
    szene = '\n'.join('        ' + z if z.strip() else z for z in szene.split('\n'))
    return f'''
  <section class="start-ueberuns" id="ueberuns">
    <div class="wrap">
      <div class="split split--7-5 split--oben">
        <div>
          <div class="kopf">
            <span class="kicker">Über uns</span>
            <h2>Die Akademie für Selbstbehauptung</h2>
          </div>
          <div class="prose">
            <p>Wachstum² wurde 2023 aus dem Anspruch heraus gegründet, Menschen zu
              stärken und zu befähigen, stetig weiter zu wachsen – uns selbst
              inbegriffen.</p>
            <p>Bei uns verbindet sich die Erfahrung aus über 20 Jahren
              Gewaltprävention, Kampfkunst, psychosozialer Arbeit und Elternsein mit
              einer ressourcenorientierten Haltung.</p>
            <p>Wir sind in Kitas, Schulen und Einrichtungen der Jugendhilfe und
              Eingliederungshilfe im Kreis Rendsburg-Eckernförde vertreten und
              arbeiten in ganz Schleswig-Holstein.</p>
          </div>
          <p class="start-ueberuns-link">
            <a class="btn btn-outline" href="/ueber-uns/">Mehr über uns und das Team</a>
          </p>
        </div>
        <div class="start-ueberuns-bild reveal bild-auf">
{szene}
        </div>
      </div>
    </div>
  </section>
'''


def schluss(k):
    return f'''
  <section class="start-schluss auf-dunkel">
    <div class="wrap">
      <div class="kopf kopf--breit">
        <span class="kicker">Einfach mal vorbeikommen</span>
        <h2>Das Probetraining ist kostenlos</h2>
        <p>Komm vorbei, schau dir eine Stunde an und entscheide danach. Für Kinder,
          Jugendliche und Erwachsene.</p>
      </div>
      <p class="start-schluss-knoepfe">
        <!-- R15-ENTSCHEIDUNG: Ziel bleibt /kontakt/, bis /probetraining/ in P8 steht. -->
        <a class="btn btn-primary" href="/kontakt/">Probetraining vereinbaren</a>
        <span class="start-schluss-tel">oder anrufen: <a href="tel:{k["telefon_link"]}" data-kopieren="nein">{telefon(k)}</a></span>
      </p>
    </div>
  </section>
'''


def main():
    k = json.load(open('src/src/data/kontakt.json', encoding='utf-8'))
    inhalt = (hero() + fakten() + fokus() + stimmen()
              + bereiche() + ueber_uns() + schluss(k))

    s = open(ZIEL, encoding='utf-8').read()
    s = re.sub(r'<main[^>]*>.*?</main>',
               lambda _: '<main id="inhalt" tabindex="-1">\n' + inhalt + '</main>',
               s, flags=re.S)
    # home.css wird weiter gebraucht, bausteine.css auch
    for datei in ('bausteine.css', 'home.css'):
        tag = f'<link rel="stylesheet" href="/css/{datei}">'
        if tag not in s:
            s = s.replace('<link rel="stylesheet" href="/css/styles.css">',
                          f'<link rel="stylesheet" href="/css/styles.css">\n{tag}')
    assert '[DATUM]' not in s and 'Lorem' not in s
    open(ZIEL, 'w', encoding='utf-8').write(s)
    print('Startseite gebaut:', len(inhalt), 'Zeichen Inhalt')


if __name__ == '__main__':
    main()
