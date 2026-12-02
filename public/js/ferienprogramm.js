/* Seitenlogik des Ferienprogramms. Lag frueher inline in der Seite;
   ausgelagert, damit die Inhaltssicherheitsregel (CSP) keine
   Inline-Skripte erlauben muss und der Browser die Datei zwischenspeichern kann. */
(function(){
  "use strict";

  /* ---------- Tracking-Stub ----------
     Platzhalter für GA4 (oder Matomo). Sobald eine echte Measurement-ID
     vorliegt, hier das gtag.js-Snippet einbinden — trackEvent() ruft dann
     automatisch gtag('event', ...) auf. Bis dahin nur Konsolen-Log, damit
     sich der Funnel schon jetzt testen lässt.
  ------------------------------------- */
  function trackEvent(name, params){
    params = params || {};
    if (window.gtag) { window.gtag('event', name, params); }
    console.log('[WH2 Tracking]', name, params);
  }
  trackEvent('page_view', {page:'ferienprogramm'});

  document.querySelectorAll('[data-track]').forEach(function(el){
    el.addEventListener('click', function(){
      var name = el.getAttribute('data-track');
      var extra = el.dataset.offer ? {offer: el.dataset.offer} : {};
      trackEvent(name, extra);
    });
  });

  /* ---------- Audience-Filter ---------- (wirkt direkt auf jede Karte,
     unabhängig davon, in welcher Saison/Woche sie steckt) */
  var chips = document.querySelectorAll('.toggle-chip');
  var audienceCards = document.querySelectorAll('.offer-card[data-audience]');
  chips.forEach(function(chip){
    chip.addEventListener('click', function(){
      chips.forEach(function(c){ c.setAttribute('aria-pressed','false'); });
      chip.setAttribute('aria-pressed','true');
      var filter = chip.dataset.filter;
      audienceCards.forEach(function(card){
        card.style.display = (filter==='alle' || card.dataset.audience===filter) ? '' : 'none';
      });
    });
  });

  /* ---------- Saison-Akkordeon: immer nur eins gleichzeitig offen, egal ob per Klick
     auf die Zusammenfassung oder per Saison-Kachel geöffnet — das `name`-Attribut regelt
     das nativ, dieser Handler sorgt zusätzlich dafür, dass es auch beim programmatischen
     Öffnen (Klick auf die Ferienzeiten-Kachel oben) einheitlich funktioniert. ---------- */
  var allSeasonBlocks = document.querySelectorAll('.season-block');
  allSeasonBlocks.forEach(function(block){
    block.addEventListener('toggle', function(){
      if (!block.open) return;
      allSeasonBlocks.forEach(function(other){
        if (other !== block) other.open = false;
      });
    });
  });

  /* ---------- Saison-Kacheln öffnen den passenden Akkordeon-Block ---------- */
  document.querySelectorAll('.js-season-link').forEach(function(link){
    link.addEventListener('click', function(e){
      var target = document.getElementById(link.dataset.target);
      if (!target) return;
      e.preventDefault();
      target.open = true;
      target.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });

  /* ---------- mailto-Kurzoption pro Angebot, mit vorbereiteter Betreffzeile ----------
     Normalerweise info@wachstum-h2.de, aber pro Angebot per data-mailto-to auf die
     zuständige Person umleitbar (z. B. Barbara Nissen bei Klangschalen). ---------- */
  document.querySelectorAll('[data-mailto-offer]').forEach(function(a){
    var subject = 'Anfrage Ferienprogramm – ' + a.dataset.mailtoOffer;
    var to = a.dataset.mailtoTo || 'info@wachstum-h2.de';
    a.href = 'mailto:' + to + '?subject=' + encodeURIComponent(subject);
  });

  /* ---------- Kind-Felder nur bei Kinder-Angeboten, plus Bestätigungszeile
     "Dein Angebot: ..." — damit nach dem Sprung von einer Kachel klar sichtbar
     ist, dass wirklich das richtige Angebot vorausgewählt wurde. ---------- */
  var kidOffers = ['KiYo – Kindertanz & Yoga','Kindertanz-Workshop','KiYo-Schnupperstunde','Ringen & Raufen','Power Kids','Mitschnacken durch Fremde','Muay Thai','Defence-Kennenlernstunde'];
  var offerPrices = {
    'Ringen & Raufen': '35 € / Kind',
    'Kindertanz-Workshop': '15 € / Kind',
    'KiYo-Schnupperstunde': 'Preis folgt',
    'KiYo – Kindertanz & Yoga': '34 € / Monat',
    'Power Kids': '80 € / 3 Termine (65 € für Mitglieder)',
    'Mitschnacken durch Fremde': '9 € / Person',
    'Muay Thai': '10 €',
    'Defence-Kennenlernstunde': '15 € / Person',
    'Selbstschutz für Frauen & Mädchen': '49 €',
    'Klangschalen': '15 € / Teilnehmer',
    'Selbstschutz für Senioren': '49 €',
    'Elternworkshops': '25 €',
    'Waldbaden': '49 €'
  };
  var programmSelect = document.getElementById('f-programm');
  var kidFields = document.getElementById('kid-fields');
  var programmConfirm = document.getElementById('programm-confirm');
  function syncKidFields(){
    kidFields.style.display = kidOffers.indexOf(programmSelect.value) > -1 ? '' : 'none';
    if (programmSelect.value && offerPrices[programmSelect.value]) {
      programmConfirm.querySelector('span').textContent = 'Dein Angebot: ' + programmSelect.value + ' · ' + offerPrices[programmSelect.value];
      programmConfirm.style.display = 'flex';
    } else {
      programmConfirm.style.display = 'none';
    }
  }
  programmSelect.addEventListener('change', syncKidFields);
  syncKidFields();

  /* Vorbefüllen, wenn über eine Angebotskarte gesprungen wurde */
  document.querySelectorAll('[data-offer]').forEach(function(btn){
    btn.addEventListener('click', function(){
      if (btn.dataset.offer) {
        programmSelect.value = btn.dataset.offer;
        syncKidFields();
      }
    });
  });

  /* Das Absenden erledigt js/formular.js fuer alle Formulare gleich.
     Hier bleibt nur die Zaehlung des Ereignisses. */
  var form = document.getElementById('signup-form');
  if (form) form.addEventListener('formular:gesendet', function () {
    trackEvent('anmeldung_absenden', { programm: programmSelect.value });
  });

  /* ---------- Scroll-Reveal ---------- */
  // Gestaffelte Verzögerung pro Element, basierend auf seiner Position unter den
  // .reveal-Geschwistern im selben Elternelement — dadurch erscheinen Karten/Zeilen
  // einer Gruppe nacheinander statt alle gleichzeitig als ein Block. Auf 6 Schritte
  // gedeckelt, damit auch eine 7er-Liste nicht ewig braucht, bis alles sichtbar ist.
  //
  // Reines Polish-Feature — darf den Inhalt nie dauerhaft unsichtbar lassen. Deshalb:
  // (1) alles läuft in try/catch, falls IntersectionObserver mal nicht verfügbar ist,
  // (2) ein harter Sicherheits-Timeout zeigt nach 1,2s garantiert alles, was aus
  // irgendeinem Grund (z. B. ein Browser, der für bereits sichtbare Elemente beim
  // Beobachtungsstart nicht zuverlässig auslöst) noch nicht erschienen ist.
  function revealAll(){
    document.querySelectorAll('.reveal:not(.in)').forEach(function(el){ el.classList.add('in'); });
  }
  try {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (entry.isIntersecting){ entry.target.classList.add('in'); io.unobserve(entry.target); }
      });
    }, {threshold:.1});
    document.querySelectorAll('.reveal').forEach(function(el){
      var siblings = Array.prototype.filter.call(el.parentElement.children, function(c){
        return c.classList.contains('reveal');
      });
      var idx = siblings.indexOf(el);
      el.style.transitionDelay = (Math.min(idx, 6) * 55) + 'ms';
      io.observe(el);
    });
  } catch (err) {
    revealAll();
  }
  setTimeout(revealAll, 1200);

  /* ---------- Tracking: Klick auf ein Angebot (PDF Punkt 11.4) ----------
     Separat vom Klick auf "Platz sichern" (11.5) — die Karte selbst gilt
     als "angesehen/angeklickt", der CTA-Klick wird oben schon getrackt. */
  document.querySelectorAll('.offer-card[id]').forEach(function(card){
    card.addEventListener('click', function(e){
      if (e.target.closest('[data-offer]')) return; // separat getrackt
      trackEvent('angebot_angesehen', {offer: card.id});
    });
  });
})();
