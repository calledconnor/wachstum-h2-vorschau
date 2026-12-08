# -*- coding: utf-8 -*-
"""
Baut public/hrt/index.html.

Rahmen (Kopf, Navigation, Mobilmenue, Fussbereich, Sprite) kommt aus einer
bestehenden Unterseite, damit die Seite sich nahtlos einfuegt. Der Inhalt
stammt wortgleich aus Nils' Entwurf referenz/hrt/HRT-Landingpage.html.
Die Termine kommen aus data/hrt-termine.json — ist die Liste leer, steht
dort "Neue Termine folgen". Platzhalter wie [DATUM] erscheinen nie.
"""
import json, os, re, html

RAHMEN = 'public/nextlevel/index.html'
ZIEL   = 'public/hrt/index.html'
URL    = 'https://wachstum-hoch-zwei.de/hrt/'
TITEL  = 'HRT – Handlungsorientiertes Ressourcentraining | Wachstum² Büdelsdorf'
BESCHR = ('Training für Ämter, Schulen, soziale Dienste und Betriebe in Büdelsdorf: '
          'Videokurs, Tagesseminar und offene Seminare für sichere Gespräche.')

MODULE = [
    ('01', 'Körper &amp; Gesundheit', 'Physical Training',
     'Kraft, Haltung und Beweglichkeit – den eigenen Körper als Ressource stärken.'),
    ('02', 'Stress &amp; Resilienz', 'Mental Balance',
     'Belastung früh erkennen, Kraftquellen stärken, schneller wieder ins Gleichgewicht kommen.'),
    ('03', 'Actio &amp; Reactio', 'Emotional Balance',
     'Woher Wut, Angst und Aggression kommen – und wie wir bewusst reagieren.'),
    ('04', 'Wirkung &amp; Kommunikation', 'Body &amp; Communication',
     'Stimme, Haltung und Abstand – Gespräche sicher führen.'),
    ('05', 'Selbstschutz &amp; Grenzen', 'Self Protection',
     'Die fünf Selbstschutz-Distanzen: früh erkennen, Abstand halten, Grenzen setzen, Hilfe holen.'),
    ('06', 'Selbstführung &amp; Ziele', 'Self Leadership',
     'Persönlichkeitsentwicklung mit klarem Ziel: Stärken erkennen, Prioritäten setzen, den nächsten Schritt festlegen.'),
]

DISTANZEN = [
    ('Visuelle Distanz',       'Wahrnehmen, einschätzen, erkennen – Gefahr sehen, bevor sie Sie erreicht.'),
    ('Trittdistanz',           'Abstand halten, Grenzen setzen – mit Raum, Stimme und Haltung.'),
    ('Schlag- und Armdistanz', 'Reaktion und Deckung – hier entscheidet das Timing.'),
    ('Nahdistanz',             'Kontakt, Kontrolle, Befreiung – körperlich nah, taktisch klar.'),
    ('Bodendistanz',           'Schützen, bewegen, wieder aufstehen.'),
]

VIDEOS = [
    ('01 Körper &amp; Gesundheit',      'Haltung und Beweglichkeit – Übungen für den Arbeitsplatz.'),
    ('02 Stress &amp; Resilienz',       'Stresssignale erkennen, Atemübung und Kraftquellen.'),
    ('03 Actio &amp; Reactio',          'Was im Körper passiert, wenn eine Situation eskaliert – und wie wir reagieren.'),
    ('04 Wirkung &amp; Kommunikation',  'Stimme, Haltung und Abstand – Grenzen klar formulieren.'),
    ('05 Selbstschutz &amp; Grenzen',   'Die fünf Selbstschutz-Distanzen und was Sie in jeder tun können.'),
    ('06 Selbstführung &amp; Ziele',    'Eigene Stärken erkennen und einen nächsten Schritt festlegen.'),
]

ABLAUF = [
    ('09:00 – 09:15', 'Ankommen und Standortbestimmung', '',
     'Erwartungen, Anliegen aus dem Arbeitsalltag'),
    ('09:15 – 10:05', '01 Körper &amp; Gesundheit', 'Physical Training',
     'Gesund und belastbar bleiben – Haltung, Kraft, Beweglichkeit, Körperwahrnehmung, kampfkunstbasierte Bewegung und eine Übung für die eigene Woche.'),
    ('10:05 – 10:55', '02 Stress &amp; Resilienz', 'Mental Balance',
     'Stress verstehen, Widerstandskraft stärken – Stresssignale früh erkennen, Atemtechniken, ruhige Bewegung, Regeneration.'),
    ('10:55 – 11:10', 'Pause', '', ''),
    ('11:10 – 12:05', '03 Actio &amp; Reactio', 'Emotional Balance',
     'Woher unsere Gefühle kommen und wie wir reagieren: Wut, Aggression und eigene Auslöser – Kampf, Flucht, Erstarren, die sechs Phasen der Eskalation, innehalten statt impulsiv reagieren.'),
    ('12:05 – 12:50', 'Mittagspause', '', ''),
    ('12:50 – 13:45', '04 Wirkung &amp; Kommunikation', 'Body &amp; Communication',
     'Körpersprache und Konfliktkommunikation – Stimme, Haltung und Abstand erleben, Grenzen klar formulieren, ein schwieriges Gespräch üben.'),
    ('13:45 – 14:40', '05 Selbstschutz &amp; Grenzen', 'Self Protection',
     'Die fünf Selbstschutz-Distanzen – von der ersten Wahrnehmung bis zur Befreiung. Grundsatz: zurück in die sichere Distanz.'),
    ('14:40 – 14:55', 'Pause', '', ''),
    ('14:55 – 15:45', '06 Selbstführung &amp; Ziele', 'Self Leadership',
     'Persönlichkeitsentwicklung mit klarem Ziel – Stärken und Handlungsspielräume erkennen, Prioritäten setzen, einen persönlichen Handlungsplan erstellen.'),
    ('15:45 – 16:00', 'Abschluss', '',
     'Ihr nächster Schritt für den Alltag, Rückmeldung, Ausblick'),
]

