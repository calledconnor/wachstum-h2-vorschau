#!/bin/bash
# Abschlusspruefung, Paragraph 9: Lighthouse, drei Laeufe je Route und
# Formfaktor, damit ein Median gebildet werden kann. Keine erfundenen
# Werte - was hier nicht herauskommt, steht nirgends im Bericht.
set -u
PORT="${1:-8097}"
AUS="pruefung/final-qa/messwerte/lighthouse"
export CHROME_PATH=/opt/pw-browsers/chromium
ROUTEN="/ /raeume/ /shop/ /hrt/ /kontakt/ /datenschutz/"
for form in mobile desktop; do
  for weg in $ROUTEN; do
    name=$(echo "$weg" | sed 's|^/||; s|/$||; s|/|-|g'); [ -z "$name" ] && name=start
    for lauf in 1 2 3; do
      ziel="$AUS/${form}-${name}-${lauf}.json"
      [ -s "$ziel" ] && { echo "  schon da: $ziel"; continue; }
      npx --yes lighthouse@12 "http://127.0.0.1:${PORT}${weg}" \
        --quiet --output=json --output-path="$ziel" \
        --only-categories=performance,accessibility,best-practices,seo \
        --form-factor="$form" \
        $( [ "$form" = desktop ] && echo "--preset=desktop" ) \
        --chrome-flags="--headless=new --no-sandbox --disable-dev-shm-usage" \
        > /dev/null 2>&1
      if [ -s "$ziel" ]; then
        echo "  $form $name Lauf $lauf: fertig"
      else
        echo "  $form $name Lauf $lauf: FEHLGESCHLAGEN"
      fi
      sleep 2
    done
  done
done
echo "Lighthouse-Laeufe abgeschlossen."
