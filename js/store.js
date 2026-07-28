'use strict';
/* ============================================================
   Memoria dell'app: tutto sta nel telefono (localStorage).
   Nessun account, nessun server, nessun dato che esce da qui.
   ============================================================ */

const Store = {

  CHIAVE: 'poliglotta.stato.v1',

  stato: null,

  /* ---------- struttura vuota ---------- */
  nuovaLingua() {
    return {
      carte: {},        // idParola -> scheda SRS
      gram: {},         // idEsercizio -> { ok, ko, ultima }
      frasi: {},        // idFrase -> { ascolti, miglior }
      storico: {},      // 'AAAA-MM-GG' -> { carte, giuste, xp, minuti }
      xp: 0,
      streak: 0,
      ultimoGiorno: null,
      giorniCompleti: 0,  // giornate in cui hai finito tutto il piano
    };
  },

  nuovoStato() {
    const s = {
      versione: 1,
      linguaAttiva: 'en',
      creato: U.oggi(),
      avviato: false,         // ha già fatto la scelta iniziale di lingua e livello?
      impostazioni: {
        minuti: 20,           // quanto tempo al giorno: decide la taglia del piano
        lingueAttive: null,   // quali lingue segui in questo periodo
        velocitaVoce: 0.85,   // 0.5 - 1.2
        mostraIPA: true,
        audioAuto: true,      // pronuncia da sola la parola quando compare
        verso: 'misto',       // 'lingua-it' | 'it-lingua' | 'cloze' | 'misto'
      },
      lingue: {},
    };
    for (const cod of DB.ordine) s.lingue[cod] = Store.nuovaLingua();
    return s;
  },

  /* ---------- carica / salva ---------- */
  carica() {
    let s = null;
    try {
      const grezzo = localStorage.getItem(Store.CHIAVE);
      if (grezzo) s = JSON.parse(grezzo);
    } catch (e) { s = null; }

    if (!s || !s.lingue) s = Store.nuovoStato();

    /* se in futuro aggiungo una lingua, la vecchia memoria non la conosce:
       la creo al volo invece di ripartire da zero */
    for (const cod of DB.ordine) {
      if (!s.lingue[cod]) s.lingue[cod] = Store.nuovaLingua();
      const l = s.lingue[cod];
      const vuota = Store.nuovaLingua();
      for (const k in vuota) if (l[k] === undefined) l[k] = vuota[k];
      /* da che livello pescare le parole nuove: l'inglese parte più avanti */
      if (!l.partenza) l.partenza = DB.lingue[cod].partenza || 'A1';
    }
    const imp = Store.nuovoStato().impostazioni;
    s.impostazioni = Object.assign({}, imp, s.impostazioni || {});
    if (!DB.lingue[s.linguaAttiva]) s.linguaAttiva = DB.ordine[0];

    /* chi usava già la versione 1 non deve rifare la scelta iniziale:
       se ha dei progressi, do per scontato che sia già partito */
    if (s.avviato === undefined) {
      s.avviato = DB.ordine.some(c => s.lingue[c] && s.lingue[c].xp > 0);
    }
    if (!s.impostazioni.lingueAttive || !s.impostazioni.lingueAttive.length) {
      s.impostazioni.lingueAttive = [s.linguaAttiva];
    }

    Store.stato = s;
    return s;
  },

  salva() {
    try {
      localStorage.setItem(Store.CHIAVE, JSON.stringify(Store.stato));
    } catch (e) {
      U.brindisi('Memoria del telefono piena: progressi non salvati');
    }
  },

  /* ---------- accessi comodi ---------- */
  lingua() { return Store.stato.lingue[Store.stato.linguaAttiva]; },
  cod()    { return Store.stato.linguaAttiva; },
  def()    { return DB.lingue[Store.stato.linguaAttiva]; },   // definizione contenuti
  imp()    { return Store.stato.impostazioni; },

  cambiaLingua(cod) {
    if (!DB.lingue[cod]) return;
    Store.stato.linguaAttiva = cod;
    Store.salva();
  },

  /* ---------- diario del giorno ---------- */
  giornoOggi() {
    const l = Store.lingua();
    const g = U.oggi();
    if (!l.storico[g]) l.storico[g] = { carte: 0, giuste: 0, xp: 0 };
    return l.storico[g];
  },

  /* segna attività: aggiorna diario, XP e la serie di giorni consecutivi */
  segna({ carte = 0, giuste = 0, xp = 0 } = {}) {
    const l = Store.lingua();
    const g = Store.giornoOggi();
    g.carte += carte; g.giuste += giuste; g.xp += xp;
    l.xp += xp;

    const oggi = U.oggi();
    if (l.ultimoGiorno !== oggi) {
      if (l.ultimoGiorno && U.giorniTra(l.ultimoGiorno, oggi) === 1) l.streak += 1;
      else l.streak = 1;
      l.ultimoGiorno = oggi;
    }
    Store.salva();
  },

  /* la serie si azzera da sola se ieri (e prima) non hai fatto niente */
  streakVera() {
    const l = Store.lingua();
    if (!l.ultimoGiorno) return 0;
    const d = U.giorniTra(l.ultimoGiorno, U.oggi());
    return d <= 1 ? l.streak : 0;
  },

  /* ---------- riepiloghi ---------- */
  fatteOggi() { return Store.giornoOggi().carte; },

  ultimiGiorni(n) {
    const l = Store.lingua();
    const out = [];
    for (let i = n - 1; i >= 0; i--) {
      const g = U.piuGiorni(U.oggi(), -i);
      out.push({ giorno: g, dati: l.storico[g] || { carte: 0, giuste: 0, xp: 0 } });
    }
    return out;
  },

  /* ---------- azzeramenti ---------- */
  azzeraLingua(cod) {
    Store.stato.lingue[cod] = Store.nuovaLingua();
    Store.salva();
  },
  azzeraTutto() {
    Store.stato = Store.nuovoStato();
    Store.salva();
  },

  /* ---------- esporta / importa (per cambiare telefono) ---------- */
  esporta() { return JSON.stringify(Store.stato); },
  importa(testo) {
    const s = JSON.parse(testo);
    if (!s || !s.lingue) throw new Error('File non valido');
    localStorage.setItem(Store.CHIAVE, JSON.stringify(s));
    Store.carica();
  },
};
