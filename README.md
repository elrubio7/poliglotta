# Poliglotta — Inglese, Spagnolo, Tedesco, Francese

Un percorso guidato per imparare quattro lingue a 360 gradi. Non ti chiede
"cosa vuoi fare oggi?": te lo dice lei, e ti accompagna un giorno alla volta.

Funziona sul telefono come un'app vera (si installa dalla schermata iniziale),
va anche **senza internet**, non chiede account e non manda niente da nessuna
parte: i progressi restano dentro il tuo dispositivo.

**➡️ https://elrubio7.github.io/poliglotta/**

---

## Come funziona

Alla prima apertura scegli **la lingua**, **il livello** (dichiarato o con un
test di piazzamento da 12 domande) e **quanto tempo hai al giorno**. Da lì in
poi la schermata di casa mostra il **piano di oggi**: una scaletta di esercizi
che si spunta man mano, con un solo bottone da premere per continuare.

Un piano da 20 minuti è: 20 parole, 6 ascolti, 5 letture ad alta voce,
5 esercizi di grammatica, 1 frase di parlato reale. Quando è pieno, la giornata
è fatta — tutto quello che aggiungi in più è guadagnato.

## Cosa c'è dentro

| | Inglese | Spagnolo | Tedesco | Francese |
|---|---|---|---|---|
| Parole (25 unità a testa) | 400 | 400 | 400 | 400 |
| Frasi per ascolto e pronuncia | 90 | 90 | 90 | 90 |
| Esercizi di grammatica | 48 | 48 | 48 | 48 |
| Frasi di parlato reale | 12 | 12 | 12 | 12 |

Tutto diviso per livello **A1 → B2**, dai saluti alle email formali, passando
per verbi frasali, falsi amici, modi di dire, economia, ambiente e collocazioni.

## Le cinque cose che si allenano

**🗂️ Parole — ripetizione dilazionata.** Motore SM-2: ogni parola torna poco
prima che tu la dimentichi (1 → 3 → 8 → 20 → 50 giorni). E non te la chiede
sempre allo stesso modo: prima la riconosci, poi la produci dall'italiano, poi
la **ricostruisci dentro la frase** (`She is the most _____ person here`). È il
passaggio che insegna anche *come* si usa, non solo cosa significa.

**🎧 Ascolto.** Scegli la traduzione di quello che hai sentito, oppure dettato
parola per parola. Nessun testo davanti.

**🎙️ Pronuncia.** Leggi ad alta voce, il microfono trascrive e ti dà un
punteggio da 0 a 100 con le parole non riconosciute sottolineate.

**📐 Grammatica.** Completa la frase, ordina le parole, scrivi la forma giusta.
Ogni errore ti spiega il perché.

**🗣️ Parlato vero.** Quello che i corsi non ti dicono: *"What are you going to
do?"* in bocca a un inglese suona **"Whatcha gonna do?"**. *"Je ne sais pas"*
diventa **"Chais pas"**. *"Haben wir"* diventa **"Hamma"**. È il muro fra capire
in aula e capire al bar, e qui si allena esplicitamente.

**Tutto entra nella stessa ripetizione dilazionata.** Non solo il vocabolario:
la frase che sbagli al dettato, l'esercizio di grammatica che non ti riesce e
la riduzione che non riconosci tornano finché non li sai. Quello che sai smette
di tornare.

## Più lingue insieme

I progressi delle quattro lingue sono separati. Puoi tenerne più di una nel
piano quotidiano (l'interruttore nella schermata Lingue), ma se sei principiante
su più lingue nuove l'app ti avvisa: spagnolo e francese si somigliano abbastanza
da confondersi. Il consiglio è una lingua di mantenimento tutti i giorni più una
sola lingua nuova alla volta.

## Dove finiscono i progressi

Si salvano **da soli a ogni risposta**, dentro il browser del dispositivo che
stai usando. Nessun account, nessun server, niente che esca da lì. Il rovescio
della medaglia è che sono legati a quel browser: Chrome e Safari sullo stesso
telefono hanno progressi separati, e il telefono nuovo parte da zero.

Si perdono solo se **cancelli i dati di navigazione**, disinstalli l'app o cambi
dispositivo. Per quei casi, in *Impostazioni › I tuoi progressi*:

- **Salva una copia** scarica un file `poliglotta-AAAA-MM-GG.json` (pochi KB) con
  tutto: scadenze dei ripassi, livelli, punti, serie di giorni, impostazioni.
- **Ricarica una copia** rimette tutto al suo posto su un altro dispositivo. Ti
  mostra prima cosa contiene il file e chiede conferma, perché sostituisce i
  progressi presenti.

All'avvio l'app chiede anche al browser di **non cancellare i dati** per fare
spazio (`navigator.storage.persist`), e quando i punti cominciano ad accumularsi
ti ricorda da sola di fare una copia.

## Se la voce ha l'accento italiano

Vuol dire che nel dispositivo manca la voce di quella lingua e il browser ripiega
sulla tua. L'app se ne accorge da sola e ti mostra come installarla
(su Windows: *Impostazioni › Data/ora e lingua › Lingua e area geografica ›
Aggiungi una lingua*, spuntando "Sintesi vocale").

## Provarla sul PC

Doppio clic su **AVVIA-APP.bat**: parte un mini server locale e si apre il browser
su `http://localhost:8766`. Per chiudere, chiudi la finestra nera.
In locale il service worker resta spento apposta, così le modifiche si vedono
subito senza svuotare la cache.

## Aggiungere altre parole

Apri il file di espansione della lingua (`js/data-en2.js`, `js/data-es2.js`, …)
e aggiungi un'unità in fondo alla lista, oppure allunga un'unità esistente
**aggiungendo in coda**. Formato di una parola:

```js
{ t: 'reliable', it: 'affidabile', ipa: 'rɪˈlaɪəbl',
  ex: 'She is the most reliable person here.',
  exIt: 'È la persona più affidabile qui.' }
```

La frase d'esempio non è decorazione: è da lì che l'app costruisce il cloze.

Per pubblicare la modifica: alza `DB.BUILD` in `js/data.js` **e** `VERSIONE` in
`sw.js`, poi `git push`. GitHub Pages si aggiorna da solo in un minuto.

## Com'è fatta

HTML, CSS e JavaScript puri: nessuna libreria, nessun passaggio di compilazione,
nessun costo. Il service worker tiene tutto in cache perché funzioni offline.
La voce usa `SpeechSynthesis` (leggere) e `SpeechRecognition` (ascoltare), già
dentro il browser.

```
index.html          guscio e barra di navigazione
css/styles.css      tutto lo stile
js/util.js          attrezzi (date, confronto testi, distanza di Levenshtein)
js/data.js          registro dei contenuti, livelli, ritmi giornalieri
js/data-*.js        contenuti base di ogni lingua
js/data-*2.js       espansione di ogni lingua + parlato reale
js/store.js         memoria locale e progressi
js/srs.js           ripetizione dilazionata (vale per tutto, non solo le parole)
js/cloze.js         costruzione delle frasi bucate
js/piano.js         il piano del giorno
js/speech.js        sintesi vocale e riconoscimento
js/ui.js            tutte le schermate
js/app.js           avvio, navigazione, aggiornamenti
```
