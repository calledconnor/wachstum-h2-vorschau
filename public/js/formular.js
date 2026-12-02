/* ------------------------------------------------------------------
   Formulare ohne Drittanbieter
   Die Seite ruft keinen externen Formulardienst auf. Beide Formulare
   (Kontakt, Ferienprogramm-Anmeldung) oeffnen das Mailprogramm des
   Besuchers mit fertig ausgefuelltem Text an info@wachstum-h2.de.
   Ohne JavaScript greift das action="mailto:..." des Formulars.
   Sobald ein eigenes Backend steht (siehe OFFEN.md B-1), wird hier
   nur das Ziel getauscht.
   ------------------------------------------------------------------ */
(function () {
  var formulare = document.querySelectorAll('form[data-formular="mailto"]');
  if (!formulare.length) return;

  function beschriftung(feld) {
    if (feld.id) {
      var l = document.querySelector('label[for="' + feld.id + '"]');
      if (l) return l.textContent.trim().replace(/\s+/g, ' ');
    }
    var p = feld.closest('label');
    if (p) return p.textContent.trim().replace(/\s+/g, ' ');
    return feld.name || '';
  }

  formulare.forEach(function (form) {
    var ziel = form.getAttribute('data-ziel') || 'info@wachstum-h2.de';
    var betreff = form.getAttribute('data-betreff') || 'Nachricht über die Webseite';
    var hinweis = form.querySelector('.form-note');

    form.addEventListener('submit', function (e) {
      if (!form.checkValidity()) return; /* Browser zeigt seine eigene Meldung */
      e.preventDefault();

      var zeilen = [];
      form.querySelectorAll('input, select, textarea').forEach(function (feld) {
        if (feld.type === 'hidden' || feld.type === 'submit' || !feld.name) return;
        var wert = feld.type === 'checkbox' ? (feld.checked ? 'ja' : 'nein') : feld.value.trim();
        if (!wert) return;
        zeilen.push(beschriftung(feld) + ': ' + wert);
      });

      var link = 'mailto:' + ziel +
        '?subject=' + encodeURIComponent(betreff) +
        '&body=' + encodeURIComponent(zeilen.join('\n'));

      window.location.href = link;

      /* Ein Erfolgsfeld, falls die Seite eines mitbringt — sonst nur der
         Hinweis unter dem Formular. Beides sagt dasselbe: die Mail ist
         vorbereitet, abgeschickt wird sie vom Mailprogramm. */
      var erfolg = form.getAttribute('data-erfolg')
        ? document.querySelector(form.getAttribute('data-erfolg')) : null;
      if (erfolg) {
        form.style.display = 'none';
        form.classList.add('hidden');
        if (hinweis) hinweis.style.display = 'none';
        erfolg.style.display = 'flex';
        erfolg.classList.add('show', 'in');
        erfolg.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if (hinweis) {
        hinweis.textContent = 'Dein Mailprogramm öffnet sich mit der fertigen Nachricht. ' +
          'Falls nicht: schreib direkt an ' + ziel + '.';
      }
      form.dispatchEvent(new CustomEvent('formular:gesendet', { bubbles: true }));
    });
  });
})();
