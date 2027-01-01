/* ------------------------------------------------------------------
   Formulare

   Zwei Wege, und der erste war bis Runde 21 nicht gebaut:

   1. Steht in src/data/kontakt.json ein "formular_ziel", traegt die Seite
      ihn als data-endpunkt an jedes Formular, und hier wird er per fetch
      angesprochen. Erst dann ist eine Nachricht wirklich abgeschickt, und
      erst dann darf die Meldung das auch sagen.

   2. Ist er leer, oeffnet das Formular das Mailprogramm des Besuchers mit
      fertig ausgefuelltem Text. Ohne JavaScript greift das
      action="mailto:..." des Formulars.

   Abschlusspruefung R21, FORM-01: Weg 1 fehlte vollstaendig. Der Schluessel
   formular_ziel stand in kontakt.json und kam in keiner Zeile Code vor -
   weder hier noch in einer Vorlage noch im Auslieferungsstand. Der Hinweis
   daneben behauptete, bei eingetragenem Endpunkt "verschicken alle
   Formulare per fetch dorthin". Die Datei enthielt kein fetch, kein
   XMLHttpRequest, kein sendBeacon; die ganze Seite stellte keine einzige
   eigene Netzanfrage. Wer den Schluessel gefuellt haette, haette nichts
   bewirkt und es nicht gemerkt.

   Geht der Versand ueber den Endpunkt schief - Netz weg, Dienst down, oder
   die Inhaltsrichtlinie in public/_headers laesst den Host nicht durch -,
   erscheint die Fehlermeldung MIT dem Mailweg als Ausweg. Die Eingaben
   bleiben dabei stehen. Still verlorengehen kann nichts mehr.

   WICHTIG beim Eintragen eines Endpunkts: In public/_headers steht
   connect-src 'self'. Der Host des Endpunkts muss dort ergaenzt werden,
   sonst blockt der Browser die Anfrage - dann greift zwar der Mailweg,
   aber der Endpunkt bleibt wirkungslos.
   ------------------------------------------------------------------ */
