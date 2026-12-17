/* ==================================================================
   Seitenlogik des Ferienprogramms.

   Drei kleine Dinge, mehr nicht:
     1. Filter nach Zielgruppe
     2. Kinderfelder im Formular ein- und ausblenden
     3. Bestaetigungszeile "Dein Angebot: …"

   Die Preise stehen nicht mehr hier. Sie stecken als data-preis an den
   Optionen und kommen aus data/ferien.json — eine Quelle, kein
   zweiter Stand, der veralten kann.

   Das Tracking-Geruest von frueher ist raus (Masterprompt Abschnitt
   10: keine Tracking-Skripte). Das Einblenden beim Scrollen macht
   js/bewegung.js fuer die ganze Seite.
   ================================================================== */
(function () {
  'use strict';

  /* ---------- 1. Filter nach Zielgruppe ---------- */
  var schalter = document.querySelectorAll('.ferien-schalter');
  var angebote = document.querySelectorAll('.ferien-angebot[data-gruppe]');
  var listen = document.querySelectorAll('[data-gruppe-liste]');

  schalter.forEach(function (s) {
    s.addEventListener('click', function () {
      var filter = s.dataset.filter;
      schalter.forEach(function (x) {
        x.setAttribute('aria-pressed', String(x === s));
      });
      angebote.forEach(function (ang) {
        ang.hidden = !(filter === 'alle' || ang.dataset.gruppe === filter);
      });
      /* Eine Gruppe, in der nichts mehr steht, braucht auch keine
         Ueberschrift mehr. */
      listen.forEach(function (liste) {
        var leer = filter !== 'alle' && liste.dataset.gruppeListe !== filter;
        liste.hidden = leer;
        var kopf = liste.previousElementSibling;
        if (kopf && kopf.classList.contains('ferien-gruppe')) kopf.hidden = leer;
      });
    });
  });

  /* ---------- 2. und 3. Formular ---------- */
  var auswahl = document.getElementById('f-programm');
  var kindFelder = document.getElementById('kind-felder');
  var bestaetigung = document.getElementById('programm-bestaetigung');
  if (!auswahl) return;

  function abgleichen() {
    var opt = auswahl.selectedOptions[0];
    var gewaehlt = opt && opt.value;

    if (kindFelder) kindFelder.hidden = !(opt && opt.dataset.kinder === 'ja');

    if (bestaetigung) {
      if (gewaehlt && opt.dataset.preis) {
        bestaetigung.textContent = 'Dein Angebot: ' + opt.value + ' · ' + opt.dataset.preis;
        bestaetigung.hidden = false;
      } else {
        bestaetigung.hidden = true;
      }
    }
  }

  auswahl.addEventListener('change', abgleichen);
  abgleichen();
})();
