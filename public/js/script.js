(function(){
  "use strict";

  /* ---------- Mobile-Menü ----------
     Das geschlossene Menue steht im HTML auf aria-hidden="true" und inert.
     Dadurch ist es weder fuer die Tastatur noch fuer einen Screenreader
     erreichbar, solange es zu ist. Beim Oeffnen fallen beide Zustaende weg,
     der Fokus wandert in das Menue und kehrt beim Schliessen auf den
     Menueknopf zurueck. Escape schliesst.

     Fixrunde B-009: Solange das Menue offen ist, wird alles andere im
     Dokument inert gesetzt. Damit kommt die Tabulatortaste nicht mehr
     hinter das Menue in die Seite dahinter — ohne eine eigene
     Fokusfalle, die der Browser besser kann. Das Menue fuellt den
     ganzen Bildschirm, es gibt also keine Flaeche daneben, auf die man
     klicken koennte; der sichtbare Schliessweg ist das Kreuz oben
     rechts, dazu Escape.

     Ohne JavaScript bleibt das Menue zu. Der Seitenfuss fuehrt jede
     Seite auf, die Navigation ist also auch dann vollstaendig; der
     Knopf, der ohne JavaScript nichts tun wuerde, wird per noscript
     ausgeblendet (siehe Grundlayout.astro). */
  var toggle = document.querySelector('.nav-toggle');
  var mobileMenu = document.querySelector('.mobile-menu');
  var mobileClose = document.querySelector('.mobile-menu-close');
  var stillgelegt = [];

  function hintergrundStilllegen(){
    stillgelegt = Array.prototype.filter.call(document.body.children, function(el){
      return el !== mobileMenu && !el.hasAttribute('inert');
    });
    stillgelegt.forEach(function(el){ el.setAttribute('inert', ''); });
  }
  function hintergrundWecken(){
    stillgelegt.forEach(function(el){ el.removeAttribute('inert'); });
    stillgelegt = [];
  }

  function menueOeffnen(){
    mobileMenu.classList.add('open');
    mobileMenu.removeAttribute('inert');
    mobileMenu.setAttribute('aria-hidden', 'false');
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    hintergrundStilllegen();
    var ziel = mobileClose || mobileMenu.querySelector('a');
    if (ziel) ziel.focus();
  }
  function menueSchliessen(fokusZurueck){
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('inert', '');
    mobileMenu.setAttribute('aria-hidden', 'true');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    hintergrundWecken();
    if (fokusZurueck && toggle) toggle.focus();
  }

  if (toggle && mobileMenu) {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', 'mobilmenue');
    mobileMenu.id = mobileMenu.id || 'mobilmenue';
    toggle.addEventListener('click', menueOeffnen);
    if (mobileClose) mobileClose.addEventListener('click', function(){ menueSchliessen(true); });
    mobileMenu.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){ menueSchliessen(false); });
    });
    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) menueSchliessen(true);
    });
  }

  /* Scroll-Reveal liegt in src/scripts/bewegung.ts. */


  /* ---------- Tracking-Stub ----------
     Platzhalter fuer GA4 (oder Matomo), analog zur Ferienprogramm-Seite.
     Runde 19, B-R19-05: Ohne eingebundenes Analysewerkzeug schrieb dieser
     Stub bei jedem Klick in die Konsole des Besuchers. Es ist derzeit
     keins eingebunden, also schrieb er immer. Jetzt tut er schlicht
     nichts, bis es eines gibt. */
  function trackEvent(name, params){
    if (window.gtag) { window.gtag('event', name, params || {}); }
  }
  document.querySelectorAll('[data-track]').forEach(function(el){
    el.addEventListener('click', function(){
      trackEvent(el.getAttribute('data-track'), { label: el.getAttribute('data-label') || el.textContent.trim() });
    });
  });
})();

/* ---------- Video erst nach Klick ----------
   Beim Laden der Seite wird nichts von YouTube geholt. Erst der Klick
   erzeugt den iframe, und zwar ueber youtube-nocookie.com. */
(function(){
  document.querySelectorAll('[data-video]').forEach(function(rahmen){
    var knopf = rahmen.querySelector('.video-start');
    if (!knopf) return;
    knopf.addEventListener('click', function(){
      var id = rahmen.getAttribute('data-video');
      // Nur die elf Zeichen, die YouTube fuer eine Video-Kennung vergibt.
      // Der Wert kommt aus unserem eigenen Markup; die Pruefung kostet
      // nichts und schliesst aus, dass er je woanders landet.
      if (!/^[A-Za-z0-9_-]{11}$/.test(id || '')) return;
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
      f.title = rahmen.getAttribute('data-titel') || 'Video';
      f.allow = 'accelerometer; autoplay; encrypted-media; picture-in-picture';
      f.allowFullscreen = true;
      f.setAttribute('loading','lazy');
      rahmen.innerHTML = '';
      rahmen.appendChild(f);
    });
  });
})();

/* ---------- Untermenue der Kopfzeile mit Escape schliessen ----------
   Abschlusspruefung, B-001: Das Untermenue oeffnet jetzt auch bei
   Tastaturfokus (komponenten.css, :focus-within). WCAG 1.4.13 verlangt
   zusaetzlich, dass ein so eingeblendeter Inhalt abweisbar ist, ohne
   den Zeiger oder den Fokus zu bewegen. Escape setzt dafuer einen
   Riegel; er faellt, sobald der Fokus das Untermenue verlaesst oder
   jemand es wieder betritt. Ohne JavaScript bleibt die Bedienung per
   Maus und Tastatur vollstaendig erhalten - nur das Abweisen fehlt. */
(function () {
  'use strict';
  var RIEGEL = 'data-untermenue-zu';
  document.querySelectorAll('.site-nav .has-sub').forEach(function (eintrag) {
    eintrag.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Escape') return;
      if (!eintrag.contains(document.activeElement)) return;
      eintrag.setAttribute(RIEGEL, '');
      /* Der Fokus wandert auf den Elternlink: von dort kommt man mit
         Tab weiter, ohne noch einmal durch die elf Links zu laufen. */
      var eltern = eintrag.querySelector(':scope > a');
      if (eltern) eltern.focus();
      ev.stopPropagation();
    });
    /* Riegel faellt, sobald der Fokus den Eintrag ganz verlaesst. */
    eintrag.addEventListener('focusout', function () {
      window.setTimeout(function () {
        if (!eintrag.contains(document.activeElement)) eintrag.removeAttribute(RIEGEL);
      }, 0);
    });
    /* Und auch, wenn jemand mit der Maus wieder hineinfaehrt. */
    eintrag.addEventListener('mouseenter', function () {
      eintrag.removeAttribute(RIEGEL);
    });
  });
})();
