'use strict';
/* ============================================================
   Avvio dell'app, barra in basso, tasto indietro, aggiornamenti.
   ============================================================ */

const App = {

  _indietro: null,

  /* Ogni schermata dice se ha un "indietro". Assegnandolo si aggiorna
     da solo il tasto ‹ in alto a sinistra. */
  get indietro() { return App._indietro; },
  set indietro(fn) {
    App._indietro = typeof fn === 'function' ? fn : null;
    const b = U.q('#btn-indietro');
    if (b) b.hidden = !App._indietro;
  },

  /* le cinque voci della barra in basso */
  schermate: {
    casa:        () => UI.casa(),
    vocabolario: () => UI.vocabolario(),
    ascolto:     () => UI.ascolto(),
    pronuncia:   () => UI.pronuncia(),
    grammatica:  () => UI.grammatica(),
  },

  vai(nome) {
    const fn = App.schermate[nome];
    if (!fn) return;
    /* finché non hai scelto lingua e livello non si va da nessuna parte:
       l'avvio guidato è il primo passo obbligato */
    if (!Store.stato.avviato) return UI.avvio('lingua');
    App.tab = nome;
    U.qq('#barra-basso .tab').forEach(b =>
      b.classList.toggle('attiva', b.dataset.vai === nome));
    App.indietro = null;
    fn();
  },

  /* ---------- avvio ---------- */
  init() {
    Store.carica();
    Voce.init();

    /* bandiera in alto a destra */
    U.q('#btn-lingua').textContent = Store.def().bandiera;
    U.q('#btn-lingua').addEventListener('click', () => UI.lingue());

    U.q('#btn-indietro').addEventListener('click', () => {
      if (App.indietro) App.indietro();
      else App.vai('casa');
    });

    U.qq('#barra-basso .tab').forEach(b =>
      b.addEventListener('click', () => App.vai(b.dataset.vai)));

    /* tasto indietro del telefono: torna indietro nell'app invece di uscirne */
    try {
      history.replaceState({ app: true }, '');
      window.addEventListener('popstate', () => {
        if (App.indietro) { App.indietro(); history.pushState({ app: true }, ''); }
        else if (App.tab !== 'casa') { App.vai('casa'); history.pushState({ app: true }, ''); }
      });
      history.pushState({ app: true }, '');
    } catch (e) { /* se il browser non lo permette, pazienza */ }

    /* la voce del browser arriva con un attimo di ritardo: quando è pronta
       aggiorno l'elenco, così "Prova la voce" mostra il nome giusto */
    if ('speechSynthesis' in window) {
      setTimeout(() => Voce.aggiornaVoci(), 400);
    }

    App.vai('casa');
    App.registraSW();
  },

  /* ---------- funziona anche senza internet ---------- */
  /* in locale è meglio senza: il service worker servirebbe i file vecchi
     dalla cache e ogni modifica sembrerebbe non avere effetto */
  inSviluppo() {
    return ['localhost', '127.0.0.1'].indexOf(location.hostname) >= 0;
  },

  registraSW() {
    if (!('serviceWorker' in navigator)) return;
    if (App.inSviluppo()) {
      navigator.serviceWorker.getRegistrations()
        .then(rs => rs.forEach(r => r.unregister()))
        .catch(() => {});
      return;
    }
    navigator.serviceWorker.register('sw.js').catch(() => {});
    /* quando il service worker nuovo prende il controllo, ricarico una volta
       sola così l'app passa davvero alla versione appena scaricata */
    let ricaricato = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (ricaricato) return;
      ricaricato = true;
      location.reload();
    });
  },

  cercaAggiornamenti() {
    if (!('serviceWorker' in navigator)) return U.brindisi('Non disponibile qui');
    U.brindisi('Cerco aggiornamenti…');
    navigator.serviceWorker.getRegistration().then(reg => {
      if (!reg) return U.brindisi('Nessun aggiornamento');
      reg.update().then(() => {
        if (reg.waiting) reg.waiting.postMessage('aggiorna-subito');
        else U.brindisi('Sei già all\'ultima versione');
      });
    }).catch(() => U.brindisi('Non ci sono riuscito'));
  },

  /* ---------- copia di sicurezza dei progressi ---------- */
  esporta() {
    try {
      const blob = new Blob([Store.esporta()], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = U.el('a', { href: url, download: `poliglotta-${U.oggi()}.json` });
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 3000);
      U.brindisi('Copia salvata');
    } catch (e) {
      U.brindisi('Non sono riuscito a salvare il file');
    }
  },
};

document.addEventListener('DOMContentLoaded', App.init);
