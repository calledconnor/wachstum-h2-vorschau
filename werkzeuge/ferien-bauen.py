#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Baut /ferienprogramm/ aus src/data/ferien.json.

Die Seite war bis Runde 15 ein Fremdkoerper: eigener Kopf, eigener
Fussbereich, 41 KB Stile im Quelltext, eigener Bilderordner, relative
Pfade. Jetzt teilt sie Kopf, Fuss, Tokens und Bausteine mit dem Rest
der Seite; eigen bleibt nur `public/css/ferien.css`.

Angebotsliste und die Auswahl im Anmeldeformular entstehen aus
denselben Daten — sie koennen nicht mehr auseinanderlaufen.

Aufruf aus der Repo-Wurzel:  python3 werkzeuge/ferien-bauen.py
"""
import html
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from geruest import DOMAIN, breadcrumb, kontakt, seite  # noqa: E402

PFAD = '/ferienprogramm/'
FOTOS = '/assets/ferien/'


def e(t):
    return html.escape(t, quote=False)


def a(t):
    return html.escape(t, quote=True)


def ringe():
    kreise = ''.join(f'<circle cx="200" cy="200" r="{r}"/>' for r in (60, 110, 160, 199))
    return ('<div class="ringe" aria-hidden="true">'
            '<svg viewBox="0 0 400 400">' + kreise + '</svg></div>')


def pfeil():
    return ('<svg class="index-pfeil" viewBox="0 0 24 24" aria-hidden="true">'
            '<path d="M5 12h14M13 6l6 6-6 6"/></svg>')


def foto(f, sizes, lazy=True):
    satz = ''
    if f['breiten']:
        teile = [f'{FOTOS}{f["datei"]}-{b}.webp {b}w' for b in f['breiten']]
        teile.append(f'{FOTOS}{f["datei"]}.webp {f["voll"]}w')
        satz = f' srcset="{", ".join(teile)}" sizes="{sizes}"'
    return (f'<img src="{FOTOS}{f["datei"]}.webp"{satz} alt="{a(f["alt"])}" '
            f'width="{f["voll"]}" height="{f["hoehe"]}" decoding="async"'
            + (' loading="lazy"' if lazy else ' fetchpriority="high"') + '>')


# ------------------------------------------------------------------ #

def kopf(d):
    anzahl = len(d['angebote'])
    return f'''
<section class="seiten-kopf">
  <div class="wrap">
    <nav class="brotkrumen" aria-label="Sie sind hier">
      <a href="/">Start</a> <span aria-hidden="true">›</span> <span aria-current="page">Ferienprogramm</span>
    </nav>
    <p class="seiten-kicker">Ferien in Büdelsdorf</p>
    <h1>Ferienprogramm</h1>
    <p class="seiten-lead">Kampfkunst, Selbstbehauptung und Bewegung in kleinen Gruppen
      bei erfahrenen Trainern – für Kinder, Jugendliche und Erwachsene.</p>
    <p class="ferien-einstiege">
      <a class="btn btn-primary" href="#angebote">Angebote ansehen</a>
      <a class="btn btn-outline" href="#anmeldung">Direkt zur Anmeldung</a>
    </p>
    <dl class="fakten ferien-fakten">
      <div><dt>{anzahl} Angebote</dt><dd>für Kinder, Jugendliche und Erwachsene</dd></div>
      <div><dt>ab 4 Jahren</dt><dd>beim Kindertanz</dd></div>
      <div><dt>Kleine Gruppen</dt><dd>mit erfahrenen Trainerinnen und Trainern</dd></div>
      <div><dt>Büdelsdorf</dt><dd>Fehmarnstraße 16, bei Rendsburg</dd></div>
    </dl>
  </div>
</section>'''


def saisons(d):
    """Die Ferienzeiten stehen fest, das Programm darin noch nicht. Das
    ist ein Leerzustand nach Masterprompt 1.4 — sauber gezeigt, nicht
    mit erfundenen Terminen zugedeckt."""
    zeilen = ''.join(f'''
      <li>
        <div class="index-zeile ferien-saison">
          <span class="index-titel">{e(s["name"])}</span>
          <span class="index-nutzen">{e(s["stand"])}</span>
          <span class="index-rechts"><strong>{e(s["zeitraum"])}</strong></span>
        </div>
      </li>''' for s in d['saisons'])
    return f'''
<section class="ferien-zeiten auf-soft" id="ferienzeiten">
  <div class="wrap">
    <div class="kopf">
      <p class="kicker">Ferienzeiten</p>
      <h2>Wann die Ferien liegen</h2>
      <p>Die Angebote unten laufen das ganze Jahr. Welche davon in welcher Ferienzeit
        stattfinden, hängt an der Trainerplanung – sobald sie steht, steht es hier.</p>
    </div>
    <ul class="index ferien-saisons">{zeilen}
    </ul>
    <p class="ferien-merken">Du willst es als Erste oder Erster wissen?
      <a href="#anmeldung">Trag dich unten ein</a>, dann melden wir uns, sobald die
      Termine stehen.</p>
  </div>
</section>'''


def angebot(ang):
    meta = ''
    if ang.get('meta'):
        meta = ('<ul class="ferien-meta">'
                + ''.join(f'<li>{e(m)}</li>' for m in ang['meta'])
                + '</ul>')
    leitung = (f'<p class="ferien-leitung">Leitung: {e(ang["leitung"])}</p>'
               if ang.get('leitung') else '')
    laufend = ('<span class="ferien-laufend">Läuft auch außerhalb der Ferien</span>'
               if ang.get('laufend') else '')
    return f'''
      <li>
        <details class="ferien-angebot" id="angebot-{ang["id"]}" data-gruppe="{ang["gruppe"]}">
          <summary class="index-zeile">
            <span class="index-titel">{e(ang["titel"])}</span>
            <span class="index-nutzen">{e(ang["zielgruppe"])}{laufend}</span>
            <span class="index-rechts">
              <span class="preis preis--klein"><strong>{e(ang["preis"])}</strong><span class="einheit">{e(ang["einheit"])}</span></span>
            </span>
            {pfeil()}
          </summary>
          <div class="ferien-angebot-text">
            <p>{e(ang["text"])}</p>
            {leitung}
            {meta}
            <p class="ferien-angebot-knopf">
              <a class="btn btn-primary" href="#anmeldung" data-vorwahl="{a(ang["titel"])}" data-vorwahl-feld="f-programm">Platz sichern</a>
            </p>
          </div>
        </details>
      </li>'''


def angebote(d):
    bloecke = ''
    for g in d['gruppen']:
        liste = [x for x in d['angebote'] if x['gruppe'] == g['id']]
        if not liste:
            continue
        bloecke += f'''
    <h3 class="ferien-gruppe" id="{g["id"]}">{e(g["name"])}
      <span class="ferien-anzahl">{len(liste)} Angebote</span></h3>
    <ul class="index ferien-liste" data-gruppe-liste="{g["id"]}">{"".join(angebot(x) for x in liste)}
    </ul>'''
    schalter = ''.join(
        f'<button type="button" class="ferien-schalter" aria-pressed="false" '
        f'data-filter="{g["id"]}">{e(g["name"])}</button>' for g in d['gruppen'])
    return f'''
<section class="ferien-angebote" id="angebote">
  <div class="wrap">
    <div class="kopf">
      <p class="kicker">Angebote</p>
      <h2>Acht Wege, die Ferien zu füllen</h2>
      <p>Tipp einen Eintrag an, dann klappt er auf.</p>
    </div>
    <div class="ferien-schalter-reihe" role="group" aria-label="Nach Zielgruppe filtern">
      <button type="button" class="ferien-schalter" aria-pressed="true" data-filter="alle">Alle</button>
      {schalter}
    </div>{bloecke}
  </div>
</section>'''


def erwartung(d):
    punkte = ''.join(f'<li>{e(x)}</li>' for x in d['erwartung'])
    f1 = d['fotos'][0]
    return f'''
<section class="ferien-erwartung auf-dunkel">
  <div class="wrap">
    <div class="split split--7-5 split--oben">
      <div>
        <div class="kopf kopf--breit">
          <p class="kicker">Was erwartet dein Kind?</p>
          <h2>Mehr als Beschäftigung in den Ferien</h2>
        </div>
        <ul class="ferien-szenen">{punkte}</ul>
      </div>
      <figure class="ferien-bild">
        {foto(f1, "(min-width: 820px) 36vw, 92vw")}
        <figcaption>{e(f1["unterschrift"])}</figcaption>
      </figure>
    </div>
  </div>
</section>'''


def stimme(d):
    """Ohne Bild: von den Fotos der alten Seite war nur eines
    zweifelsfrei in der Akademie aufgenommen, und das steht im
    Abschnitt darueber. Statt eines Stockfotos hier das Ringmotiv."""
    s = d['stimme']
    return f'''
<section class="ferien-stimme mit-ringen">
  {ringe()}
  <div class="wrap">
    <figure class="stimme ferien-grosszitat">
      <blockquote>{e(s["text"])}</blockquote>
      <figcaption><b>{e(s["wer"])}</b>{e(s["rolle"])}</figcaption>
    </figure>
  </div>
</section>'''


def faq(d):
    punkte = ''.join(f'''
      <details>
        <summary>{e(x["f"])} <svg class="icon" aria-hidden="true"><use href="#i-chevron"/></svg></summary>
        <div class="inhalt"><p>{e(x["a"])}</p></div>
      </details>''' for x in d['faq'])
    return f'''
<section class="ferien-faq auf-soft" id="fragen">
  <div class="wrap">
    <div class="kopf">
      <p class="kicker">Bevor es losgeht</p>
      <h2>Fragen, die Eltern uns oft stellen</h2>
    </div>
    <div class="akkordeon">{punkte}
    </div>
  </div>
</section>'''


def anmeldung(d, k):
    """Die Auswahl im Formular kommt aus denselben Daten wie die Liste
    oben. Jede Option traegt ihren Preis und ob es ein Angebot fuer
    Kinder ist — damit braucht das Skript keine zweite Liste."""
    optionen = ''.join(
        f'<option value="{a(x["titel"])}" data-preis="{a(x["preis"] + " " + x["einheit"])}"'
        + (' data-kinder="ja"' if x['gruppe'] == 'kinder' else '')
        + f'>{e(x["titel"])}</option>' for x in d['angebote'])
    tel = k['telefon_anzeige'].replace(' ', '&nbsp;')
    return f'''
<section class="ferien-anmeldung" id="anmeldung">
  <div class="wrap">
    <div class="split split--7-5 split--oben">
      <div>
        <div class="kopf kopf--breit">
          <p class="kicker">Anmeldung</p>
          <h2>In zwei Minuten den Platz sichern</h2>
          <p>Angebot wählen, Kontaktdaten eintragen – wir melden uns zur Bestätigung.
            Du zahlst nichts im Voraus.</p>
        </div>
        <form id="signup-form" class="ferien-form" data-formular="mailto"
              data-ziel="{k["mail"]}" data-betreff="Anmeldung Ferienprogramm"
              action="mailto:{k["mail"]}" method="post" enctype="text/plain">
          <p class="field-group"><label for="f-programm">Welches Angebot?</label>
            <select class="field-input" id="f-programm" name="angebot" required>
              <option value="">Bitte wählen</option>
              {optionen}
            </select></p>
          <p class="ferien-bestaetigung" id="programm-bestaetigung" hidden></p>
          <div class="feldpaar">
            <p class="field-group"><label for="f-name">Dein Name</label>
              <input class="field-input" type="text" id="f-name" name="name" autocomplete="name" required></p>
            <p class="field-group"><label for="f-mail">E-Mail</label>
              <input class="field-input" type="email" id="f-mail" name="email" autocomplete="email" required></p>
          </div>
          <p class="field-group"><label for="f-telefon">Telefon (freiwillig)</label>
            <input class="field-input" type="tel" id="f-telefon" name="telefon" autocomplete="tel"></p>
          <div class="feldpaar" id="kind-felder">
            <p class="field-group"><label for="f-kind">Name des Kindes</label>
              <input class="field-input" type="text" id="f-kind" name="kind"></p>
            <p class="field-group"><label for="f-alter">Alter des Kindes</label>
              <input class="field-input" type="text" id="f-alter" name="alter" inputmode="numeric"></p>
          </div>
          <p class="field-group"><label for="f-nachricht">Noch etwas, das wir wissen sollten?</label>
            <textarea class="field-input" id="f-nachricht" name="nachricht" rows="3"></textarea></p>
          <p class="feld-falle" aria-hidden="true">
            <label for="f-ort">Ort (bitte frei lassen)</label>
            <input type="text" id="f-ort" name="ort" tabindex="-1" autocomplete="off"></p>
          <p class="field-group feld-einwilligung">
            <input type="checkbox" id="f-ok" name="einwilligung" required>
            <label for="f-ok">Ich bin damit einverstanden, dass meine Angaben für die
              Bearbeitung dieser Anmeldung verarbeitet werden.
              <a href="/datenschutz/">Datenschutzerklärung</a></label></p>
          <button type="submit" class="btn btn-primary btn-block">Anmeldung senden <svg class="icon"><use href="#i-arrow"/></svg></button>
          <p class="form-note">Der Knopf öffnet dein Mailprogramm mit der fertigen
            Nachricht an {k["mail"]}. Es wird kein Formulardienst eingeschaltet.</p>
        </form>
      </div>
      <div class="ferien-neben">
        <h3>Lieber kurz anrufen?</h3>
        <p><a href="tel:{k["telefon_link"]}">{tel}</a></p>
        <p>Oder schreib an <a href="mailto:{k["mail"]}">{k["mail"]}</a>.</p>
        <h3>Wo</h3>
        <p>{e(k["firma_kurz"])}<br>{e(k["strasse"])}<br>{k["plz"]} {e(k["ort_zusatz"])}</p>
        <p><a href="/raeume/">So sieht es bei uns aus</a></p>
      </div>
    </div>
  </div>
</section>'''


def strukturdaten(d):
    """Je Angebot ein Course mit Angebot. Kein Event: Events brauchen ein
    Datum, und die Ferientermine stehen noch nicht fest (Masterprompt
    1.4 — lieber nichts als ein erfundenes Datum)."""
    kurse = []
    for x in d['angebote']:
        preis = x['preis'].replace(' €', '').replace(',', '.')
        kurse.append({
            "@type": "Course",
            "name": x['titel'],
            "description": x['text'],
            "url": DOMAIN + PFAD + '#angebot-' + x['id'],
            "provider": {"@type": "Organization", "@id": DOMAIN + "/#organisation"},
            "offers": {
                "@type": "Offer",
                "price": preis,
                "priceCurrency": "EUR",
                "category": x['einheit'],
                "availability": "https://schema.org/InStock",
                "url": DOMAIN + PFAD + '#anmeldung',
            },
        })
    return [
        breadcrumb(PFAD, 'Ferienprogramm'),
        {
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Ferienprogramm der Wachstum²-Akademie",
            "itemListElement": [
                {"@type": "ListItem", "position": i + 1, "item": kurs}
                for i, kurs in enumerate(kurse)
            ],
        },
        {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
                {"@type": "Question", "name": x['f'],
                 "acceptedAnswer": {"@type": "Answer", "text": x['a']}}
                for x in d['faq']
            ],
        },
    ]


def main():
    d = json.load(open('src/src/data/ferien.json', encoding='utf-8'))
    k = kontakt()
    inhalt = (kopf(d) + saisons(d) + angebote(d) + erwartung(d)
              + stimme(d) + faq(d) + anmeldung(d, k))
    ziel = seite(
        PFAD,
        'Ferienprogramm · Wachstum² Büdelsdorf',
        'Ferienprogramm von Wachstum² in Büdelsdorf: Selbstbehauptung, Kampfkunst und '
        'Bewegung für Kinder, Jugendliche und Erwachsene. Kleine Gruppen, erfahrene Trainer.',
        inhalt,
        css=('ferien.css',),
        js=('formular.js', 'ferienprogramm.js'),
        jsonld=strukturdaten(d),
    )
    print('gebaut:', ziel, f'({len(d["angebote"])} Angebote)')


if __name__ == '__main__':
    main()