VERTIEFUNG = [
    ('01', 'Körper &amp; Gesundheit', 'Physical Training · gesund und belastbar bleiben',
     ['Haltung, Kraft und Beweglichkeit', 'Körperwahrnehmung schulen',
      'Kampfkunstbasierte Bewegung', 'Übungen für die eigene Woche'], ''),
    ('02', 'Stress &amp; Resilienz', 'Mental Balance · Stress verstehen, Widerstandskraft stärken',
     ['Stresssignale früh erkennen', 'Atemtechniken für den Alltag',
      'Ruhige Bewegung und Regeneration', 'Eigene Kraftquellen stärken'], ''),
    ('03', 'Actio &amp; Reactio', 'Woher Wut, Angst und Aggression kommen – und wie wir reagieren',
     ['Wie Wut und Aggression entstehen', 'Bedürfnisse, Gefühle und Verhalten',
      'Kampf, Flucht, Erstarren – was im Körper passiert',
      'Die sechs Phasen der Eskalation erkennen', 'Eigene Auslöser und Reaktionsmuster',
      'Innehalten statt impulsiv reagieren'],
     'Jede und jeder kennt die eigenen Auslöser und hat eine persönliche Stopp-Strategie.'),
    ('04', 'Wirkung &amp; Kommunikation', 'Body &amp; Communication · Körpersprache und Konfliktkommunikation',
     ['Eigene Wirkung: Haltung, Stimme, Blick', 'Nähe und Distanz bewusst steuern',
      'Grenzen klar und ruhig formulieren', 'Deeskalationsstrategien im Gespräch',
      'Aktives Zuhören und Fragetechniken', 'Gesprächssimulationen mit Rückmeldung'],
     'Ihre Sätze für die Grenzsetzung und ein gemeinsamer Gesprächsleitfaden für schwierige Situationen.'),
    ('05', 'Selbstschutz &amp; Grenzen', 'Self Protection · die fünf Selbstschutz-Distanzen in der Praxis',
     ['Von der ersten Wahrnehmung bis zur Befreiung', 'Abstand halten und Grenzen setzen',
      'Einsatz von Hilfsmitteln', 'Grundsatz: zurück in die sichere Distanz'], ''),
    ('06', 'Selbstführung &amp; Ziele', 'Self Leadership · Persönlichkeitsentwicklung mit klarem Ziel',
     ['Stärken und Handlungsspielräume erkennen', 'Prioritäten setzen',
      'Einen persönlichen Handlungsplan erstellen', 'Den nächsten Schritt festlegen'], ''),
]

FAQ = [
    ('Brauche ich Vorkenntnisse?',
     'Nein. Für alle Angebote sind keine sportlichen Vorkenntnisse nötig. Die Übungen richten sich nach den persönlichen Voraussetzungen.'),
    ('Wo findet das Training statt?',
     'Den Videokurs schaut Ihr Team, wann und wo es passt. Vor Ort kommen wir zu Ihnen ins Haus, oder Sie kommen in unseren Schulungsraum in der Fehmarnstraße 16 in Büdelsdorf.'),
    ('Womit fangen wir am besten an?',
     'Teams starten am einfachsten mit dem HRT-Videokurs. Wer danach mehr will, bucht das Tagesseminar oder einzelne Vertiefungsmodule vor Ort.'),
    ('Was ist der Unterschied zwischen Tagesseminar und Vertiefungsmodul?',
     'Im Tagesseminar lernt Ihr Team an einem Tag alle sechs Module kennen. Ein Vertiefungsmodul greift danach ein einzelnes Modul heraus und geht drei Stunden lang in die Tiefe.'),
    ('Wie viele Personen können teilnehmen?',
     'Vor Ort bei Ihnen oder in Büdelsdorf: Teams bis rund 20 Personen. In den offenen Seminaren: bis zu 12 Personen. Der Videokurs gilt für Ihr ganzes Team. Für größere Teams planen wir mehrere Termine.'),
    ('Wie läuft die Anfrage ab?',
     'Sie schreiben uns eine kurze Mail oder rufen an. Wir klären Termin, Ort und Teamgröße und schicken Ihnen ein Angebot.'),
]

MAIL = 'info@wachstum-h2.de'
TEL_ANZEIGE = '04331&nbsp;/&nbsp;13&nbsp;400&nbsp;64'
TEL_LINK = '+4943311340064'


def bild(name, alt, breiten, sizes, klasse='', lazy=True):
    from PIL import Image
    p = f'public/assets/hrt/{name}.webp'
    W, H = Image.open(p).size
    teile = [f'/assets/hrt/{name}-{b}.webp {b}w' for b in breiten
             if os.path.exists(f'public/assets/hrt/{name}-{b}.webp')]
    teile.append(f'/assets/hrt/{name}.webp {W}w')
    k = f' class="{klasse}"' if klasse else ''
    l = ' loading="lazy" decoding="async"' if lazy else ' decoding="async"'
    return (f'<img{k} src="/assets/hrt/{name}.webp" alt="{alt}" width="{W}" height="{H}"{l} '
            f'srcset="{", ".join(teile)}" sizes="{sizes}">')


