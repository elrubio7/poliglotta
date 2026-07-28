'use strict';
/* ============================================================
   Tutte le schermate dell'app.
   Ogni funzione UI.xxx() disegna una schermata dentro #schermo.
   ============================================================ */

const UI = {

  /* ---------- attrezzi di disegno ---------- */
  schermo() { return U.q('#schermo'); },

  pulisci() {
    Voce.zitto();
    Voce.fermaAscolto();
    const s = UI.schermo();
    s.innerHTML = '';
    s.scrollTop = 0;
    window.scrollTo(0, 0);
    return s;
  },

  titolo(t) { U.q('#titolo-schermata').textContent = t; },

  tagLivello(liv) { return `<span class="tag ${liv.toLowerCase()}">${liv}</span>`; },

  barra(frazione) {
    const pc = Math.round(U.clamp(frazione, 0, 1) * 100);
    return `<div class="barra-prog"><i style="width:${pc}%"></i></div>`;
  },

  /* piastra cliccabile: emoji + titolo + sottotitolo + coda */
  piastra(o) {
    const b = U.el('button', { class: 'piastra' + (o.spenta ? ' spenta' : '') }, [
      U.el('span', { class: 'emo' }, o.emo),
      U.el('span', { class: 'cresci' }, [
        U.el('div', { class: 'tit' }, o.tit),
        o.sot ? U.el('div', { class: 'sot' }, o.sot) : null,
        o.barra != null ? U.el('div', {
          class: 'barra-prog sottile', style: 'margin-top:8px',
          html: `<i style="width:${Math.round(U.clamp(o.barra, 0, 1) * 100)}%"></i>`,
        }) : null,
      ]),
      o.coda != null
        ? (typeof o.coda === 'string'
            ? U.el('span', { class: 'frecc' }, o.coda)
            : o.coda)
        : U.el('span', { class: 'frecc' }, '›'),
    ]);
    if (o.vai) b.addEventListener('click', o.vai);
    return b;
  },

  /* Avviso quando nel sistema non c'è una voce per questa lingua: senza,
     il browser leggerebbe l'inglese con la voce italiana e ti insegnerebbe
     la pronuncia sbagliata. Restituisce null se è tutto a posto. */
  avvisoVoce() {
    if (!('speechSynthesis' in window)) return null;
    if (!Voce.voci.length) return null;
    const def = Store.def();
    if (Voce.vocePer(def.tag)) return null;

    return U.el('div', {
      class: 'scheda', style: 'border-color:#5a4a1f;background:rgba(255,204,77,.08)',
      html: `<b>⚠️ Manca la voce ${def.nome.toLowerCase()}</b>
        <div class="muto-s" style="margin-top:6px">
          Il tuo dispositivo non ha una voce ${def.nome.toLowerCase()} installata: leggerebbe
          i testi con l'accento italiano. Come rimediare:
          <br>• <b>Windows</b>: Impostazioni › Data/ora e lingua › Lingua e area geografica ›
          Aggiungi una lingua › ${def.nome} › spunta "Sintesi vocale". Poi riavvia il browser.
          <br>• <b>Android</b>: Impostazioni › Gestione generale › Sintesi vocale › installa la lingua.
          <br>• <b>iPhone</b>: Impostazioni › Accessibilità › Contenuto letto › Voci › ${def.nome}.
          <br>• <b>Chrome sul PC</b>: con internet attivo scarica da solo le voci Google.
        </div>`,
    });
  },

  bottoneVoce(testo, opz) {
    const o = opz || {};
    const b = U.el('button', {
      class: 'voce-btn' + (o.piccolo ? ' piccolo' : ''), 'aria-label': 'Ascolta',
    }, o.lento ? '🐢' : '🔊');
    b.addEventListener('click', e => {
      e.stopPropagation();
      Voce.di(testo, Store.def().tag, { lento: !!o.lento });
    });
    return b;
  },

  /* coppia di bottoni audio (normale + lento) dentro un contenitore */
  audioDoppio(testo, opz) {
    const box = U.el('div', { class: 'centro', style: (opz && opz.stile) || 'margin-top:14px' });
    box.appendChild(UI.bottoneVoce(testo, opz));
    const lento = UI.bottoneVoce(testo, Object.assign({}, opz, { lento: true }));
    lento.style.marginLeft = '12px';
    box.appendChild(lento);
    return box;
  },

  /* =========================================================
     AVVIO GUIDATO — prima apertura: lingua, livello, ritmo
     ========================================================= */
  avvio(passo) {
    const s = UI.pulisci();
    UI.titolo('Benvenuto');
    App.indietro = null;
    U.q('#barra-basso').classList.add('nascosto');
    UI._avvio = UI._avvio || {};

    if (passo === 'lingua' || !passo) return UI.avvioLingua(s);
    if (passo === 'livello') return UI.avvioLivello(s);
    if (passo === 'ritmo')   return UI.avvioRitmo(s);
  },

  avvioLingua(s) {
    s.innerHTML = `
      <div class="centro" style="padding:14px 0 4px">
        <div style="font-size:52px;line-height:1">🌍</div>
        <h1 style="margin:12px 0 6px;font-size:26px">Da quale lingua partiamo?</h1>
        <div class="muto">Le altre restano lì: potrai aggiungerle quando vuoi,
        con progressi tenuti separati.</div>
      </div>
      <div id="lista" style="margin-top:20px"></div>`;

    const lista = U.q('#lista', s);
    DB.ordine.forEach(cod => {
      const def = DB.lingue[cod];
      const n = def.unita.reduce((a, u) => a + u.parole.length, 0);
      const b = U.el('button', { class: 'lingua-riga' }, [
        U.el('span', { class: 'band' }, def.bandiera),
        U.el('span', { class: 'cresci' }, [
          U.el('div', { style: 'font-weight:700;font-size:18px' }, def.nome),
          U.el('div', { class: 'muto-s' }, `${n} parole · ${def.frasi.length} frasi · ${def.gram.length} esercizi`),
        ]),
        U.el('span', { class: 'frecc' }, '›'),
      ]);
      b.addEventListener('click', () => {
        UI._avvio.cod = cod;
        Store.cambiaLingua(cod);
        U.q('#btn-lingua').textContent = def.bandiera;
        UI.avvio('livello');
      });
      lista.appendChild(b);
    });
  },

  avvioLivello(s) {
    const def = Store.def();
    s.innerHTML = `
      <div class="centro" style="padding:14px 0 4px">
        <div style="font-size:52px;line-height:1">${def.bandiera}</div>
        <h1 style="margin:12px 0 6px;font-size:26px">A che punto sei con ${def.nome.toLowerCase()}?</h1>
        <div class="muto">Serve solo a decidere da dove pescare le parole nuove.
        Potrai cambiarlo quando vuoi.</div>
      </div>
      <div id="scelte" style="margin-top:20px"></div>
      <button class="bottone calmo" id="btn-test">🧭 Non lo so: fammi un test rapido</button>`;

    const scelte = U.q('#scelte', s);
    DB.sceltaLivello.forEach(o => {
      const b = U.el('button', { class: 'opzione', style: 'padding:16px' }, [
        U.el('div', { style: 'font-weight:700;font-size:17px' }, `${o.tit} ${UI.tagLivelloTesto(o.liv)}`),
        U.el('div', { class: 'muto-s', style: 'font-weight:400;margin-top:2px' }, o.sot),
      ]);
      b.addEventListener('click', () => {
        Store.lingua().partenza = o.liv;
        Store.salva();
        UI.avvio('ritmo');
      });
      scelte.appendChild(b);
    });

    U.q('#btn-test', s).addEventListener('click', () => UI.test());
  },

  tagLivelloTesto(liv) { return liv; },

  avvioRitmo(s) {
    const def = Store.def();
    s.innerHTML = `
      <div class="centro" style="padding:14px 0 4px">
        <div style="font-size:52px;line-height:1">⏱️</div>
        <h1 style="margin:12px 0 6px;font-size:26px">Quanto tempo al giorno?</h1>
        <div class="muto">Su questo costruisco il piano quotidiano. Meglio poco tutti
        i giorni che tanto una volta a settimana.</div>
      </div>
      <div id="scelte" style="margin-top:20px"></div>`;

    const scelte = U.q('#scelte', s);
    DB.ritmi.forEach(r => {
      const b = U.el('button', { class: 'opzione', style: 'padding:16px' }, [
        U.el('div', { style: 'font-weight:700;font-size:17px' }, `${r.tit} — ${r.sot}`),
        U.el('div', { class: 'muto-s', style: 'font-weight:400;margin-top:2px' },
          `${r.parole} parole · ${r.ascolto} ascolti · ${r.voce} letture · ${r.gram} esercizi`),
      ]);
      b.addEventListener('click', () => {
        Store.imp().minuti = r.min;
        Store.imp().lingueAttive = [Store.cod()];
        Store.stato.avviato = true;
        Store.salva();
        U.q('#barra-basso').classList.remove('nascosto');
        U.brindisi(`Si comincia con ${def.nome.toLowerCase()} 🎯`, 3000);
        App.vai('casa');
      });
      scelte.appendChild(b);
    });
  },

  /* --------- test di piazzamento --------- */
  test() {
    const def = Store.def();
    /* tre domande a scelta per livello, dalla più facile alla più difficile */
    const lista = [];
    DB.livelli.forEach(liv => {
      const q = def.gram.filter(g => g.tipo === 'scelta' && g.livello === liv);
      lista.push(...U.mescola(q).slice(0, 3));
    });
    if (lista.length < 4) { U.brindisi('Test non disponibile'); return UI.avvio('livello'); }

    UI.sessT = { lista, i: 0, giuste: {}, risposto: false };
    DB.livelli.forEach(l => { UI.sessT.giuste[l] = 0; });
    App.indietro = () => { UI.sessT = null; UI.avvio('livello'); };
    UI.disegnaTest();
  },

  disegnaTest() {
    const S = UI.sessT;
    if (!S) return;
    if (S.i >= S.lista.length) return UI.esitoTest();

    const s = UI.pulisci();
    UI.titolo('Test di piazzamento');
    const e = S.lista[S.i];

    s.innerHTML = `
      <div class="testa-esercizio">
        ${UI.barra(S.i / S.lista.length)}
        <span class="conta">${S.i + 1}/${S.lista.length}</span>
      </div>
      <div class="scheda">
        <div class="muto-s" style="margin-bottom:8px">Completa la frase — se non lo sai, tira a indovinare</div>
        <div style="font-size:19px;font-weight:700;line-height:1.5">${U.esc(e.domanda)}</div>
      </div>
      <div id="corpo"></div>`;

    const corpo = U.q('#corpo', s);
    e.opzioni.forEach((testo, idx) => {
      const b = U.el('button', { class: 'opzione' }, testo);
      b.addEventListener('click', () => {
        if (S.risposto) return;
        S.risposto = true;
        if (idx === e.giusta) S.giuste[e.livello]++;
        S.i++; S.risposto = false;
        UI.disegnaTest();
      });
      corpo.appendChild(b);
    });
  },

  esitoTest() {
    const S = UI.sessT;
    /* il livello è l'ultimo scalino superato senza interruzioni:
       due risposte giuste su tre bastano per considerarlo acquisito */
    let consigliato = 'A1';
    for (const l of DB.livelli) {
      if ((S.giuste[l] || 0) >= 2) consigliato = l;
      else break;   // il primo scalino che non reggi ferma la salita
    }

    UI.sessT = null;
    const s = UI.pulisci();
    UI.titolo('Risultato');
    App.indietro = null;

    s.innerHTML = `
      <div class="festa">
        <div class="grande">🧭</div>
        <h2>Livello ${consigliato}</h2>
        <div class="muto">${DB.descrizioneLivello[consigliato]}</div>
      </div>
      <div class="scheda">
        ${DB.livelli.map(l => `<div class="riga" style="padding:6px 0">
          <div class="cresci">${UI.tagLivello(l)} ${DB.descrizioneLivello[l]}</div>
          <b>${S.giuste[l] || 0}/3</b></div>`).join('')}
      </div>
      <button class="bottone" id="ok">Parti da ${consigliato}</button>
      <button class="bottone fantasma" id="altro">Scelgo io il livello</button>`;

    U.q('#ok', s).addEventListener('click', () => {
      Store.lingua().partenza = consigliato;
      Store.salva();
      Store.stato.avviato ? App.vai('casa') : UI.avvio('ritmo');
    });
    U.q('#altro', s).addEventListener('click', () =>
      Store.stato.avviato ? UI.impostazioni() : UI.avvio('livello'));
  },

  /* =========================================================
     CASA — il piano del giorno
     ========================================================= */
  casa() {
    if (!Store.stato.avviato) return UI.avvio('lingua');
    const s = UI.pulisci();
    UI.titolo('Oggi');
    App.indietro = null;
    U.q('#barra-basso').classList.remove('nascosto');

    const def = Store.def();
    const l = Store.lingua();
    const passi = Piano.passi();
    const avanti = Piano.avanzamento();
    const finito = Piano.completato();
    const streak = Store.streakVera();

    s.innerHTML = `
      <div id="striscia"></div>

      <div class="eroe">
        <div class="riga">
          <div class="cresci">
            <div class="muto-s">${Piano.saluto()}</div>
            <h1>${def.bandiera} ${def.nome} · ${l.partenza}</h1>
          </div>
          <div class="anello" id="anello"></div>
        </div>
        <div style="margin-top:14px">
          ${UI.barra(avanti)}
          <div class="muto-s" style="margin-top:6px">${Piano.statoInBreve()}</div>
        </div>
      </div>

      <div id="azione"></div>

      <h2 class="sezione">Il piano di oggi</h2>
      <div id="passi"></div>

      <h2 class="sezione">A che punto sei</h2>
      <div class="griglia-4">
        <div class="dato"><div class="num">${streak}🔥</div><div class="eti">giorni di fila</div></div>
        <div class="dato"><div class="num">${l.giorniCompleti || 0}</div><div class="eti">piani completati</div></div>
        <div class="dato"><div class="num">${Srs.riepilogo().sapute}</div><div class="eti">parole sapute</div></div>
        <div class="dato"><div class="num">${l.xp}</div><div class="eti">punti</div></div>
      </div>
      <div id="settimana"></div>
      <div id="avviso"></div>

      <h2 class="sezione">Altro</h2>
      <div id="altro"></div>`;

    /* --- anello di completamento --- */
    const gradi = Math.round(avanti * 360);
    U.q('#anello', s).innerHTML = `
      <div class="anello-torta" style="background:conic-gradient(var(--accento) ${gradi}deg, var(--pannello-2) 0)">
        <span>${finito ? '✓' : Math.round(avanti * 100) + '%'}</span>
      </div>`;

    /* --- striscia delle lingue attive --- */
    const attive = Piano.lingueAttive();
    if (attive.length > 1) {
      const str = U.el('div', { class: 'striscia' });
      attive.forEach(cod => {
        const d = DB.lingue[cod];
        const av = Piano.avanzamentoDi(cod);
        const b = U.el('button', {
          class: 'chip-lingua' + (cod === Store.cod() ? ' scelta' : ''),
        }, [
          U.el('span', { style: 'font-size:19px' }, d.bandiera),
          U.el('span', {}, d.nome),
          U.el('span', { class: 'mini-anello', style:
            `background:conic-gradient(var(--ok) ${Math.round(av * 360)}deg, var(--bordo) 0)` }),
        ]);
        b.addEventListener('click', () => {
          Store.cambiaLingua(cod);
          U.q('#btn-lingua').textContent = d.bandiera;
          UI.casa();
        });
        str.appendChild(b);
      });
      U.q('#striscia', s).appendChild(str);
    }

    /* --- il bottone grande: continua da dove sei --- */
    const azione = U.q('#azione', s);
    if (finito) {
      azione.innerHTML = `<div class="scheda centro" style="border-color:#1f5a45;background:rgba(56,211,159,.08)">
        <div style="font-size:38px">🎉</div>
        <b style="display:block;margin-top:6px">Piano di oggi completato</b>
        <div class="muto-s" style="margin-top:4px">Puoi fermarti qui in pace. Se hai voglia, continua: tutto quello che fai in più è guadagnato.</div>
      </div>`;
      const extra = U.el('button', { class: 'bottone calmo' }, '➕ Un giro in più');
      extra.addEventListener('click', () => UI.avviaPasso(passi[0]));
      azione.appendChild(extra);
    } else {
      const p = Piano.prossimo();
      const b = U.el('button', { class: 'bottone' },
        `▶︎ ${p.fatto ? 'Riprendi' : 'Inizia'}: ${p.tit} (${p.resta})`);
      b.addEventListener('click', () => UI.avviaPasso(p));
      azione.appendChild(b);
    }

    /* --- i passi, spuntabili --- */
    const cont = U.q('#passi', s);
    passi.forEach(p => {
      cont.appendChild(UI.piastra({
        emo: p.emo, tit: p.tit, sot: p.sot,
        barra: p.obiettivo ? p.fatto / p.obiettivo : 0,
        coda: p.finito
          ? U.el('span', { class: 'pallino fatto' }, '✓')
          : U.el('span', { class: 'pallino' }, String(p.resta)),
        vai: () => UI.avviaPasso(p),
      }));
    });

    /* --- ultimi 7 giorni --- */
    const sett = Store.ultimiGiorni(7);
    const max = Math.max(1, ...sett.map(g => g.dati.xp));
    const nomi = ['D', 'L', 'M', 'M', 'G', 'V', 'S'];
    U.q('#settimana', s).innerHTML = `
      <div class="scheda">
        <div class="muto-s" style="margin-bottom:10px">Ultimi 7 giorni</div>
        <div style="display:flex;gap:6px;align-items:flex-end;height:76px">
          ${sett.map(g => {
            const h = Math.round((g.dati.xp / max) * 62);
            const gio = new Date(g.giorno + 'T00:00:00').getDay();
            const pieno = g.dati.pianoFinito;
            return `<div style="flex:1;text-align:center">
              <div style="height:62px;display:flex;align-items:flex-end">
                <div style="width:100%;height:${Math.max(3, h)}px;border-radius:4px;background:${
                  pieno ? 'var(--ok)' : g.dati.xp ? 'var(--accento)' : 'var(--pannello-2)'}"></div>
              </div>
              <div class="muto-s" style="font-size:10px;margin-top:4px">${nomi[gio]}</div>
            </div>`;
          }).join('')}
        </div>
        <div class="muto-s" style="margin-top:8px">Verde = piano completato</div>
      </div>`;

    /* aggiornamento disponibile: prima di ogni altro avviso */
    if (App.aggiornamentoDisponibile()) {
      const box = U.el('div', {
        class: 'scheda', style: 'border-color:var(--accento);background:rgba(76,194,255,.08)',
        html: `<b>⬆︎ C'è la versione ${U.esc(App.versioneOnline)}</b>
               <div class="muto-s" style="margin-top:6px">Stai usando la ${DB.BUILD}.
               I progressi non si toccano: si aggiornano solo i file dell'app.</div>`,
      });
      const b = U.el('button', { class: 'bottone' }, 'Aggiorna adesso');
      b.addEventListener('click', () => App.cercaAggiornamenti());
      box.appendChild(b);
      U.q('#avviso', s).appendChild(box);
    }

    const av = UI.avvisoVoce();
    if (av) U.q('#avviso', s).appendChild(av);

    const consiglio = Piano.consiglio();
    if (consiglio) {
      U.q('#avviso', s).appendChild(U.el('div', {
        class: 'scheda', style: 'border-color:#4a2a5a;background:rgba(167,139,250,.08)',
        html: `<b>💡 Un consiglio</b><div class="muto-s" style="margin-top:6px">${consiglio}</div>`,
      }));
    }

    /* Quando i progressi cominciano a valere qualcosa, ricordo la copia di
       sicurezza: perdere mesi di lavoro perché si cambia telefono sarebbe
       il modo peggiore di smettere. */
    const promemoria = UI.promemoriaBackup();
    if (promemoria) {
      const box = U.el('div', {
        class: 'scheda', style: 'border-color:#5a4a1f;background:rgba(255,204,77,.08)',
        html: `<b>💾 Metti al sicuro i progressi</b>
               <div class="muto-s" style="margin-top:6px">${promemoria}</div>`,
      });
      const b = U.el('button', { class: 'bottone calmo' }, '⬇︎ Salva una copia adesso');
      b.addEventListener('click', () => { App.esporta(); UI.casa(); });
      box.appendChild(b);
      U.q('#avviso', s).appendChild(box);
    }
  },

  /* null se non c'è niente da ricordare */
  promemoriaBackup() {
    const punti = DB.ordine.reduce((n, c) => n + (Store.stato.lingue[c].xp || 0), 0);
    if (punti < 300) return null;                     // troppo presto: sarebbe solo rumore
    const ub = Store.stato.ultimoBackup;
    if (!ub) {
      return 'Hai accumulato ' + punti + ' punti e non hai ancora una copia di sicurezza. ' +
             'Vivono solo in questo browser: bastano un "cancella dati di navigazione" o un cambio di telefono per perderli.';
    }
    const giorni = U.giorniTra(ub, U.oggi());
    if (giorni < 30) return null;
    return `L'ultima copia dei progressi è di ${giorni} giorni fa. Da allora hai studiato parecchio.`;

    /* --- altro --- */
    const altro = U.q('#altro', s);
    [
      { emo: '🗂️', tit: 'Sfoglia le parole', sot: `${Srs.riepilogo().totale} vocaboli in ${def.unita.length} unità`, vai: () => UI.vocabolario() },
      { emo: '🌍', tit: 'Lingue', sot: attive.map(c => DB.lingue[c].nome).join(' · '), vai: () => UI.lingue() },
      { emo: '⚙️', tit: 'Impostazioni', sot: `${Store.imp().minuti} minuti al giorno · livello ${l.partenza}`, vai: () => UI.impostazioni() },
    ].forEach(v => altro.appendChild(UI.piastra(v)));
  },

  /* apre l'esercizio giusto per un passo del piano */
  avviaPasso(p) {
    if (!p) return;
    const resta = p.resta || p.obiettivo;
    if (p.id === 'parole')  return UI.studio({ carte: Srs.sessioneGiornaliera(resta), dalPiano: true });
    if (p.id === 'ascolto') return UI.ascoltoEsercizio(Math.random() < 0.5 ? 'scelta' : 'dettato', resta, true);
    if (p.id === 'voce')    return UI.pronunciaEsercizio('frasi', resta, true);
    if (p.id === 'gram')    return UI.grammaticaEsercizio('piano', resta, true);
    if (p.id === 'parlato') return UI.parlatoEsercizio(resta, true);
  },

  /* dopo un esercizio nato dal piano: torna a casa e riprende il filo */
  tornaAlPiano(dalPiano) {
    if (dalPiano) return UI.casa();
    return null;
  },

  /* =========================================================
     VOCABOLARIO — elenco delle unità
     ========================================================= */
  vocabolario() {
    const s = UI.pulisci();
    UI.titolo('Parole');
    App.indietro = null;
    const def = Store.def();
    const r = Srs.riepilogo();

    s.innerHTML = `
      <button class="bottone" id="btn-oggi">▶︎ Sessione di parole${r.dovute ? ` (${r.dovute} in scadenza)` : ''}</button>
      <div class="muto-s centro" style="margin:8px 0 4px">Ripassi scaduti + parole nuove dal tuo livello</div>
      <div class="scheda" style="margin-top:14px">
        ${UI.barra((r.sapute + r.imparo * 0.4) / Math.max(1, r.totale))}
        <div class="muto-s" style="margin-top:8px">
          ${r.sapute} sapute · ${r.imparo} in apprendimento · ${r.nuove} mai viste · ${r.totale} in tutto
        </div>
      </div>
      <div id="unita"></div>`;

    U.q('#btn-oggi', s).addEventListener('click', () => {
      const carte = Srs.sessioneGiornaliera();
      if (!carte.length) return U.brindisi('Per oggi hai finito. Torna domani 👌');
      UI.studio({ carte });
    });

    const cont = U.q('#unita', s);
    let livelloCorrente = null;
    def.unita.forEach(u => {
      if (u.livello !== livelloCorrente) {
        livelloCorrente = u.livello;
        cont.appendChild(U.el('h2', { class: 'sezione' },
          `${u.livello} — ${DB.descrizioneLivello[u.livello]}`));
      }
      const av = Srs.avanzamentoUnita(u.id);
      cont.appendChild(UI.piastra({
        emo: u.emo, tit: u.titolo,
        sot: `${u.parole.length} parole · ${Math.round(av * 100)}%`,
        barra: av,
        vai: () => UI.unita(u),
      }));
    });
  },

  unita(u) {
    const s = UI.pulisci();
    UI.titolo(u.titolo);
    App.indietro = () => UI.vocabolario();

    s.innerHTML = `
      <div class="scheda">
        <div style="font-size:19px;font-weight:800">${u.emo} ${u.titolo}</div>
        <div class="muto-s" style="margin-top:4px">${UI.tagLivello(u.livello)} · ${u.parole.length} parole</div>
        <button class="bottone" id="btn-studia">▶︎ Studia questa unità</button>
      </div>
      <h2 class="sezione">Parole</h2>
      <div class="scheda" id="lista"></div>`;

    U.q('#btn-studia', s).addEventListener('click', () =>
      UI.studio({ carte: Srs.sessioneUnita(u.id), ritorno: () => UI.unita(u) }));

    const lista = U.q('#lista', s);
    Srs.paroleUnita(u.id).forEach(p => {
      lista.appendChild(U.el('div', { class: 'voce-lista' }, [
        U.el('span', { class: 'pallottola ' + Srs.statoParola(p.id) }),
        U.el('span', { class: 'cresci' }, [
          U.el('div', { style: 'font-weight:700' }, p.t),
          U.el('div', { class: 'muto-s' }, p.it),
        ]),
        UI.bottoneVoce(p.t, { piccolo: true }),
      ]));
    });
  },

  /* =========================================================
     STUDIO — la sessione di carte (riconoscimento, produzione, cloze)
     ========================================================= */
  studio(opz) {
    const carte = (opz.carte || []).filter(Boolean);
    if (!carte.length) {
      U.brindisi('Niente da studiare qui');
      return UI.casa();
    }
    UI.sess = {
      carte, i: 0, girata: false, giuste: 0, viste: 0,
      dalPiano: !!opz.dalPiano,
      ritorno: opz.ritorno || (() => UI.casa()),
    };
    App.indietro = () => { UI.sess = null; (opz.ritorno || (() => UI.casa()))(); };
    UI.disegnaCarta();
  },

  /* Quale forma di domanda usare.
     La rotazione del "misto" è studiata: prima riconosci (facile), poi
     produci dall'italiano (difficile), poi ricostruisci dentro la frase
     (difficilissimo, ma è quello che ti fa parlare davvero). */
  versoDaUsare(parola) {
    const v = Store.imp().verso;
    const puoCloze = !!Cloze.crea(parola);
    if (v === 'lingua-it') return 'lingua-it';
    if (v === 'it-lingua') return 'it-lingua';
    if (v === 'cloze')     return puoCloze ? 'cloze' : 'it-lingua';

    const c = Srs.scheda(parola.id);
    if (!c) return 'lingua-it';
    const giro = (c.r || 0) % 3;
    if (giro === 1) return 'it-lingua';
    if (giro === 2) return puoCloze ? 'cloze' : 'it-lingua';
    return 'lingua-it';
  },

  disegnaCarta() {
    const S = UI.sess;
    if (!S) return;
    if (S.i >= S.carte.length) return UI.fineStudio();

    const p = S.carte[S.i];
    const verso = UI.versoDaUsare(p);
    if (verso === 'cloze') return UI.disegnaCloze(p);

    const s = UI.pulisci();
    const def = Store.def();
    UI.titolo(`${def.bandiera} Parole`);

    const fronte = verso === 'lingua-it' ? p.t : p.it;
    const retro  = verso === 'lingua-it' ? p.it : p.t;
    const mostraIPA = Store.imp().mostraIPA && p.ipa && verso === 'lingua-it';

    s.innerHTML = `
      <div class="testa-esercizio">
        ${UI.barra(S.i / S.carte.length)}
        <span class="conta">${S.i + 1}/${S.carte.length}</span>
      </div>
      <div class="carta" id="carta">
        <div class="muto-s">${UI.tagLivello(p.livello)} ${U.esc(p.unitaTitolo)}</div>
        <div class="fronte">${U.esc(fronte)}</div>
        ${mostraIPA ? `<div class="ipa">${U.esc(p.ipa)}</div>` : ''}
        <div id="dietro"></div>
      </div>
      <div id="azioni"></div>`;

    const az = U.q('#azioni', s);

    if (!S.girata) {
      if (verso === 'lingua-it') az.appendChild(UI.audioDoppio(p.t));
      const b = U.el('button', { class: 'bottone' }, 'Mostra la risposta');
      b.addEventListener('click', () => { S.girata = true; UI.disegnaCarta(); });
      az.appendChild(b);
      U.q('#carta', s).addEventListener('click', () => { S.girata = true; UI.disegnaCarta(); });
      if (Store.imp().audioAuto && verso === 'lingua-it') Voce.di(p.t, def.tag);

    } else {
      U.q('#dietro', s).innerHTML = `
        <hr>
        <div class="retro">${U.esc(retro)}</div>
        ${verso === 'it-lingua' && p.ipa ? `<div class="ipa">${U.esc(p.ipa)}</div>` : ''}
        ${p.ex ? `<div class="esempio">${U.esc(p.ex)}</div><div class="esempio-it">${U.esc(p.exIt || '')}</div>` : ''}`;
      az.appendChild(UI.audioDoppio(p.ex || p.t));
      az.appendChild(UI.votiSrs(p.id));
      if (Store.imp().audioAuto && verso === 'it-lingua') Voce.di(p.t, def.tag);
    }
  },

  /* i quattro bottoni di voto con l'anteprima dell'intervallo */
  votiSrs(id) {
    const voti = U.el('div', { class: 'voti' });
    Srs.VOTI.forEach(v => {
      const b = U.el('button', { class: 'voto v' + v.g }, [
        U.el('b', {}, v.nome),
        U.el('i', {}, UI.anteprimaIntervallo(id, v.g)),
      ]);
      b.addEventListener('click', () => UI.vota(v.g));
      voti.appendChild(b);
    });
    return voti;
  },

  /* --------- carta cloze: la parola dentro la frase --------- */
  disegnaCloze(p) {
    const S = UI.sess;
    const cl = Cloze.crea(p);
    if (!cl) { S.girata = true; return UI.disegnaCarta(); }

    const s = UI.pulisci();
    const def = Store.def();
    UI.titolo(`${def.bandiera} Parole`);

    s.innerHTML = `
      <div class="testa-esercizio">
        ${UI.barra(S.i / S.carte.length)}
        <span class="conta">${S.i + 1}/${S.carte.length}</span>
      </div>
      <div class="carta" style="min-height:170px">
        <div class="muto-s">${UI.tagLivello(p.livello)} completa la frase</div>
        <div style="font-size:21px;font-weight:700;line-height:1.5;margin-top:6px">${U.esc(cl.testo)}</div>
        <div class="esempio-it" style="margin-top:8px">${U.esc(cl.traduzione)}</div>
        <div class="muto-s" style="margin-top:10px">Indizio: <b>${U.esc(cl.significato)}</b></div>
      </div>
      <div id="corpo" style="margin-top:14px"></div>`;

    const corpo = U.q('#corpo', s);
    const campo = U.el('input', {
      class: 'campo', type: 'text', autocomplete: 'off', autocorrect: 'off',
      autocapitalize: 'none', spellcheck: 'false', placeholder: 'La parola che manca…',
    });
    corpo.appendChild(campo);
    const b = U.el('button', { class: 'bottone' }, 'Controlla');
    corpo.appendChild(b);

    const nonSo = U.el('button', { class: 'bottone fantasma' }, 'Non la ricordo');
    corpo.appendChild(nonSo);

    const chiudi = giusto => {
      campo.disabled = true;
      campo.style.borderColor = giusto ? 'var(--ok)' : 'var(--no)';
      b.remove(); nonSo.remove();

      corpo.appendChild(U.el('div', {
        class: 'esito ' + (giusto ? 'si' : 'no'),
        html: `<b>${giusto ? '✅ Esatto' : '❌ Era: ' + U.esc(cl.risposta)}</b>
               <div style="font-size:16px;margin-top:4px">${U.esc(cl.testo.replace('_____', cl.risposta))}</div>
               <div class="muto-s" style="margin-top:4px">${U.esc(p.t)} — ${U.esc(p.it)}</div>`,
      }));
      corpo.appendChild(UI.audioDoppio(p.ex, { stile: 'margin-top:10px' }));

      const avanti = U.el('button', { class: 'bottone' },
        S.i + 1 >= S.carte.length ? 'Finisci' : 'Avanti ›');
      avanti.addEventListener('click', () => UI.vota(giusto ? 2 : 0));
      corpo.appendChild(avanti);
      setTimeout(() => avanti.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
      U.vibra(giusto ? 20 : [30, 60, 30]);
    };

    b.addEventListener('click', () => chiudi(Cloze.controlla(cl, campo.value)));
    campo.addEventListener('keydown', e => { if (e.key === 'Enter') chiudi(Cloze.controlla(cl, campo.value)); });
    nonSo.addEventListener('click', () => chiudi(false));
    setTimeout(() => campo.focus(), 120);
  },

  anteprimaIntervallo(id, voto) {
    const c = Srs.scheda(id);
    const finto = c ? JSON.parse(JSON.stringify(c)) : Srs.nuova();
    if (voto === 0) return 'oggi';
    let i;
    const r = (finto.r || 0) + 1;
    if (r === 1) i = voto === 3 ? 3 : 1;
    else if (r === 2) i = voto === 3 ? 6 : (voto === 1 ? 2 : 3);
    else {
      const mod = voto === 1 ? 0.7 : (voto === 3 ? 1.3 : 1);
      i = Math.max(1, Math.round(finto.i * finto.e * mod));
    }
    i = Math.min(i, Srs.MAX_INTERVALLO);
    if (i === 1) return 'domani';
    if (i < 30) return `${i} giorni`;
    if (i < 365) return `${Math.round(i / 30)} mesi`;
    return '1 anno';
  },

  vota(voto) {
    const S = UI.sess;
    if (!S) return;
    const p = S.carte[S.i];
    Srs.applica(p.id, voto);
    S.viste++;
    if (voto >= 2) S.giuste++;
    Store.segna({ carte: 1, giuste: voto >= 2 ? 1 : 0, xp: voto >= 2 ? DB.XP.cartaGiusta : DB.XP.carta });
    Piano.registra('parole', 1);

    if (voto === 0) {
      const dopo = Math.min(S.carte.length, S.i + 4);
      S.carte.splice(dopo, 0, p);
    }
    S.i++;
    S.girata = false;
    UI.disegnaCarta();
  },

  fineStudio() {
    const S = UI.sess;
    const s = UI.pulisci();
    UI.titolo('Fatto');
    const perc = S.viste ? Math.round((S.giuste / S.viste) * 100) : 0;
    const dalPiano = S.dalPiano;
    UI.sess = null;
    App.indietro = null;

    UI.schermataFine(s, {
      perc, titolo: `${S.viste} risposte`, sotto: `${perc}% al primo colpo`,
      dalPiano,
      ancora: () => {
        const carte = Srs.sessioneGiornaliera();
        if (!carte.length) return U.brindisi('Per oggi hai finito. Torna domani 👌');
        UI.studio({ carte });
      },
    });
  },

  /* schermata finale comune a tutti gli esercizi */
  schermataFine(s, o) {
    const finito = Piano.completato();
    const p = Piano.prossimo();
    s.innerHTML = `
      <div class="festa">
        <div class="grande">${o.perc >= 80 ? '🎉' : o.perc >= 50 ? '💪' : '🌱'}</div>
        <h2>${o.titolo}</h2>
        <div class="muto">${o.sotto}</div>
      </div>
      <div class="scheda">
        <div class="riga" style="margin-bottom:10px">
          <div class="cresci"><b>Piano di oggi</b></div>
          <div class="muto-s">${Math.round(Piano.avanzamento() * 100)}%</div>
        </div>
        ${UI.barra(Piano.avanzamento())}
        <div class="muto-s" style="margin-top:8px">${Piano.statoInBreve()}</div>
      </div>
      <div id="bottoni"></div>`;

    const bt = U.q('#bottoni', s);
    if (o.dalPiano && !finito && p) {
      const b = U.el('button', { class: 'bottone' }, `▶︎ Continua: ${p.tit} (${p.resta})`);
      b.addEventListener('click', () => UI.avviaPasso(p));
      bt.appendChild(b);
    } else if (o.dalPiano && finito) {
      bt.appendChild(U.el('div', {
        class: 'scheda centro', style: 'border-color:#1f5a45;background:rgba(56,211,159,.08)',
        html: '<div style="font-size:34px">🎉</div><b>Piano di oggi completato</b>',
      }));
    }
    if (o.ancora) {
      const b2 = U.el('button', { class: 'bottone' + (o.dalPiano ? ' calmo' : '') }, 'Un altro giro');
      b2.addEventListener('click', o.ancora);
      bt.appendChild(b2);
    }
    const b3 = U.el('button', { class: 'bottone ' + (o.dalPiano ? 'fantasma' : 'calmo') }, 'Torna alla casa');
    b3.addEventListener('click', () => UI.casa());
    bt.appendChild(b3);
  },

  /* =========================================================
     ASCOLTO
     ========================================================= */
  ascolto() {
    const s = UI.pulisci();
    UI.titolo('Ascolto');
    App.indietro = null;

    if (!('speechSynthesis' in window)) {
      s.innerHTML = `<div class="scheda centro"><div style="font-size:40px">🔇</div>
        <div class="muto" style="margin-top:8px">Questo browser non sa parlare: prova con Chrome, Edge o Safari.</div></div>`;
      return;
    }

    const def = Store.def();
    const frasi = UI.frasiFiltrate(UI._livAscolto || 'tutti');
    const st = Srs.statoLista(frasi);

    s.innerHTML = `
      <div class="scheda">
        <div class="muto">Nessun testo davanti: senti la frase e capisci. È l'esercizio che
        fa la differenza fra "so l'inglese" e "capisco l'inglese".</div>
        <div class="muto-s" style="margin-top:8px">${st.saputi} sapute · ${st.corso} in corso · ${st.nuovi} mai sentite</div>
      </div>
      <div id="avviso"></div>
      <div id="modi"></div>
      <h2 class="sezione">Livello delle frasi</h2>
      <div id="livelli"></div>`;

    const av = UI.avvisoVoce();
    if (av) U.q('#avviso', s).appendChild(av);

    UI._livAscolto = UI._livAscolto || 'tutti';
    const modi = U.q('#modi', s);
    [
      { emo: '🎯', tit: 'Scegli la traduzione', sot: 'Senti la frase, scegli cosa vuol dire', vai: () => UI.ascoltoEsercizio('scelta') },
      { emo: '⌨️', tit: 'Dettato', sot: 'Senti e scrivi parola per parola', vai: () => UI.ascoltoEsercizio('dettato') },
      def.riduzioni && def.riduzioni.length
        ? { emo: '🗣️', tit: 'Parlato vero', sot: 'Come suona davvero a velocità piena', vai: () => UI.parlatoEsercizio() }
        : null,
    ].filter(Boolean).forEach(m => modi.appendChild(UI.piastra(m)));

    UI.selettoreLivello(U.q('#livelli', s), UI._livAscolto, liv => {
      UI._livAscolto = liv;
      UI.ascolto();
    });
  },

  selettoreLivello(dove, attuale, quandoCambia) {
    const riga = U.el('div', { class: 'scheda', style: 'display:flex;gap:7px' });
    ['tutti'].concat(DB.livelli).forEach(liv => {
      const b = U.el('button', {
        class: 'opzione centro' + (liv === attuale ? ' giusta' : ''),
        style: 'margin:0;padding:10px 4px;font-size:14px',
      }, liv === 'tutti' ? 'Tutti' : liv);
      b.addEventListener('click', () => quandoCambia(liv));
      riga.appendChild(b);
    });
    dove.appendChild(riga);
  },

  frasiFiltrate(livello) {
    const tutte = Store.def().frasi;
    return livello && livello !== 'tutti' ? tutte.filter(f => f.livello === livello) : tutte;
  },

  ascoltoEsercizio(modo, quante, dalPiano) {
    const frasi = dalPiano ? Store.def().frasi : UI.frasiFiltrate(UI._livAscolto || 'tutti');
    if (frasi.length < 4) { U.brindisi('Troppe poche frasi per questo livello'); return UI.ascolto(); }
    UI.sessA = {
      modo, lista: Srs.scegli(frasi, quante || 10), i: 0, giuste: 0,
      risposto: false, dalPiano: !!dalPiano,
    };
    App.indietro = () => { UI.sessA = null; dalPiano ? UI.casa() : UI.ascolto(); };
    UI.disegnaAscolto();
  },

  disegnaAscolto() {
    const S = UI.sessA;
    if (!S) return;
    if (S.i >= S.lista.length) {
      const g = S.giuste, t = S.lista.length, dp = S.dalPiano;
      UI.sessA = null;
      const s = UI.pulisci();
      UI.titolo('Fatto'); App.indietro = null;
      return UI.schermataFine(s, {
        perc: t ? Math.round(g / t * 100) : 0,
        titolo: `${g} su ${t}`, sotto: 'Ascolto',
        dalPiano: dp, ancora: () => UI.ascoltoEsercizio(S ? S.modo : 'scelta'),
      });
    }

    const s = UI.pulisci();
    UI.titolo(S.modo === 'dettato' ? 'Dettato' : 'Ascolto');
    const f = S.lista[S.i];
    const def = Store.def();

    s.innerHTML = `
      <div class="testa-esercizio">
        ${UI.barra(S.i / S.lista.length)}
        <span class="conta">${S.i + 1}/${S.lista.length}</span>
      </div>
      <div class="carta" style="min-height:150px">
        <div class="muto-s">${UI.tagLivello(f.livello)} ascolta e ${S.modo === 'dettato' ? 'scrivi' : 'scegli'}</div>
        <div id="altoparlanti" style="margin-top:6px"></div>
        <div class="muto-s">🔊 riascolta · 🐢 versione lenta</div>
      </div>
      <div id="corpo" style="margin-top:14px"></div>`;

    const alto = U.q('#altoparlanti', s);
    const grande = UI.bottoneVoce(f.t);
    grande.style.transform = 'scale(1.25)';
    alto.appendChild(grande);
    const lento = UI.bottoneVoce(f.t, { lento: true });
    lento.style.marginLeft = '18px';
    alto.appendChild(lento);

    Voce.di(f.t, def.tag);

    const corpo = U.q('#corpo', s);
    if (S.modo === 'scelta') UI.ascoltoScelta(corpo, f);
    else UI.ascoltoDettato(corpo, f);
  },

  ascoltoScelta(corpo, f) {
    const S = UI.sessA;
    const altre = U.campiona(Store.def().frasi.filter(x => x.id !== f.id), 3).map(x => x.it);
    const opzioni = U.mescola([f.it].concat(altre));

    opzioni.forEach(testo => {
      const b = U.el('button', { class: 'opzione' }, testo);
      b.addEventListener('click', () => {
        if (S.risposto) return;
        S.risposto = true;
        const giusto = testo === f.it;
        U.qq('.opzione', corpo).forEach(x => {
          if (x.textContent === f.it) x.classList.add('giusta');
          else if (x === b) x.classList.add('sbagliata');
          else x.classList.add('spenta');
        });
        UI.chiudiAscolto(corpo, f, giusto);
      });
      corpo.appendChild(b);
    });
  },

  ascoltoDettato(corpo, f) {
    const S = UI.sessA;
    const campo = U.el('input', { class: 'campo', type: 'text', autocomplete: 'off',
      autocorrect: 'off', autocapitalize: 'none', spellcheck: 'false',
      placeholder: 'Scrivi quello che senti…' });
    corpo.appendChild(campo);
    const b = U.el('button', { class: 'bottone' }, 'Controlla');
    corpo.appendChild(b);

    const controlla = () => {
      if (S.risposto) return;
      S.risposto = true;
      const punti = U.somiglianza(f.t, campo.value);
      const giusto = punti >= 85;
      campo.disabled = true;
      b.remove();
      const parole = U.confrontaParole(f.t, campo.value);
      corpo.appendChild(U.el('div', {
        class: 'esito ' + (giusto ? 'si' : punti >= 60 ? 'quasi' : 'no'),
        html: `<b>${punti}% — ${giusto ? 'perfetto' : punti >= 60 ? 'quasi' : 'riascoltala'}</b>
               <div class="diff-parola">${parole.map(p =>
                 `<span class="${p.ok ? 'ok' : 'ko'}">${U.esc(p.parola)}</span>`).join(' ')}</div>`,
      }));
      UI.chiudiAscolto(corpo, f, giusto, punti >= 97);
    };
    b.addEventListener('click', controlla);
    campo.addEventListener('keydown', e => { if (e.key === 'Enter') controlla(); });
    setTimeout(() => campo.focus(), 120);
  },

  chiudiAscolto(corpo, f, giusto, brillante) {
    const S = UI.sessA;
    Srs.autoVoto(f.id, giusto, brillante);
    if (giusto) { S.giuste++; U.vibra(20); } else U.vibra([30, 60, 30]);
    Store.segna({ xp: giusto ? DB.XP.frase : 1 });
    Piano.registra('ascolto', 1);

    corpo.appendChild(U.el('div', { class: 'scheda', style: 'margin-top:12px' }, [
      U.el('div', { style: 'font-weight:700;font-size:17px' }, f.t),
      U.el('div', { class: 'muto-s', style: 'margin-top:4px' }, f.it),
    ]));
    const avanti = U.el('button', { class: 'bottone' }, S.i + 1 >= S.lista.length ? 'Finisci' : 'Avanti ›');
    avanti.addEventListener('click', () => { S.i++; S.risposto = false; UI.disegnaAscolto(); });
    corpo.appendChild(avanti);
    setTimeout(() => avanti.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
  },

  /* =========================================================
     PARLATO VERO — le riduzioni del discorso reale
     ========================================================= */
  parlatoEsercizio(quante, dalPiano) {
    const def = Store.def();
    if (!def.riduzioni || !def.riduzioni.length) {
      U.brindisi('Non ancora disponibile per questa lingua');
      return UI.ascolto();
    }
    UI.sessP = {
      lista: Srs.scegli(def.riduzioni, quante || 6), i: 0, giuste: 0,
      risposto: false, dalPiano: !!dalPiano,
    };
    App.indietro = () => { UI.sessP = null; dalPiano ? UI.casa() : UI.ascolto(); };
    UI.disegnaParlato();
  },

  disegnaParlato() {
    const S = UI.sessP;
    if (!S) return;
    if (S.i >= S.lista.length) {
      const g = S.giuste, t = S.lista.length, dp = S.dalPiano;
      UI.sessP = null;
      const s = UI.pulisci();
      UI.titolo('Fatto'); App.indietro = null;
      return UI.schermataFine(s, {
        perc: t ? Math.round(g / t * 100) : 0,
        titolo: `${g} su ${t}`, sotto: 'Parlato vero',
        dalPiano: dp, ancora: () => UI.parlatoEsercizio(),
      });
    }

    const s = UI.pulisci();
    UI.titolo('Parlato vero');
    const r = S.lista[S.i];
    const def = Store.def();

    s.innerHTML = `
      <div class="testa-esercizio">
        ${UI.barra(S.i / S.lista.length)}
        <span class="conta">${S.i + 1}/${S.lista.length}</span>
      </div>
      <div class="carta" style="min-height:130px">
        <div class="muto-s">${UI.tagLivello(r.livello)} ascolta a velocità piena</div>
        <div id="alto" style="margin-top:8px"></div>
        <div class="muto-s">Cosa stai sentendo?</div>
      </div>
      <div id="corpo" style="margin-top:14px"></div>`;

    /* si ascolta la forma completa, ma detta veloce: è quello che
       in strada arriva alle orecchie tutto attaccato */
    const alto = U.q('#alto', s);
    const b1 = UI.bottoneVoce(r.scritto);
    b1.style.transform = 'scale(1.25)';
    alto.appendChild(b1);
    const b2 = UI.bottoneVoce(r.scritto, { lento: true });
    b2.style.marginLeft = '18px';
    alto.appendChild(b2);
    Voce.di(r.scritto, def.tag);

    const corpo = U.q('#corpo', s);
    const altre = U.campiona(def.riduzioni.filter(x => x.id !== r.id), 3).map(x => x.it);
    U.mescola([r.it].concat(altre)).forEach(testo => {
      const b = U.el('button', { class: 'opzione' }, testo);
      b.addEventListener('click', () => {
        if (S.risposto) return;
        S.risposto = true;
        const giusto = testo === r.it;
        U.qq('.opzione', corpo).forEach(x => {
          if (x.textContent === r.it) x.classList.add('giusta');
          else if (x === b) x.classList.add('sbagliata');
          else x.classList.add('spenta');
        });
        Srs.autoVoto(r.id, giusto);
        if (giusto) S.giuste++;
        Store.segna({ xp: giusto ? DB.XP.parlato : 1 });
        Piano.registra('parlato', 1);
        U.vibra(giusto ? 20 : [30, 60, 30]);

        corpo.appendChild(U.el('div', {
          class: 'scheda', style: 'margin-top:12px',
          html: `<div class="muto-s">Come si scrive</div>
                 <div style="font-weight:700;font-size:17px">${U.esc(r.scritto)}</div>
                 <div class="muto-s" style="margin-top:10px">Come suona davvero</div>
                 <div style="font-weight:700;font-size:17px;color:var(--quasi)">${U.esc(r.parlato)}</div>
                 <div class="muto-s" style="margin-top:10px">${U.esc(r.it)}</div>
                 <div class="esito si" style="margin-top:12px">${U.esc(r.spiega)}</div>`,
        }));
        corpo.appendChild(UI.audioDoppio(r.scritto, { stile: 'margin-top:6px' }));

        const avanti = U.el('button', { class: 'bottone' },
          S.i + 1 >= S.lista.length ? 'Finisci' : 'Avanti ›');
        avanti.addEventListener('click', () => { S.i++; S.risposto = false; UI.disegnaParlato(); });
        corpo.appendChild(avanti);
        setTimeout(() => avanti.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
      });
      corpo.appendChild(b);
    });
  },

  /* =========================================================
     PRONUNCIA
     ========================================================= */
  pronuncia() {
    const s = UI.pulisci();
    UI.titolo('Pronuncia');
    App.indietro = null;

    if (!Voce.puoAscoltare()) {
      s.innerHTML = `
        <div class="scheda centro">
          <div style="font-size:44px">🎙️</div>
          <h3 style="margin:10px 0 6px">Microfono non disponibile</h3>
          <div class="muto">Il riconoscimento vocale funziona su Chrome, Edge e Safari recenti.
          Su iPhone apri l'app da Safari. Il resto dell'app funziona lo stesso.</div>
        </div>`;
      return;
    }

    UI._livVoce = UI._livVoce || 'tutti';
    s.innerHTML = `
      <div class="scheda">
        <div class="muto">Leggi la frase ad alta voce: il telefono trascrive quello che ha
        capito e ti dice quali parole non sono arrivate. Nessun audio esce dal telefono.</div>
      </div>
      <div id="avviso"></div>
      <div id="modi"></div>
      <h2 class="sezione">Livello</h2>
      <div id="livelli"></div>`;

    const av = UI.avvisoVoce();
    if (av) U.q('#avviso', s).appendChild(av);

    const modi = U.q('#modi', s);
    [
      { emo: '🗣️', tit: 'Frasi intere', sot: 'Ritmo e intonazione, come si parla davvero', vai: () => UI.pronunciaEsercizio('frasi') },
      { emo: '🔤', tit: 'Parole singole', sot: 'Suoni difficili, una parola alla volta', vai: () => UI.pronunciaEsercizio('parole') },
    ].forEach(m => modi.appendChild(UI.piastra(m)));

    UI.selettoreLivello(U.q('#livelli', s), UI._livVoce, liv => {
      UI._livVoce = liv;
      UI.pronuncia();
    });
  },

  pronunciaEsercizio(modo, quante, dalPiano) {
    let lista;
    const liv = dalPiano ? 'tutti' : (UI._livVoce || 'tutti');
    if (modo === 'frasi') {
      lista = UI.frasiFiltrate(liv).map(f =>
        ({ id: 'v:' + f.id, t: f.t, it: f.it, livello: f.livello }));
    } else {
      let p = Srs.tutteLeParole();
      if (liv !== 'tutti') p = p.filter(x => x.livello === liv);
      lista = p.map(x => ({ id: 'v:' + x.id, t: x.t, it: x.it, livello: x.livello }));
    }
    if (!lista.length) { U.brindisi('Niente da esercitare a questo livello'); return UI.pronuncia(); }

    UI.sessV = {
      lista: Srs.scegli(lista, quante || 10), i: 0, totale: 0, fatti: 0,
      dalPiano: !!dalPiano,
    };
    App.indietro = () => { UI.sessV = null; Voce.fermaAscolto(); dalPiano ? UI.casa() : UI.pronuncia(); };
    UI.disegnaPronuncia();
  },

  disegnaPronuncia() {
    const S = UI.sessV;
    if (!S) return;
    if (S.i >= S.lista.length) {
      const media = S.fatti ? Math.round(S.totale / S.fatti) : 0;
      const fatti = S.fatti, dp = S.dalPiano;
      UI.sessV = null;
      const s = UI.pulisci();
      UI.titolo('Fatto'); App.indietro = null;
      return UI.schermataFine(s, {
        perc: media, titolo: `${media}/100 di media`,
        sotto: `${fatti} ${U.plurale(fatti, 'frase letta', 'frasi lette')}`,
        dalPiano: dp, ancora: () => UI.pronunciaEsercizio('frasi'),
      });
    }

    const s = UI.pulisci();
    UI.titolo('Pronuncia');
    const v = S.lista[S.i];
    const def = Store.def();

    s.innerHTML = `
      <div class="testa-esercizio">
        ${UI.barra(S.i / S.lista.length)}
        <span class="conta">${S.i + 1}/${S.lista.length}</span>
      </div>
      <div class="carta" style="min-height:170px">
        <div class="muto-s">${UI.tagLivello(v.livello)} leggi ad alta voce</div>
        <div class="fronte" style="font-size:${v.t.length > 34 ? 22 : 28}px">${U.esc(v.t)}</div>
        <div class="muto-s">${U.esc(v.it)}</div>
        <div id="modello" style="margin-top:8px"></div>
      </div>
      <div class="centro" style="margin-top:18px">
        <button class="mic-cerchio" id="mic" aria-label="Parla">🎙️</button>
        <div class="muto-s" id="stato" style="margin-top:10px">Premi e leggi la frase</div>
      </div>
      <div id="risultato"></div>`;

    const mod = U.q('#modello', s);
    mod.appendChild(UI.bottoneVoce(v.t, { piccolo: true }));
    const lento = UI.bottoneVoce(v.t, { lento: true, piccolo: true });
    lento.style.marginLeft = '10px';
    mod.appendChild(lento);

    const mic = U.q('#mic', s);
    const stato = U.q('#stato', s);
    const risultato = U.q('#risultato', s);

    mic.addEventListener('click', async () => {
      if (mic.classList.contains('ascolta')) { Voce.fermaAscolto(); return; }
      Voce.zitto();
      risultato.innerHTML = '';
      mic.classList.add('ascolta');
      stato.textContent = 'Ti ascolto… parla adesso';

      const r = await Voce.ascolta(def.tag, {
        provvisorio: t => { stato.textContent = '“' + t + '”'; },
      });
      mic.classList.remove('ascolta');

      if (r.errore) { stato.textContent = Voce.spiegaErrore(r.errore); return; }
      if (!r.alternative || !r.alternative.length) {
        stato.textContent = 'Non ho sentito niente. Riprova.';
        return;
      }

      const esito = Voce.valuta(v.t, r.alternative);
      stato.textContent = 'Hai detto: “' + esito.detto + '”';
      S.totale += esito.punti; S.fatti++;
      Srs.autoVoto(v.id, esito.punti >= 70, esito.punti >= 95);
      Store.segna({ xp: esito.punti >= 70 ? DB.XP.pronuncia : 2 });
      Piano.registra('voce', 1);

      const classe = esito.punti >= 85 ? 'si' : esito.punti >= 60 ? 'quasi' : 'no';
      const giudizio = esito.punti >= 85 ? 'Ottima pronuncia'
        : esito.punti >= 60 ? 'Ci siamo quasi' : 'Riascolta il modello e riprova';

      risultato.innerHTML = `
        <div class="esito ${classe}">
          <div class="centro"><span class="punteggio-grande">${esito.punti}</span><span class="muto">/100</span></div>
          <div class="centro" style="margin:6px 0 10px"><b>${giudizio}</b></div>
          <div class="diff-parola centro">${esito.parole.map(p =>
            `<span class="${p.ok ? 'ok' : 'ko'}">${U.esc(p.parola)}</span>`).join(' ')}</div>
          ${esito.parole.some(p => !p.ok)
            ? '<div class="muto-s centro" style="margin-top:8px">Le parole sottolineate non sono arrivate</div>' : ''}
        </div>`;

      const avanti = U.el('button', { class: 'bottone' },
        S.i + 1 >= S.lista.length ? 'Finisci' : 'Avanti ›');
      avanti.addEventListener('click', () => { S.i++; UI.disegnaPronuncia(); });
      risultato.appendChild(avanti);

      const riprova = U.el('button', { class: 'bottone fantasma' }, 'Riprova questa');
      riprova.addEventListener('click', () => UI.disegnaPronuncia());
      risultato.appendChild(riprova);
    });

    const salta = U.el('button', { class: 'bottone fantasma' }, 'Salta ›');
    salta.addEventListener('click', () => { S.i++; UI.disegnaPronuncia(); });
    s.appendChild(salta);
  },

  /* =========================================================
     GRAMMATICA
     ========================================================= */
  grammatica() {
    const s = UI.pulisci();
    UI.titolo('Grammatica');
    App.indietro = null;
    const tutti = Store.def().gram;
    const st = Srs.statoLista(tutti);

    s.innerHTML = `
      <div class="scheda">
        <div class="muto">Le regole che fanno la differenza fra farsi capire e parlare bene.
        Ogni risposta sbagliata ti spiega il perché, e torna finché non la sai.</div>
        <div class="muto-s" style="margin-top:8px">${st.saputi} sapute · ${st.corso} in corso · ${st.nuovi} mai viste</div>
      </div>
      <button class="bottone" id="btn-mix">▶︎ Sessione mista (8 esercizi)</button>
      <h2 class="sezione">Per livello</h2>
      <div id="livelli"></div>`;

    U.q('#btn-mix', s).addEventListener('click', () => UI.grammaticaEsercizio('tutti'));

    const cont = U.q('#livelli', s);
    DB.livelli.forEach(liv => {
      const es = tutti.filter(e => e.livello === liv);
      if (!es.length) return;
      const stl = Srs.statoLista(es);
      cont.appendChild(UI.piastra({
        emo: '📐', tit: `${liv} — ${DB.descrizioneLivello[liv]}`,
        sot: `${stl.saputi} sapute su ${stl.totale}`,
        barra: stl.saputi / stl.totale,
        vai: () => UI.grammaticaEsercizio(liv),
      }));
    });
  },

  grammaticaEsercizio(livello, quanti, dalPiano) {
    let es = Store.def().gram;
    if (livello && livello !== 'tutti' && livello !== 'piano') {
      es = es.filter(e => e.livello === livello);
    }
    if (!es.length) { U.brindisi('Nessun esercizio a questo livello'); return UI.grammatica(); }

    UI.sessG = {
      lista: Srs.scegli(es, quanti || 8), i: 0, giuste: 0,
      risposto: false, dalPiano: !!dalPiano,
    };
    App.indietro = () => { UI.sessG = null; dalPiano ? UI.casa() : UI.grammatica(); };
    UI.disegnaGrammatica();
  },

  disegnaGrammatica() {
    const S = UI.sessG;
    if (!S) return;
    if (S.i >= S.lista.length) {
      const g = S.giuste, t = S.lista.length, dp = S.dalPiano;
      UI.sessG = null;
      const s = UI.pulisci();
      UI.titolo('Fatto'); App.indietro = null;
      return UI.schermataFine(s, {
        perc: t ? Math.round(g / t * 100) : 0,
        titolo: `${g} su ${t}`, sotto: 'Grammatica',
        dalPiano: dp, ancora: () => UI.grammaticaEsercizio('tutti'),
      });
    }

    const s = UI.pulisci();
    UI.titolo('Grammatica');
    const e = S.lista[S.i];

    s.innerHTML = `
      <div class="testa-esercizio">
        ${UI.barra(S.i / S.lista.length)}
        <span class="conta">${S.i + 1}/${S.lista.length}</span>
      </div>
      <div class="scheda">
        <div class="muto-s" style="margin-bottom:8px">${UI.tagLivello(e.livello)}
          ${e.tipo === 'ordina' ? 'metti in ordine' : e.tipo === 'scrivi' ? 'scrivi la forma giusta' : 'completa la frase'}</div>
        <div id="testa" style="font-size:19px;font-weight:700;line-height:1.5"></div>
      </div>
      <div id="corpo"></div>`;

    const testa = U.q('#testa', s);
    const corpo = U.q('#corpo', s);

    if (e.tipo === 'scelta')      { testa.textContent = e.domanda; UI.gramScelta(corpo, e); }
    else if (e.tipo === 'ordina') { testa.textContent = e.it;      UI.gramOrdina(corpo, e); }
    else                          { testa.textContent = e.domanda; UI.gramScrivi(corpo, e); }
  },

  registraGram(e, giusto) {
    const l = Store.lingua();
    const d = l.gram[e.id] || { ok: 0, ko: 0 };
    if (giusto) d.ok++; else d.ko++;
    d.ultima = U.oggi();
    l.gram[e.id] = d;
    Srs.autoVoto(e.id, giusto);
    if (giusto) { UI.sessG.giuste++; Store.segna({ xp: DB.XP.grammatica }); }
    else Store.segna({ xp: 1 });
    Piano.registra('gram', 1);
  },

  gramScelta(corpo, e) {
    const S = UI.sessG;
    e.opzioni.forEach((testo, idx) => {
      const b = U.el('button', { class: 'opzione' }, testo);
      b.addEventListener('click', () => {
        if (S.risposto) return;
        S.risposto = true;
        const giusto = idx === e.giusta;
        U.qq('.opzione', corpo).forEach((x, k) => {
          if (k === e.giusta) x.classList.add('giusta');
          else if (x === b) x.classList.add('sbagliata');
          else x.classList.add('spenta');
        });
        UI.registraGram(e, giusto);
        U.vibra(giusto ? 20 : [30, 60, 30]);
        UI.spiegaGram(corpo, e, giusto, e.opzioni[e.giusta]);
      });
      corpo.appendChild(b);
    });
  },

  gramOrdina(corpo, e) {
    const S = UI.sessG;
    const vassoio = U.el('div', { class: 'vassoio' });
    const banco = U.el('div', { class: 'tessere' });
    corpo.appendChild(vassoio);
    corpo.appendChild(banco);

    const scelte = [];
    const disponibili = U.mescola(e.giusta.split(' '));

    const disegnaBanco = () => {
      banco.innerHTML = '';
      disponibili.forEach((p, idx) => {
        const t = U.el('button', { class: 'tessera' }, p);
        t.addEventListener('click', () => {
          if (S.risposto) return;
          scelte.push(p);
          disponibili.splice(idx, 1);
          disegnaVassoio(); disegnaBanco();
        });
        banco.appendChild(t);
      });
    };
    const disegnaVassoio = () => {
      vassoio.innerHTML = '';
      scelte.forEach((p, idx) => {
        const t = U.el('button', { class: 'tessera' }, p);
        t.addEventListener('click', () => {
          if (S.risposto) return;
          scelte.splice(idx, 1);
          disponibili.push(p);
          disegnaVassoio(); disegnaBanco();
        });
        vassoio.appendChild(t);
      });
    };
    disegnaBanco();

    const b = U.el('button', { class: 'bottone' }, 'Controlla');
    b.addEventListener('click', () => {
      if (S.risposto) return;
      if (!scelte.length) return U.brindisi('Componi prima la frase');
      S.risposto = true;
      const giusto = U.normalizza(scelte.join(' ')) === U.normalizza(e.giusta);
      vassoio.style.borderColor = giusto ? 'var(--ok)' : 'var(--no)';
      UI.registraGram(e, giusto);
      U.vibra(giusto ? 20 : [30, 60, 30]);
      b.remove();
      UI.spiegaGram(corpo, e, giusto, e.giusta);
    });
    corpo.appendChild(b);
  },

  gramScrivi(corpo, e) {
    const S = UI.sessG;
    const campo = U.el('input', { class: 'campo', type: 'text', autocomplete: 'off',
      autocorrect: 'off', autocapitalize: 'none', spellcheck: 'false', placeholder: 'Scrivi qui…' });
    corpo.appendChild(campo);
    const b = U.el('button', { class: 'bottone' }, 'Controlla');
    corpo.appendChild(b);

    const controlla = () => {
      if (S.risposto) return;
      S.risposto = true;
      const dato = U.normalizza(campo.value);
      const giusto = e.giusta.some(g => U.normalizza(g) === dato);
      campo.disabled = true;
      campo.style.borderColor = giusto ? 'var(--ok)' : 'var(--no)';
      UI.registraGram(e, giusto);
      U.vibra(giusto ? 20 : [30, 60, 30]);
      b.remove();
      UI.spiegaGram(corpo, e, giusto, e.giusta[0]);
    };
    b.addEventListener('click', controlla);
    campo.addEventListener('keydown', ev => { if (ev.key === 'Enter') controlla(); });
    setTimeout(() => campo.focus(), 120);
  },

  spiegaGram(corpo, e, giusto, rispostaGiusta) {
    const S = UI.sessG;
    corpo.appendChild(U.el('div', {
      class: 'esito ' + (giusto ? 'si' : 'no'),
      html: `<b>${giusto ? '✅ Giusto' : '❌ La risposta era: ' + U.esc(rispostaGiusta)}</b>
             <div>${U.esc(e.spiega)}</div>`,
    }));
    if (e.tipo !== 'scrivi') {
      const frase = e.tipo === 'ordina' ? e.giusta : e.domanda.replace('___', e.opzioni[e.giusta]);
      const ascolta = U.el('button', { class: 'bottone fantasma' }, '🔊 Ascolta la frase giusta');
      ascolta.addEventListener('click', () => Voce.di(frase, Store.def().tag));
      corpo.appendChild(ascolta);
    }
    const avanti = U.el('button', { class: 'bottone' }, S.i + 1 >= S.lista.length ? 'Finisci' : 'Avanti ›');
    avanti.addEventListener('click', () => { S.i++; S.risposto = false; UI.disegnaGrammatica(); });
    corpo.appendChild(avanti);
    setTimeout(() => avanti.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
  },

  /* =========================================================
     LINGUE
     ========================================================= */
  lingue() {
    const s = UI.pulisci();
    UI.titolo('Lingue');
    App.indietro = () => UI.casa();
    const attive = new Set(Piano.lingueAttive());

    s.innerHTML = `<div class="muto-s" style="margin-bottom:12px">
      Tocca una lingua per studiarla adesso. L'interruttore decide se entra nel
      piano quotidiano: i progressi restano separati in ogni caso.</div>
      <div id="lista"></div>
      <div id="consiglio"></div>`;

    const lista = U.q('#lista', s);
    DB.ordine.forEach(cod => {
      const def = DB.lingue[cod];
      const r = Srs.riepilogo(cod);
      const l = Store.stato.lingue[cod];
      const corrente = cod === Store.cod();

      const inter = U.el('div', { class: 'interruttore' + (attive.has(cod) ? ' acceso' : '') });
      inter.addEventListener('click', ev => {
        ev.stopPropagation();
        Piano.attiva(cod, !attive.has(cod));
        UI.lingue();
      });

      const b = U.el('button', { class: 'lingua-riga' + (corrente ? ' scelta' : '') }, [
        U.el('span', { class: 'band' }, def.bandiera),
        U.el('span', { class: 'cresci' }, [
          U.el('div', { style: 'font-weight:700;font-size:17px' },
            def.nome + (corrente ? ' · in corso' : '')),
          U.el('div', { class: 'muto-s' },
            `${l.partenza} · ${r.sapute} sapute · ${r.dovute} da ripassare · ${l.xp} punti`),
          U.el('div', { class: 'barra-prog sottile', style: 'margin-top:8px',
            html: `<i style="width:${Math.round((r.sapute + r.imparo * 0.4) / Math.max(1, r.totale) * 100)}%"></i>` }),
        ]),
        inter,
      ]);
      b.addEventListener('click', () => {
        Store.cambiaLingua(cod);
        U.q('#btn-lingua').textContent = def.bandiera;
        U.brindisi(`${def.bandiera} ${def.nome}`);
        UI.casa();
      });
      lista.appendChild(b);
    });

    const c = Piano.consiglio();
    if (c) U.q('#consiglio', s).innerHTML =
      `<div class="scheda" style="border-color:#4a2a5a;background:rgba(167,139,250,.08)">
        <b>💡 Un consiglio</b><div class="muto-s" style="margin-top:6px">${c}</div></div>`;
  },

  /* =========================================================
     IMPOSTAZIONI
     ========================================================= */
  impostazioni() {
    const s = UI.pulisci();
    UI.titolo('Impostazioni');
    App.indietro = () => UI.casa();
    const imp = Store.imp();
    const l = Store.lingua();
    const def = Store.def();

    s.innerHTML = `
      <h2 class="sezione">Tempo al giorno</h2>
      <div class="scheda" id="ritmi"></div>

      <h2 class="sezione">Livello di ${def.nome}</h2>
      <div class="scheda">
        <div class="muto-s" style="margin-bottom:10px">Da qui in su vengono pescate le parole nuove.</div>
        <div id="livelli-part" style="display:flex;gap:7px"></div>
        <button class="bottone fantasma" id="rifai-test">🧭 Rifai il test di piazzamento</button>
      </div>

      <h2 class="sezione">Come farti le domande</h2>
      <div class="scheda" id="versi"></div>

      <h2 class="sezione">Voce</h2>
      <div class="scheda">
        <div class="riga"><div class="cresci">Velocità del parlato</div>
          <b id="v-vel" style="font-size:19px">${Math.round(imp.velocitaVoce * 100)}%</b></div>
        <input type="range" id="vel" min="50" max="120" step="5" value="${Math.round(imp.velocitaVoce * 100)}" style="width:100%;margin-top:10px">
        <button class="bottone fantasma" id="prova">🔊 Prova la voce</button>
        <div class="muto-s" id="stato-voce" style="margin-top:8px"></div>
      </div>
      <div class="scheda">
        <div class="riga" id="r-auto"><div class="cresci">
          <div>Pronuncia da sola</div><div class="muto-s">La parola si sente appena compare</div></div>
          <div class="interruttore ${imp.audioAuto ? 'acceso' : ''}"></div></div>
      </div>
      <div class="scheda">
        <div class="riga" id="r-ipa"><div class="cresci">
          <div>Mostra la pronuncia scritta</div><div class="muto-s">Sotto la parola, come si legge</div></div>
          <div class="interruttore ${imp.mostraIPA ? 'acceso' : ''}"></div></div>
      </div>

      <h2 class="sezione">I tuoi progressi</h2>
      <div class="scheda">
        <div class="muto-s">
          I progressi si salvano <b>da soli a ogni risposta</b>, dentro questo browser
          e questo dispositivo. Non serve nessun account e niente esce da qui.
          <br><br>Si perdono solo se cancelli i dati di navigazione, disinstalli l'app
          o cambi telefono: per quello serve una copia di sicurezza.
        </div>
        <div class="muto-s" id="stato-dati" style="margin-top:10px"></div>
        <button class="bottone calmo" id="esporta">⬇︎ Salva una copia dei progressi</button>
        <button class="bottone fantasma" id="importa">⬆︎ Ricarica una copia salvata</button>
      </div>

      <h2 class="sezione">App</h2>
      <div class="scheda">
        <div class="muto-s">Versione ${DB.BUILD}.</div>
        <button class="bottone calmo" id="aggiorna">🔄 Cerca aggiornamenti</button>
        <a class="bottone fantasma" href="aggiorna.html" style="text-align:center;text-decoration:none;display:block">
          🆘 L'aggiornamento non arriva</a>
        <div class="muto-s" style="margin-top:8px">Quest'ultimo forza la pulizia dei file vecchi.
        Non tocca i progressi.</div>
        <button class="bottone fantasma" id="azzera" style="color:var(--no);border-color:#5a2a2a">Azzera ${def.nome}</button>
      </div>`;

    /* ritmo */
    const ritmi = U.q('#ritmi', s);
    DB.ritmi.forEach(r => {
      const b = U.el('button', { class: 'opzione' + (imp.minuti === r.min ? ' giusta' : '') }, [
        U.el('div', {}, `${r.tit} — ${r.sot}`),
        U.el('div', { class: 'muto-s', style: 'font-weight:400' },
          `${r.parole} parole · ${r.ascolto} ascolti · ${r.voce} letture · ${r.gram} esercizi`),
      ]);
      b.addEventListener('click', () => { imp.minuti = r.min; Store.salva(); UI.impostazioni(); });
      ritmi.appendChild(b);
    });

    /* livello di partenza */
    const lp = U.q('#livelli-part', s);
    DB.livelli.forEach(liv => {
      const b = U.el('button', {
        class: 'opzione centro' + (l.partenza === liv ? ' giusta' : ''),
        style: 'margin:0;padding:10px 4px;font-size:14px',
      }, liv);
      b.addEventListener('click', () => { l.partenza = liv; Store.salva(); UI.impostazioni(); });
      lp.appendChild(b);
    });
    U.q('#rifai-test', s).addEventListener('click', () => UI.test());

    /* verso delle domande */
    const versi = U.q('#versi', s);
    [
      { v: 'misto', tit: 'Misto (consigliato)', sot: 'Riconosci, poi produci, poi ricostruisci nella frase' },
      { v: 'lingua-it', tit: `${def.nome} → italiano`, sot: 'Più facile: riconoscimento' },
      { v: 'it-lingua', tit: `Italiano → ${def.nome}`, sot: 'Più difficile: produzione' },
      { v: 'cloze', tit: 'Sempre nella frase', sot: 'Il più difficile: ricostruisci dal contesto' },
    ].forEach(o => {
      const b = U.el('button', { class: 'opzione' + (imp.verso === o.v ? ' giusta' : '') }, [
        U.el('div', {}, o.tit),
        U.el('div', { class: 'muto-s', style: 'font-weight:400' }, o.sot),
      ]);
      b.addEventListener('click', () => { imp.verso = o.v; Store.salva(); UI.impostazioni(); });
      versi.appendChild(b);
    });

    /* voce */
    const vel = U.q('#vel', s);
    vel.addEventListener('input', () => { U.q('#v-vel', s).textContent = vel.value + '%'; });
    vel.addEventListener('change', () => { imp.velocitaVoce = +vel.value / 100; Store.salva(); });
    U.q('#prova', s).addEventListener('click', () => {
      const f = def.frasi[0];
      Voce.di(f ? f.t : 'Hello', def.tag);
    });
    const sv = U.q('#stato-voce', s);
    const v = Voce.vocePer(def.tag);
    sv.textContent = v ? `Voce in uso: ${v.name}` : 'Nessuna voce installata per questa lingua.';
    const avv = UI.avvisoVoce();
    if (avv) sv.parentNode.insertAdjacentElement('afterend', avv);

    /* interruttori */
    const inter = (idRiga, chiave) => {
      const riga = U.q(idRiga, s);
      riga.addEventListener('click', () => {
        imp[chiave] = !imp[chiave];
        U.q('.interruttore', riga).classList.toggle('acceso', imp[chiave]);
        Store.salva();
      });
    };
    inter('#r-auto', 'audioAuto');
    inter('#r-ipa', 'mostraIPA');

    /* dati */
    U.q('#aggiorna', s).addEventListener('click', () => App.cercaAggiornamenti());
    U.q('#esporta', s).addEventListener('click', () => { App.esporta(); UI.impostazioni(); });
    U.q('#importa', s).addEventListener('click', () => App.importa());

    /* riga di stato: ultima copia + protezione della memoria */
    const sd = U.q('#stato-dati', s);
    const ub = Store.stato.ultimoBackup;
    const giorni = ub ? U.giorniTra(ub, U.oggi()) : null;
    const testoBackup = !ub
      ? '⚠️ Non hai mai salvato una copia.'
      : giorni === 0 ? '✅ Ultima copia: oggi.'
      : `Ultima copia: ${giorni} ${U.plurale(giorni, 'giorno', 'giorni')} fa.` + (giorni > 30 ? ' Sarebbe ora di rifarla.' : '');
    sd.textContent = testoBackup;
    App.statoMemoria().then(protetta => {
      if (protetta === null) return;
      sd.textContent = testoBackup + (protetta
        ? ' Memoria protetta: il browser non cancellerà i dati per fare spazio.'
        : ' Il browser potrebbe cancellare i dati se resta a corto di spazio: tieni una copia da parte.');
    });
    U.q('#azzera', s).addEventListener('click', () => {
      if (confirm(`Cancellare tutti i progressi di ${def.nome}? Non si torna indietro.`)) {
        Store.azzeraLingua(Store.cod());
        U.brindisi('Progressi azzerati');
        UI.casa();
      }
    });
  },
};
