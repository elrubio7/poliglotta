'use strict';
/* ============================================================
   Ripetizione dilazionata (SM-2 semplificato).

   L'idea: una parola appena imparata la rivedi domani, poi fra 3
   giorni, poi fra una settimana... Ogni volta che la ricordi senza
   fatica l'intervallo si allunga; se la sbagli, riparte da capo.
   Così il ripasso capita sempre poco PRIMA di dimenticare.
   ============================================================ */

const Srs = {

  /* i quattro voti che dai alla carta */
  VOTI: [
    { g: 0, nome: 'Di nuovo', nota: 'non la sapevo' },
    { g: 1, nome: 'Difficile', nota: 'a fatica' },
    { g: 2, nome: 'Bene', nota: 'giusta' },
    { g: 3, nome: 'Facile', nota: 'immediata' },
  ],

  MAX_INTERVALLO: 365,

  /* scheda vergine per una parola mai vista */
  nuova() {
    return { d: U.oggi(), i: 0, e: 2.5, r: 0, l: 0 };
  },

  scheda(id) {
    const l = Store.lingua();
    return l.carte[id] || null;
  },

  /* --- il cuore: dato un voto, quando rivedere la carta --- */
  applica(id, voto) {
    const l = Store.lingua();
    const c = l.carte[id] || Srs.nuova();

    /* la "facilità" misura quanto quella parola ti viene naturale:
       scende quando sbagli, sale quando la trovi facile. */
    const scarto = 3 - voto;
    c.e = U.clamp(c.e + (0.1 - scarto * (0.08 + scarto * 0.02)), 1.3, 2.7);

    if (voto === 0) {
      /* dimenticata: torna in coda nella sessione di oggi */
      c.l = (c.l || 0) + 1;
      c.r = 0;
      c.i = 0;
      c.d = U.oggi();
    } else {
      c.r = (c.r || 0) + 1;
      if (c.r === 1)      c.i = voto === 3 ? 3 : 1;
      else if (c.r === 2) c.i = voto === 3 ? 6 : (voto === 1 ? 2 : 3);
      else {
        const mod = voto === 1 ? 0.7 : (voto === 3 ? 1.3 : 1);
        c.i = Math.max(1, Math.round(c.i * c.e * mod));
      }
      c.i = Math.min(c.i, Srs.MAX_INTERVALLO);
      c.d = U.piuGiorni(U.oggi(), c.i);
    }

    c.v = voto;
    l.carte[id] = c;
    Store.salva();
    return c;
  },

  /* --- stato di una parola, per i colori nelle liste --- */
  statoParola(id) {
    const c = Srs.scheda(id);
    if (!c) return 'nuova';
    if (c.i >= 21) return 'saputa';   // 3 settimane = entrata nella memoria lunga
    return 'imparo';
  },

  /* --- selezione delle carte --- */

  /* tutte le parole della lingua, con unità e livello appiccicati */
  tutteLeParole(cod) {
    const def = DB.lingue[cod || Store.cod()];
    const out = [];
    def.unita.forEach((u, iu) => {
      u.parole.forEach((p, ip) => {
        out.push(Object.assign({}, p, {
          id: `${u.id}.${ip}`,
          unita: u.id,
          unitaTitolo: u.titolo,
          livello: u.livello,
          ordineUnita: iu,
        }));
      });
    });
    return out;
  },

  paroleUnita(idUnita) {
    return Srs.tutteLeParole().filter(p => p.unita === idUnita);
  },

  /* carte da ripassare oggi (scadute o in scadenza) */
  dovute() {
    const oggi = U.oggi();
    const l = Store.lingua();
    return Srs.tutteLeParole()
      .filter(p => l.carte[p.id] && l.carte[p.id].d <= oggi)
      .sort((a, b) => (l.carte[a.id].d < l.carte[b.id].d ? -1 : 1));
  },

  /* parole mai viste, prese in ordine di unità partendo dal livello scelto */
  nuoveDisponibili() {
    const l = Store.lingua();
    const ordineLiv = ['A1', 'A2', 'B1', 'B2'];
    const minLiv = ordineLiv.indexOf(l.partenza || 'A1');
    return Srs.tutteLeParole()
      .filter(p => !l.carte[p.id])
      .filter(p => ordineLiv.indexOf(p.livello) >= (minLiv < 0 ? 0 : minLiv))
      .sort((a, b) => a.ordineUnita - b.ordineUnita);
  },

  /* quante carte restano da fare oggi per centrare il piano */
  restaOggi() {
    const p = Piano.passi().find(x => x.id === 'parole');
    return p ? p.resta : 0;
  },

  /* La sessione del giorno.

     Prima i ripassi scaduti: sono il valore vero della ripetizione
     dilazionata, e hanno sempre la precedenza. Solo lo spazio che avanza
     viene riempito con parole nuove — così man mano che l'archivio cresce
     le parole nuove rallentano da sole, senza bisogno di limiti artificiali.

     Il totale è esattamente la quota del piano: se la casa promette venti
     carte, qui ne devono arrivare venti. */
  sessioneGiornaliera(quante) {
    const tetto = quante || Piano.ritmo().parole;
    const lista = Srs.dovute().slice(0, tetto);
    if (lista.length < tetto) {
      lista.push(...Srs.nuoveDisponibili().slice(0, tetto - lista.length));
    }
    return U.mescola(lista);
  },

  /* sessione su una singola unità (per studiare un tema a scelta) */
  sessioneUnita(idUnita, quante) {
    const p = Srs.paroleUnita(idUnita);
    const l = Store.lingua();
    const oggi = U.oggi();
    /* prima quelle che non sai o che scadono, poi le altre */
    const punteggio = x => {
      const c = l.carte[x.id];
      if (!c) return 0;
      return c.d <= oggi ? 1 : 2;
    };
    return p.sort((a, b) => punteggio(a) - punteggio(b)).slice(0, quante || p.length);
  },

  /* --- numeri per la schermata Casa --- */
  riepilogo(cod) {
    const codice = cod || Store.cod();
    const l = Store.stato.lingue[codice];
    const parole = Srs.tutteLeParole(codice);
    const oggi = U.oggi();
    let nuove = 0, imparo = 0, sapute = 0, dovute = 0;
    for (const p of parole) {
      const c = l.carte[p.id];
      if (!c) { nuove++; continue; }
      if (c.i >= 21) sapute++; else imparo++;
      if (c.d <= oggi) dovute++;
    }
    return { totale: parole.length, nuove, imparo, sapute, dovute, xp: l.xp };
  },

  /* =========================================================
     Il motore vale per QUALSIASI cosa, non solo per le parole.
     Frasi, esercizi di grammatica e riduzioni hanno un id unico
     e finiscono nello stesso archivio: così quello che sbagli
     torna, e quello che sai smette di tornare.
     ========================================================= */

  /* una cosa è "da fare oggi" se non l'hai mai vista o se è scaduta */
  daFare(id) {
    const c = Srs.scheda(id);
    return !c || c.d <= U.oggi();
  },

  /* quanto è urgente: più basso = prima. Mai visto = 1, scaduto = 0,
     già saputo = 2 più l'intervallo (quello che sai bene sta in fondo) */
  urgenza(id) {
    const c = Srs.scheda(id);
    if (!c) return 1;
    if (c.d <= U.oggi()) return 0 - Math.min(30, U.giorniTra(c.d, U.oggi()) / 100);
    return 2 + Math.min(1, c.i / 365);
  },

  /* sceglie i prossimi n elementi da una lista qualsiasi, i più urgenti
     per primi ma mescolati fra loro perché la sessione non sia sempre uguale */
  scegli(lista, quanti, prendiId) {
    const id = prendiId || (x => x.id);
    const conUrgenza = lista.map(x => ({ x, u: Srs.urgenza(id(x)) }));
    /* mescolo prima, poi ordino: a parità di urgenza l'ordine cambia ogni volta */
    return U.mescola(conUrgenza)
      .sort((a, b) => a.u - b.u)
      .slice(0, quanti || lista.length)
      .map(o => o.x);
  },

  /* dopo una risposta automatica (giusto/sbagliato) do il voto al posto tuo:
     giusto e senza esitazione = Facile, giusto = Bene, sbagliato = Di nuovo */
  autoVoto(id, giusto, brillante) {
    return Srs.applica(id, giusto ? (brillante ? 3 : 2) : 0);
  },

  /* quanti elementi di una lista sono da fare oggi */
  contaDaFare(lista, prendiId) {
    const id = prendiId || (x => x.id);
    return lista.reduce((n, x) => n + (Srs.daFare(id(x)) ? 1 : 0), 0);
  },

  /* riepilogo di una lista qualsiasi: mai visti / in corso / saputi */
  statoLista(lista, prendiId) {
    const id = prendiId || (x => x.id);
    let nuovi = 0, corso = 0, saputi = 0;
    for (const x of lista) {
      const c = Srs.scheda(id(x));
      if (!c) nuovi++;
      else if (c.i >= 21) saputi++;
      else corso++;
    }
    return { nuovi, corso, saputi, totale: lista.length };
  },

  /* stato di completamento di un'unità: 0..1 */
  avanzamentoUnita(idUnita) {
    const p = Srs.paroleUnita(idUnita);
    if (!p.length) return 0;
    const l = Store.lingua();
    let punti = 0;
    for (const x of p) {
      const c = l.carte[x.id];
      if (!c) continue;
      punti += c.i >= 21 ? 1 : 0.5;
    }
    return punti / p.length;
  },
};
