'use strict';
/* ============================================================
   Piccoli attrezzi usati da tutto il resto dell'app.
   ============================================================ */

const U = {

  /* --- scorciatoie DOM --- */
  q(sel, dove) { return (dove || document).querySelector(sel); },
  qq(sel, dove) { return Array.from((dove || document).querySelectorAll(sel)); },

  /* crea un elemento: U.el('div', {class:'x'}, 'testo' | [figli]) */
  el(tag, attr, dentro) {
    const e = document.createElement(tag);
    if (attr) for (const k in attr) {
      if (k === 'class') e.className = attr[k];
      else if (k === 'html') e.innerHTML = attr[k];
      else if (k.startsWith('on') && typeof attr[k] === 'function') e.addEventListener(k.slice(2), attr[k]);
      else if (attr[k] === true) e.setAttribute(k, '');
      else if (attr[k] !== false && attr[k] != null) e.setAttribute(k, attr[k]);
    }
    if (dentro != null) {
      const lista = Array.isArray(dentro) ? dentro : [dentro];
      for (const f of lista) {
        if (f == null || f === false) continue;
        e.appendChild(typeof f === 'string' || typeof f === 'number' ? document.createTextNode(String(f)) : f);
      }
    }
    return e;
  },

  /* testo sicuro dentro innerHTML */
  esc(s) {
    return String(s).replace(/[&<>"']/g, c =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  },

  /* --- date --- */
  /* Giorno in formato AAAA-MM-GG nel fuso locale (non UTC: altrimenti
     dopo le 23 in Italia il giorno "salterebbe" in avanti). */
  oggi(d) {
    const x = d ? new Date(d) : new Date();
    const p = n => String(n).padStart(2, '0');
    return `${x.getFullYear()}-${p(x.getMonth() + 1)}-${p(x.getDate())}`;
  },
  giorniTra(a, b) {
    return Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 86400000);
  },
  piuGiorni(giorno, n) {
    const d = new Date(giorno + 'T00:00:00');
    d.setDate(d.getDate() + n);
    return U.oggi(d);
  },

  /* --- numeri e liste --- */
  clamp(n, min, max) { return Math.max(min, Math.min(max, n)); },

  mescola(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },
  a_caso(arr) { return arr[Math.floor(Math.random() * arr.length)]; },

  /* n elementi a caso da arr, escludendo quelli in "tranne" */
  campiona(arr, n, tranne) {
    const escludi = new Set(tranne || []);
    return U.mescola(arr.filter(x => !escludi.has(x))).slice(0, n);
  },

  /* --- confronto di testo (serve per dettato e pronuncia) --- */

  /* segni di accento staccati dalla lettera dopo normalize('NFD') */
  _accenti: new RegExp('[\\u0300-\\u036f]', 'g'),

  /* toglie accenti, punteggiatura, maiuscole e spazi doppi */
  normalizza(s) {
    return String(s)
      .toLowerCase()
      .normalize('NFD').replace(U._accenti, '')           // accenti via
      .replace(/[’']/g, "'")
      .replace(/[^\p{L}\p{N}'\s-]/gu, ' ')                // punteggiatura via
      .replace(/\s+/g, ' ')
      .trim();
  },

  /* distanza di Levenshtein: quante lettere cambiare per passare da a a b */
  distanza(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    let riga = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      let prec = riga[0];
      riga[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const tmp = riga[j];
        riga[j] = Math.min(
          riga[j] + 1,                                     // cancella
          riga[j - 1] + 1,                                 // inserisci
          prec + (a[i - 1] === b[j - 1] ? 0 : 1)            // sostituisci
        );
        prec = tmp;
      }
    }
    return riga[b.length];
  },

  /* 0..100: quanto due frasi si assomigliano, ignorando accenti e punteggiatura */
  somiglianza(a, b) {
    const x = U.normalizza(a), y = U.normalizza(b);
    if (!x && !y) return 100;
    const max = Math.max(x.length, y.length);
    if (!max) return 0;
    return Math.round((1 - U.distanza(x, y) / max) * 100);
  },

  /* confronto parola per parola: [{parola, ok}] rispetto all'atteso */
  confrontaParole(atteso, detto) {
    const p_att = U.normalizza(atteso).split(' ').filter(Boolean);
    const p_det = U.normalizza(detto).split(' ').filter(Boolean);
    const rimaste = p_det.slice();
    return p_att.map(p => {
      /* una parola conta come presa se compare (anche con un errore di lettera)
         fra quelle ancora non usate del riconoscimento */
      let idx = rimaste.findIndex(d => d === p);
      if (idx < 0) idx = rimaste.findIndex(d => U.distanza(d, p) <= (p.length > 4 ? 1 : 0));
      if (idx >= 0) { rimaste.splice(idx, 1); return { parola: p, ok: true }; }
      return { parola: p, ok: false };
    });
  },

  /* --- varie --- */
  plurale(n, uno, molti) { return n === 1 ? uno : molti; },

  /* mostra un messaggino in basso che sparisce da solo */
  brindisi(testo, ms) {
    const b = U.q('#brindisi');
    if (!b) return;
    b.textContent = testo;
    b.hidden = false;
    clearTimeout(U._tBrindisi);
    U._tBrindisi = setTimeout(() => { b.hidden = true; }, ms || 1900);
  },

  vibra(ms) { if (navigator.vibrate) { try { navigator.vibrate(ms); } catch (e) {} } },
};
