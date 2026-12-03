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

/* ------------------------------------------------------------------
   5. Wachstums-Szene: Tiefe und ein Knopf
   Drei Ebenen der Vektorszene folgen dem Zeiger und dem Scrollen
   unterschiedlich stark — daraus entsteht Raumwirkung. Der Knopf
   laesst alle Schmetterlinge zugleich aufsteigen. Wer
   "weniger Bewegung" eingestellt hat, bekommt eine ruhige Szene.
   ------------------------------------------------------------------ */
(function () {
  var ruhig = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var szenen = document.querySelectorAll('[data-szene]');
  if (!szenen.length || ruhig) return;

  szenen.forEach(function (szene) {
    var grenze = 16;                       /* hoechstens 16 px Versatz */
    var zeigerX = 0, zeigerY = 0, laeuft = false;

    function setze() {
      laeuft = false;
      szene.style.setProperty('--px', zeigerX.toFixed(1) + 'px');
      szene.style.setProperty('--py', zeigerY.toFixed(1) + 'px');
    }
    function anfordern() {
      if (!laeuft) { laeuft = true; requestAnimationFrame(setze); }
    }

    szene.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;        /* auf dem Handy stoert das */
      var r = szene.getBoundingClientRect();
      zeigerX = ((e.clientX - r.left) / r.width - .5) * 2 * grenze;
      zeigerY = ((e.clientY - r.top) / r.height - .5) * 2 * grenze;
      anfordern();
    });
    szene.addEventListener('pointerleave', function () {
      zeigerX = 0; zeigerY = 0; anfordern();
    });

    /* Scrollen: die Szene bekommt Tiefe, waehrend sie durchs Bild zieht */
    var sichtbar = false;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (eintraege) {
        sichtbar = eintraege[0].isIntersecting;
      }, { threshold: 0 }).observe(szene);
    } else { sichtbar = true; }

    var scrollLaeuft = false;
    window.addEventListener('scroll', function () {
      if (!sichtbar || scrollLaeuft) return;
      scrollLaeuft = true;
      requestAnimationFrame(function () {
        scrollLaeuft = false;
        var r = szene.getBoundingClientRect();
        var mitte = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
        szene.style.setProperty('--scroll', (mitte * -34).toFixed(1) + 'px');
      });
    }, { passive: true });
  });
})();

/* ------------------------------------------------------------------
   6. Hero zeigt, worauf man zeigt
   Die Leistungslisten auf der Startseite tragen je ein Foto. Es wird
   erst eingeblendet, wenn der Zeiger kurz auf einem Eintrag liegen
   bleibt — nicht schon beim blossen Darueberfahren. Beim Scrollen
   passiert gar nichts: sonst wechselt das Bild hektisch, nur weil die
   Seite unter einem stehenden Zeiger durchlaeuft. Genau das war der
   Fehler. Mit der Tastatur erscheint das Bild sofort, dort ist der
   Fokus eine bewusste Entscheidung.
   ------------------------------------------------------------------ */
(function () {
  var ebene = document.querySelector('.hero-wechsel');
  var links = document.querySelectorAll('[data-hero-bild]');
  if (!ebene || !links.length) return;
  if (window.matchMedia && window.matchMedia('(hover: none)').matches) return;

  var VERZUG = 380;   /* so lange muss der Zeiger ruhig liegen */
  var RUHE   = 350;   /* so lange nach dem letzten Scrollen bleibt es still */
  var warte = null, aus = null, scrollt = false, scrollAus = null;

  window.addEventListener('scroll', function () {
    scrollt = true;
    clearTimeout(warte);
    clearTimeout(scrollAus);
    scrollAus = setTimeout(function () { scrollt = false; }, RUHE);
  }, { passive: true });

  function zeige(a) {
    clearTimeout(aus);
    var quelle = a.getAttribute('data-hero-bild');
    if (ebene.getAttribute('src') !== quelle) {
      /* alt bleibt leer: die Ebene ist Kulisse, der Linktext daneben sagt
         schon, worum es geht. Haette sie einen alt-Text, wuerde der bei
         einem fehlenden Bild als grauer Text im Hero stehen. */
      ebene.setAttribute('src', quelle);
    }
    ebene.classList.add('sichtbar');
    ebene.dataset.fuer = quelle;
  }
  function verberge() {
    clearTimeout(warte);
    aus = setTimeout(function () { ebene.classList.remove('sichtbar'); }, 160);
  }

  links.forEach(function (a) {
    a.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse' || scrollt) return;
      if (ebene.dataset.fuer === a.getAttribute('data-hero-bild')
          && ebene.classList.contains('sichtbar')) return;     /* steht schon */
      clearTimeout(warte);
      warte = setTimeout(function () { if (!scrollt) zeige(a); }, VERZUG);
    });
    a.addEventListener('pointerleave', verberge);
    a.addEventListener('focus', function () { zeige(a); });
    a.addEventListener('blur', verberge);
  });
})();

