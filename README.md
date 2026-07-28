# Poliglotta — Inglese, Spagnolo, Tedesco, Francese

App per imparare quattro lingue a 360 gradi: **parole** con ripetizione dilazionata,
**ascolto** senza testo, **pronuncia** giudicata dal microfono e **grammatica** spiegata.

Funziona sul telefono come un'app vera (si installa dalla schermata iniziale),
va anche **senza internet**, non chiede account e non manda niente da nessuna parte:
i progressi restano dentro il tuo dispositivo.

**➡️ https://elrubio7.github.io/poliglotta/**

---

## Cosa c'è dentro

| | Inglese | Spagnolo | Tedesco | Francese |
|---|---|---|---|---|
| Parole (10 unità a testa) | 160 | 160 | 160 | 160 |
| Frasi per ascolto e pronuncia | 40 | 40 | 40 | 40 |
| Esercizi di grammatica | 24 | 24 | 24 | 24 |

Tutto diviso per livello **A1 → B2**. L'inglese parte da **B1** (le unità più
semplici restano disponibili se vuoi ripassare); le altre tre partono da **A1**.

## Le quattro attività

**🗂️ Parole — ripetizione dilazionata.** Il motore è un SM-2 semplificato: ogni
parola torna poco prima che tu la dimentichi. Se rispondi *Bene* gli intervalli
crescono 1 → 3 → 8 → 20 → 50 giorni; se sbagli, riparte. Le prime volte la parola
te la mostro nella lingua (riconoscere è facile), poi in italiano (produrre è
difficile: è lì che si impara davvero).

**🎧 Ascolto.** Due modi: *scegli la traduzione* di quello che hai sentito, oppure
*dettato* — scrivi la frase parola per parola e ti dico quali non sono arrivate.
Nessun testo davanti: è l'esercizio che separa "so l'inglese" da "capisco l'inglese".

**🎙️ Pronuncia.** Leggi ad alta voce, il telefono trascrive quello che ha capito e
ti dà un punteggio da 0 a 100, con le parole non riconosciute sottolineate in rosso.
Serve Chrome, Edge o Safari recente; l'audio non lascia il dispositivo.

**📐 Grammatica.** Tre tipi di esercizio: completa la frase, metti le parole in
ordine, scrivi la forma giusta. Ogni risposta sbagliata ti spiega il perché.

## Come si usa

1. Apri il link, tocca *Ripasso del giorno* e vai.
2. Per installarla sul telefono: menù del browser → **Aggiungi a schermata Home**.
3. La bandiera in alto a destra cambia lingua. I progressi delle quattro lingue
   sono separati e non si intralciano.

### Se la voce ha l'accento italiano

Vuol dire che nel dispositivo manca la voce di quella lingua e il browser ripiega
sulla tua. L'app se ne accorge da sola e ti mostra come installarla
(su Windows: *Impostazioni › Data/ora e lingua › Lingua e area geografica ›
Aggiungi una lingua*, spuntando "Sintesi vocale").

## Provarla sul PC

Doppio clic su **AVVIA-APP.bat**: parte un mini server locale e si apre il browser
su `http://localhost:8766`. Per chiudere, chiudi la finestra nera.

## Aggiungere altre parole

Apri il file della lingua (`js/data-en.js`, `js/data-es.js`, …) e allunga una lista.
Il formato di una parola è:

```js
{ t: 'reliable', it: 'affidabile', ipa: 'rɪˈlaɪəbl',
  ex: 'She is the most reliable person here.',
  exIt: 'È la persona più affidabile qui.' }
```

Non serve toccare nient'altro: l'app conta le parole, calcola le percentuali e
crea le schede da sola.

Per pubblicare la modifica: alza `DB.BUILD` in `js/data.js` **e** `VERSIONE` in
`sw.js`, poi `git push`. GitHub Pages si aggiorna da solo in un minuto.

## Com'è fatta

HTML, CSS e JavaScript puri: nessuna libreria, nessun passaggio di compilazione,
nessun costo. Il service worker (`sw.js`) tiene tutto in cache perché funzioni
offline. La voce usa `SpeechSynthesis` (leggere) e `SpeechRecognition` (ascoltare),
già dentro il browser.

```
index.html          guscio e barra di navigazione
css/styles.css      tutto lo stile
js/util.js          attrezzi (date, confronto testi, distanza di Levenshtein)
js/data.js          registro dei contenuti
js/data-*.js        i contenuti di ogni lingua
js/store.js         memoria locale e progressi
js/srs.js           motore della ripetizione dilazionata
js/speech.js        sintesi vocale e riconoscimento
js/ui.js            tutte le schermate
js/app.js           avvio, navigazione, aggiornamenti
```
