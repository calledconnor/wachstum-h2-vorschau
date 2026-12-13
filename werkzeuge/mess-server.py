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
"""
import gzip, os, sys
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


os.chdir(sys.argv[1])
ThreadingHTTPServer(('127.0.0.1', int(sys.argv[2])), H).serve_forever()
