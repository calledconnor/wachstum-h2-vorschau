#!/usr/bin/env bash
# Schnelllauf nach jedem Paket (Masterprompt Runde 15, Abschnitt 9).
# Aufruf: bash werkzeuge/pruefen.sh
set -uo pipefail
cd "$(dirname "$0")/.."
fehler=0

echo "== 1. html-validate =="
if npx --yes html-validate --config werkzeuge/htmlvalidate.json \
       --formatter=text 'dist/**/*.html' 2>&1 | tee /tmp/hv.txt | tail -20; then
  echo "   0 Fehler"
else
  fehler=1
fi

echo
echo "== 2. interne Links =="
python3 werkzeuge/links-pruefen.py || fehler=1

echo
echo "== 3. Text-Waechter =="
python3 werkzeuge/text-waechter.py || fehler=1

echo
echo "== 4. Faktenpruefung =="
python3 werkzeuge/fakten-pruefen.py || fehler=1

echo
echo "== 5. eingefrorene Zeitleisten =="
# Braucht den Messserver. Laeuft er nicht, wird der Schritt uebersprungen
# statt falschen Alarm zu schlagen.
port="${MESS_PORT:-8097}"
if [ "$(curl -s -o /dev/null -w '%{http_code}' "http://127.0.0.1:$port/" || true)" = "200" ]; then
  node werkzeuge/zeitleisten-pruefen.cjs "$port" || fehler=1
else
  echo "   uebersprungen: kein Messserver auf Port $port."
  echo "   starten mit: python3 werkzeuge/mess-server.py dist $port &"
fi

echo
if [ "$fehler" = 0 ]; then echo "Schnelllauf: alles sauber."; else echo "Schnelllauf: Befunde oben."; fi
exit $fehler
