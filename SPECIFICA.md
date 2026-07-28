# Poliglotta — specifica

Documento di riferimento per riprendere il lavoro sull'app. Descrive le scelte
fatte e il perché, così da non doverle ricostruire ogni volta.

## Obiettivo

Imparare quattro lingue (inglese, spagnolo, tedesco, francese) "a 360 gradi":
non solo vocabolario, ma anche capire all'ascolto, parlare con una pronuncia
accettabile e costruire frasi corrette.

Punto di partenza dell'utente: **inglese B1** (capisce, non parla fluentemente),
**spagnolo, tedesco e francese da zero**.

## Vincoli tecnici

- PWA statica su GitHub Pages: **nessun backend, nessun account, costo zero**.
- HTML/CSS/JS puri, nessuna libreria, nessuna compilazione.
- Deve funzionare offline dopo il primo caricamento.
- Mobile-first: si usa in piedi sull'autobus, con una mano.
- Tutti i dati restano su `localStorage`: nulla esce dal dispositivo.

Conseguenza importante: **niente intelligenza artificiale a runtime**. Tutti i
contenuti sono scritti nei file `data-*.js`; l'audio nasce dalla sintesi vocale
del browser e la valutazione della pronuncia dal riconoscimento vocale del browser.

## Struttura dei dati

Ogni lingua si registra con `DB.reg({...})` e contiene:

```js
{
  cod: 'de', nome: 'Tedesco', bandiera: '🇩🇪',
  tag: 'de-DE',        // sigla per sintesi e riconoscimento vocale
  partenza: 'A1',      // livello da cui pescare le parole nuove
  unita: [ { id, livello, emo, titolo, parole: [...] } ],
  frasi: [ { id, livello, t, it } ],
  gram:  [ { id, livello, tipo, ... } ]
}
```

- **parola**: `{ t, it, ipa, ex, exIt }`. Per tedesco/francese/spagnolo `t`
  include l'articolo (`der Tisch`, `la maison`) perché il genere va imparato
  insieme alla parola. Il campo `ipa` per l'inglese è fonetica vera; per le altre
  tre è la **lettura all'italiana**, molto più utile a chi parte da zero.
- **esercizio di grammatica**, tre tipi:
  - `scelta`: `domanda` con `___`, `opzioni[]`, `giusta` (indice), `spiega`
  - `ordina`: `it` (traduzione), `giusta` (frase senza punteggiatura), `spiega`
  - `scrivi`: `domanda`, `giusta[]` (più forme accettate), `spiega`

L'id di una carta di vocabolario è `unitaId.indice` (es. `en-u5.3`): generato al
volo da `Srs.tutteLeParole()`. **Conseguenza da ricordare: non riordinare né
togliere parole in mezzo a un'unità**, perché gli id slitterebbero e i progressi
si sposterebbero sulle parole sbagliate. Aggiungere in fondo è sempre sicuro.

## Motore della ripetizione dilazionata (`js/srs.js`)

SM-2 semplificato, quattro voti (0 = Di nuovo, 1 = Difficile, 2 = Bene, 3 = Facile).

- La *facilità* parte da 2.5 e si muove fra 1.3 e 2.7.
- Voto 0: la carta torna in coda **nella stessa sessione** (quattro posizioni più
  avanti, non subito: rivederla immediatamente non insegna niente).
- Ripetizioni successive: 1 → 3 → poi `intervallo × facilità`, con moltiplicatore
  0.7 per *Difficile* e 1.3 per *Facile*. Tetto a 365 giorni.
- Una parola è considerata "saputa" quando l'intervallo supera **21 giorni**:
  è la soglia oltre la quale è entrata nella memoria a lungo termine.

La sessione giornaliera mette **prima i ripassi scaduti** (sono il vero valore del
metodo) e riempie con parole nuove, ma **mai più di metà sessione di roba nuova**:
venti parole mai viste tutte insieme è il modo migliore per dimenticarle tutte.

Il verso della domanda in modalità "misto": le prime volte lingua → italiano
(riconoscimento, facile), poi italiano → lingua (produzione, difficile).

## Voce (`js/speech.js`)

- **Sintesi**: `SpeechSynthesis`. Si preferisce una voce `localService` (funziona
  offline) con la sigla esatta, poi una qualsiasi della stessa lingua.
  Se non ce n'è nessuna l'app **avvisa esplicitamente**, perché altrimenti il
  browser leggerebbe l'inglese con la voce italiana insegnando la pronuncia
  sbagliata: un danno peggiore del silenzio.
- **Riconoscimento**: `SpeechRecognition` (Chrome, Edge, Safari recente). Si
  chiedono 5 alternative e si tiene quella che assomiglia di più al testo atteso:
  se una delle ipotesi è giusta, hai pronunciato bene.
- Il punteggio è `100 − distanza di Levenshtein normalizzata`, calcolata dopo aver
  tolto accenti, punteggiatura e maiuscole. Soglie: ≥85 ottimo, ≥60 quasi.

## Memoria (`js/store.js`)

Chiave unica `poliglotta.stato.v1`. Struttura:

```
{ versione, linguaAttiva, impostazioni:{obiettivo, velocitaVoce, mostraIPA,
  audioAuto, verso}, lingue: { en: {carte, gram, frasi, storico, xp, streak,
  ultimoGiorno, partenza}, es: {...}, de: {...}, fr: {...} } }
```

`Store.carica()` è tollerante: se in futuro si aggiunge una lingua o
un'impostazione, la crea al volo invece di azzerare i progressi.

La serie di giorni consecutivi si azzera da sola se l'ultimo giorno di attività
è più vecchio di ieri (`Store.streakVera()`), così non resta gonfiata.

## Rilasciare un aggiornamento

1. Modifica i file.
2. Alza `DB.BUILD` in `js/data.js`.
3. Alza `VERSIONE` in `sw.js` — **indispensabile**: senza, i telefoni continuano
   a servire i file vecchi dalla cache del service worker.
4. `git add -A && git commit && git push`. Pages si aggiorna in circa un minuto.
5. Sul telefono, se non vedi la novità: Impostazioni → *Cerca aggiornamenti*.

## Cose lasciate fuori (di proposito)

- **Coniugatore completo dei verbi**: servirebbe una tabella enorme per lingua.
  Per ora i verbi irregolari stanno negli esercizi `scrivi`.
- **Testi lunghi da leggere**: l'app punta su frasi singole, che si ripetono e si
  memorizzano; un articolo intero è materiale da altro strumento.
- **Sincronizzazione fra dispositivi**: richiederebbe un server. Al suo posto c'è
  *Salva una copia dei progressi* nelle impostazioni (file JSON).
- **Contenuti generati al volo**: incompatibile con il vincolo "zero costi".

## Idee per le prossime versioni

- Più unità per livello (la struttura regge senza modifiche: basta allungare le
  liste in fondo ai file `data-*.js`).
- Un livello C1 per l'inglese.
- Esercizio "racconta l'immagine" usando il microfono a tema libero.
- Statistiche più dettagliate: curva di ritenzione, parole più ostiche.