def termine_block():
    d = json.load(open('data/hrt-termine.json', encoding='utf-8'))
    t = d.get('termine', [])
    if not t:
        return ('      <p class="hrt-leer">Neue Termine folgen – jetzt unverbindlich vormerken. '
                f'<a href="mailto:{MAIL}?subject=Vormerkung%20offenes%20HRT-Seminar">Per Mail vormerken</a></p>\n')
    zeilen = []
    for e in t:
        zeilen.append(
            '        <li class="hrt-termin">\n'
            f'          <time datetime="{html.escape(e["datum_iso"])}">{html.escape(e["datum_text"])}</time>\n'
            f'          <div><strong>{html.escape(e["titel"])}</strong><span>{html.escape(e["beschreibung"])}</span></div>\n'
            f'          <span class="hrt-termin-preis">{html.escape(e["preis"])}</span>\n'
            f'          <a class="btn btn-outline btn-sm" href="mailto:{MAIL}?subject={html.escape(e["titel"])}">Platz anfragen</a>\n'
            '        </li>')
    return '      <ul class="hrt-termine">\n' + '\n'.join(zeilen) + '\n      </ul>\n'


def jsonld():
    d = json.load(open('data/hrt-termine.json', encoding='utf-8'))
    bloecke = [
        {"@context": "https://schema.org", "@type": "Course",
         "name": "HRT-Videokurs", "description":
             "Alle sechs HRT-Module als Videokurs, je rund 20 Minuten, als Teamlizenz.",
         "url": URL + "#online", "inLanguage": "de",
         "provider": {"@id": "https://wachstum-hoch-zwei.de/#business"},
         "offers": {"@type": "Offer", "price": "590", "priceCurrency": "EUR",
                    "category": "Teamlizenz", "url": URL + "#online"},
         "hasCourseInstance": {"@type": "CourseInstance", "courseMode": "online",
                               "courseWorkload": "PT2H"}},
        {"@context": "https://schema.org", "@type": "Service",
         "name": "HRT-Tagesseminar für Teams", "serviceType": "Fortbildung",
         "url": URL + "#tagesseminar",
         "provider": {"@id": "https://wachstum-hoch-zwei.de/#business"},
         "areaServed": "Schleswig-Holstein",
         "offers": {"@type": "Offer", "price": "1800", "priceCurrency": "EUR",
                    "description": "pro Seminartag für Teams bis rund 20 Personen"}},
        {"@context": "https://schema.org", "@type": "Service",
         "name": "HRT-Vertiefungsmodul", "serviceType": "Fortbildung",
         "url": URL + "#schwerpunkte",
         "provider": {"@id": "https://wachstum-hoch-zwei.de/#business"},
         "offers": {"@type": "Offer", "price": "990", "priceCurrency": "EUR",
                    "description": "pro Vertiefungsmodul, 3 Stunden"}},
        {"@context": "https://schema.org", "@type": "FAQPage",
         "mainEntity": [{"@type": "Question", "name": f,
                         "acceptedAnswer": {"@type": "Answer", "text": a}} for f, a in FAQ]},
        {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Startseite",
             "item": "https://wachstum-hoch-zwei.de/"},
            {"@type": "ListItem", "position": 2, "name": "Leistungen",
             "item": "https://wachstum-hoch-zwei.de/#leistungen"},
            {"@type": "ListItem", "position": 3, "name": "HRT", "item": URL}]},
    ]
    for e in d.get('termine', []):
        bloecke.append({
            "@context": "https://schema.org", "@type": "Event",
            "name": e["titel"], "startDate": e["datum_iso"],
            "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
            "eventStatus": "https://schema.org/EventScheduled",
            "location": {"@type": "Place", "name": "Wachstum² – Akademie für Selbstbehauptung",
                         "address": {"@type": "PostalAddress", "streetAddress": "Fehmarnstraße 16",
                                     "postalCode": "24782", "addressLocality": "Büdelsdorf",
                                     "addressCountry": "DE"}},
            "organizer": {"@id": "https://wachstum-hoch-zwei.de/#business"},
            "offers": {"@type": "Offer", "price": e["preis_zahl"], "priceCurrency": "EUR",
                       "url": URL + "#termine", "availability": "https://schema.org/InStock"}})
    return '\n'.join('<script type="application/ld+json">\n' +
                     json.dumps(b, ensure_ascii=False, indent=2) + '\n</script>' for b in bloecke)


