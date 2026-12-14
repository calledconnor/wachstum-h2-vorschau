#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Baut /raeume/ aus src/data/raeume.json.

Quellen der Inhalte (beide von Nils):
  * referenz/nils/vermietung.html        — Texte, Raumnamen, Fotos, Ablauf
  * referenz/nils/preisliste-2026-12-11  — alle Preise

Bei Abweichung gilt die Preisliste (OFFEN E-11). Die Fotos stecken als
Base64 im Entwurf und werden von werkzeuge/raeume-fotos.py
herausgeloest.

Aufruf aus der Repo-Wurzel:  python3 werkzeuge/raeume-bauen.py
"""
import html
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from geruest import DOMAIN, breadcrumb, kontakt, seite  # noqa: E402

PFAD = '/raeume/'
FOTOS = '/assets/raeume/'
# Alle fuenf Fotos liegen in 480 und 800 Pixel Breite vor; die
# Vorlagen sind nicht groesser.
BREITEN = (480, 800)
MASSE = {
    'kursraum-leer': (1050, 1400),
    'kursraum-bestuhlt': (1050, 1400),
    'kursraum-stuhlreihen': (1050, 1400),
    'konferenzraum': (1050, 1400),
    'akademie-aussen': (1024, 768),
}


def e(t):
    return html.escape(t, quote=False)


def a(t):
    return html.escape(t, quote=True)


def bild(datei, alt, sizes, klasse='', lazy=True, prio=False):
    """<picture> mit AVIF und WebP. Die Seite liefert sonst nur WebP;
    fuer die neuen Raumfotos kommt AVIF dazu (Masterprompt 6)."""
    breite, hoehe = MASSE[datei]
    satz = lambda endung: ', '.join(  # noqa: E731
        f'{FOTOS}{datei}-{b}.{endung} {b}w' for b in BREITEN)
    attr = []
    if klasse:
        attr.append(f'class="{klasse}"')
    attr.append(f'width="{breite}" height="{hoehe}"')
    attr.append('decoding="async"')
    attr.append('loading="lazy"' if lazy else 'fetchpriority="high"')
    return (f'<picture>'
            f'<source type="image/avif" srcset="{satz("avif")}" sizes="{sizes}">'
            f'<img src="{FOTOS}{datei}-800.webp" srcset="{satz("webp")}" '
            f'sizes="{sizes}" alt="{html.escape(alt, quote=True)}" '
            + ' '.join(attr) + '></picture>')


def pfeil():
    return '<svg class="index-pfeil" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'


def preisblock(preise, klasse='preis preis--klein', tag='span'):
    """Mehrere Saetze untereinander. Leere Liste gibt nichts zurueck —
    dann traegt der Zusatztext die Auskunft (»auf Anfrage«).

    `tag` ist `span` in der Index-Liste, weil deren rechte Spalte selbst
    ein `span` ist und ein `p` dort nicht stehen darf."""
    if not preise:
        return ''
    return ''.join(
        f'<{tag} class="{klasse}"><strong>{e(p["wert"])}</strong>'
        f'<span class="einheit">{e(p["einheit"])}</span></{tag}>'
        for p in preise)


def index_zeile(eintrag, ziel):
    """Eine Zeile der Index-Liste. Die Einordnung (Geschoss, Groesse)
    steht nur dort, wo sie belegt ist — erfunden wird keine."""
    preis = preisblock(eintrag['preise'])
    zusatz = eintrag.get('zusatz', '')
    rechts = ''
    if preis or zusatz:
        rechts = ('<span class="index-rechts">' + preis
                  + (f'<span class="raum-zusatz">{e(zusatz)}</span>' if zusatz else '')
                  + '</span>')
    einordnung = eintrag.get('einordnung')
    mitte = (f'<b class="raum-einordnung">{e(einordnung)}</b>' if einordnung else '')
    mitte += e(eintrag['nutzen'])
    return (f'<li><a class="index-zeile" href="{ziel}" data-vorwahl="{a(eintrag["name"])}" data-vorwahl-feld="raum-wahl">'
            f'<span class="index-titel" id="{eintrag["id"]}">{e(eintrag["name"])}</span>'
            f'<span class="index-nutzen">{mitte}</span>'
            f'{rechts}{pfeil()}</a></li>')


def ringe():
    kreise = ''.join(f'<circle cx="200" cy="200" r="{r}"/>' for r in (60, 110, 160, 199))
    return ('<div class="ringe" aria-hidden="true">'
            '<svg viewBox="0 0 400 400">' + kreise + '</svg></div>')


# ------------------------------------------------------------------ #

def kopf(d, k):
    return f'''
<section class="seiten-kopf">
  <div class="wrap">
    <nav class="brotkrumen" aria-label="Sie sind hier">
      <a href="/">Start</a> <span aria-hidden="true">›</span> <span aria-current="page">Räume mieten</span>
    </nav>
    <p class="seiten-kicker">Vermietung</p>
    <h1>Räume mieten bei Wachstum²</h1>
    <p class="seiten-lead">Kursräume und Gewerbeflächen in Büdelsdorf bei Rendsburg</p>
    <p class="raeume-intro">Helle Räume mit Fußbodenheizung in der {e(k["strasse"])} – für deinen
      wöchentlichen Kurs, deinen Workshop oder als festen Standort für dein Business.
      Parkplätze direkt am Gebäude.</p>
    <p class="raeume-einstiege">
      <a class="btn btn-primary" href="#kursraum">Raum für meinen Kurs</a>
      <a class="btn btn-outline" href="#weitere">Fester Standort</a>
    </p>
    <dl class="fakten raeume-fakten">
      <div><dt>66 m²</dt><dd>großer Kursraum im Erdgeschoss</dd></div>
      <div><dt>6 Räume</dt><dd>vom Coachingraum bis zum Dachgeschoss</dd></div>
      <div><dt>Fußbodenheizung</dt><dd>in den Kursräumen</dd></div>
      <div><dt>Parkplätze</dt><dd>direkt am Gebäude</dd></div>
    </dl>
  </div>
</section>'''


def hauptraum(d):
    h = d['hauptraum']
    merkmale = ''.join(f'<li>{e(m)}</li>' for m in h['merkmale'])
    preise = preisblock(h['preise'], 'preis', tag='p')
    serie = ''.join(
        f'<figure>{bild(f["datei"], f["alt"], "(min-width: 760px) 30vw, 90vw")}'
        f'<figcaption>{e(f["unterschrift"])}</figcaption></figure>'
        for f in h['fotos'][1:])
    erstes = h['fotos'][0]
    return f'''
<section class="raeume-haupt" id="kursraum">
  <div class="wrap">
    <div class="kopf">
      <p class="kicker">Für deinen Kurs</p>
      <h2 id="{h["id"]}">{e(h["name"])}</h2>
      <p>{e(h["anriss"])}</p>
    </div>
    <div class="split split--7-5 split--oben">
      <div>
        <ul class="raum-merkmale">{merkmale}</ul>
        <p class="raum-text">{e(h["text"])}</p>
        <div class="raum-preise">{preise}</div>
        <p class="raum-knopf"><a class="btn btn-primary" href="#anfrage" data-vorwahl="{a(h['name'])}" data-vorwahl-feld="raum-wahl">{e(h["knopf"])} <svg class="icon"><use href="#i-arrow"/></svg></a></p>
      </div>
      <figure>
        {bild(erstes["datei"], erstes["alt"], "(min-width: 760px) 38vw, 92vw", lazy=False)}
        <figcaption>{e(erstes["unterschrift"])}</figcaption>
      </figure>
    </div>
    <div class="serie serie--hoch raum-serie">{serie}</div>
  </div>
</section>'''


def weitere(d):
    zeilen = ''.join(index_zeile(r, '#anfrage') for r in d['raeume'])
    foto = next(r['foto'] for r in d['raeume'] if 'foto' in r)
    return f'''
<section class="raeume-weitere auf-soft" id="weitere">
  <div class="wrap">
    <div class="split split--5-7 raeume-aufmacher">
      <figure>
        {bild(foto["datei"], foto["alt"], "(min-width: 760px) 38vw, 92vw")}
        <figcaption>{e(foto["unterschrift"])}</figcaption>
      </figure>
      <div class="kopf kopf--breit">
        <p class="kicker">Weitere Räume</p>
        <h2>Für Seminare, Beratung und deinen festen Standort</h2>
        <p>Alle Räume kannst du einzeln nach Termin buchen oder als festen Standort monatlich
          mieten. Die Räume im Obergeschoss gibt es auch zusammen als Gewerbeeinheit mit Küche
          und WC.</p>
      </div>
    </div>
    <ul class="index raeume-liste">{zeilen}</ul>
  </div>
</section>'''


def dazu(d):
    zeilen = ''.join(index_zeile(r, '#anfrage') for r in d['dazu'])
    return f'''
<section class="raeume-dazu" id="dazu">
  <div class="wrap">
    <div class="kopf">
      <p class="kicker">Dazu buchbar</p>
      <h2>Küche, ganzes Obergeschoss, Sonderveranstaltung</h2>
    </div>
    <ul class="index raeume-liste">{zeilen}</ul>
  </div>
</section>'''


def stellplaetze(d):
    s = d['stellplaetze']
    zeilen = ''.join(index_zeile(x, '#anfrage') for x in s['liste'])
    return f'''
<section class="raeume-parken auf-soft" id="parken">
  <div class="wrap">
    <div class="split split--7-5 split--oben">
      <figure>
        {bild(s["foto"]["datei"], s["foto"]["alt"], "(min-width: 760px) 54vw, 92vw")}
        <figcaption>{e(s["foto"]["unterschrift"])}</figcaption>
      </figure>
      <div class="kopf kopf--breit">
        <p class="kicker">Parken und Stellplätze</p>
        <h2>Platz fürs Fahrzeug</h2>
        <p>{e(s["text"])}</p>
      </div>
    </div>
    <ul class="index raeume-liste raeume-liste--knapp">{zeilen}</ul>
    <p class="raeume-hinweis">{e(s["hinweis"])}</p>
  </div>
</section>'''


def ablauf(d):
    schritte = ''.join(
        f'<li><h3>{e(a["titel"])}</h3><p>{e(a["text"])}</p></li>' for a in d['ablauf'])
    return f'''
<section class="raeume-ablauf mit-ringen" id="ablauf">
  {ringe()}
  <div class="wrap">
    <div class="kopf">
      <p class="kicker">So einfach geht’s</p>
      <h2>Drei Schritte bis zum eigenen Zeitfenster</h2>
    </div>
    <ol class="ablauf">{schritte}</ol>
  </div>
</section>'''


def formular(d, k):
    raumwahl = ''.join(
        f'<option value="{e(r["name"])}">{e(r["name"])}</option>'
        for r in ([d['hauptraum']] + d['raeume'] + d['dazu'] + d['stellplaetze']['liste']))
    tel = k['telefon_anzeige'].replace(' ', '&nbsp;')
    mob = k['mobil_anzeige'].replace(' ', '&nbsp;')
    return f'''
<section class="raeume-anfrage auf-soft" id="anfrage">
  <div class="wrap">
    <div class="split split--7-5 split--oben">
      <div>
        <div class="kopf kopf--breit">
          <p class="kicker">Anfrage und Besichtigung</p>
          <h2>Sag uns, was du vorhast</h2>
          <p>Wir melden uns persönlich bei dir. Je mehr du schon weißt, desto schneller
            können wir dir einen freien Platz nennen.</p>
        </div>
        <form id="raum-form" class="raum-form" data-formular="mailto"
              data-ziel="{k["mail"]}" data-betreff="Raumanfrage über die Webseite"
              action="mailto:{k["mail"]}" method="post" enctype="text/plain">
          <div class="feldpaar">
            <p class="field-group"><label for="raum-name">Name</label>
              <input class="field-input" type="text" id="raum-name" name="name" autocomplete="name" required></p>
            <p class="field-group"><label for="raum-mail">E-Mail</label>
              <input class="field-input" type="email" id="raum-mail" name="email" autocomplete="email" required></p>
          </div>
          <p class="field-group"><label for="raum-zweck">Wofür suchst du einen Raum?</label>
            <select class="field-input" id="raum-zweck" name="zweck">
              <option>Regelmäßiger Kurs</option>
              <option>Einzelner Workshop oder Seminar</option>
              <option>Fester Standort (Monatsmiete)</option>
            </select></p>
          <p class="field-group"><label for="raum-wahl">Welcher Raum?</label>
            <select class="field-input" id="raum-wahl" name="raum">
              <option>Noch unsicher – berate mich</option>
              {raumwahl}
            </select></p>
          <div class="feldpaar">
            <p class="field-group"><label for="raum-termin">Wunschtermin</label>
              <input class="field-input" type="date" id="raum-termin" name="termin"></p>
            <p class="field-group"><label for="raum-zeit">Wunschzeit</label>
              <input class="field-input" type="time" id="raum-zeit" name="zeit"></p>
          </div>
          <div class="feldpaar">
            <p class="field-group"><label for="raum-dauer">Dauer</label>
              <input class="field-input" type="text" id="raum-dauer" name="dauer" placeholder="z. B. 90 Minuten"></p>
            <p class="field-group"><label for="raum-rhythmus">Rhythmus</label>
              <input class="field-input" type="text" id="raum-rhythmus" name="rhythmus" placeholder="einmalig oder wöchentlich"></p>
          </div>
          <div class="feldpaar">
            <p class="field-group"><label for="raum-gruppe">Gruppengröße</label>
              <input class="field-input" type="text" id="raum-gruppe" name="gruppe" inputmode="numeric"></p>
            <p class="field-group"><label for="raum-taetigkeit">Deine Tätigkeit</label>
              <input class="field-input" type="text" id="raum-taetigkeit" name="taetigkeit" placeholder="z. B. Yogalehrerin"></p>
          </div>
          <p class="field-group"><label for="raum-besichtigung">Besichtigung gewünscht?</label>
            <select class="field-input" id="raum-besichtigung" name="besichtigung">
              <option>Ja, gern</option>
              <option>Erst mal nur Infos</option>
            </select></p>
          <p class="feld-falle" aria-hidden="true">
            <label for="raum-ort">Ort (bitte frei lassen)</label>
            <input type="text" id="raum-ort" name="ort" tabindex="-1" autocomplete="off"></p>
          <p class="field-group feld-einwilligung">
            <input type="checkbox" id="raum-ok" name="einwilligung" required>
            <label for="raum-ok">Ich bin damit einverstanden, dass meine Angaben für die
              Beantwortung dieser Anfrage verarbeitet werden.
              <a href="/datenschutz/">Datenschutzerklärung</a></label></p>
          <button type="submit" class="btn btn-primary btn-block">Anfrage senden <svg class="icon"><use href="#i-arrow"/></svg></button>
          <p class="form-note">Der Knopf öffnet dein Mailprogramm mit der fertigen Nachricht an
            {k["mail"]}. Es wird kein Formulardienst eingeschaltet.</p>
        </form>
      </div>
      <div class="raum-kontakt">
        <h3>Direkt melden</h3>
        <p class="raum-adresse">{e(k["firma"])}<br>
          {e(k["inhaber"])}<br>
          {e(k["strasse"])}<br>
          {k["plz"]} {e(k["ort_zusatz"])}</p>
        <p><a href="mailto:{k["mail"]}">{k["mail"]}</a><br>
          <a href="tel:{k["telefon_link"]}">{tel}</a><br>
          <a href="tel:{k["mobil_link"]}">{mob}</a> <span class="raum-mobil">mobil</span></p>
      </div>
    </div>
  </div>
</section>'''


def strukturdaten(d):
    """Je Raum ein Angebot am Firmenknoten (Masterprompt P2.6, P9.4).
    Raeume ohne Preis bekommen kein Angebot mit Preis, sondern nur den
    Eintrag — sonst stuende dort ein erfundener Wert."""
    angebote = []
    alle = [d['hauptraum']] + d['raeume'] + d['dazu'] + d['stellplaetze']['liste']
    for r in alle:
        eintrag = {
            "@type": "Offer",
            "name": r['name'],
            "url": DOMAIN + PFAD + '#' + r['id'],
            "availability": "https://schema.org/InStock",
        }
        if r.get('preise'):
            erster = r['preise'][0]
            eintrag["priceCurrency"] = "EUR"
            eintrag["priceSpecification"] = {
                "@type": "UnitPriceSpecification",
                "price": erster['wert'].replace(' €', '').replace(',', '.'),
                "priceCurrency": "EUR",
                "unitText": erster['einheit'],
            }
        else:
            eintrag["availability"] = "https://schema.org/PreOrder"
        angebote.append(eintrag)

    return [
        breadcrumb(PFAD, 'Räume mieten'),
        {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "@id": DOMAIN + "/#organisation",
            "makesOffer": angebote,
        },
    ]


def main():
    d = json.load(open('src/src/data/raeume.json', encoding='utf-8'))
    k = kontakt()
    inhalt = (kopf(d, k) + hauptraum(d) + weitere(d) + dazu(d)
              + stellplaetze(d) + ablauf(d) + formular(d, k))
    ziel = seite(
        PFAD,
        # Masterprompt P2 nennt "Kursraum & Gewerberäume …". Als HTML
        # geschrieben sind das 74 Zeichen (&amp;), html-validate laesst 70
        # zu. Darum "Kurs- und" statt "Kursraum &": 69 Zeichen, gleiche
        # Aussage, gleiche Suchwoerter.
        'Kurs- und Gewerberäume mieten in Büdelsdorf bei Rendsburg | Wachstum²',
        'Kursräume, Konferenzraum, Coachingraum und Stellplätze in der Fehmarnstraße 16 '
        'in Büdelsdorf bei Rendsburg – stundenweise, tageweise oder als fester Standort.',
        inhalt,
        css=('raeume.css',),
        js=('formular.js',),
        jsonld=strukturdaten(d),
        og_bild='/assets/raeume/kursraum-leer-800.webp',
    )
    print('gebaut:', ziel)


if __name__ == '__main__':
    main()
