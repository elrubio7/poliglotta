# Poliglotta — specifica

Documento di riferimento per riprendere il lavoro sull'app. Descrive le scelte
fatte e il perché, così da non doverle ricostruire ogni volta.

Versione corrente: **2.0.0**.

## Obiettivo

Imparare quattro lingue (inglese, spagnolo, tedesco, francese) "a 360 gradi":
non solo vocabolario, ma capire all'ascolto, parlare con una pronuncia
accettabile e costruire frasi corrette — puntando alla naturalezza, non al
compitino.

Punto di partenza dell'utente: **inglese B1** (capisce, non parla fluentemente),
**spagnolo, tedesco e francese da zero**.

Richiesta esplicita della 2.0: **essere accompagnato**. L'app non deve chiedere
"cosa vuoi fare?", deve proporre ogni giorno una scaletta e farla spuntare.

## Vincoli tecnici

- PWA statica su GitHub Pages: **nessun backend, nessun account, costo zero**.
- HTML/CSS/JS puri, nessuna libreria, nessuna compilazione.
- Deve funzionare offline dopo il primo caricamento.
- Mobile-first: si usa in piedi sull'autobus, con una mano.
- Tutti i dati su `localStorage`: nulla esce dal dispositivo.

Conseguenza importante: **niente intelligenza artificiale a runtime**. I contenuti
sono scritti nei file `data-*.js`; l'audio nasce dalla sintesi vocale del browser
e la valutazione della pronuncia dal riconoscimento vocale del browser.

## Struttura dei dati

Ogni lingua si registra con `DB.reg({...})` nel suo file base, e viene ampliata
da `DB.aggiungi(cod, {...})` nel file `-2`. `DB.aggiungi` rimette le unità in
ordine A1 → B2 **senza toccare gli id**, quindi inserire unità nuove in mezzo è
sempre sicuro.

```js
{
  cod: 'de', nome: 'Tedesco', bandiera: '🇩🇪',
  tag: 'de-DE',        // sigla per sintesi e riconoscimento vocale
  partenza: 'A1',      // livello di default per le parole nuove
  unita: [ { id, livello, emo, titolo, parole: [...] } ],
  frasi: [ { id, livello, t, it } ],
  gram:  [ { id, livello, tipo, ... } ],
  riduzioni: [ { id, livello, scritto, parlato, it, spiega } ]
}
```

- **parola**: `{ t, it, ipa, ex, exIt }`. Per tedesco/francese/spagnolo `t`
  include l'articolo (`der Tisch`, `la maison`) perché il genere va imparato con
  la parola. `ipa` per l'inglese è fonetica vera; per le altre tre è la **lettura
  all'italiana**, più utile a chi parte da zero.
  **La frase `ex` non è decorativa**: è la materia prima del cloze.
- **grammatica**, tre tipi: `scelta` (con `___`, `opzioni[]`, `giusta`),
  `ordina` (`it` + `giusta` senza punteggiatura), `scrivi` (`giusta[]` con più
  forme accettate). Tutti hanno `spiega`.
- **riduzione**: la stessa frase scritta e come suona davvero a velocità piena.

### Trappola degli id

L'id di una carta di vocabolario è `unitaId.indice` (es. `en-u5.3`), generato al
volo da `Srs.tutteLeParole()`. Quindi: **non riordinare né togliere parole in
mezzo a un'unità** — gli id slitterebbero e i progressi finirebbero sulle parole
sbagliate. Aggiungere in coda a un'unità, o aggiungere unità nuove, è sicuro.

Frasi, esercizi e riduzioni hanno id espliciti: quelli si possono spostare.

## Motore della ripetizione dilazionata (`js/srs.js`)

SM-2 semplificato, quattro voti (0 = Di nuovo, 1 = Difficile, 2 = Bene, 3 = Facile).

- La *facilità* parte da 2.5 e si muove fra 1.3 e 2.7.
- Voto 0: la carta torna **nella stessa sessione**, quattro posizioni più avanti.
- Progressione tipica con "Bene": 1 → 3 → 8 → 20 → 50 giorni. Tetto a 365.
- Una parola è "saputa" oltre i **21 giorni** di intervallo.

**Dalla 2.0 il motore vale per tutto**, non solo per le parole: frasi (`en-f12`),
esercizi (`en-g30`), riduzioni (`en-r4`) e letture ad alta voce (`v:en-f12`)
finiscono nello stesso archivio `l.carte`. Gli spazi di id sono disgiunti, quindi
non si pestano i piedi.

- `Srs.scegli(lista, n)` ordina per urgenza: scaduti prima, poi mai visti, poi
  quelli che sai (mescolando a parità, così la sessione non è mai identica).
- `Srs.autoVoto(id, giusto, brillante)` assegna il voto al posto dell'utente
  quando l'esercizio si autocorregge (ascolto, grammatica, pronuncia, parlato).

La sessione di parole mette **prima i ripassi scaduti** e riempie con parole
nuove **fino a coprire esattamente la quota del piano**: se la casa promette
venti carte, la sessione ne consegna venti. Un tetto sulle parole nuove non
serve — quando l'archivio cresce sono i ripassi a occupare lo spazio, quindi le
parole nuove rallentano da sole. (Una prima versione limitava le parole nuove a
metà sessione: il risultato era che il piano prometteva 10 carte e ne dava 5.)

## Cloze (`js/cloze.js`)

Buca la frase d'esempio togliendo la parola studiata. Riesce su circa il 91% dei
vocaboli; quando non riesce restituisce `null` e la carta si mostra in modo
normale — meglio nessun cloze che un cloze sbagliato.

