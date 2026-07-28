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
    App.proteggiDati();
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
      Store.stato.ultimoBackup = U.oggi();
      Store.salva();
      const blob = new Blob([Store.esporta()], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = U.el('a', { href: url, download: `poliglotta-${U.oggi()}.json` });
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 3000);
      U.brindisi('Copia salvata nei Download');
    } catch (e) {
      U.brindisi('Non sono riuscito a salvare il file');
    }
  },

  /* Ricarica una copia salvata: sostituisce TUTTO quello che c'è ora,
     quindi prima faccio vedere cosa contiene il file e chiedo conferma. */
  importa() {
    const scelta = U.el('input', { type: 'file', accept: '.json,application/json', style: 'display:none' });
    document.body.appendChild(scelta);
    scelta.addEventListener('change', () => {
      const file = scelta.files && scelta.files[0];
      if (!file) { scelta.remove(); return; }
      const lettore = new FileReader();
      lettore.onload = () => {
        try {
          const s = JSON.parse(String(lettore.result));
          if (!s || !s.lingue) throw new Error('formato');
          const riassunto = DB.ordine
            .filter(c => s.lingue[c])
            .map(c => `${DB.lingue[c].nome}: ${s.lingue[c].xp || 0} punti`)
            .join('\n');
          const ok = confirm(
            'Il file contiene:\n\n' + riassunto +
            '\n\nRicaricandolo sostituisci tutti i progressi attuali di questo dispositivo. Procedo?');
          if (!ok) { scelta.remove(); return; }
          Store.importa(String(lettore.result));
          U.q('#btn-lingua').textContent = Store.def().bandiera;
          U.brindisi('Progressi ripristinati ✅', 3000);
          App.vai('casa');
        } catch (e) {
          alert('Non è un file di Poliglotta valido.');
        }
        scelta.remove();
      };
      lettore.onerror = () => { alert('Non sono riuscito a leggere il file.'); scelta.remove(); };
      lettore.readAsText(file);
    });
    scelta.click();
  },

  /* Chiedo al browser di NON buttare via i dati quando ha bisogno di spazio.
     Senza questo, iOS in particolare può cancellare tutto dopo settimane di
     inattività. Se l'utente dice di no, pazienza: si continua lo stesso. */
  proteggiDati() {
    if (!navigator.storage || !navigator.storage.persist) return;
    navigator.storage.persisted()
      .then(gia => (gia ? true : navigator.storage.persist()))
      .catch(() => {});
  },

  /* stato della memoria, per la schermata impostazioni */
  statoMemoria() {
    if (!navigator.storage || !navigator.storage.persisted) return Promise.resolve(null);
    return navigator.storage.persisted().catch(() => null);
  },
};

document.addEventListener('DOMContentLoaded', App.init);
