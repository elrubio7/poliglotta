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
  BUILD: '1.0.0',

  /* ordine in cui appaiono le lingue */
  ordine: ['en', 'es', 'de', 'fr'],

  lingue: {},

  reg(def) {
    DB.lingue[def.cod] = def;
  },

  /* livelli, dal più semplice al più difficile */
  livelli: ['A1', 'A2', 'B1', 'B2'],

  descrizioneLivello: {
    A1: 'Principiante — sopravvivenza',
    A2: 'Elementare — vita di tutti i giorni',
    B1: 'Intermedio — te la cavi da solo',
    B2: 'Avanzato — discuti e sfumi',
  },

  /* quanto vale in punti ogni cosa che fai */
  XP: { carta: 2, cartaGiusta: 3, frase: 4, pronuncia: 6, grammatica: 5 },
};