(function () {
  var formulare = document.querySelectorAll('form[data-formular="mailto"]');
  if (!formulare.length) return;

  /* ----------------------------------------------------------------
     Vorwahl eines Listeneintrags
     Ein Link mit data-vorwahl="<Wert>" und data-vorwahl-feld="<id des
     Auswahlfeldes>" springt ins Formular und waehlt den Eintrag gleich
     aus — niemand soll ihn zweimal heraussuchen muessen. Benutzt von
     /raeume/ (Raumliste) und /ferienprogramm/ (Angebotsliste).

     Dasselbe geht ueber die Adresse: ?raum=Konferenzraum oder
     ?angebot=Waldbaden, etwa aus einer Mail heraus.
     ---------------------------------------------------------------- */
  var AUS_ADRESSE = { raum: 'raum-wahl', angebot: 'f-programm', thema: 'betreff' };

  function vorwaehlen(feldId, wert) {
    if (!wert || !feldId) return;
    var feld = document.getElementById(feldId);
    if (!feld) return;
    /* Runde 16 B4: /kontakt/?thema=probetraining soll den Punkt
       "Kostenloses Probetraining" treffen, ohne dass die Adresse den
       ganzen Satz nennen muss. Dafuer traegt jeder Punkt eine feste
       Kennung in data-slug.

       Fixrunde B-008: Frueher suchte das Skript bei Nichttreffer nach
       Teilwoertern und liess sonst den ersten Punkt stehen. Aus
       ?thema=starterpaket wurde so ein Probetraining. Jetzt wird nur
       genau verglichen — erst die Kennung, dann der sichtbare Wert.
       Eine unbekannte Kennung aendert nichts. */
    function schluss(t) { return String(t).toLowerCase().replace(/[^a-z0-9]+/g, ''); }
    var gesucht = schluss(wert);
    if (!gesucht) return;
    var treffer = null;
    Array.prototype.forEach.call(feld.options, function (o) {
      if (treffer) return;
      var kennung = o.getAttribute('data-slug');
      if (kennung && schluss(kennung) === gesucht) treffer = o;
      else if (schluss(o.value) === gesucht) treffer = o;
    });
    if (!treffer) return;
    feld.value = treffer.value;
    feld.dispatchEvent(new Event('change', { bubbles: true }));
  }

  /* Fixrunde B-019: Ein Wunschtermin in der Vergangenheit hilft
     niemandem. data-min="heute" setzt die Untergrenze beim Laden, damit
     sie nicht wie ein fest eingebautes Datum veraltet. */
  document.querySelectorAll('input[type="date"][data-min="heute"]').forEach(function (feld) {
    var heute = new Date();
    var z = function (n) { return (n < 10 ? '0' : '') + n; };
    feld.min = heute.getFullYear() + '-' + z(heute.getMonth() + 1) + '-' + z(heute.getDate());
  });

  var adresse = new URLSearchParams(window.location.search);
  Object.keys(AUS_ADRESSE).forEach(function (schluessel) {
    vorwaehlen(AUS_ADRESSE[schluessel], adresse.get(schluessel));
  });

  document.querySelectorAll('[data-vorwahl]').forEach(function (link) {
    link.addEventListener('click', function () {
      vorwaehlen(link.getAttribute('data-vorwahl-feld'),
                 link.getAttribute('data-vorwahl'));
    });
  });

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

    /* Abschlusspruefung, I-003: Fuenf Klicks auf "senden" binnen 300 ms
       erzeugten fuenf Nachrichten. Gemessen auf /raeume/ in Chromium und
       WebKit, bei 390 und 1440 px, jeweils 5 von 5. Firefox meldete 1,
       aber nicht wegen dieses Codes - Firefox unterbindet die wiederholte
       mailto:-Navigation von sich aus.

       Beim Empfaenger kommen dann fuenf gleiche Anfragen an, und der
       Absender weiss nicht, welche gilt. Ein zweiter Klick nach einer
       Sekunde ist fast immer Ungeduld, kein zweites Anliegen.

       Darum eine Sperre von zwei Sekunden, nicht laenger: Wer absendet
       und bei wem sich kein Mailprogramm oeffnet, soll es gleich noch
       einmal versuchen koennen. Ein dauerhaft totgelegter Knopf waere
       derselbe Fehler wie das ausgeblendete Formular aus J-003. */
    var gesperrt = false;

    form.addEventListener('submit', function (e) {
      if (!form.checkValidity()) return; /* Browser zeigt seine eigene Meldung */
      /* Im Absendemoment gelesen, nicht beim Laden: so wirkt ein spaeter
         gesetztes data-endpunkt auch ohne Neuladen. */
      var endpunkt = (form.getAttribute('data-endpunkt') || '').trim();
      e.preventDefault();
      if (gesperrt) return;
      gesperrt = true;
      var knopf = form.querySelector('button[type="submit"], input[type="submit"]');
      if (knopf) knopf.disabled = true;
      setTimeout(function () {
        gesperrt = false;
        if (knopf) knopf.disabled = false;
      }, 2000);

      /* Honigtopf: ein Feld, das kein Mensch sieht. Ist es ausgefuellt,
         war ein Robot am Werk — dann passiert einfach nichts. */
      var falle = form.querySelector('.feld-falle input');
      if (falle && falle.value) return;

      var zeilen = [];
      var felder = {};
      form.querySelectorAll('input, select, textarea').forEach(function (feld) {
        if (feld.type === 'hidden' || feld.type === 'submit' || !feld.name) return;
        if (feld.closest('.feld-falle') || feld.name === 'einwilligung') return;
        var wert = feld.type === 'checkbox' ? (feld.checked ? 'ja' : 'nein') : feld.value.trim();
        if (!wert) return;
        zeilen.push(beschriftung(feld) + ': ' + wert);
        felder[beschriftung(feld)] = wert;
      });

      var link = 'mailto:' + ziel +
        '?subject=' + encodeURIComponent(betreff) +
        '&body=' + encodeURIComponent(zeilen.join('\n'));

      if (!endpunkt) window.location.href = link;

      /* --- Rueckmeldung ------------------------------------------------
         Abschlusspruefung, J-003 und J-004. Hier standen drei Fehler, die
         alle einer Annahme entsprangen: dass ein gesetztes mailto: eine
         abgeschickte Nachricht ist. Das kann diese Seite nicht wissen.

         1. Das Formular wurde ausgeblendet (display:none). Damit war der
            eingegebene Text weg - sichtbar im DOM, unerreichbar fuer den
            Besucher; zurueck kam man nur durch Neuladen, was alles
            loescht. Oeffnete sich kein Mailprogramm, war die Arbeit hin.
         2. Die Meldung behauptete "Dein Mailprogramm ist geoeffnet und
            die Nachricht steht fertig darin" als Tatsache. Gemessen war
            kein Mailprogramm offen.
         3. hinweis.textContent ueberschrieb das Markup des
            Ausweichhinweises. Vorher zwei Verweise, mailto und tel;
            nachher null, und die Telefonnummer ganz weg - genau in dem
            Moment, in dem man sie braucht.

         Jetzt: das Formular bleibt stehen, mit allem Eingetippten. Der
         Ausweichhinweis bleibt unangetastet. Die Meldung sagt, was
         wirklich geschehen ist - vorbereitet, nicht abgeschickt. */
      /* Ein Meldungsfeld sichtbar machen. Seiten mit eigenem Kasten
         (derzeit nur /kontakt/) nennen ihn in data-erfolg bzw. data-fehler;
         die uebrigen bekommen eine Zeile angehaengt. */
      function zeigen(wahl, klasse, rolle, text) {
        var el = wahl ? document.querySelector(wahl) : null;
        if (!el) {
          el = form.querySelector('.' + klasse);
          if (!el) {
            el = document.createElement('p');
            el.className = 'form-note ' + klasse;
            el.setAttribute('role', rolle);
            if (rolle === 'status') el.setAttribute('aria-live', 'polite');
            var anker = form.querySelector('.form-note');
            if (anker) anker.parentNode.insertBefore(el, anker);
            else form.appendChild(el);
          }
          el.textContent = text;
        } else if (text) {
          /* Der Kasten bringt seinen Wortlaut mit - samt Verweisen, die
             textContent zerstoeren wuerde (J-004). Nur wenn der Weg einen
             anderen Satz verlangt, wird der Text getauscht, und dann nur
             im span, damit das Symbol bleibt. */
          var feld = el.querySelector('span') || el;
          feld.textContent = text;
        }
        el.style.display = 'flex';
        el.classList.add('show', 'in');
        el.classList.remove('verborgen');
        /* Runde 19, B-R19-06: kein weiches Scrollen (Verbot 13). Nur wenn
           die Meldung ausserhalb des Fensters liegt, wird hingeschoben. */
        var lage = el.getBoundingClientRect();
        if (lage.bottom < 0 || lage.top > window.innerHeight) el.scrollIntoView();
        /* Vorleseprogramme lesen ueber aria-live bzw. role=alert vor; der
           Fokus wandert zusaetzlich hin, damit die Tastatur dort
           weitergeht. Abschlusspruefung R21, FORM-04: Bisher bekam nur
           /kontakt/ den Fokus; auf den anderen drei fiel er auf BODY,
           weil der Knopf gesperrt wird - Tastaturbedienung landete am
           Dokumentanfang. */
        if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
        el.focus({ preventScroll: true });
        return el;
      }

      var WAHL_ERFOLG = form.getAttribute('data-erfolg');
      var WAHL_FEHLER = form.getAttribute('data-fehler');

      if (!endpunkt) {
        /* Weg 2, Mailprogramm. Die Meldung sagt, was wirklich geschehen
           ist - vorbereitet, nicht abgeschickt. Das Formular bleibt mit
           allem Eingetippten stehen (J-003). */
        zeigen(WAHL_ERFOLG, 'form-stand', 'status',
          WAHL_ERFOLG ? '' :
          'Deine Nachricht ist für dein Mailprogramm vorbereitet. ' +
          'Öffnet sich keins, kopier den Text aus den Feldern — er steht noch da — ' +
          'und schick ihn an ' + ziel + '.');
      } else {
        /* Weg 1, eigener Endpunkt. Erst hier darf die Meldung sagen, dass
           etwas abgeschickt wurde - und nur, wenn der Dienst das bestaetigt
           hat. */
        if (knopf) knopf.setAttribute('aria-busy', 'true');
        fetch(endpunkt, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(Object.assign({ betreff: betreff }, felder))
        }).then(function (antwort) {
          if (!antwort.ok) throw new Error('HTTP ' + antwort.status);
          zeigen(WAHL_ERFOLG, 'form-stand', 'status',
            'Danke, deine Nachricht ist abgeschickt. Wir melden uns in der Regel ' +
            'innerhalb von 1–2 Werktagen.');
          form.reset();
        }).catch(function () {
          /* Kein stilles Scheitern mehr. Die Eingaben bleiben stehen, und
             der Mailweg steht als Ausweg daneben. */
          zeigen(WAHL_FEHLER, 'form-fehler', 'alert',
            WAHL_FEHLER ? '' :
            'Das Absenden hat nicht geklappt. Dein Text steht noch in den Feldern. ' +
            'Schick ihn uns bitte an ' + ziel + ' oder ruf an: 04331 / 13 400 64.');
        }).then(function () {
          if (knopf) knopf.removeAttribute('aria-busy');
        });
      }
      form.dispatchEvent(new CustomEvent('formular:gesendet', { bubbles: true }));
    });
  });
})();
