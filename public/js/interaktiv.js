/* ==================================================================
   Interaktive Elemente. Jedes hat einen Zweck:
   Tagesfilter im Trainingsplan, Bilder gross ansehen, zurueck nach oben,
   Kontaktdaten kopieren.
   ================================================================== */
/* ---------- 0. Echte Hoehe der Kopfzeile ----------
   Runde 19, E15: --kopfhoehe stand fest auf 76px. Die Kopfzeile ist das
   nicht: bei grosser Schriftgroesse, bei 200 Prozent Zoom und im
   Querformat eines kleinen Geraets wird sie hoeher oder niedriger. Alles,
   was unter ihr einrastet - die Abschnittsleiste, der Abstand ueber einem
   angesprungenen Anker - lag dann daneben. Hier wird einmal gemessen und
   bei jeder Aenderung nachgemessen. Ohne JavaScript bleibt der Rueckfall
   aus tokens.css stehen, und der stimmt im Normalfall.

   Abschlusspruefung, D-001: Dieselbe Rechnung braucht die Bereichsleiste
   im Shop. Sie klebt unter der Kopfzeile, und der Anker eines Abschnitts
   muss unter beiden landen. Statt ihre Hoehe im Stilblatt festzuschreiben
   wird sie hier mitgemessen - eine Mechanik fuer beide Leisten. */
