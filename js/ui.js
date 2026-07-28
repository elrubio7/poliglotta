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

  tagLivello(liv) {
    return `<span class="tag ${liv.toLowerCase()}">${liv}</span>`;
  },

  barra(frazione) {
    const pc = Math.round(U.clamp(frazione, 0, 1) * 100);
    return `<div class="barra-prog"><i style="width:${pc}%"></i></div>`;
  },

  /* Avviso quando nel sistema non c'è una voce per questa lingua: senza,
     il browser leggerebbe l'inglese con la voce italiana e ti insegnerebbe
     la pronuncia sbagliata. Restituisce null se è tutto a posto. */
  avvisoVoce() {
    if (!('speechSynthesis' in window)) return null;
    if (!Voce.voci.length) return null;           // elenco non ancora arrivato
    const def = Store.def();
    if (Voce.vocePer(def.tag)) return null;       // c'è, tutto bene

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

  /* bottone che pronuncia un testo */
  bottoneVoce(testo, opz) {
    const o = opz || {};
    const b = U.el('button', {
      class: 'voce-btn' + (o.piccolo ? ' piccolo' : ''),
      'aria-label': 'Ascolta',
    }, o.lento ? '🐢' : '🔊');
    b.addEventListener('click', e => {
      e.stopPropagation();
      Voce.di(testo, Store.def().tag, { lento: !!o.lento });
    });
    return b;
  },

  /* =========================================================
     CASA
     ========================================================= */
  casa() {
    const s = UI.pulisci();
    UI.titolo('Poliglotta');
    App.indietro = null;
    const def = Store.def();
    const r = Srs.riepilogo();
    const fatte = Store.fatteOggi();
    const obiettivo = Store.imp().obiettivo;
    const streak = Store.streakVera();

    s.innerHTML = `
      <div class="eroe">
        <div class="lingua-grande">${def.bandiera}</div>
        <h1>${def.nome}</h1>
        <div class="muto">${DB.descrizioneLivello[Store.lingua().partenza] || ''}</div>
        <div style="margin-top:14px">
          ${UI.barra(obiettivo ? fatte / obiettivo : 0)}
          <div class="muto-s" style="margin-top:6px">
            ${fatte} di ${obiettivo} carte oggi${fatte >= obiettivo ? ' — obiettivo centrato ✅' : ''}
          </div>
        </div>
      </div>

      <div class="griglia-4">
        <div class="dato"><div class="num">${streak}🔥</div><div class="eti">giorni di fila</div></div>
        <div class="dato"><div class="num">${r.dovute}</div><div class="eti">da ripassare</div></div>
        <div class="dato"><div class="num">${r.sapute}</div><div class="eti">parole sapute</div></div>
        <div class="dato"><div class="num">${r.xp}</div><div class="eti">punti totali</div></div>
      </div>

      <h2 class="sezione">Allenamento di oggi</h2>
      <div id="piastre"></div>

      <h2 class="sezione">Progressi</h2>
      <div class="scheda">
        <div class="riga" style="margin-bottom:10px">
          <div class="cresci"><b>${r.totale} parole</b> nel corso</div>
          <button class="bottone fantasma" id="btn-elenco" style="width:auto;margin:0;padding:8px 12px;font-size:13px">Elenco</button>
        </div>
        ${UI.barra((r.sapute + r.imparo * 0.4) / Math.max(1, r.totale))}
        <div class="muto-s" style="margin-top:8px">
          ${r.sapute} sapute · ${r.imparo} in apprendimento · ${r.nuove} mai viste
        </div>
      </div>
      <div id="settimana"></div>

      <h2 class="sezione">Altro</h2>
      <div id="altro"></div>
    `;

    /* --- le quattro attività --- */
    const piastre = U.q('#piastre', s);
    const voci = [
      { emo: '🗂️', tit: 'Ripasso del giorno', sot: r.dovute ? `${r.dovute} da ripassare, poi parole nuove` : 'Parole nuove e ripassi', badge: Srs.restaOggi(), vai: () => UI.studio({ carte: Srs.sessioneGiornaliera() }) },
      { emo: '🎧', tit: 'Ascolto', sot: 'Capire senza leggere', badge: 0, vai: () => UI.ascolto() },
      { emo: '🎙️', tit: 'Pronuncia', sot: Voce.puoAscoltare() ? 'Parla, il telefono ti corregge' : 'Non disponibile su questo browser', badge: 0, vai: () => UI.pronuncia() },
      { emo: '📐', tit: 'Grammatica', sot: 'Costruire le frasi giuste', badge: 0, vai: () => UI.grammatica() },
    ];
    for (const v of voci) {
      const b = U.el('button', { class: 'piastra' }, [
        U.el('span', { class: 'emo' }, v.emo),
        U.el('span', { class: 'cresci' }, [
          U.el('div', { class: 'tit' }, v.tit),
          U.el('div', { class: 'sot' }, v.sot),
        ]),
        v.badge > 0 ? U.el('span', { class: 'pallino' }, String(v.badge)) : U.el('span', { class: 'frecc' }, '›'),
      ]);
      b.addEventListener('click', v.vai);
      piastre.appendChild(b);
    }

    /* --- ultimi 7 giorni --- */
    const sett = Store.ultimiGiorni(7);
    const max = Math.max(1, ...sett.map(g => g.dati.carte));
    const nomi = ['D', 'L', 'M', 'M', 'G', 'V', 'S'];
    U.q('#settimana', s).innerHTML = `
      <div class="scheda">
        <div class="muto-s" style="margin-bottom:10px">Ultimi 7 giorni</div>
        <div style="display:flex;gap:6px;align-items:flex-end;height:76px">
          ${sett.map(g => {
            const h = Math.round((g.dati.carte / max) * 62);
            const gio = new Date(g.giorno + 'T00:00:00').getDay();
            return `<div style="flex:1;text-align:center">
              <div style="height:62px;display:flex;align-items:flex-end">
                <div style="width:100%;height:${Math.max(3, h)}px;border-radius:4px;background:${g.dati.carte ? 'var(--accento)' : 'var(--pannello-2)'}"></div>
              </div>
              <div class="muto-s" style="font-size:10px;margin-top:4px">${nomi[gio]}</div>
            </div>`;
          }).join('')}
        </div>
      </div>`;

    /* --- altro --- */
    const altro = U.q('#altro', s);
    [
      { emo: '🌍', tit: 'Cambia lingua', sot: DB.ordine.map(c => DB.lingue[c].nome).join(' · '), vai: () => UI.lingue() },
      { emo: '⚙️', tit: 'Impostazioni', sot: 'Obiettivo, voce, livello', vai: () => UI.impostazioni() },
    ].forEach(v => {
      const b = U.el('button', { class: 'piastra' }, [
        U.el('span', { class: 'emo' }, v.emo),
        U.el('span', { class: 'cresci' }, [
          U.el('div', { class: 'tit' }, v.tit),
          U.el('div', { class: 'sot' }, v.sot),
        ]),
        U.el('span', { class: 'frecc' }, '›'),
      ]);
      b.addEventListener('click', v.vai);
      altro.appendChild(b);
    });

    U.q('#btn-elenco', s).addEventListener('click', () => UI.vocabolario());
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
      <button class="bottone" id="btn-oggi">▶︎ Ripasso del giorno${r.dovute ? ` (${r.dovute} scadute)` : ''}</button>
      <div class="muto-s centro" style="margin:8px 0 4px">Ripassi in scadenza + parole nuove dal tuo livello</div>
      <h2 class="sezione">Unità</h2>
      <div id="unita"></div>
    `;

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
      const b = U.el('button', { class: 'piastra' }, [
        U.el('span', { class: 'emo' }, u.emo),
        U.el('span', { class: 'cresci' }, [
          U.el('div', { class: 'tit' }, u.titolo),
          U.el('div', { class: 'sot' }, `${u.parole.length} parole · ${Math.round(av * 100)}%`),
          U.el('div', { class: 'barra-prog sottile', html: `<i style="width:${Math.round(av * 100)}%"></i>`, style: 'margin-top:8px' }),
        ]),
        U.el('span', { class: 'frecc' }, '›'),
      ]);
      b.addEventListener('click', () => UI.unita(u));
      cont.appendChild(b);
    });
  },

  /* --- dettaglio di una unità --- */
  unita(u) {
    const s = UI.pulisci();
    UI.titolo(u.titolo);
    App.indietro = () => UI.vocabolario();

    s.innerHTML = `
      <div class="scheda">
        <div class="riga">
          <div class="cresci">
            <div style="font-size:19px;font-weight:800">${u.emo} ${u.titolo}</div>
            <div class="muto-s" style="margin-top:4px">${UI.tagLivello(u.livello)} · ${u.parole.length} parole</div>
          </div>
        </div>
        <button class="bottone" id="btn-studia">▶︎ Studia questa unità</button>
      </div>
      <h2 class="sezione">Parole</h2>
      <div class="scheda" id="lista"></div>
    `;

    U.q('#btn-studia', s).addEventListener('click', () =>
      UI.studio({ carte: Srs.sessioneUnita(u.id), ritorno: () => UI.unita(u) }));

    const lista = U.q('#lista', s);
    Srs.paroleUnita(u.id).forEach(p => {
      const stato = Srs.statoParola(p.id);
      const riga = U.el('div', { class: 'voce-lista' }, [
        U.el('span', { class: 'pallottola ' + stato }),
        U.el('span', { class: 'cresci' }, [
          U.el('div', { style: 'font-weight:700' }, p.t),
          U.el('div', { class: 'muto-s' }, p.it),
        ]),
        UI.bottoneVoce(p.t, { piccolo: true }),
      ]);
      lista.appendChild(riga);
    });
  },

  /* =========================================================
     STUDIO — la sessione di carte
     ========================================================= */
  studio(opz) {
    const carte = (opz.carte || []).filter(Boolean);
    if (!carte.length) {
      U.brindisi('Niente da studiare qui');
      return UI.casa();
    }
    UI.sess = {
      carte, i: 0, girata: false, giuste: 0, viste: 0,
      ritorno: opz.ritorno || (() => UI.casa()),
    };
    App.indietro = () => { UI.sess = null; (opz.ritorno || (() => UI.casa()))(); };
    UI.disegnaCarta();
  },

  versoDaUsare(parola) {
    const v = Store.imp().verso;
    if (v === 'lingua-it') return 'lingua-it';
    if (v === 'it-lingua') return 'it-lingua';
    /* misto: le parole nuove le vedi prima nella lingua (riconoscimento),
       quelle già viste te le chiedo in italiano (produzione: più difficile) */
    const c = Srs.scheda(parola.id);
    if (!c) return 'lingua-it';
    return (c.r || 0) % 2 === 1 ? 'it-lingua' : 'lingua-it';
  },

  disegnaCarta() {
    const S = UI.sess;
    if (!S) return;
    if (S.i >= S.carte.length) return UI.fineStudio();

    const s = UI.pulisci();
    const p = S.carte[S.i];
    const verso = UI.versoDaUsare(p);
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
        <div class="muto-s">${UI.tagLivello(p.livello)} ${p.unitaTitolo}</div>
        <div class="fronte">${U.esc(fronte)}</div>
        ${mostraIPA ? `<div class="ipa">${U.esc(p.ipa)}</div>` : ''}
        <div id="dietro"></div>
      </div>
      <div id="azioni"></div>
    `;

    const az = U.q('#azioni', s);

    if (!S.girata) {
      /* fronte: solo il bottone per girare (e l'audio se è nella lingua) */
      const riga = U.el('div', { class: 'centro', style: 'margin-top:14px' });
      if (verso === 'lingua-it') {
        riga.appendChild(UI.bottoneVoce(p.t));
        const lento = UI.bottoneVoce(p.t, { lento: true, piccolo: true });
        lento.style.marginLeft = '10px';
        riga.appendChild(lento);
      }
      az.appendChild(riga);
      const b = U.el('button', { class: 'bottone' }, 'Mostra la risposta');
      b.addEventListener('click', () => { S.girata = true; UI.disegnaCarta(); });
      az.appendChild(b);
      U.q('#carta', s).addEventListener('click', () => { S.girata = true; UI.disegnaCarta(); });

      if (Store.imp().audioAuto && verso === 'lingua-it') Voce.di(p.t, def.tag);

    } else {
      /* retro: risposta, esempio e i quattro voti */
      U.q('#dietro', s).innerHTML = `
        <hr>
        <div class="retro">${U.esc(retro)}</div>
        ${verso === 'it-lingua' && p.ipa ? `<div class="ipa">${U.esc(p.ipa)}</div>` : ''}
        ${p.ex ? `<div class="esempio">${U.esc(p.ex)}</div><div class="esempio-it">${U.esc(p.exIt || '')}</div>` : ''}
      `;
      const riga = U.el('div', { class: 'centro', style: 'margin-top:14px' });
      riga.appendChild(UI.bottoneVoce(p.ex || p.t));
      const lento = UI.bottoneVoce(p.ex || p.t, { lento: true, piccolo: true });
      lento.style.marginLeft = '10px';
      riga.appendChild(lento);
      az.appendChild(riga);

      const voti = U.el('div', { class: 'voti' });
      Srs.VOTI.forEach(v => {
        const anteprima = UI.anteprimaIntervallo(p.id, v.g);
        const b = U.el('button', { class: 'voto v' + v.g }, [
          U.el('b', {}, v.nome),
          U.el('i', {}, anteprima),
        ]);
        b.addEventListener('click', () => UI.vota(v.g));
        voti.appendChild(b);
      });
      az.appendChild(voti);

      if (Store.imp().audioAuto && verso === 'it-lingua') Voce.di(p.t, def.tag);
    }
  },

  /* quanto tempo passerà prima di rivedere la carta, per ciascun voto */
  anteprimaIntervallo(id, voto) {
    const c = Srs.scheda(id);
    const finto = c ? JSON.parse(JSON.stringify(c)) : Srs.nuova();
    let i;
    if (voto === 0) return 'oggi';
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

    if (voto === 0) {
      /* rimessa in coda: la rivedi fra qualche carta, non subito */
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
    const ritorno = S.ritorno;
    UI.sess = null;
    App.indietro = null;

    s.innerHTML = `
      <div class="festa">
        <div class="grande">${perc >= 80 ? '🎉' : perc >= 50 ? '💪' : '🌱'}</div>
        <h2>Sessione finita</h2>
        <div class="muto">${S.viste} risposte · ${perc}% al primo colpo</div>
      </div>
      <div class="griglia-2">
        <div class="dato"><div class="num">${Store.fatteOggi()}</div><div class="eti">carte oggi</div></div>
        <div class="dato"><div class="num">${Store.streakVera()}🔥</div><div class="eti">giorni di fila</div></div>
      </div>
      <button class="bottone" id="ancora">Un altro giro</button>
      <button class="bottone calmo" id="basta">Torna alla casa</button>
    `;
    U.q('#ancora', s).addEventListener('click', () => {
      const carte = Srs.sessioneGiornaliera();
      if (!carte.length) return U.brindisi('Per oggi hai finito. Torna domani 👌');
      UI.studio({ carte });
    });
    U.q('#basta', s).addEventListener('click', () => UI.casa());
  },

  /* =========================================================
     ASCOLTO
     ========================================================= */
  ascolto() {
    const s = UI.pulisci();
    UI.titolo('Ascolto');
    App.indietro = null;

    s.innerHTML = `
      <div class="scheda">
        <div class="muto">Nessun testo davanti: senti la frase e capisci. È l'esercizio che
        fa la differenza fra "so l'inglese" e "capisco l'inglese".</div>
      </div>
      <div id="modi"></div>
      <h2 class="sezione">Livello delle frasi</h2>
      <div id="livelli"></div>
    `;

    if (!('speechSynthesis' in window)) {
      s.innerHTML = `<div class="scheda centro"><div style="font-size:40px">🔇</div>
        <div class="muto" style="margin-top:8px">Questo browser non sa parlare: prova con Chrome, Edge o Safari.</div></div>`;
      return;
    }

    UI._livAscolto = UI._livAscolto || 'tutti';

    const av = UI.avvisoVoce();
    if (av) s.insertBefore(av, s.firstChild);

    const modi = U.q('#modi', s);
    [
      { emo: '🎯', tit: 'Scegli la traduzione', sot: 'Senti la frase, scegli cosa vuol dire', modo: 'scelta' },
      { emo: '⌨️', tit: 'Dettato', sot: 'Senti e scrivi parola per parola', modo: 'dettato' },
    ].forEach(m => {
      const b = U.el('button', { class: 'piastra' }, [
        U.el('span', { class: 'emo' }, m.emo),
        U.el('span', { class: 'cresci' }, [
          U.el('div', { class: 'tit' }, m.tit),
          U.el('div', { class: 'sot' }, m.sot),
        ]),
        U.el('span', { class: 'frecc' }, '›'),
      ]);
      b.addEventListener('click', () => UI.ascoltoEsercizio(m.modo));
      modi.appendChild(b);
    });

    UI.selettoreLivello(U.q('#livelli', s), UI._livAscolto, liv => {
      UI._livAscolto = liv;
      UI.ascolto();
    });
  },

  /* riga di bottoni per filtrare il livello */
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

  ascoltoEsercizio(modo) {
    const frasi = UI.frasiFiltrate(UI._livAscolto);
    if (frasi.length < 4) { U.brindisi('Troppe poche frasi per questo livello'); return UI.ascolto(); }
    UI.sessA = { modo, lista: U.mescola(frasi).slice(0, 10), i: 0, giuste: 0, risposto: false };
    App.indietro = () => { UI.sessA = null; UI.ascolto(); };
    UI.disegnaAscolto();
  },

  disegnaAscolto() {
    const S = UI.sessA;
    if (!S) return;
    if (S.i >= S.lista.length) return UI.fineGenerica('Ascolto', S.giuste, S.lista.length, () => UI.ascolto());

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
        <div class="muto-s" id="suggerimento">Premi 🔊 per riascoltare, 🐢 per la versione lenta</div>
      </div>
      <div id="corpo" style="margin-top:14px"></div>
    `;

    const alto = U.q('#altoparlanti', s);
    const grande = UI.bottoneVoce(f.t);
    grande.style.transform = 'scale(1.25)';
    alto.appendChild(grande);
    const lento = UI.bottoneVoce(f.t, { lento: true });
    lento.style.marginLeft = '18px';
    alto.appendChild(lento);

    /* la frase parte da sola: è un esercizio di ascolto, non di lettura */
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
        if (giusto) { S.giuste++; U.vibra(20); Store.segna({ xp: DB.XP.frase }); }
        else U.vibra([30, 60, 30]);
        UI.mostraTestoFrase(corpo, f, giusto);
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
      if (giusto) { S.giuste++; Store.segna({ xp: DB.XP.frase }); }
      campo.disabled = true;
      b.remove();
      const parole = U.confrontaParole(f.t, campo.value);
      corpo.appendChild(U.el('div', {
        class: 'esito ' + (giusto ? 'si' : punti >= 60 ? 'quasi' : 'no'),
        html: `<b>${punti}% — ${giusto ? 'perfetto' : punti >= 60 ? 'quasi' : 'riascoltala'}</b>
               <div class="diff-parola">${parole.map(p =>
                 `<span class="${p.ok ? 'ok' : 'ko'}">${U.esc(p.parola)}</span>`).join(' ')}</div>`,
      }));
      UI.mostraTestoFrase(corpo, f, giusto);
    };
    b.addEventListener('click', controlla);
    campo.addEventListener('keydown', e => { if (e.key === 'Enter') controlla(); });
    setTimeout(() => campo.focus(), 120);
  },

  /* dopo la risposta: testo vero, traduzione e "avanti" */
  mostraTestoFrase(corpo, f, giusto) {
    const S = UI.sessA;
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
      <div id="modi"></div>
      <h2 class="sezione">Livello</h2>
      <div id="livelli"></div>
    `;

    const av = UI.avvisoVoce();
    if (av) s.insertBefore(av, s.firstChild);

    const modi = U.q('#modi', s);
    [
      { emo: '🗣️', tit: 'Frasi intere', sot: 'Ritmo e intonazione, come si parla davvero', modo: 'frasi' },
      { emo: '🔤', tit: 'Parole singole', sot: 'Suoni difficili, una parola alla volta', modo: 'parole' },
    ].forEach(m => {
      const b = U.el('button', { class: 'piastra' }, [
        U.el('span', { class: 'emo' }, m.emo),
        U.el('span', { class: 'cresci' }, [
          U.el('div', { class: 'tit' }, m.tit),
          U.el('div', { class: 'sot' }, m.sot),
        ]),
        U.el('span', { class: 'frecc' }, '›'),
      ]);
      b.addEventListener('click', () => UI.pronunciaEsercizio(m.modo));
      modi.appendChild(b);
    });

    UI.selettoreLivello(U.q('#livelli', s), UI._livVoce, liv => {
      UI._livVoce = liv;
      UI.pronuncia();
    });
  },

  pronunciaEsercizio(modo) {
    let lista;
    if (modo === 'frasi') {
      lista = UI.frasiFiltrate(UI._livVoce).map(f => ({ t: f.t, it: f.it, livello: f.livello }));
    } else {
      let p = Srs.tutteLeParole();
      if (UI._livVoce !== 'tutti') p = p.filter(x => x.livello === UI._livVoce);
      lista = p.map(x => ({ t: x.t, it: x.it, livello: x.livello, ex: x.ex }));
    }
    if (!lista.length) { U.brindisi('Niente da esercitare a questo livello'); return UI.pronuncia(); }
    UI.sessV = { lista: U.mescola(lista).slice(0, 10), i: 0, totale: 0, fatti: 0 };
    App.indietro = () => { UI.sessV = null; Voce.fermaAscolto(); UI.pronuncia(); };
    UI.disegnaPronuncia();
  },

  disegnaPronuncia() {
    const S = UI.sessV;
    if (!S) return;
    if (S.i >= S.lista.length) {
      const media = S.fatti ? Math.round(S.totale / S.fatti) : 0;
      return UI.finePronuncia(media, S.fatti);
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
      <div id="risultato"></div>
    `;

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

      if (r.errore) {
        stato.textContent = Voce.spiegaErrore(r.errore);
        return;
      }
      if (!r.alternative || !r.alternative.length) {
        stato.textContent = 'Non ho sentito niente. Riprova.';
        return;
      }

      const esito = Voce.valuta(v.t, r.alternative);
      stato.textContent = 'Hai detto: “' + esito.detto + '”';
      S.totale += esito.punti; S.fatti++;
      Store.segna({ xp: esito.punti >= 70 ? DB.XP.pronuncia : 2 });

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

    /* salta */
    const salta = U.el('button', { class: 'bottone fantasma' }, 'Salta ›');
    salta.addEventListener('click', () => { S.i++; UI.disegnaPronuncia(); });
    s.appendChild(salta);
  },

  finePronuncia(media, fatti) {
    const s = UI.pulisci();
    UI.titolo('Fatto');
    UI.sessV = null;
    App.indietro = null;
    s.innerHTML = `
      <div class="festa">
        <div class="grande">${media >= 85 ? '🎉' : media >= 60 ? '💪' : '🌱'}</div>
        <h2>${media}/100 di media</h2>
        <div class="muto">${fatti} ${U.plurale(fatti, 'frase letta', 'frasi lette')}</div>
      </div>
      <button class="bottone" id="ancora">Un altro giro</button>
      <button class="bottone calmo" id="basta">Torna alla casa</button>
    `;
    U.q('#ancora', s).addEventListener('click', () => UI.pronuncia());
    U.q('#basta', s).addEventListener('click', () => UI.casa());
  },

  /* =========================================================
     GRAMMATICA
     ========================================================= */
  grammatica() {
    const s = UI.pulisci();
    UI.titolo('Grammatica');
    App.indietro = null;
    const l = Store.lingua();
    const tutti = Store.def().gram;

    /* conteggio per livello */
    const perLivello = {};
    DB.livelli.forEach(liv => {
      const es = tutti.filter(e => e.livello === liv);
      const fatti = es.filter(e => l.gram[e.id] && l.gram[e.id].ok > 0).length;
      perLivello[liv] = { totale: es.length, fatti };
    });

    s.innerHTML = `
      <div class="scheda">
        <div class="muto">Le regole che fanno la differenza fra farsi capire e parlare bene.
        Ogni risposta sbagliata ti spiega il perché.</div>
      </div>
      <button class="bottone" id="btn-mix">▶︎ Sessione mista (8 esercizi)</button>
      <h2 class="sezione">Per livello</h2>
      <div id="livelli"></div>
    `;

    U.q('#btn-mix', s).addEventListener('click', () => UI.grammaticaEsercizio('tutti'));

    const cont = U.q('#livelli', s);
    DB.livelli.forEach(liv => {
      const d = perLivello[liv];
      if (!d.totale) return;
      const b = U.el('button', { class: 'piastra' }, [
        U.el('span', { class: 'emo' }, '📐'),
        U.el('span', { class: 'cresci' }, [
          U.el('div', { class: 'tit' }, `${liv} — ${DB.descrizioneLivello[liv]}`),
          U.el('div', { class: 'sot' }, `${d.fatti}/${d.totale} esercizi superati`),
          U.el('div', { class: 'barra-prog sottile', html: `<i style="width:${Math.round(d.fatti / d.totale * 100)}%"></i>`, style: 'margin-top:8px' }),
        ]),
        U.el('span', { class: 'frecc' }, '›'),
      ]);
      b.addEventListener('click', () => UI.grammaticaEsercizio(liv));
      cont.appendChild(b);
    });
  },

  grammaticaEsercizio(livello) {
    const l = Store.lingua();
    let es = Store.def().gram;
    if (livello !== 'tutti') es = es.filter(e => e.livello === livello);
    if (!es.length) { U.brindisi('Nessun esercizio a questo livello'); return UI.grammatica(); }

    /* prima quelli mai fatti o sbagliati di recente */
    const peso = e => {
      const d = l.gram[e.id];
      if (!d) return 0;
      if (d.ko > d.ok) return 1;
      return 2 + (d.ok || 0);
    };
    const lista = U.mescola(es).sort((a, b) => peso(a) - peso(b)).slice(0, 8);

    UI.sessG = { lista, i: 0, giuste: 0, risposto: false };
    App.indietro = () => { UI.sessG = null; UI.grammatica(); };
    UI.disegnaGrammatica();
  },

  disegnaGrammatica() {
    const S = UI.sessG;
    if (!S) return;
    if (S.i >= S.lista.length) return UI.fineGenerica('Grammatica', S.giuste, S.lista.length, () => UI.grammatica());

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
      <div id="corpo"></div>
    `;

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
    if (giusto) { UI.sessG.giuste++; Store.segna({ xp: DB.XP.grammatica }); }
    else Store.salva();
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
    const parole = e.giusta.split(' ');
    const vassoio = U.el('div', { class: 'vassoio' });
    const banco = U.el('div', { class: 'tessere' });
    corpo.appendChild(vassoio);
    corpo.appendChild(banco);

    const scelte = [];
    const disegnaBanco = disponibili => {
      banco.innerHTML = '';
      disponibili.forEach((p, idx) => {
        const t = U.el('button', { class: 'tessera' }, p);
        t.addEventListener('click', () => {
          if (S.risposto) return;
          scelte.push(p);
          disponibili.splice(idx, 1);
          disegnaVassoio();
          disegnaBanco(disponibili);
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
          disegnaVassoio();
          disegnaBanco(disponibili);
        });
        vassoio.appendChild(t);
      });
    };
    const disponibili = U.mescola(parole);
    disegnaBanco(disponibili);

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
    if (!giusto && e.tipo !== 'scrivi') {
      const ascolta = U.el('button', { class: 'bottone fantasma' }, '🔊 Ascolta la frase giusta');
      ascolta.addEventListener('click', () => {
        const frase = e.tipo === 'ordina' ? e.giusta
          : e.domanda.replace('___', e.opzioni[e.giusta]);
        Voce.di(frase, Store.def().tag);
      });
      corpo.appendChild(ascolta);
    }
    const avanti = U.el('button', { class: 'bottone' }, S.i + 1 >= S.lista.length ? 'Finisci' : 'Avanti ›');
    avanti.addEventListener('click', () => { S.i++; S.risposto = false; UI.disegnaGrammatica(); });
    corpo.appendChild(avanti);
    setTimeout(() => avanti.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
  },

  /* =========================================================
     FINE generica per ascolto e grammatica
     ========================================================= */
  fineGenerica(nome, giuste, totale, ritorno) {
    const s = UI.pulisci();
    UI.titolo('Fatto');
    UI.sessA = null; UI.sessG = null;
    App.indietro = null;
    const perc = totale ? Math.round(giuste / totale * 100) : 0;
    s.innerHTML = `
      <div class="festa">
        <div class="grande">${perc >= 80 ? '🎉' : perc >= 50 ? '💪' : '🌱'}</div>
        <h2>${giuste} su ${totale}</h2>
        <div class="muto">${nome} · ${perc}% di risposte giuste</div>
      </div>
      <button class="bottone" id="ancora">Un altro giro</button>
      <button class="bottone calmo" id="basta">Torna alla casa</button>
    `;
    U.q('#ancora', s).addEventListener('click', ritorno);
    U.q('#basta', s).addEventListener('click', () => UI.casa());
  },

  /* =========================================================
     SCELTA DELLA LINGUA
     ========================================================= */
  lingue() {
    const s = UI.pulisci();
    UI.titolo('Lingue');
    App.indietro = () => UI.casa();

    s.innerHTML = `<div class="muto-s" style="margin-bottom:12px">
      I progressi di ogni lingua sono separati: puoi passare dall'una all'altra quando vuoi.</div>
      <div id="lista"></div>`;

    const lista = U.q('#lista', s);
    DB.ordine.forEach(cod => {
      const def = DB.lingue[cod];
      const r = Srs.riepilogo(cod);
      const l = Store.stato.lingue[cod];
      const attiva = cod === Store.cod();
      const b = U.el('button', { class: 'lingua-riga' + (attiva ? ' scelta' : '') }, [
        U.el('span', { class: 'band' }, def.bandiera),
        U.el('span', { class: 'cresci' }, [
          U.el('div', { style: 'font-weight:700;font-size:17px' }, def.nome),
          U.el('div', { class: 'muto-s' },
            `${r.sapute} sapute · ${r.dovute} da ripassare · ${l.xp} punti`),
          U.el('div', { class: 'barra-prog sottile', style: 'margin-top:8px',
            html: `<i style="width:${Math.round((r.sapute + r.imparo * 0.4) / Math.max(1, r.totale) * 100)}%"></i>` }),
        ]),
        U.el('span', { class: 'frecc' }, attiva ? '✓' : '›'),
      ]);
      b.addEventListener('click', () => {
        Store.cambiaLingua(cod);
        U.q('#btn-lingua').textContent = def.bandiera;
        U.brindisi(`${def.bandiera} ${def.nome}`);
        UI.casa();
      });
      lista.appendChild(b);
    });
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
      <h2 class="sezione">Obiettivo giornaliero</h2>
      <div class="scheda">
        <div class="riga"><div class="cresci">Carte al giorno</div>
          <b id="v-ob" style="font-size:19px">${imp.obiettivo}</b></div>
        <input type="range" id="ob" min="5" max="60" step="5" value="${imp.obiettivo}" style="width:100%;margin-top:10px">
        <div class="muto-s">Meglio 15 minuti tutti i giorni che due ore la domenica.</div>
      </div>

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

      <h2 class="sezione">Come farti le domande</h2>
      <div class="scheda" id="versi"></div>

      <h2 class="sezione">Livello di ${def.nome}</h2>
      <div class="scheda">
        <div class="muto-s" style="margin-bottom:10px">Da qui in su vengono pescate le parole nuove.</div>
        <div id="livelli-part" style="display:flex;gap:7px"></div>
      </div>

      <h2 class="sezione">Dati</h2>
      <div class="scheda">
        <div class="muto-s">Tutto è salvato solo su questo dispositivo. Build ${DB.BUILD}.</div>
        <button class="bottone calmo" id="aggiorna">🔄 Cerca aggiornamenti</button>
        <button class="bottone fantasma" id="esporta">⬇︎ Salva una copia dei progressi</button>
        <button class="bottone fantasma" id="azzera" style="color:var(--no);border-color:#5a2a2a">Azzera ${def.nome}</button>
      </div>
    `;

    /* obiettivo */
    const ob = U.q('#ob', s);
    ob.addEventListener('input', () => { U.q('#v-ob', s).textContent = ob.value; });
    ob.addEventListener('change', () => { imp.obiettivo = +ob.value; Store.salva(); });

    /* velocità */
    const vel = U.q('#vel', s);
    vel.addEventListener('input', () => { U.q('#v-vel', s).textContent = vel.value + '%'; });
    vel.addEventListener('change', () => { imp.velocitaVoce = +vel.value / 100; Store.salva(); });
    U.q('#prova', s).addEventListener('click', () => {
      const f = def.frasi[0];
      Voce.di(f ? f.t : 'Hello', def.tag);
    });
    const sv = U.q('#stato-voce', s);
    const v = Voce.vocePer(def.tag);
    sv.textContent = v ? `Voce in uso: ${v.name}` :
      'Nessuna voce installata per questa lingua.';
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

    /* verso delle domande */
    const versi = U.q('#versi', s);
    [
      { v: 'misto', tit: 'Misto (consigliato)', sot: 'Prima riconosci, poi produci' },
      { v: 'lingua-it', tit: `${def.nome} → italiano`, sot: 'Più facile: riconoscimento' },
      { v: 'it-lingua', tit: `Italiano → ${def.nome}`, sot: 'Più difficile: produzione' },
    ].forEach(o => {
      const b = U.el('button', { class: 'opzione' + (imp.verso === o.v ? ' giusta' : '') }, [
        U.el('div', {}, o.tit),
        U.el('div', { class: 'muto-s', style: 'font-weight:400' }, o.sot),
      ]);
      b.addEventListener('click', () => { imp.verso = o.v; Store.salva(); UI.impostazioni(); });
      versi.appendChild(b);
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

    /* dati */
    U.q('#aggiorna', s).addEventListener('click', () => App.cercaAggiornamenti());
    U.q('#esporta', s).addEventListener('click', () => App.esporta());
    U.q('#azzera', s).addEventListener('click', () => {
      if (confirm(`Cancellare tutti i progressi di ${def.nome}? Non si torna indietro.`)) {
        Store.azzeraLingua(Store.cod());
        U.brindisi('Progressi azzerati');
        UI.casa();
      }
    });
  },
};