def inhalt():
    t = []
    A = t.append

    # ---------- Hero ----------
    A(f'''<header class="hrt-hero" id="top">
  <div class="wrap hrt-hero-raster">
    <div class="hrt-hero-text">
      <div class="breadcrumb"><a href="/">Home</a> <svg class="icon" style="width:.7em;height:.7em"><use href="#i-chevron"/></svg> HRT</div>
      <span class="eyebrow">Für alle, die beruflich mit Menschen arbeiten</span>
      <h1>Sicher im Umgang mit Menschen – auch wenn es schwierig wird.</h1>
      <p class="hrt-lead">HRT verbindet Bewegung, Gespräch und praktisches Üben. Für Teams in Ämtern und
        Betrieben genauso wie für einzelne Menschen, die mehr Ruhe und Klarheit in schwierigen
        Situationen wollen.</p>
      <p class="hrt-hero-aktion">
        <a class="btn btn-primary" href="#auswahl">Passendes Angebot finden <svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></a>
        <a class="hrt-tel" href="tel:{TEL_LINK}">{TEL_ANZEIGE}</a>
      </p>
      <ul class="hrt-merkmale">
        <li>Online oder vor Ort</li>
        <li>Vor Ort für Teams bis rund 20 Personen</li>
        <li>Ohne Vorkenntnisse</li>
      </ul>
    </div>
    <div class="hrt-hero-marke">
      <div class="hrt-hero-video" aria-hidden="true">
        <video muted playsinline preload="metadata" data-einmal
               poster="/assets/hrt/intro-poster.webp" width="1200" height="304">
          <source src="/assets/hrt/intro.webm" type="video/webm">
          <source src="/assets/hrt/intro.mp4" type="video/mp4">
        </video>
      </div>
      {bild('hrt-logo', 'HRTraining – Handlungsorientiertes Ressourcentraining', [480, 800, 1200], '520px', 'hrt-wortmarke', lazy=False)}
    </div>
  </div>
</header>

''')
    # ---------- Bereits geschult ----------
    # Steht direkt unter dem Kopf: dunkel bleibt bei dunkel. Die helle
    # Ankernavigation trennt danach den Kopfbereich vom Inhalt, statt
    # zwischen zwei dunklen Flaechen zu liegen.
    A('''<section class="hrt-geschult">
  <div class="wrap">
    <h2 class="hrt-klein">Bereits geschult</h2>
    <p>Ordnungsamt Rendsburg · Jobcenter Flensburg · Sozialer Dienst Kieler Umland ·
       Bewährungshilfe Rendsburg · Brücke Rendsburg · THW</p>
  </div>
</section>
''')

    A(f'''<nav class="hrt-anker" aria-label="Abschnitte dieser Seite">
  <div class="wrap">
    <ul>
      <li><a href="#modell">Das Modell</a></li>
      <li><a href="#online">Videokurs</a></li>
      <li><a href="#live">Live vor Ort</a></li>
      <li><a href="#offen">Offene Seminare</a></li>
      <li><a href="#auswahl">Angebot finden</a></li>
    </ul>
  </div>
</nav>
''')

    # ---------- Warum jetzt ----------
    A('''<section id="warum">
  <div class="wrap">
    <span class="eyebrow">Warum jetzt</span>
    <h2>Die Gesellschaft hat sich verändert – und mit ihr der Arbeitsalltag.</h2>
    <p class="hrt-absatz">Die Herausforderungen sind heute andere als noch vor einigen Jahren. Wer
      beruflich mit Menschen arbeitet, spürt das jeden Tag. Deshalb gehören zwei Dinge zusammen:
      Arbeitsschutz und Sicherheit.</p>
    <div class="hrt-zwei">
      <div class="hrt-notiz">
        <h3>Arbeitsschutz</h3>
        <p>Arbeitgeber beurteilen nach § 5 Arbeitsschutzgesetz die Gefährdungen am Arbeitsplatz,
           psychische Belastungen eingeschlossen. Ein Training für schwierige Situationen ist eine
           konkrete Maßnahme daraus.</p>
      </div>
      <div class="hrt-notiz">
        <h3>Sicherheit</h3>
        <p>Die gesetzliche Unfallversicherung macht mit der Kampagne #GewaltAngehen auf Übergriffe
           gegen Beschäftigte aufmerksam – auch in Ämtern, Bürgerbüros und Jobcentern.</p>
      </div>
    </div>
    <ol class="hrt-szenen">
      <li>Ein Gespräch wird lauter.</li>
      <li>Jemand kommt zu nah.</li>
      <li>Und keiner weiß, wer eingreift.</li>
    </ol>
    <p class="hrt-absatz hrt-pointe">Genau hier setzt HRT an: Ihr Team lernt, früh zu erkennen, ruhig
      zu bleiben und gemeinsam zu handeln.</p>
  </div>
</section>

<section class="hrt-hell">
  <div class="wrap">
    <span class="eyebrow">Für wen ist HRT?</span>
    <h2>Für alle, die im Beruf mit Menschen zu tun haben.</h2>
    <div class="hrt-zielgruppen">
      <div><h3>Ämter und Behörden</h3><p>Bürgerbüro, Ordnungsamt, Jobcenter, Sozialamt</p></div>
      <div><h3>Schulen und Kitas</h3><p>Lehrkräfte, pädagogische Fachkräfte, Schulsekretariat</p></div>
      <div><h3>Soziale Dienste</h3><p>Beratung, Bewährungshilfe, Jugend- und Eingliederungshilfe</p></div>
      <div><h3>Betriebe</h3><p>Teams mit Kunden- und Publikumskontakt</p></div>
      <div><h3>Einzelpersonen</h3><p>Alle, die für sich mehr Sicherheit wollen – in den offenen Seminaren</p></div>
    </div>
  </div>
</section>
''')

    # ---------- Das Modell ----------
    karten = []
    for nr, titel, unter, text in MODULE:
        karten.append(f'''      <article class="hrt-modul">
        <span class="hrt-modul-nr">{nr}</span>
        <h3>{titel}<span>{unter}</span></h3>
        <p>{text}</p>
        <button type="button" class="hrt-vertiefen" data-modul="{nr}"
                aria-haspopup="dialog">Vertiefungsmodul</button>
      </article>''')
    A(f'''<section id="modell">
  <div class="wrap">
    <span class="eyebrow">Das HRT-Modell</span>
    <h2>Sechs Module für den Alltag</h2>
    <p class="hrt-absatz">Jedes Angebot baut auf denselben sechs Bereichen auf. Jedes Modul folgt dem
      gleichen Weg: verstehen, ausprobieren, in den Alltag übertragen.</p>
    <div class="hrt-module">
{chr(10).join(karten)}
    </div>
    <p class="hrt-weg"><span>Verstehen</span> was im Körper und im Gespräch passiert
      <span>Ausprobieren</span> in Bewegung und in Übungen
      <span>Übertragen</span> der nächste Schritt für den Alltag</p>
  </div>
</section>
''')

    # ---------- Distanzen ----------
    zonen = []
    for i, (titel, text) in enumerate(DISTANZEN, 1):
        zonen.append(f'''        <li><span class="hrt-zone-nr">{i}</span>
          <div><strong>{titel}</strong><span>{text}</span></div></li>''')
    A(f'''<section id="distanzen" class="hrt-dunkel">
  <div class="wrap">
    <span class="eyebrow">Ein Blick in Modul 05 · Selbstschutz &amp; Grenzen</span>
    <h2>Die fünf Selbstschutz-Distanzen</h2>
    <p class="hrt-absatz">Selbstschutz beginnt lange, bevor jemand Sie erreicht. Jede Distanz hat ihre
      eigene Dynamik und ihre eigenen Werkzeuge – wer sie kennt, handelt früh statt spät.</p>
    <div class="hrt-distanzen">
      <svg class="hrt-ringe" viewBox="0 0 420 420" role="img"
           aria-label="Fünf Ringe um eine Person: von der visuellen Distanz aussen bis zur Bodendistanz innen">
        <g fill="none" stroke="currentColor">
          <circle cx="210" cy="210" r="200" stroke-opacity=".30"/>
          <circle cx="210" cy="210" r="160" stroke-opacity=".40"/>
          <circle cx="210" cy="210" r="120" stroke-opacity=".52"/>
          <circle cx="210" cy="210" r="80"  stroke-opacity=".68"/>
          <circle cx="210" cy="210" r="42"  stroke-opacity=".85"/>
        </g>
        <g class="hrt-ring-nr" text-anchor="middle" fill="currentColor">
          <text x="210" y="24">1</text><text x="210" y="64">2</text>
          <text x="210" y="104">3</text><text x="210" y="144">4</text>
          <text x="210" y="184">5</text>
        </g>
        <circle cx="210" cy="210" r="11" fill="currentColor"/>
      </svg>
      <ol class="hrt-zonen">
{chr(10).join(zonen)}
      </ol>
    </div>
    <p class="hrt-grundsatz"><strong>Grundsatz</strong> Ziel ist nicht der Sieg, sondern die Rückkehr
      in die sichere Distanz – dorthin, wo Sie wieder klar denken und handeln können.</p>
  </div>
</section>
''')
    return t