(function () {
  'use strict';
  if (typeof ResizeObserver === 'undefined') return;

  function miss(wahl, name) {
    var el = document.querySelector(wahl);
    if (!el) return;
    var letzte = 0;
    new ResizeObserver(function () {
      var h = Math.round(el.getBoundingClientRect().height);
      if (!h || h === letzte) return;
      letzte = h;
      document.documentElement.style.setProperty(name, h + 'px');
    }).observe(el);
  }

  miss('.site-header', '--kopfhoehe');
  miss('.shop-catnav', '--leistenhoehe');
})();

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

  /* ---------- 3. Zurück nach oben ----------------------------------
     Runde 16 B4: erscheint erst nach zwei Bildschirmhoehen und
     verschwindet wieder, sobald der Seitenfuss im Bild ist. So liegt er
     nie ueber den Links im Fuss - genau das war am Handy der Fall. */
  if (document.body.scrollHeight > window.innerHeight * 3) {
    var hoch = document.createElement('button');
    hoch.type = 'button';
    hoch.className = 'nach-oben';
    /* Nachpruefung: Der Textlink im Seitenfuss verschwand ab 1120 px immer,
       dieser Knopf entsteht aber erst ueber dreifacher Fensterhoehe.
       Dazwischen klaffte eine Luecke: Gemessen hatten 7 von 29 Seiten ab
       1120 px GAR KEINEN Weg zurueck nach oben - /impressum/,
       /kindertanz-yoga/ und /zahlungsweisen/ bei 2,7- bis 2,8-facher
       Fensterhoehe, also nach langem Scrollen. Diese Marke sagt dem
       Stylesheet, dass es den Link nun wirklich ersetzen darf. Ohne
       JavaScript entsteht sie nie, und der Link bleibt stehen. */
    document.documentElement.classList.add('hat-oben-knopf');
    hoch.setAttribute('aria-label', 'Zurück nach oben');
    hoch.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-chevron"/></svg>';
    document.body.appendChild(hoch);
    hoch.addEventListener('click', function () {
      window.scrollTo(0, 0);
      var ziel = document.querySelector('header a, .skip-link');
      if (ziel) ziel.focus({ preventScroll: true });
    });

    /* Abschlusspruefung, I-010: Hier wurde der Knopf ausgeblendet, sobald
       der Seitenfuss ins Bild kam. Der Gedanke dahinter: im Fuss steht ja
       der Textlink "Nach oben". Der ist ab 1120 px aber auf display:none -
       und der schwebende Knopf gibt es erst ab 1120 px. Also war am
       Seitenende, wo man ihn am noetigsten braucht, gar nichts da. Auf
       allen 30 Seiten, in allen drei Engines.

       Der Knopf sitzt ohnehin ausserhalb der Inhaltsspalte
       (inset-inline-end rechnet (100vw - --max) / 2 - 56px) und liegt
       damit auch ueber dem Fuss ueber nichts. Er bleibt jetzt stehen. */
    var an = false;
    function pruefe() {
      var soll = window.scrollY > window.innerHeight * 2;
      if (soll !== an) { an = soll; hoch.classList.toggle('sichtbar', soll); }
    }
    window.addEventListener('scroll', pruefe, { passive: true });
    pruefe();
  }

  /* ---------- 4. Kontaktdaten kopieren ---------- */
  document.querySelectorAll('a[href^="mailto:"], a[href^="tel:"]').forEach(function (a) {
    /* Nur neben nackten Kontaktangaben, nicht neben Handlungsknoepfen:
       dort will man schreiben, nicht die Adresse abschreiben. */
    if (a.closest('footer') || a.dataset.kopieren === 'nein') return;
    if (a.classList.contains('btn')) return;
    var wert = a.getAttribute('href').replace(/^(mailto:|tel:)/, '').split('?')[0];
    if (!wert) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'kopieren';
    b.title = 'Kopieren';
    b.setAttribute('aria-label', wert + ' kopieren');
    b.textContent = 'kopieren';
    /* Abschlusspruefung R21, KOPIER-01: Der Knopf kam direkt hinter den
       Link - und damit VOR den Satzpunkt. Am Handy rutscht der Knopf in
       die naechste Zeile, und der Punkt stand dann allein dahinter:
       "Oder schreib an info@wachstum-h2.de" / "[kopieren] ."
       Gemessen auf /ferienprogramm/ und /kontakt/. Das Satzzeichen
       gehoert an den Link, der Knopf dahinter. */
    var ziel = a;
    var nach = a.nextSibling;
    if (nach && nach.nodeType === 3) {
      var treffer = nach.textContent.match(/^[.,;:!?)\]]+/);
      if (treffer) {
        /* Der Link ist inline-flex (44-px-Trefferflaeche, siehe
           komponenten.css). Nach so einem Kasten darf der Browser immer
           umbrechen - ein geschuetztes Leerzeichen hilft da nicht. Nur
           white-space:nowrap auf einer gemeinsamen Huelle haelt Link und
           Satzzeichen zusammen. Der Knopf bleibt ausserhalb und darf
           umbrechen; er traegt keine Bedeutung im Satz. */
        var huelle = document.createElement('span');
        huelle.className = 'satzende';
        a.parentNode.insertBefore(huelle, a);
        huelle.appendChild(a);
        nach.textContent = nach.textContent.slice(treffer[0].length);
        huelle.appendChild(document.createTextNode(treffer[0]));
        ziel = huelle;
      }
    }
    ziel.after(b);
    /* Abschlusspruefung, I-007: Hier fehlte das .catch(). Scheitert
       writeText - kein sicherer Kontext, Berechtigung verweigert,
       Zwischenablage vom System belegt -, blieb die Beschriftung auf
       "kopieren" stehen. Der Besucher hielt die Adresse fuer kopiert,
       fuegte ein und bekam etwas anderes oder nichts. Dazu blieb ein
       unbehandelter Fehler zurueck: ueber alle 29 Seiten gezaehlt 78
       Stueck, auf /raeume/ bis zu 21 in einem einzigen Seitenbesuch.
       Gemessen in allen drei Engines.

       Jetzt sagt der Knopf, was wirklich war. Klappt es nicht, markiert
       er die Adresse im Text, damit man sie von Hand kopieren kann -
       das ist der Weg, der ohne Zwischenablage-Berechtigung immer
       funktioniert. */
    function zurueck() {
      setTimeout(function () {
        b.textContent = 'kopieren';
        b.classList.remove('fertig', 'misslungen');
      }, 2600);
    }
    b.addEventListener('click', function () {
      function vonHand() {
        b.textContent = 'bitte selbst kopieren';
        b.classList.add('misslungen');
        try {
          var r = document.createRange();
          r.selectNodeContents(a);
          var aus = window.getSelection();
          if (aus) { aus.removeAllRanges(); aus.addRange(r); }
        } catch (e) { /* Auswaehlen ist die Zugabe, nicht die Aussage. */ }
        zurueck();
      }
      if (!navigator.clipboard || !navigator.clipboard.writeText) { vonHand(); return; }
      /* Nachpruefung: Das .then(ok, vonHand) oben faengt eine ABGELEHNTE
         Zusage ab - aber nicht den Fall, dass writeText schon beim Aufruf
         wirft. Das tut es, wenn das Dokument die Berechtigung fuer die
         Zwischenablage per Permissions-Policy nicht hat oder der Aufruf
         nicht als Nutzergeste gilt. Dann blieb die Beschriftung auf
         "kopieren" stehen und je Klick blieben ein bis zwei unbehandelte
         Seitenfehler zurueck - gemessen in allen drei Engines. Derselbe
         Fehler wie vorher, nur eine Ebene frueher. */
      var zusage;
      try {
        zusage = navigator.clipboard.writeText(wert);
      } catch (e) {
        vonHand();
        return;
      }
      if (!zusage || typeof zusage.then !== 'function') { vonHand(); return; }
      zusage.then(function () {
        b.textContent = 'kopiert';
        b.classList.add('fertig');
        zurueck();
      }, vonHand);
    });
  });
})();

/* ------------------------------------------------------------------
   5. Hero zeigt, worauf man zeigt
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