/* ------------------------------------------------------------------
   7. Fotos neigen sich zum Zeiger
   Gilt fuer Personenfotos, Markenkacheln und Bilderbaender. Die
   Neigung ist klein (hoechstens 4 Grad), sie soll Raum andeuten, nicht
   auffallen. Beruehrung und „weniger Bewegung" bleiben aussen vor.
   ------------------------------------------------------------------ */
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.matchMedia && window.matchMedia('(hover: none)').matches) return;

  var auswahl = '.person-bilder img, .marke, .bilderband figure, .inhaltsbild, .angebot-bild';
  var felder = document.querySelectorAll(auswahl);
  if (!felder.length) return;

  var MAX = 4;   /* Grad */
  felder.forEach(function (el) {
    el.setAttribute('data-neigen', '');
    var warten = false;
    el.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch' || warten) return;
      warten = true;
      requestAnimationFrame(function () {
        warten = false;
        var r = el.getBoundingClientRect();
        var mx = (e.clientX - r.left) / r.width - .5;
        var my = (e.clientY - r.top) / r.height - .5;
        el.classList.add('neigt');
        el.style.setProperty('--ny', (mx * MAX * 2).toFixed(2) + 'deg');
        el.style.setProperty('--nx', (-my * MAX * 2).toFixed(2) + 'deg');
        el.style.setProperty('--nz', '8px');
      });
    });
    el.addEventListener('pointerleave', function () {
      el.classList.remove('neigt');
      el.style.setProperty('--nx', '0deg');
      el.style.setProperty('--ny', '0deg');
      el.style.setProperty('--nz', '0px');
    });
  });
})();

/* ------------------------------------------------------------------
   8. Hintergrund des Markenabschnitts
   Vier Ebenen bewegen sich beim Scrollen verschieden schnell. Die
   Live-Seite macht das mit background-attachment:fixed — das ruckelt
   und greift auf iOS gar nicht. Hier rechnet JavaScript einen Wert
   aus, CSS verteilt ihn auf die Ebenen.
   ------------------------------------------------------------------ */
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var abschnitt = document.querySelector('.marken');
  if (!abschnitt || !abschnitt.querySelector('.marken-grund')) return;

  var sichtbar = false, laeuft = false;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { sichtbar = e[0].isIntersecting; },
      { rootMargin: '150px' }).observe(abschnitt);
  } else { sichtbar = true; }

  function rechnen() {
    laeuft = false;
    var r = abschnitt.getBoundingClientRect();
    /* -1 wenn der Abschnitt unten hereinkommt, +1 wenn er oben verschwindet */
    var lage = (r.top + r.height / 2 - window.innerHeight / 2) / (window.innerHeight + r.height) * 2;
    abschnitt.style.setProperty('--grund-scroll', (lage * -120).toFixed(1) + 'px');
  }
  window.addEventListener('scroll', function () {
    if (!sichtbar || laeuft) return;
    laeuft = true; requestAnimationFrame(rechnen);
  }, { passive: true });
  rechnen();
})();

/* ------------------------------------------------------------------
   9. Markenkarten auf dem Handy seitlich wischbar
   Untereinander waren die vier Karten fast drei Bildschirme hoch. Auf
   schmalen Bildschirmen liegen sie nebeneinander in einer Wischleiste.
   Damit sie auch mit der Tastatur erreichbar bleibt, bekommt die
   Leiste dort tabindex und eine Beschriftung — aber nur dann, sonst
   waere es eine Fokusstation ohne Zweck.
   ------------------------------------------------------------------ */
(function () {
  var leiste = document.querySelector('.marken-grid');
  if (!leiste) return;
  var schmal = window.matchMedia('(max-width: 720px)');

  function setze() {
    if (schmal.matches) {
      leiste.setAttribute('tabindex', '0');
      leiste.setAttribute('role', 'group');
      leiste.setAttribute('aria-label', 'Unsere vier Bereiche, seitlich wischbar');
    } else {
      leiste.removeAttribute('tabindex');
      leiste.removeAttribute('role');
      leiste.removeAttribute('aria-label');
    }
  }
  setze();
  if (schmal.addEventListener) schmal.addEventListener('change', setze);
})();
