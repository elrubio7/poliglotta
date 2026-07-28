'use strict';
/* ============================================================
   Cloze: la parola si studia dentro la frase, non da sola.

   Invece di "reliable → affidabile" ti mostro
   "She is the most ___ person here" e tu tiri fuori la parola dal
   contesto. Costa più fatica e per questo si ricorda molto meglio:
   impari anche COME si usa, non solo cosa significa.

   Se non riesco a bucare la frase in modo pulito restituisco null
   e la carta viene mostrata in modo normale: meglio niente cloze
   che un cloze sbagliato.
   ============================================================ */

const Cloze = {

  /* parole d'appoggio da togliere davanti al vocabolo:
     articoli, particella dell'infinito, pronomi riflessivi */
  ZAVORRA: new Set([
    'to', 'the', 'a', 'an',
    'der', 'die', 'das', 'den', 'dem', 'ein', 'eine', 'sich',
    'el', 'la', 'los', 'las', 'un', 'una', 'lo',
    'le', 'les', "l'", 'du', 'de', 'se', "s'", 'des',
  ]),

  /* pezzi troppo comuni per essere una buona risposta da indovinare */
  TROPPO_COMUNE: new Set([
    'de', 'di', 'da', 'in', 'con', 'per', 'su', 'a', 'e', 'o',
    'of', 'on', 'at', 'up', 'it', 'is', 'be', 'as', 'so', 'no',
    'y', 'en', 'un', 'al', 'zu', 'im', 'an', 'auf', 'que', 'qui',
  ]),

  /* toglie la zavorra iniziale e restituisce le parole utili */
  nocciolo(t) {
    const pezzi = U.normalizza(t).split(' ').filter(Boolean);
    while (pezzi.length > 1 && Cloze.ZAVORRA.has(pezzi[0])) pezzi.shift();
    return pezzi;
  },

  /* la parola su cui puntare: la più lunga fra quelle utili */
  bersaglio(t) {
    const pezzi = Cloze.nocciolo(t)
      .filter(p => p.length >= 3 && !Cloze.TROPPO_COMUNE.has(p));
    if (!pezzi.length) return null;
    return pezzi.reduce((a, b) => (b.length > a.length ? b : a));
  },

  /* due parole si somigliano abbastanza da essere la stessa?
     (serve per le forme flesse: goes/go, gegangen/gehen, hablé/hablar) */
  stessaFamiglia(a, b) {
    if (a === b) return true;
    const n = Math.min(a.length, b.length);
    if (n < 4) return false;
    /* stessa radice: almeno i primi 4 caratteri, e lunghezze non troppo diverse */
    const radice = Math.max(4, Math.floor(Math.min(a.length, b.length) * 0.7));
    return a.slice(0, radice) === b.slice(0, radice) && Math.abs(a.length - b.length) <= 4;
  },

  /* Costruisce il cloze da una parola del vocabolario.
     Torna { testo, risposta, traduzione } oppure null. */
  crea(parola) {
    if (!parola || !parola.ex) return null;
    const bersaglio = Cloze.bersaglio(parola.t);
    if (!bersaglio) return null;

    /* spezzo la frase conservando la punteggiatura, così posso
       rimetterla insieme identica dopo aver bucato una parola sola */
    const pezzi = parola.ex.split(/(\s+)/);
    let indici = [];

    /* prima cerco la parola identica, poi una della stessa famiglia.
       Prendo TUTTE le occorrenze: se la parola compare due volte nella
       frase ("de plus en plus"), bucarne una sola regalerebbe la risposta. */
    for (let giro = 0; giro < 2 && !indici.length; giro++) {
      for (let i = 0; i < pezzi.length; i++) {
        const pulito = U.normalizza(pezzi[i]);
        if (!pulito) continue;
        if (giro === 0 ? pulito === bersaglio : Cloze.stessaFamiglia(pulito, bersaglio)) {
          indici.push(i);
        }
      }
    }
    if (!indici.length) return null;

    const originale = pezzi[indici[0]];
    /* tengo fuori dal buco la punteggiatura attaccata (virgole, punti) */
    const avanti = originale.match(/^[^\p{L}\p{N}]*/u)[0];
    const dietro = originale.match(/[^\p{L}\p{N}]*$/u)[0];
    const nuda = originale.slice(avanti.length, originale.length - (dietro.length || 0));
    if (!nuda) return null;

    for (const i of indici) {
      const pz = pezzi[i];
      const pre = pz.match(/^[^\p{L}\p{N}]*/u)[0];
      const post = pz.match(/[^\p{L}\p{N}]*$/u)[0];
      pezzi[i] = pre + '_____' + post;
    }

    return {
      testo: pezzi.join(''),
      risposta: nuda,
      traduzione: parola.exIt || '',
      parola: parola.t,
      significato: parola.it,
    };
  },

  /* la risposta scritta va bene? Tollerante su accenti e maiuscole. */
  controlla(cloze, dato) {
    if (!cloze) return false;
    const a = U.normalizza(dato), b = U.normalizza(cloze.risposta);
    if (a === b) return true;
    /* perdono un errore di battitura sulle parole lunghe */
    return b.length >= 6 && U.distanza(a, b) <= 1;
  },
};
