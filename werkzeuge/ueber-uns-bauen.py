#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Baut /ueber-uns/ (Masterprompt Runde 15, P1.7 und P7).

Alle Texte stammen aus der bisherigen Startseite, wo sie doppelt
standen: einmal als Qualifikationsliste, einmal als Portraetabschnitt.
Hier steht das Team genau einmal.

Aufruf:  python3 werkzeuge/ueber-uns-bauen.py
"""
import html
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from PIL import Image

from geruest import DOMAIN, breadcrumb, kontakt, seite

PFAD = '/ueber-uns/'


def bild(pfad, alt, sizes):
    with Image.open('public' + pfad) as im:
        w, h = im.size
    stamm, endung = os.path.splitext(pfad)
    quellen = [f'{stamm}-{b}{endung} {b}w' for b in (480, 800, 1200)
               if os.path.exists('public' + f'{stamm}-{b}{endung}')]
    quellen.append(f'{pfad} {w}w')
    return (f'<img src="{pfad}" alt="{html.escape(alt, quote=True)}" width="{w}" height="{h}" '
            f'loading="lazy" decoding="async" srcset="{", ".join(quellen)}" sizes="{sizes}">')


def e(t):
    """Text ins HTML, & und < schuetzen - die Daten enthalten rohe Zeichen."""
    return html.escape(t, quote=False)


def person(p):
    bildteil = ''
    if p['bild']:
        bildteil = f'      <figure class="person-foto">{bild(p["bild"], p["alt"], "(max-width: 760px) 100vw, 260px")}</figure>\n'
    absaetze = '\n'.join(f'        <p>{e(t)}</p>' for t in p['text'])
    quali = '\n'.join(f'          <li>{e(q)}</li>' for q in p['qualifikationen'])
    lang = len(p['qualifikationen']) > 6
    liste = (f'        <details class="person-quali">\n'
             f'          <summary>Qualifikationen ({len(p["qualifikationen"])})</summary>\n'
             f'          <ul class="spaltenliste">\n{quali}\n          </ul>\n'
             f'        </details>') if lang else (
             f'        <ul class="spaltenliste">\n{quali}\n        </ul>')
    return f'''    <article class="person-akte">
{bildteil}      <div class="person-akte-text">
        <h3>{e(p["name"])}</h3>
        <p class="person-rolle">{e(p["rolle"])}</p>
{absaetze}
{liste}
      </div>
    </article>'''


def main():
    d = json.load(open('src/src/data/team.json', encoding='utf-8'))
    k = kontakt()

    personen = '\n'.join(person(p) for p in d['personen'])
    netz = '\n'.join(f'          <li>{e(b)}</li>' for b in d['netzwerk']['bereiche'])

    stimmen = '\n'.join(f'''      <figure class="stimme">
        <blockquote>„{e(s["text"])}"</blockquote>
        <figcaption><b>{e(s["wer"])}</b>{e(s["wo"]) if s["wo"] else ""}</figcaption>
      </figure>''' for s in d['stimmen'])

    inhalt = f'''  <header class="seiten-kopf">
    <div class="wrap">
      <nav class="brotkrumen" aria-label="Sie sind hier">
        <a href="/">Start</a> <span aria-hidden="true">›</span> <span aria-current="page">Über uns</span>
      </nav>
      <p class="seiten-kicker">Über uns</p>
      <h1>Die Akademie für Selbstbehauptung</h1>
      <p class="seiten-lead">Wachstum² wurde 2023 aus der Idee und dem Anspruch heraus
        gegründet, Menschen zu stärken und zu befähigen, stetig weiter zu wachsen –
        uns selbst inbegriffen.</p>
    </div>
  </header>

  <section class="ueber-haltung">
    <div class="wrap">
      <div class="split split--7-5 split--oben">
        <div class="prose">
          <p>So haben wir es uns zum Ziel gesetzt, Kinder und Jugendliche, Eltern,
            pädagogische Fachkräfte und Unternehmer*innen in ihrer Resilienz,
            Selbstbehauptung und Handlungskompetenz zu stärken.</p>
          <p>Bei uns verbindet sich das Know-how und die Erfahrung aus über 20 Jahren
            der Gewaltprävention, Kampfkunst, psychosozialer Arbeit und des Elternseins
            mit einer ressourcenorientierten, auf Wachstum basierten Haltung, mit der
            wir den Menschen aus einem umfassenden Blickwinkel heraus betrachten.</p>
          <p>So bieten wir neben der Gewaltprävention Angebote in der systemischen
            Beratung für Familien und Teams (coaching), im Stressmanagement (selfness),
            in Kampfkunst und Selbstverteidigung (defence) sowie Fort- und
            Weiterbildungen für pädagogische Fachkräfte (next level) an.</p>
          <p>Wir sind in vielen Kitas, Schulen und anderen Einrichtungen der Jugendhilfe
            sowie der Eingliederungshilfe im Kreis Rendsburg-Eckernförde und Umgebung als
            Dozent*innen, Trainer*innen und Berater*innen vertreten und bieten unsere
            Präsenzangebote in ganz Schleswig-Holstein und auch über die Landesgrenze
            hinaus an.</p>
        </div>
        <dl class="fakten ueber-fakten">
          <div><dt>2023</dt><dd>gegründet in {e(k["ort"])}</dd></div>
          <div><dt>seit 2001</dt><dd>Nils Hadenfeld als Trainer tätig</dd></div>
          <div><dt>über 20 Jahre</dt><dd>Gewaltprävention, Kampfkunst, psychosoziale Arbeit</dd></div>
          <div><dt>5 Bereiche</dt><dd>Gewaltprävention, coaching, selfness, defence, next level</dd></div>
        </dl>
      </div>
    </div>
  </section>

  <section class="ueber-team" id="team">
    <div class="wrap">
      <div class="kopf">
        <span class="kicker">Das sind wir</span>
        <h2>Team und Fachbereiche</h2>
      </div>
{personen}
      <div class="ueber-netzwerk">
        <h3>{e(d["netzwerk"]["einleitung"])}</h3>
        <ul class="spaltenliste spaltenliste--3">
{netz}
        </ul>
      </div>
    </div>
  </section>

  <section class="ueber-stimmen mit-ringen auf-dunkel" id="stimmen">
    <div class="wrap">
      <div class="kopf">
        <span class="kicker">Rückmeldungen</span>
        <h2>Was Einrichtungen sagen</h2>
      </div>
      <div class="ueber-stimmen-reihe">
{stimmen}
      </div>
      <p class="ueber-geschult">Bereits geschult: {e(d["geschult"])}</p>
    </div>
  </section>

  <section class="ueber-schluss">
    <div class="wrap">
      <div class="split split--7-5">
        <div>
          <div class="kopf">
            <span class="kicker">Kontakt</span>
            <h2>Sprechen Sie uns an</h2>
            <p>Für ein Angebot, eine Fortbildung oder ein Probetraining – melden Sie
              sich einfach.</p>
          </div>
          <p class="ueber-schluss-knoepfe">
            <a class="btn btn-primary" href="/kontakt/">Zum Kontakt</a>
            <span class="ueber-tel">oder anrufen: <a href="tel:{k["telefon_link"]}" data-kopieren="nein">{k["telefon_anzeige"].replace(" ", "&nbsp;")}</a></span>
          </p>
        </div>
      </div>
    </div>
  </section>
'''

    org = {
        "@context": "https://schema.org", "@type": "AboutPage",
        "name": "Über uns – Wachstum²",
        "url": DOMAIN + PFAD,
        "mainEntity": {
            "@type": "Organization",
            "@id": DOMAIN + "/#organisation",
            "name": k['firma'],
            "url": DOMAIN + "/",
            "email": k['mail'],
            "telephone": k['telefon_link'],
            "foundingDate": "2023",
            "address": {
                "@type": "PostalAddress",
                "streetAddress": k['strasse'],
                "postalCode": k['plz'],
                "addressLocality": k['ort'],
                "addressCountry": k['land'],
            },
            "founder": {"@type": "Person", "name": k['inhaber']},
            "member": [
                {"@type": "Person", "name": p['name'], "jobTitle": p['rolle']}
                for p in d['personen']
            ],
        },
    }

    ziel = seite(
        PFAD,
        'Über uns · Team und Haltung · Wachstum² Büdelsdorf',
        'Wachstum² wurde 2023 gegründet. Team, Haltung und Fachbereiche der Akademie '
        'für Selbstbehauptung in Büdelsdorf bei Rendsburg.',
        inhalt,
        css=('bausteine.css', 'ueber-uns.css'),
        jsonld=(org, breadcrumb(PFAD, 'Über uns')),
    )
    print('gebaut:', ziel)


if __name__ == '__main__':
    main()