def inhalt2():
    t = []
    A = t.append

    # ---------- Drei Wege ----------
    A(f'''<section id="auswahl" class="hrt-hell">
  <div class="wrap">
    <span class="eyebrow">Ihr Weg ins HRT</span>
    <h2>Drei Wege ins HRT – wählen Sie, was zu Ihnen passt.</h2>
    <p class="hrt-absatz">Individuell auf Sie zugeschnitten – online oder vor Ort, für Ihr ganzes Team
      oder für Sie allein. Mit Beispielen aus Ihrem Arbeitsalltag.</p>
    <div class="hrt-wege">
      <article class="hrt-weg hrt-weg--empfohlen">
        <p class="hrt-empfehlung">Empfohlen zum Einstieg</p>
        <p class="hrt-weg-nr">Weg 1 · Für Ihr Team · online</p>
        <h3>HRT-Videokurs</h3>
        <p>Alle sechs Module als Videokurs – je rund 20 Minuten, jederzeit abrufbar für Ihr ganzes Team.</p>
        <p class="hrt-preis"><strong>590 €</strong><span>pro Team · Teamlizenz</span></p>
        <ul>
          <li>6 Videomodule à rund 20 Minuten</li>
          <li>Übungen zum Mitmachen und HRT-Kompass als PDF</li>
          <li>Zum Anschauen und Herunterladen</li>
        </ul>
        <a class="btn btn-primary" href="#online">Zum Videokurs</a>
      </article>
      <article class="hrt-weg">
        <p class="hrt-weg-nr">Weg 2 · Für Ihr Team · vor Ort</p>
        <h3>Teamworkshop: Tagesseminar und Vertiefungsmodule</h3>
        <p>Alle sechs Module an einem Tag – bei Ihnen oder in Büdelsdorf. Danach gezielt vertiefen.</p>
        <p class="hrt-preis"><strong>1.800 €</strong><span>pro Tag</span></p>
        <ul>
          <li>9 bis 16 Uhr, alle sechs Module</li>
          <li>Für Teams bis rund 20 Personen</li>
          <li>Vertiefungsmodule à 3 Stunden</li>
          <li>Inhalte auf Ihren Betrieb abgestimmt</li>
        </ul>
        <a class="btn btn-outline" href="#live">Zu den Live-Seminaren</a>
      </article>
      <article class="hrt-weg">
        <p class="hrt-weg-nr">Weg 3 · Für Sie persönlich</p>
        <h3>Offene Seminare in Büdelsdorf</h3>
        <p>Einzeln buchbar – allein, zu zweit oder mit ein paar Kolleginnen und Kollegen.</p>
        <p class="hrt-preis"><strong>225 €</strong><span>pro Person · Tagesseminar</span></p>
        <ul>
          <li>Vertiefungsmodul 125 € pro Person</li>
          <li>Höchstens 12 Plätze</li>
          <li>Keine Vorkenntnisse nötig</li>
        </ul>
        <a class="btn btn-outline" href="#offen">Zu den Terminen</a>
      </article>
    </div>
    <p class="hrt-ust">Alle Preise zzgl. USt., falls anfallend.</p>
  </div>
</section>
''')

    # ---------- Weg 1: Videokurs ----------
    videos = []
    for titel, text in VIDEOS:
        videos.append(f'''        <li><span class="hrt-video-dauer">Video · 20′</span>
          <strong>{titel}</strong><span>{text}</span></li>''')
    kompass = ''.join(f'<li>{nr} {titel}</li>' for nr, titel, _u, _t in MODULE)
    A(f'''<section id="online">
  <div class="wrap">
    <span class="eyebrow">Weg 1 · Für Ihr Team · online</span>
    <h2>Der HRT-Videokurs für Ihr Team.</h2>
    <p class="hrt-absatz">Alle sechs Module als kurze Videoschulungen, je rund 20 Minuten, mit Übungen
      zum Mitmachen. Ihr Team schaut, wann es passt – gemeinsam in der Teamsitzung oder jede und jeder
      für sich. Und wenn Sie mehr wollen, kommen wir zu Ihnen.</p>
    <p><a class="btn btn-primary" href="mailto:{MAIL}?subject=HRT-Videokurs%20anfragen">Videokurs anfragen</a></p>
    <dl class="hrt-eckdaten">
      <div><dt>6</dt><dd>Videomodule, je rund 20 Minuten</dd></div>
      <div><dt>1</dt><dd>Teamlizenz für Ihr ganzes Team – zum Anschauen und Herunterladen</dd></div>
      <div><dt>590 €</dt><dd>pro Team, zzgl. USt., falls anfallend</dd></div>
    </dl>
    <h3 class="hrt-unter">Sechs Module, je rund 20 Minuten.</h3>
    <p class="hrt-absatz">Jedes Modul ist eine kurze Schulung für sich: ein Einstieg ins Thema und eine
      Übung zum Ausprobieren. So nimmt Ihr Team schon etwas für den Alltag mit – und weiß, wo es
      weitergehen soll.</p>
    <ul class="hrt-videos">
{chr(10).join(videos)}
    </ul>
    <div class="hrt-kompass">
      <div>
        <span class="eyebrow">Das Ergebnis</span>
        <h3 class="hrt-unter">Am Ende weiß Ihr Team, wo es weitergehen soll.</h3>
        <p>Zum Kurs gehört eine Seite als PDF: die sechs Module, je eine Übung für den Alltag und Platz
          für die eigene Einschätzung. Daraus wird Ihre Empfehlung für das Tagesseminar oder ein
          Vertiefungsmodul.</p>
      </div>
      <div class="hrt-kompass-karte">
        <strong>HRT-Kompass</strong><span>Ihr Überblick nach dem Kurs</span>
        <ul>{kompass}</ul>
      </div>
    </div>
  </div>
</section>
''')

    # ---------- Weg 2: Live ----------
    zeilen = []
    for zeit, titel, unter, text in ABLAUF:
        u = f'<span class="hrt-ablauf-unter">{unter}</span>' if unter else ''
        p = f'<p>{text}</p>' if text else ''
        zeilen.append(f'''        <li><time>{zeit}</time>
          <div><strong>{titel}</strong>{u}{p}</div></li>''')
    vert = []
    for nr, titel, unter, punkte, ergebnis in VERTIEFUNG:
        li = ''.join(f'<li>{p}</li>' for p in punkte)
        erg = f'<p class="hrt-ergebnis"><strong>Ergebnis:</strong> {ergebnis}</p>' if ergebnis else ''
        vert.append(f'''        <article class="hrt-vertiefung">
          <span class="hrt-modul-nr">{nr}</span>
          <h3>{titel}<span>{unter}</span></h3>
          <ul>{li}</ul>{erg}
        </article>''')
    A(f'''<section id="live" class="hrt-hell">
  <div class="wrap">
    <span class="eyebrow">Weg 2 · Für Ihr Team · vor Ort</span>
    <h2>Live-Seminare: ein Tag für alle sechs Module, danach gezielt vertiefen.</h2>
    <p class="hrt-absatz">Bei Ihnen im Haus oder in unserem Schulungsraum in Büdelsdorf. Inhalte und
      Beispiele stimmen wir auf Ihren Betrieb ab.</p>
    <p class="hrt-hero-aktion">
      <a class="btn btn-primary" href="#tagesseminar">Zum Tagesablauf</a>
      <a class="btn btn-outline" href="#schwerpunkte">Vertiefungsmodule</a>
    </p>
    <div class="bilderband hrt-raeume">
      <figure>{bild('raum-bestuhlt', 'Schulungsraum mit Stuhlreihen und Leinwand', [480, 800], '(max-width: 820px) 100vw, 380px')}</figure>
      <figure>{bild('raum-leer', 'Leerer Schulungsraum mit Holzboden', [480, 800], '(max-width: 820px) 100vw, 380px')}</figure>
      <figure>{bild('gebaeude', 'Das Gebäude der Akademie von außen', [480, 800], '(max-width: 820px) 100vw, 380px')}</figure>
    </div>
  </div>
</section>

<section id="tagesseminar">
  <div class="wrap">
    <span class="eyebrow">Tagesseminar · 9 bis 16 Uhr</span>
    <h2>HRT kompakt: sechs Module an einem Tag</h2>
    <p class="hrt-absatz">Handlungsorientiertes Ressourcentraining verbindet Bewegung, Gespräch und
      praktisches Üben. An einem Tag durchläuft Ihr Team alle sechs Bereiche – vom eigenen Körper über
      Stress und Emotionen bis zu Kommunikation, Selbstschutz und dem persönlichen nächsten Schritt.</p>
    <ol class="hrt-ablauf">
{chr(10).join(zeilen)}
    </ol>
    <div class="hrt-preisbox">
      <p class="hrt-preisbox-titel">Tagesseminar für Ihr Team</p>
      <p class="hrt-preis"><strong>1.800 €</strong><span>pro Seminartag, zzgl. USt., falls anfallend</span></p>
      <ul>
        <li>9 bis 16 Uhr, alle sechs Module</li>
        <li>Für Teams bis rund 20 Personen</li>
        <li>Bei Ihnen oder in unserem Schulungsraum in Büdelsdorf</li>
        <li>Inhalte werden auf Ihren Betrieb abgestimmt</li>
        <li>Danach gezielt mit Vertiefungsmodulen weitermachen</li>
      </ul>
      <a class="btn btn-primary" href="mailto:{MAIL}?subject=HRT-Tagesseminar%20anfragen">Tagesseminar anfragen</a>
    </div>
  </div>
</section>

<section id="schwerpunkte" class="hrt-hell">
  <div class="wrap">
    <span class="eyebrow">Vertiefung · je 3 Stunden</span>
    <h2>Vertiefungsmodule</h2>
    <p class="hrt-absatz">Zu jedem der sechs Module gibt es ein eigenes Vertiefungsmodul. Sie wählen,
      was Ihr Team gerade braucht – separat buchbar nach dem Tagesseminar oder dem Videokurs.</p>
    <div class="hrt-vertiefungen">
{chr(10).join(vert)}
    </div>
    <div class="hrt-zwei">
      <div class="hrt-notiz">
        <h3>So laufen die drei Stunden</h3>
        <ul class="hrt-stunden">
          <li><span>15 Min.</span> Rückblick: Was hat seit dem Tagesseminar funktioniert?</li>
          <li><span>40 Min.</span> Verstehen</li>
          <li><span>90 Min.</span> Üben in zwei Blöcken mit kurzer Pause</li>
          <li><span>20 Min.</span> Ein Fall aus Ihrem Haus</li>
          <li><span>15 Min.</span> Übertragen: Ihr nächster Schritt</li>
        </ul>
      </div>
      <div class="hrt-notiz">
        <h3>Preise</h3>
        <p class="hrt-preis"><strong>990 €</strong><span>pro Vertiefungsmodul</span></p>
        <p class="hrt-preis"><strong>1.800 €</strong><span>zwei Vertiefungsmodule an einem Tag</span></p>
        <p class="hrt-ust">zzgl. USt., falls anfallend. Für Teams bis rund 20 Personen, bei Ihnen oder
          in Büdelsdorf.</p>
        <a class="btn btn-primary" href="mailto:{MAIL}?subject=HRT-Vertiefungsmodul%20anfragen">Vertiefungsmodul anfragen</a>
      </div>
    </div>
  </div>
</section>
''')
    return t


