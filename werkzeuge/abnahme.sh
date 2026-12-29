#!/usr/bin/env bash
# Vollständiger Abnahmelauf (Abschlussprüfung, Abschnitt 21).
#
# Der Schnelllauf werkzeuge/pruefen.sh bleibt, was er ist: der kurze
# Durchgang nach jedem Paket. Dieses Skript ist der lange Durchgang vor
# einer Abnahme und vor jedem Push. Es baut, startet den Messserver,
# laesst alle Pruefwerkzeuge laufen und gibt am Ende eine einzige Zahl
# zurueck.
#
#   bash werkzeuge/abnahme.sh            alles
#   bash werkzeuge/abnahme.sh --schnell  ohne Browsermatrix (viel kuerzer)
#
# Kein Schritt sendet ein Formular ab, keiner ruft einen fremden Server.
set -uo pipefail
cd "$(dirname "$0")/.."

PORT="${MESS_PORT:-8097}"
SCHNELL=0
[ "${1:-}" = "--schnell" ] && SCHNELL=1
fehler=0
declare -a gescheitert=()

schritt() {
  local name="$1"; shift
  echo
  echo "== $name =="
  if "$@"; then
    echo "   bestanden"
  else
    echo "   FEHLGESCHLAGEN"
    fehler=1
    gescheitert+=("$name")
  fi
}

echo "== 0. bauen =="
npm run build >/dev/null 2>&1 || { echo "   Build fehlgeschlagen."; exit 1; }
echo "   $(find dist -name '*.html' | wc -l) Seiten gebaut"

# Messserver: nur starten, wenn keiner laeuft, und am Ende nur den
# eigenen wieder beenden.
eigener=""
if [ "$(curl -s -o /dev/null -w '%{http_code}' "http://127.0.0.1:$PORT/" 2>/dev/null || true)" != "200" ]; then
  python3 werkzeuge/mess-server.py dist "$PORT" >/dev/null 2>&1 &
  eigener=$!
  sleep 3
fi
aufraeumen() { [ -n "$eigener" ] && kill "$eigener" 2>/dev/null; }
trap aufraeumen EXIT

if [ "$(curl -s -o /dev/null -w '%{http_code}' "http://127.0.0.1:$PORT/" 2>/dev/null || true)" != "200" ]; then
  echo "Kein Messserver auf Port $PORT erreichbar. Abbruch."
  exit 1
fi

# --- ohne Browser ---------------------------------------------------
schritt "1. html-validate" bash -c \
  "npx --yes html-validate --config werkzeuge/htmlvalidate.json --formatter=text 'dist/**/*.html'"
schritt "2. interne Links"    python3 werkzeuge/links-pruefen.py
schritt "3. Text-Waechter"    python3 werkzeuge/text-waechter.py
schritt "4. Faktenpruefung"   python3 werkzeuge/fakten-pruefen.py
schritt "5. Vorlagenreste"    python3 werkzeuge/vorlagenreste-pruefen.py

# --- mit Browser ----------------------------------------------------
schritt "6. eingefrorene Zeitleisten" node werkzeuge/zeitleisten-pruefen.cjs "$PORT"
schritt "7. axe-core (WCAG 2.2 AA)"   node werkzeuge/axe-pruefen.cjs "$PORT"
schritt "8. Layout und Ueberlauf"     node werkzeuge/layout-pruefen.cjs "$PORT"
schritt "9. Abschneiden (3 Engines)" node werkzeuge/abschneiden-pruefen.cjs "$PORT"
schritt "10. Bildgroessen"             node werkzeuge/bildgroessen-pruefen.cjs "$PORT"
schritt "11. Trefferflaechen" node werkzeuge/trefferflaechen-pruefen.cjs "$PORT"
schritt "12. Kontrast"                 node werkzeuge/kontrast-pruefen.cjs "$PORT"
schritt "13. Schriftgroessen"          node werkzeuge/schrift-pruefen.cjs "$PORT"
schritt "14. CSP"                     node werkzeuge/csp-pruefen.cjs "$PORT"
schritt "15. fremde Server"           node werkzeuge/netz-pruefen.cjs "$PORT"
schritt "16. Bewegung"                node werkzeuge/bewegung-pruefen.cjs "$PORT"
schritt "17. Bedienung"               node werkzeuge/bedienung-pruefen.cjs "$PORT"
schritt "18. Suchmaschinen"           node werkzeuge/seo-pruefen.cjs "$PORT"

if [ "$SCHNELL" = 0 ]; then
  # Browsermatrix: Chromium, Firefox und WebKit ueber alle Routen.
  # Braucht die drei Engines; fehlen sie, scheitert der Schritt sichtbar,
  # statt stillschweigend uebersprungen zu werden.
  for breite in 390 1280; do
    schritt "19. Browsermatrix $breite px" node werkzeuge/browsermatrix.cjs "$PORT" "$breite"
  done
fi

echo
echo "===================================================================="
if [ "$fehler" = 0 ]; then
  echo "Abnahmelauf: alles bestanden."
else
  echo "Abnahmelauf: ${#gescheitert[@]} Schritt(e) fehlgeschlagen:"
  for g in "${gescheitert[@]}"; do echo "   - $g"; done
fi
echo "===================================================================="
exit $fehler
