'use strict';
/* ============================================================
   Il piano del giorno.

   L'app non ti chiede più "cosa vuoi fare?": te lo dice lei.
   Ogni giorno prepara una scaletta di esercizi tarata sul tempo
   che hai dichiarato e sul tuo livello, e la spunta man mano.
   Tu devi solo premere "continua" finché la giornata è piena.
   ============================================================ */

const Piano = {

  /* i passi possibili, in ordine di importanza per imparare */
  DEFINIZIONE: [
    { id: 'parole',  emo: '🗂️', tit: 'Parole',        sot: 'Ripassi in scadenza e vocaboli nuovi' },
    { id: 'ascolto', emo: '🎧', tit: 'Ascolto',       sot: 'Capire senza leggere' },
    { id: 'voce',    emo: '🎙️', tit: 'Pronuncia',     sot: 'Leggi ad alta voce, ti correggo' },
    { id: 'gram',    emo: '📐', tit: 'Grammatica',    sot: 'La regola dietro la frase' },
    { id: 'parlato', emo: '🗣️', tit: 'Parlato vero',  sot: 'Come suona davvero a velocità piena' },
  ],

  ritmo() { return DB.ritmo(Store.imp().minuti); },

  /* quello che hai già fatto oggi, passo per passo */
  fattiOggi() {
    const g = Store.giornoOggi();
    if (!g.passi) g.passi = {};
    return g.passi;
  },

  registra(idPasso, quanti) {
    const p = Piano.fattiOggi();
    p[idPasso] = (p[idPasso] || 0) + (quanti || 1);
    Piano.controllaCompletamento();
    Store.salva();
  },

  /* la scaletta di oggi, con quanto manca a ogni voce */
  passi() {
    const r = Piano.ritmo();
    const fatti = Piano.fattiOggi();
    const def = Store.def();
    const quota = { parole: r.parole, ascolto: r.ascolto, voce: r.voce, gram: r.gram, parlato: r.parlato };

    return Piano.DEFINIZIONE
      .filter(d => {
        if (!quota[d.id]) return false;
        /* niente microfono, niente passo pronuncia */
        if (d.id === 'voce' && !Voce.puoAscoltare()) return false;
        /* il parlato vero esiste solo se la lingua ha il materiale */
        if (d.id === 'parlato' && !(def.riduzioni && def.riduzioni.length)) return false;
        return true;
      })
      .map(d => {
        const obiettivo = quota[d.id];
        const fatto = Math.min(fatti[d.id] || 0, obiettivo);
        return Object.assign({}, d, {
          obiettivo, fatto,
          finito: fatto >= obiettivo,
          resta: Math.max(0, obiettivo - fatto),
        });
      });
  },

  /* il primo passo non ancora finito: è quello che l'app propone */
  prossimo() {
    return Piano.passi().find(p => !p.finito) || null;
  },

  avanzamento() {
    const p = Piano.passi();
    if (!p.length) return 1;
    const fatto = p.reduce((s, x) => s + x.fatto, 0);
    const tot = p.reduce((s, x) => s + x.obiettivo, 0);
    return tot ? U.clamp(fatto / tot, 0, 1) : 1;
  },

  completato() { return Piano.passi().every(p => p.finito); },

  /* la prima volta che la giornata si riempie: premio e conteggio */
  controllaCompletamento() {
    const l = Store.lingua();
    const g = Store.giornoOggi();
    if (g.pianoFinito || !Piano.completato()) return false;
    g.pianoFinito = true;
    g.xp = (g.xp || 0) + DB.XP.pianoFinito;
    l.xp += DB.XP.pianoFinito;
    l.giorniCompleti = (l.giorniCompleti || 0) + 1;
    return true;
  },

  /* --------- quante lingue tenere aperte insieme ---------
     Spagnolo e francese si somigliano abbastanza da confondersi.
     Il consiglio: una lingua "di mantenimento" tutti i giorni più
     una sola lingua nuova alla volta. Resta un consiglio: se vuoi
     attivarle tutte e quattro nessuno te lo impedisce. */
  lingueAttive() {
    const a = Store.imp().lingueAttive;
    const valide = (a && a.length ? a : [Store.cod()]).filter(c => DB.lingue[c]);
    return valide.length ? valide : [Store.cod()];
  },

  attiva(cod, si) {
    const imp = Store.imp();
    const set = new Set(Piano.lingueAttive());
    if (si) set.add(cod); else set.delete(cod);
    if (!set.size) set.add(cod);          // almeno una deve restare
    imp.lingueAttive = DB.ordine.filter(c => set.has(c));
    Store.salva();
  },

  /* avanzamento di oggi per una lingua qualsiasi (serve alla striscia in alto) */
  avanzamentoDi(cod) {
    const precedente = Store.stato.linguaAttiva;
    Store.stato.linguaAttiva = cod;
    const v = Piano.avanzamento();
    Store.stato.linguaAttiva = precedente;
    return v;
  },

  consiglio() {
    const attive = Piano.lingueAttive();
    if (attive.length <= 2) return null;
    return 'Stai seguendo ' + attive.length + ' lingue insieme. Da principiante su più lingue nuove ' +
           'il rischio di confonderle è reale: meglio una lingua di mantenimento più una sola lingua nuova alla volta.';
  },

  /* --------- il messaggio che apre la schermata di casa --------- */
  saluto() {
    const ora = new Date().getHours();
    if (ora < 6)  return 'Ancora sveglio';
    if (ora < 13) return 'Buongiorno';
    if (ora < 18) return 'Buon pomeriggio';
    return 'Buonasera';
  },

  /* frase che spiega a colpo d'occhio a che punto sei */
  statoInBreve() {
    if (Piano.completato()) return 'Giornata completata. Tutto il resto è guadagnato.';
    const p = Piano.prossimo();
    const r = Piano.passi().reduce((s, x) => s + x.resta, 0);
    return `Restano ${r} esercizi — si riparte da ${p ? p.tit.toLowerCase() : ''}.`;
  },
};