def inhalt3():
    t = []
    A = t.append
    faq = '\n'.join(
        f'''      <details class="hrt-faq-eintrag">
        <summary>{f}</summary>
        <p>{a}</p>
      </details>''' for f, a in FAQ)

    A(f'''<section id="offen">
  <div class="wrap">
    <span class="eyebrow">Weg 3 · Für Sie persönlich</span>
    <h2>Offene Seminare in Büdelsdorf – einzeln buchbar.</h2>
    <p class="hrt-absatz">Sie kommen allein, zu zweit oder mit ein paar Kolleginnen und Kollegen? Dann
      buchen Sie Ihren Platz. Sportliche Vorkenntnisse brauchen Sie nicht.</p>
    <dl class="hrt-eckdaten">
      <div><dt>225 €</dt><dd>Tagesseminar pro Person</dd></div>
      <div><dt>125 €</dt><dd>Vertiefungsmodul pro Person</dd></div>
      <div><dt>12</dt><dd>Plätze pro Seminar</dd></div>
    </dl>
  </div>
</section>

<section id="termine" class="hrt-hell">
  <div class="wrap">
    <span class="eyebrow">Termine</span>
    <h2>Nächste offene Seminare</h2>
{termine_block()}    <p class="hrt-ust">Preise pro Person.</p>

    <h3 class="hrt-unter">Gut zu wissen</h3>
    <div class="hrt-wissen">
      <div><h3>Ort</h3><p>Schulungsraum von Wachstum², Fehmarnstraße 16, 24782 Büdelsdorf</p></div>
      <div><h3>Gruppe</h3><p>Höchstens 12 Plätze. Das Seminar findet ab 8 Anmeldungen statt. Den
        Tagesablauf finden Sie oben beim <a href="#tagesseminar">Tagesseminar</a>.</p></div>
      <div><h3>Voraussetzungen</h3><p>Keine sportlichen Vorkenntnisse. Bequeme Kleidung reicht.</p></div>
      <div><h3>Anmeldung</h3><p>Per Mail oder Telefon. Die Teilnahme wird im Voraus bezahlt.</p></div>
    </div>
    <p class="hrt-absatz">Sie möchten mit Ihrem ganzen Team kommen? Dann buchen Sie das Seminar
      exklusiv – bei Ihnen oder in Büdelsdorf.
      <a href="mailto:{MAIL}?subject=HRT-Seminar%20f%C3%BCr%20mein%20Team">Seminar für Ihr Team</a></p>
  </div>
</section>

<section id="referenzen" class="hrt-dunkel">
  <div class="wrap">
    <blockquote class="hrt-zitat">
      <p>„Ein zuverlässiger und kompetenter Anbieter.“</p>
      <footer>Amt Mittelholstein</footer>
    </blockquote>
  </div>
</section>

<section id="dozent">
  <div class="wrap">
    <span class="eyebrow">Ihr Dozent</span>
    <h2>Nils Hadenfeld</h2>
    <p class="hrt-rolle">Fachpädagoge für Konfliktkommunikation · Dozent für Gewaltprävention seit
      über 25 Jahren</p>
    <p class="hrt-absatz">Inhaber von Wachstum² – Akademie für Selbstbehauptung in Büdelsdorf. Er
      schult Teams in Verwaltungen, sozialen Diensten und Betrieben – praxisnah, ruhig und ohne
      Drohkulisse.</p>
    <div class="hrt-zwei">
      <ul class="hrt-quali">
        <li>Fachpädagoge für Konfliktkommunikation</li>
        <li>Dozent für Gewaltprävention seit über 25 Jahren</li>
        <li>Lizenzierter Fitnesstrainer DSSV</li>
        <li>Sport- und Fitnesskaufmann</li>
        <li>Lizenzierter Trainer für Waldbaden</li>
        <li>Kampfkunstlehrer, 2. Technikergrad im Wing Chun</li>
      </ul>
      <div class="hrt-notiz">
        <h3>Entwickler des Wh² Defence Systems</h3>
        <p>Sein eigenes System für Selbstschutz und Selbstbehauptung – aufgebaut in 12 Schülergraden.</p>
        <p>Kontakt: <a href="mailto:{MAIL}">{MAIL}</a> ·
          <a href="tel:{TEL_LINK}">{TEL_ANZEIGE}</a></p>
      </div>
    </div>
  </div>
</section>

<section id="faq" class="hrt-hell">
  <div class="wrap">
    <span class="eyebrow">Häufige Fragen</span>
    <h2>Gut, dass Sie fragen.</h2>
    <div class="hrt-faq">
{faq}
    </div>
  </div>
</section>

<section id="beratung" class="hrt-dunkel">
  <div class="wrap">
    <span class="eyebrow">Persönliche Beratung</span>
    <h2>Unsicher, was passt? Rufen Sie an.</h2>
    <p class="hrt-absatz">Wir klären in einem kurzen Gespräch, welches Angebot zu Ihnen oder Ihrem
      Team passt.</p>
    <p class="hrt-hero-aktion">
      <a class="btn btn-primary" href="tel:{TEL_LINK}">{TEL_ANZEIGE}</a>
      <a class="btn btn-ghost" href="mailto:{MAIL}">{MAIL}</a>
    </p>
    <p class="hrt-absatz">Passend dazu: <a href="/deeskalation-amt/">Deeskalation im Amt</a>,
      <a href="/gewaltpraevention/">Wh2-Gewaltprävention</a>,
      <a href="/teamberatung/">Systemische Teamberatung</a> und
      <a href="/kontakt/">Kontakt</a>.</p>
  </div>
</section>

<dialog class="hrt-dialog" id="hrt-vertiefung-dialog" aria-labelledby="hrt-dialog-titel">
  <button type="button" class="hrt-dialog-zu" data-schliessen aria-label="Schließen">
    <svg class="icon" aria-hidden="true"><use href="#i-close"/></svg></button>
  <p class="eyebrow">Vertiefungsmodul</p>
  <h2 id="hrt-dialog-titel"><span data-modul-titel>Modul</span> vertiefen</h2>
  <p>Nach dem Tagesseminar oder dem Videokurs können Sie dieses Modul separat als Vertiefung
    dazubuchen – 3 Stunden mit Ihrem Team. Inhalte und Beispiele stimmen wir auf Ihren Arbeitsalltag ab.</p>
  <p>Oder ergänzen Sie ein eigenes Thema, zum Beispiel:</p>
  <ul>
    <li>Telefonschulung für schwierige Gespräche am Telefon</li>
    <li>Körpersprache lesen und gezielt einsetzen</li>
    <li>Waldbaden als Erholung in der Natur</li>
  </ul>
  <p>Umfang und Preis stimmen wir mit Ihnen ab.</p>
  <p class="hrt-hero-aktion">
    <a class="btn btn-primary" href="mailto:{MAIL}?subject=HRT-Vertiefungsmodul%20anfragen">Vertiefungsmodul anfragen</a>
    <button type="button" class="btn btn-outline" data-schliessen>Zurück</button>
  </p>
</dialog>
''')
    return t


