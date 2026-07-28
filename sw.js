'use strict';
/* Service worker: dopo il primo caricamento l'app funziona senza internet. */
const VERSIONE = 'poliglotta-2.2.1';
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/styles.css',
  './js/util.js',
  './js/data.js',
  './js/data-en.js',
  './js/data-es.js',
  './js/data-de.js',
  './js/data-fr.js',
  './js/data-en2.js',
  './js/data-es2.js',
  './js/data-de2.js',
  './js/data-fr2.js',
  './js/store.js',
  './js/srs.js',
  './js/cloze.js',
  './js/piano.js',
  './js/speech.js',
  './js/ui.js',
  './js/app.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(VERSIONE).then(c =>
      /* cache: 'reload' = i file si prendono SEMPRE dal server, mai dalla copia
         vecchia del telefono: è ciò che garantisce di installare la versione nuova.
         Uno per uno, così un file irraggiungibile non blocca tutto l'aggiornamento. */
      Promise.all(FILES.map(f =>
        c.add(new Request(f, { cache: 'reload' })).catch(() => {})
      ))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSIONE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* l'app può chiedere di passare subito alla versione nuova (tasto "cerca aggiornamenti") */
self.addEventListener('message', e => {
  if (e.data === 'aggiorna-subito') self.skipWaiting();
});

/* ============================================================
   Strategia: PRIMA LA RETE, la copia locale come rete di salvataggio.

   La versione precedente faceva il contrario (prima la cache) e il
   risultato era che dopo un aggiornamento il telefono continuava a
   mostrare i file vecchi finché il service worker non si accorgeva da
   solo del cambio: "ma non si è aggiornato" era una lamentela legittima.

   Così invece, se hai rete, vedi sempre l'ultima versione; se non ce
   l'hai, l'app funziona identica con l'ultima copia scaricata.
   Il tetto di 4 secondi evita che una rete pessima blocchi l'avvio.
   ============================================================ */
const ATTESA_MAX = 4000;

function dallaRete(req) {
  return new Promise((risolvi, rifiuta) => {
    const timer = setTimeout(() => rifiuta(new Error('lenta')), ATTESA_MAX);
    fetch(req).then(risposta => {
      clearTimeout(timer);
      /* tengo da parte la copia buona per quando sarai offline */
      if (risposta && risposta.ok && risposta.type === 'basic') {
        const copia = risposta.clone();
        caches.open(VERSIONE).then(c => c.put(req, copia)).catch(() => {});
      }
      risolvi(risposta);
    }).catch(err => { clearTimeout(timer); rifiuta(err); });
  });
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;   // roba di terzi: non me ne occupo

  e.respondWith(
    dallaRete(e.request).catch(() =>
      caches.match(e.request, { ignoreSearch: true }).then(r =>
        r || caches.match('./index.html')            // pagina chiesta e non in cache
      )
    )
  );
});
