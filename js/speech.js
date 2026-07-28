'use strict';
/* ============================================================
   Voce: far parlare il telefono (sintesi) e farsi ascoltare
   (riconoscimento vocale). Tutto con quello che il browser ha
   già dentro: nessuna registrazione viene inviata da nessuna parte.

   Nota: il riconoscimento vocale funziona su Chrome/Edge (Android e
   PC) e su Safari recente. Se manca, l'app lo dice e nasconde la
   scheda "Voce" invece di rompersi.
   ============================================================ */

const Voce = {

  voci: [],
  pronta: false,

  /* ---------- avvio ---------- */
  init() {
    if (!('speechSynthesis' in window)) return;
    Voce.aggiornaVoci();
    /* su molti browser l'elenco arriva in ritardo */
    speechSynthesis.addEventListener('voiceschanged', Voce.aggiornaVoci);
    /* alcuni Chrome "addormentano" la sintesi: un colpetto ogni tanto la tiene viva */
    setInterval(() => {
      if (speechSynthesis.paused) speechSynthesis.resume();
    }, 8000);
  },

  aggiornaVoci() {
    try { Voce.voci = speechSynthesis.getVoices() || []; } catch (e) { Voce.voci = []; }
    Voce.pronta = Voce.voci.length > 0;
  },

  /* la voce migliore per una sigla tipo 'de-DE': prima quella esatta,
     poi una qualsiasi della stessa lingua, poi niente (il browser sceglie) */
  vocePer(tag) {
    if (!Voce.voci.length) Voce.aggiornaVoci();
    const base = tag.split('-')[0].toLowerCase();
    const esatta = Voce.voci.filter(v => v.lang.toLowerCase().replace('_', '-') === tag.toLowerCase());
    if (esatta.length) {
      /* le voci "locali" (installate nel telefono) funzionano anche offline */
      return esatta.find(v => v.localService) || esatta[0];
    }
    const stessa = Voce.voci.filter(v => v.lang.toLowerCase().startsWith(base));
    if (stessa.length) return stessa.find(v => v.localService) || stessa[0];
    return null;
  },

  /* c'è almeno una voce per questa lingua? */
  disponibile(tag) {
    return !!('speechSynthesis' in window) && (!Voce.voci.length || !!Voce.vocePer(tag));
  },

  /* ---------- parlare ---------- */
  /* Voce.di('Guten Morgen', 'de-DE', {lento:true}) */
  di(testo, tag, opz) {
    if (!('speechSynthesis' in window) || !testo) return Promise.resolve(false);
    const o = opz || {};
    return new Promise(risolvi => {
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(String(testo));
        u.lang = tag;
        const v = Voce.vocePer(tag);
        if (v) u.voice = v;
        const base = Store && Store.stato ? Store.imp().velocitaVoce : 0.9;
        u.rate = U.clamp(o.lento ? base * 0.6 : base, 0.4, 1.5);
        u.pitch = 1;
        u.volume = 1;
        let finito = false;
        const chiudi = () => { if (!finito) { finito = true; risolvi(true); } };
        u.onend = chiudi;
        u.onerror = chiudi;
        /* rete di sicurezza: se il browser non chiama onend, sblocco io */
        setTimeout(chiudi, 900 + String(testo).length * 110);
        speechSynthesis.speak(u);
      } catch (e) { risolvi(false); }
    });
  },

  zitto() {
    if ('speechSynthesis' in window) { try { speechSynthesis.cancel(); } catch (e) {} }
  },

  /* ---------- ascoltare ---------- */
  Riconoscitore: window.SpeechRecognition || window.webkitSpeechRecognition || null,

  puoAscoltare() { return !!Voce.Riconoscitore; },

  _ric: null,

  /* Voce.ascolta('de-DE', {su:..., giu:...}) -> Promise con le ipotesi
     Restituisce { alternative:[testo,...] } oppure { errore:'...' } */
  ascolta(tag, eventi) {
    const ev = eventi || {};
    if (!Voce.Riconoscitore) return Promise.resolve({ errore: 'non-supportato' });

    Voce.fermaAscolto();
    return new Promise(risolvi => {
      let risolto = false;
      const fine = r => { if (!risolto) { risolto = true; Voce._ric = null; risolvi(r); } };

      let ric;
      try { ric = new Voce.Riconoscitore(); } catch (e) { return fine({ errore: 'non-supportato' }); }
      Voce._ric = ric;
      ric.lang = tag;
      ric.interimResults = true;
      ric.maxAlternatives = 5;
      ric.continuous = false;

      ric.onstart = () => { if (ev.iniziato) ev.iniziato(); };

      ric.onresult = e => {
        const r = e.results[e.results.length - 1];
        if (!r.isFinal) {
          if (ev.provvisorio && r[0]) ev.provvisorio(r[0].transcript);
          return;
        }
        const alt = [];
        for (let i = 0; i < r.length; i++) alt.push(r[i].transcript);
        fine({ alternative: alt });
      };

      ric.onerror = e => {
        const c = e.error || 'errore';
        const mappa = {
          'not-allowed': 'permesso-negato',
          'service-not-allowed': 'permesso-negato',
          'no-speech': 'niente-voce',
          'audio-capture': 'niente-microfono',
          'network': 'serve-internet',
        };
        fine({ errore: mappa[c] || c });
      };

      ric.onend = () => { if (ev.finito) ev.finito(); fine({ alternative: [] }); };

      try { ric.start(); }
      catch (e) { fine({ errore: 'gia-in-ascolto' }); }
    });
  },

  fermaAscolto() {
    if (Voce._ric) {
      try { Voce._ric.stop(); } catch (e) {}
      try { Voce._ric.abort(); } catch (e) {}
      Voce._ric = null;
    }
  },

  /* ---------- valutazione della pronuncia ----------
     Prendo l'ipotesi del riconoscitore che assomiglia di più a quello
     che dovevi dire: se una delle alternative è giusta, hai detto bene.  */
  valuta(atteso, alternative) {
    if (!alternative || !alternative.length) return { punti: 0, detto: '', parole: [] };
    let miglior = { punti: -1, detto: '' };
    for (const a of alternative) {
      const p = U.somiglianza(atteso, a);
      if (p > miglior.punti) miglior = { punti: p, detto: a };
    }
    return {
      punti: miglior.punti,
      detto: miglior.detto,
      parole: U.confrontaParole(atteso, miglior.detto),
    };
  },

  /* messaggi comprensibili al posto dei codici di errore */
  spiegaErrore(cod) {
    return ({
      'non-supportato': 'Questo browser non sa ascoltare. Prova con Chrome.',
      'permesso-negato': 'Devi dare il permesso al microfono (icona del lucchetto vicino all\'indirizzo).',
      'niente-voce': 'Non ho sentito niente. Parla subito dopo aver premuto.',
      'niente-microfono': 'Microfono non trovato.',
      'serve-internet': 'Il riconoscimento vocale ha bisogno di internet.',
      'gia-in-ascolto': 'Sto già ascoltando, aspetta un attimo.',
    })[cod] || 'Non ha funzionato, riprova.';
  },
};