def main():
    rahmen = open(RAHMEN, encoding='utf-8').read()
    kopf_ende = rahmen.find('</head>')
    main_a = rahmen.find('<main id="inhalt"')
    main_e = rahmen.find('</main>')

    kopf = rahmen[:kopf_ende]
    # Titel, Beschreibung, Adressen
    kopf = re.sub(r'<title>.*?</title>', f'<title>{TITEL}</title>', kopf, flags=re.S)
    kopf = re.sub(r'(<meta name="description" content=")[^"]*', r'\g<1>' + BESCHR, kopf)
    kopf = re.sub(r'(<link rel="canonical" href=")[^"]*', r'\g<1>' + URL, kopf)
    for p in ['og:title', 'twitter:title']:
        kopf = re.sub(rf'((?:property|name)="{p}" content=")[^"]*', r'\g<1>' + TITEL, kopf)
    for p in ['og:description', 'twitter:description']:
        kopf = re.sub(rf'((?:property|name)="{p}" content=")[^"]*', r'\g<1>' + BESCHR, kopf)
    kopf = re.sub(r'(property="og:url" content=")[^"]*', r'\g<1>' + URL, kopf)
    for p in ['og:image', 'twitter:image']:
        kopf = re.sub(rf'((?:property|name)="{p}" content=")[^"]*',
                      r'\g<1>https://wachstum-hoch-zwei.de/assets/og/hrt-og.jpg', kopf)
    # vorhandene strukturierte Daten durch unsere ersetzen
    kopf = re.sub(r'<script type="application/ld\+json">.*?</script>\s*', '', kopf, flags=re.S)
    kopf = kopf.replace('<link rel="stylesheet" href="/css/bausteine.css">',
                        '<link rel="stylesheet" href="/css/bausteine.css">\n'
                        '<link rel="stylesheet" href="/css/hrt.css">\n'
                        '<link rel="preload" as="image" href="/assets/hrt/intro-poster.webp" fetchpriority="high">')
    kopf += jsonld() + '\n'

    koerper = rahmen[kopf_ende:main_a]
    schluss = rahmen[main_e:]
    schluss = schluss.replace('<script src="/js/script.js"></script>',
                              '<script src="/js/script.js"></script>\n<script src="/js/hrt.js" defer></script>')
    # Der Rahmen bringt am Seitenende eine zweite BreadcrumbList der
    # Vorlagenseite mit. Zwei Brotkrumen auf einer Seite verwirren Google,
    # deshalb bleibt nur unsere im Kopf stehen.
    schluss = re.sub(r'<script type="application/ld\+json">.*?</script>\s*', '', schluss, flags=re.S)

    seite = (kopf + koerper + '<main id="inhalt" tabindex="-1">\n'
             + ''.join(inhalt()) + ''.join(inhalt2()) + ''.join(inhalt3())
             + schluss)
    os.makedirs(os.path.dirname(ZIEL), exist_ok=True)
    open(ZIEL, 'w', encoding='utf-8').write(seite)
    print(f'{ZIEL} gebaut: {len(seite)//1024} KB')
    assert '[DATUM]' not in seite, 'Platzhalter [DATUM] im Ergebnis!'
    print('kein [DATUM] enthalten')


if __name__ == '__main__':
    main()
