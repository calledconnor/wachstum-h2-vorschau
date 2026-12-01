(function(){
  "use strict";

  /* ---------- Mobile-Menü ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var mobileMenu = document.querySelector('.mobile-menu');
  var mobileClose = document.querySelector('.mobile-menu-close');
  if (toggle && mobileMenu) {
    toggle.addEventListener('click', function(){ mobileMenu.classList.add('open'); document.body.style.overflow = 'hidden'; });
  }
  if (mobileClose && mobileMenu) {
    mobileClose.addEventListener('click', function(){ mobileMenu.classList.remove('open'); document.body.style.overflow = ''; });
  }
  document.querySelectorAll('.mobile-menu a').forEach(function(a){
    a.addEventListener('click', function(){ mobileMenu.classList.remove('open'); document.body.style.overflow = ''; });
  });

  /* Scroll-Reveal liegt jetzt in js/bewegung.js */


  /* ---------- Tracking-Stub ----------
     Platzhalter fuer GA4 (oder Matomo), analog zur Ferienprogramm-Seite. */
  function trackEvent(name, params){
    params = params || {};
    if (window.gtag) { window.gtag('event', name, params); }
    else { console.log('[track]', name, params); }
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