Dettagli che sono costati un giro di correzioni:
- si toglie la zavorra iniziale (articoli, `to`, `sich`, `se`) prima di scegliere
  il bersaglio, altrimenti si bucherebbe "the" invece della parola vera;
- si cerca prima la forma identica, poi una della stessa famiglia (per le forme
  flesse: `goes`/`go`, `gegangen`/`gehen`);
- **si bucano tutte le occorrenze**: in "de temps en temps" bucarne una sola
  regalerebbe la risposta;
- il controllo perdona accenti, maiuscole e un refuso sulle parole lunghe.

## Rotazione delle domande

`UI.versoDaUsare()` in modalità "misto" ruota su tre forme al crescere delle
ripetizioni: **lingua → italiano** (riconoscere, facile), **italiano → lingua**
(produrre, difficile), **cloze** (ricostruire nel contesto, difficilissimo).
È la scala che porta dal capire al parlare.

## Il piano del giorno (`js/piano.js`)

`DB.ritmi` traduce i minuti dichiarati in quantità di esercizi
(10/20/30/45 min). `Piano.passi()` restituisce la scaletta con fatto/obiettivo;
`Piano.registra(passo, n)` viene chiamato da ogni esercizio; quando la giornata
si riempie scatta una sola volta il bonus XP e il conteggio `giorniCompleti`.

Lo storico giornaliero vive in `l.storico['AAAA-MM-GG'].passi`.

La striscia in cima alla casa mostra le lingue attive (`imp.lingueAttive`) con un
anellino di completamento: serve a passare da una all'altra in un tocco. Se le
lingue attive sono più di due l'app mostra il consiglio sulla rotazione — ma non
impedisce niente.

## Memoria (`js/store.js`)

Chiave unica `poliglotta.stato.v1`.

```
{ versione, linguaAttiva, avviato,
  impostazioni: { minuti, lingueAttive, velocitaVoce, mostraIPA, audioAuto, verso },
  lingue: { en: { carte, gram, frasi, storico, xp, streak, ultimoGiorno,
                  giorniCompleti, partenza }, ... } }
```

`Store.carica()` è tollerante: aggiunge lingue e impostazioni nuove senza
azzerare i progressi. Chi arrivava dalla 1.0 con dei punti viene considerato
`avviato` e non rivede la schermata iniziale.

### Copia di sicurezza

`Store.esporta()` / `Store.importa()` scrivono e leggono l'intero stato in JSON
(pochi KB). `App.esporta()` lo scarica come file e segna `ultimoBackup`;
`App.importa()` apre un selettore di file, **mostra cosa contiene** e chiede
conferma prima di sostituire tutto. `Store.importa()` rifiuta qualunque JSON
senza il campo `lingue`, quindi un file sbagliato non può distruggere i dati.

Nella 2.0 l'esportazione esisteva ma **non c'era nessun bottone per
reimportare**: il backup era inutile. Corretto nella 2.1.

All'avvio `App.proteggiDati()` chiama `navigator.storage.persist()`: senza,
iOS in particolare può cancellare `localStorage` dopo settimane di inattività.
La casa mostra un promemoria quando i punti totali superano 300 e non c'è una
copia recente (mai fatta, o più vecchia di 30 giorni).

## Voce (`js/speech.js`)

- **Sintesi**: si preferisce una voce `localService` con la sigla esatta. Se non
  ce n'è nessuna l'app **avvisa esplicitamente**, perché altrimenti il browser
  leggerebbe l'inglese con la voce italiana insegnando la pronuncia sbagliata:
  un danno peggiore del silenzio.
- **Riconoscimento**: 5 alternative, si tiene quella più simile al testo atteso.
- Punteggio = `100 − distanza di Levenshtein normalizzata`, dopo aver tolto
  accenti, punteggiatura e maiuscole. Soglie: ≥85 ottimo, ≥60 quasi.

## Sviluppo e rilascio

In **locale** (`localhost`) il service worker viene disattivato apposta
(`App.inSviluppo()`): con la cache attiva ogni modifica sembrerebbe non avere
effetto, ed è già costato un giro di debug a vuoto.

Per rilasciare:

1. Modifica i file.
2. Alza `DB.BUILD` in `js/data.js`.
3. Alza `VERSIONE` in `sw.js` — **indispensabile**, altrimenti i telefoni
   continuano a servire i file vecchi dalla cache.
4. Se hai aggiunto file, mettili in `FILES` in `sw.js` **e** in `index.html`.
5. `git add -A && git commit && git push`. Pages si aggiorna in circa un minuto.

## Cose lasciate fuori (di proposito)

- **Coniugatore completo dei verbi**: tabella enorme per lingua. I verbi
  irregolari stanno negli esercizi `scrivi`.
- **Audio di madrelingua veri**: richiederebbe file audio (peso) o un servizio
  esterno (costo). Il modulo "parlato vero" è il compromesso: insegna
  esplicitamente le riduzioni che la sintesi non riproduce.
- **Produzione libera** (scrivere o parlare a tema aperto): non c'è modo di
  correggerla senza un modello linguistico, cioè senza backend.
- **Sincronizzazione fra dispositivi**: al suo posto *Salva una copia dei
  progressi* nelle impostazioni (file JSON).

## Idee per le prossime versioni

- Livello C1 per l'inglese.
- Più riduzioni per lingua (ora 12 a testa: sono poche, è il modulo più giovane).
- Ripasso "a raffica" delle parole più ostiche (quelle con più lapsi).
- Statistiche: curva di ritenzione, parole che resistono di più.
