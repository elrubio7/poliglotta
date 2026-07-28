'use strict';
/* ============================================================
   Registro dei contenuti.

   Ogni lingua sta in un file suo (data-en.js, data-es.js, ...) e si
   registra qui con DB.reg(). Per aggiungere parole basta aprire il
   file della lingua e allungare una lista: non serve toccare altro.

   Formato di una parola:
     { t: parola nella lingua, it: traduzione, ipa: pronuncia (facolt.),
       ex: frase d'esempio, exIt: traduzione della frase }

   Formato di una frase (ascolto e pronuncia):
     { id, livello, t: frase, it: traduzione }

   Formato di un esercizio di grammatica, tre tipi:
     { id, livello, tipo:'scelta',  domanda, opzioni:[], giusta:indice, spiega }
     { id, livello, tipo:'ordina',  it, giusta:'frase completa', spiega }
     { id, livello, tipo:'scrivi',  domanda, giusta:['forma1','forma2'], spiega }
   ============================================================ */

const DB = {

  /* alzalo a ogni rilascio: serve anche a sapere quando i contenuti cambiano */
  BUILD: '2.2.1',

  /* ordine in cui appaiono le lingue */
  ordine: ['en', 'es', 'de', 'fr'],

  lingue: {},

  reg(def) {
    if (!def.riduzioni) def.riduzioni = [];
    DB.lingue[def.cod] = def;
  },

  /* Aggiunge materiale a una lingua già registrata (i file data-*2.js).
     Le unità nuove possono avere qualunque livello: qui vengono rimesse in
     ordine A1 → B2 senza toccare gli id, così i progressi già fatti restano
     attaccati alle parole giuste. */
  aggiungi(cod, roba) {
    const d = DB.lingue[cod];
    if (!d) return;
    if (roba.unita)     d.unita.push(...roba.unita);
    if (roba.frasi)     d.frasi.push(...roba.frasi);
    if (roba.gram)      d.gram.push(...roba.gram);
    if (roba.riduzioni) d.riduzioni.push(...roba.riduzioni);
    d.unita.sort((a, b) => DB.livelli.indexOf(a.livello) - DB.livelli.indexOf(b.livello));
  },

  /* livelli, dal più semplice al più difficile */
  livelli: ['A1', 'A2', 'B1', 'B2'],

  descrizioneLivello: {
    A1: 'Principiante — sopravvivenza',
    A2: 'Elementare — vita di tutti i giorni',
    B1: 'Intermedio — te la cavi da solo',
    B2: 'Avanzato — discuti e sfumi',
  },

  /* come si presenta il livello all'utente quando lo sceglie da solo */
  sceltaLivello: [
    { liv: 'A1', tit: 'Da zero', sot: 'Non so praticamente niente' },
    { liv: 'A2', tit: 'So qualcosa', sot: 'Capisco frasi semplici, mi faccio capire a fatica' },
    { liv: 'B1', tit: 'Me la cavo', sot: 'Sopravvivo in vacanza, non parlo sciolto' },
    { liv: 'B2', tit: 'Discuto bene', sot: 'Sostengo una conversazione su quasi tutto' },
  ],

  /* quanti minuti al giorno, e quanto lavoro ci sta dentro */
  ritmi: [
    { min: 10, tit: '10 minuti', sot: 'Il minimo che funziona',        parole: 10, ascolto: 4, voce: 3, gram: 3, parlato: 0 },
    { min: 20, tit: '20 minuti', sot: 'Consigliato',                   parole: 20, ascolto: 6, voce: 5, gram: 5, parlato: 1 },
    { min: 30, tit: '30 minuti', sot: 'Fai sul serio',                 parole: 30, ascolto: 8, voce: 8, gram: 8, parlato: 2 },
    { min: 45, tit: '45 minuti', sot: 'Corsa verso il livello dopo',   parole: 45, ascolto: 12, voce: 10, gram: 10, parlato: 3 },
  ],

  ritmo(min) { return DB.ritmi.find(r => r.min === min) || DB.ritmi[1]; },

  /* quanto vale in punti ogni cosa che fai */
  XP: { carta: 2, cartaGiusta: 3, cloze: 4, frase: 4, pronuncia: 6, grammatica: 5, parlato: 5, pianoFinito: 25 },
};
