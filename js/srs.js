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

  /* quante carte restano da fare oggi per centrare l'obiettivo */
  restaOggi() {
    return Math.max(0, Store.imp().obiettivo - Store.fatteOggi());
  },

  /* La sessione del giorno: prima i ripassi (sono il valore vero della
     ripetizione dilazionata), poi riempio con parole nuove. */
  sessioneGiornaliera(quante) {
    const tetto = quante || Store.imp().obiettivo;
    const dov = Srs.dovute();
    const lista = dov.slice(0, tetto);
    if (lista.length < tetto) {
      const spazio = tetto - lista.length;
      /* non più di metà sessione di roba nuova: studiare 20 parole mai
         viste tutte insieme è il modo migliore per dimenticarle tutte */
      const maxNuove = Math.max(3, Math.ceil(tetto / 2));
      lista.push(...Srs.nuoveDisponibili().slice(0, Math.min(spazio, maxNuove)));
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
