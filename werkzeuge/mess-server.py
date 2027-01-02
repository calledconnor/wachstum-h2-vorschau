#!/usr/bin/env python3
"""Lokaler Messserver, der Textantworten packt wie Cloudflare Pages.

`python3 -m http.server` sendet alles unkomprimiert. Lighthouse sieht
dann 61 kB HTML statt der rund 10 kB, die Cloudflare ausliefert, und
rechnet daraus eine zu lange Ladezeit — jede Seite faellt um drei bis
vier Punkte zu schlecht aus (OFFEN E-21).

Dieser Server packt Text, HTML, CSS, JS, JSON und SVG in gzip und
laesst Bilder und Schriften unangetastet. Sonst tut er nichts: kein
Zwischenspeicher, keine Weiterleitungen, keine Kopfzeilen aus
`_headers`. Er ist nur zum Messen da, nicht zum Pruefen der
Auslieferung.

Aufruf aus der Repo-Wurzel:

    python3 werkzeuge/mess-server.py public 8098

Danach misst man gegen `http://127.0.0.1:8098/<pfad>/`.
Seit der Abschlusspruefung liefert er eine MOMENTAUFNAHME aus, keine
Live-Sicht auf das Verzeichnis. Grund: Waehrend eines Messdurchgangs wurde
`dist` neu gebaut (nachgewiesen: alle 29 Seiten mit derselben Aenderungszeit
mitten im Durchgang). In diesem Fenster lieferte der Server die Fehlerseite
von Pythons http.server — und kein Werkzeug des Projekts prueft, ob es
ueberhaupt die Seite gemessen hat. Eine Messung gegen eine Fehlerseite
meldet keine Befunde, und das sieht aus wie "bestanden".

Die Aufnahme entsteht ueber harte Verweise: Sie ist sofort da, belegt keinen
zusaetzlichen Platz, und ein spaeterer Neubau kann sie nicht mehr erreichen,
weil Astro `dist` loescht und neu anlegt, statt Dateien zu ueberschreiben.
"""
import atexit, gzip, os, shutil, sys, tempfile
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

PACKBAR = ('text/', 'application/javascript', 'application/json',
           'image/svg+xml', 'application/manifest+json')


class H(SimpleHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def send_head(self):
        pfad = self.translate_path(self.path)
        if os.path.isdir(pfad):
            if not self.path.endswith('/'):
                return super().send_head()
            pfad = os.path.join(pfad, 'index.html')
        if not os.path.isfile(pfad):
            return super().send_head()
        typ = self.guess_type(pfad)
        akzept = self.headers.get('Accept-Encoding', '')
        if 'gzip' not in akzept or not typ.startswith(PACKBAR):
            return super().send_head()
        with open(pfad, 'rb') as f:
            roh = f.read()
        paket = gzip.compress(roh, 6)
        self.send_response(200)
        self.send_header('Content-Type', typ)
        self.send_header('Content-Encoding', 'gzip')
        self.send_header('Content-Length', str(len(paket)))
        self.end_headers()
        import io
        return io.BytesIO(paket)

    def log_message(self, *a):
        pass


quelle = os.path.abspath(sys.argv[1])
if not os.path.isfile(os.path.join(quelle, 'index.html')):
    sys.exit(f'mess-server: {quelle}/index.html fehlt - erst bauen.')

# Momentaufnahme ueber harte Verweise, damit ein Neubau sie nicht erreicht.
aufnahme = tempfile.mkdtemp(prefix='mess-aufnahme-')
os.rmdir(aufnahme)
try:
    shutil.copytree(quelle, aufnahme, copy_function=os.link)
except OSError:
    # Harte Verweise gehen nicht ueber Dateisystemgrenzen - dann kopieren.
    shutil.copytree(quelle, aufnahme)
atexit.register(shutil.rmtree, aufnahme, True)

os.chdir(aufnahme)
ThreadingHTTPServer(('127.0.0.1', int(sys.argv[2])), H).serve_forever()
