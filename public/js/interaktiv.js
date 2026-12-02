/* ==================================================================
   Interaktive Elemente. Jedes hat einen Zweck:
   Tagesfilter im Trainingsplan, Bilder gross ansehen, zurueck nach oben,
   Kontaktdaten kopieren.
   ================================================================== */
(function () {
  'use strict';

  /* ---------- 1. Trainingsplan nach Wochentag filtern ---------- */
  var plan = document.querySelector('.plan');
  if (plan) {
    var tage = Array.prototype.slice.call(plan.querySelectorAll('.plan-tag'));
    if (tage.length > 1) {
      var leiste = document.createElement('div');
      leiste.className = 'plan-filter';
      leiste.setAttribute('role', 'group');
      leiste.setAttribute('aria-label', 'Trainingsplan nach Wochentag filtern');

      function knopf(text, wert, aktiv) {
        var b = document.createElement('button');
        b.type = 'button';
        b.textContent = text;
        b.dataset.tag = wert;
        b.setAttribute('aria-pressed', aktiv ? 'true' : 'false');
        return b;
      }
      leiste.appendChild(knopf('Ganze Woche', '', true));
      tage.forEach(function (t) {
        var name = t.querySelector('h3') ? t.querySelector('h3').textContent.trim() : '';
        t.dataset.tag = name;
        leiste.appendChild(knopf(name.slice(0, 2), name, false));
      });
      plan.parentNode.insertBefore(leiste, plan);

      var zaehler = document.createElement('p');
      zaehler.className = 'plan-zaehler';
      zaehler.setAttribute('aria-live', 'polite');
      plan.parentNode.insertBefore(zaehler, plan);

      function filtern(wert) {
        var sichtbar = 0;
        tage.forEach(function (t) {
          var zeigen = !wert || t.dataset.tag === wert;
          t.hidden = !zeigen;
          if (zeigen) sichtbar += t.querySelectorAll('.plan-liste li').length;
        });
        Array.prototype.forEach.call(leiste.children, function (b) {
          b.setAttribute('aria-pressed', String(b.dataset.tag === wert));
        });
        zaehler.textContent = wert
          ? sichtbar + ' Trainingszeiten am ' + wert
          : sichtbar + ' Trainingszeiten in der Woche';
      }
      leiste.addEventListener('click', function (e) {
        var b = e.target.closest('button');
        if (b) filtern(b.dataset.tag);
      });
      filtern('');
    }
  }

  /* ---------- 2. Bilder gross ansehen ---------- */
  var grossBar = document.querySelectorAll(
    '.bilderband img, .angebot-bild img, .person-bilder img, .ueberuns-bild img'
  );
  if (grossBar.length) {
    var dlg = document.createElement('dialog');
    dlg.className = 'lupe';
    // Das Bild wird erst beim Oeffnen erzeugt. Ein leeres <img> im DOM
    // zaehlt sonst als kaputtes Bild.
    dlg.innerHTML =
      '<button type="button" class="lupe-zu" aria-label="Schließen">' +
      '<svg class="icon" aria-hidden="true"><use href="#i-close"/></svg></button>' +
      '<div class="lupe-flaeche"></div><p class="lupe-text"></p>';
    document.body.appendChild(dlg);
    var lupeFlaeche = dlg.querySelector('.lupe-flaeche');
    var lupeText = dlg.querySelector('.lupe-text');

    grossBar.forEach(function (im) {
      if (!im.getAttribute('alt')) return;          // rein dekorative Bilder auslassen
      im.classList.add('zoombar');
      im.setAttribute('tabindex', '0');
      im.setAttribute('role', 'button');
      im.setAttribute('aria-label', 'Bild vergrößern: ' + im.alt);
      function auf() {
        lupeFlaeche.innerHTML = '';
        var gross = document.createElement('img');
        gross.src = im.currentSrc || im.src;
        gross.alt = im.alt;
        lupeFlaeche.appendChild(gross);
        lupeText.textContent = im.alt;
        if (dlg.showModal) dlg.showModal();
      }
      im.addEventListener('click', auf);
      im.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); auf(); }
      });
    });
    function zu() { dlg.close(); }
    dlg.querySelector('.lupe-zu').addEventListener('click', zu);
    dlg.addEventListener('click', function (e) { if (e.target === dlg) zu(); });
    // Nach dem Schliessen das Bild wieder entfernen
    dlg.addEventListener('close', function () { lupeFlaeche.innerHTML = ''; });
  }

  /* ---------- 3. Zurück nach oben ---------- */
  if (document.body.scrollHeight > window.innerHeight * 3) {
    var hoch = document.createElement('button');
    hoch.type = 'button';
    hoch.className = 'nach-oben';
    hoch.setAttribute('aria-label', 'Zurück nach oben');
    hoch.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-chevron"/></svg>';
    document.body.appendChild(hoch);
    hoch.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      var ziel = document.querySelector('header a, .skip-link');
      if (ziel) ziel.focus({ preventScroll: true });
    });
    var an = false;
    window.addEventListener('scroll', function () {
      var soll = window.scrollY > window.innerHeight * 1.5;
      if (soll !== an) { an = soll; hoch.classList.toggle('sichtbar', soll); }
    }, { passive: true });
  }

  /* ---------- 4. Kontaktdaten kopieren ---------- */
  document.querySelectorAll('a[href^="mailto:"], a[href^="tel:"]').forEach(function (a) {
    if (a.closest('footer') || a.dataset.kopieren === 'nein') return;
    var wert = a.getAttribute('href').replace(/^(mailto:|tel:)/, '').split('?')[0];
    if (!wert) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'kopieren';
    b.title = 'Kopieren';
    b.setAttribute('aria-label', wert + ' kopieren');
    b.textContent = 'kopieren';
    a.insertAdjacentElement('afterend', b);
    b.addEventListener('click', function () {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(wert).then(function () {
        b.textContent = 'kopiert';
        b.classList.add('fertig');
        setTimeout(function () { b.textContent = 'kopieren'; b.classList.remove('fertig'); }, 1800);
      });
    });
  });
})();
