'use strict';
/* ============================================================
   INGLESE — contenuti
   ============================================================ */

DB.reg({
  cod: 'en',
  nome: 'Inglese',
  bandiera: '🇬🇧',
  tag: 'en-GB',
  tagAlt: 'en-US',
  partenza: 'B1',      // livello da cui pescare le parole nuove
  nota: 'Parti da B1: le unità A1 e A2 restano disponibili se vuoi ripassare le basi.',

  unita: [

    /* ---------------- A1 ---------------- */
    {
      id: 'en-u1', livello: 'A1', emo: '👪', titolo: 'Persone e famiglia',
      parole: [
        { t: 'family', it: 'famiglia', ipa: 'ˈfæməli', ex: 'My family lives in Milan.', exIt: 'La mia famiglia vive a Milano.' },
        { t: 'brother', it: 'fratello', ipa: 'ˈbrʌðə', ex: 'My brother is older than me.', exIt: 'Mio fratello è più grande di me.' },
        { t: 'sister', it: 'sorella', ipa: 'ˈsɪstə', ex: 'I have two sisters.', exIt: 'Ho due sorelle.' },
        { t: 'wife', it: 'moglie', ipa: 'waɪf', ex: 'His wife is a doctor.', exIt: 'Sua moglie è medico.' },
        { t: 'husband', it: 'marito', ipa: 'ˈhʌzbənd', ex: 'Her husband works at night.', exIt: 'Suo marito lavora di notte.' },
        { t: 'child', it: 'bambino, figlio', ipa: 'tʃaɪld', ex: 'Every child needs to sleep.', exIt: 'Ogni bambino ha bisogno di dormire.' },
        { t: 'friend', it: 'amico', ipa: 'frend', ex: 'He is my best friend.', exIt: 'È il mio migliore amico.' },
        { t: 'neighbour', it: 'vicino di casa', ipa: 'ˈneɪbə', ex: 'Our neighbour is very kind.', exIt: 'Il nostro vicino è molto gentile.' },
        { t: 'name', it: 'nome', ipa: 'neɪm', ex: 'What is your name?', exIt: 'Come ti chiami?' },
        { t: 'age', it: 'età', ipa: 'eɪdʒ', ex: 'We are the same age.', exIt: 'Abbiamo la stessa età.' },
        { t: 'young', it: 'giovane', ipa: 'jʌŋ', ex: 'She is too young to drive.', exIt: 'È troppo giovane per guidare.' },
        { t: 'old', it: 'vecchio, anziano', ipa: 'əʊld', ex: 'My grandfather is very old.', exIt: 'Mio nonno è molto anziano.' },
        { t: 'tall', it: 'alto (di statura)', ipa: 'tɔːl', ex: 'He is taller than his father.', exIt: 'È più alto di suo padre.' },
        { t: 'married', it: 'sposato', ipa: 'ˈmærid', ex: 'They have been married for ten years.', exIt: 'Sono sposati da dieci anni.' },
        { t: 'together', it: 'insieme', ipa: 'təˈɡeðə', ex: 'We work together.', exIt: 'Lavoriamo insieme.' },
        { t: 'alone', it: 'da solo', ipa: 'əˈləʊn', ex: 'I live alone.', exIt: 'Vivo da solo.' },
      ]
    },
    {
      id: 'en-u2', livello: 'A1', emo: '🏠', titolo: 'Casa e giornata',
      parole: [
        { t: 'house', it: 'casa (edificio)', ipa: 'haʊs', ex: 'Their house has a garden.', exIt: 'La loro casa ha un giardino.' },
        { t: 'room', it: 'stanza', ipa: 'ruːm', ex: 'The room is too small.', exIt: 'La stanza è troppo piccola.' },
        { t: 'kitchen', it: 'cucina', ipa: 'ˈkɪtʃɪn', ex: 'She is cooking in the kitchen.', exIt: 'Sta cucinando in cucina.' },
        { t: 'bed', it: 'letto', ipa: 'bed', ex: 'I go to bed at eleven.', exIt: 'Vado a letto alle undici.' },
        { t: 'door', it: 'porta', ipa: 'dɔː', ex: 'Please close the door.', exIt: 'Per favore chiudi la porta.' },
        { t: 'window', it: 'finestra', ipa: 'ˈwɪndəʊ', ex: 'Open the window, it is hot.', exIt: 'Apri la finestra, fa caldo.' },
        { t: 'to wake up', it: 'svegliarsi', ipa: 'weɪk ʌp', ex: 'I wake up at six every day.', exIt: 'Mi sveglio alle sei ogni giorno.' },
        { t: 'breakfast', it: 'colazione', ipa: 'ˈbrekfəst', ex: 'I never skip breakfast.', exIt: 'Non salto mai la colazione.' },
        { t: 'to eat', it: 'mangiare', ipa: 'iːt', ex: 'We eat at eight.', exIt: 'Mangiamo alle otto.' },
        { t: 'to drink', it: 'bere', ipa: 'drɪŋk', ex: 'He drinks a lot of water.', exIt: 'Beve molta acqua.' },
        { t: 'to sleep', it: 'dormire', ipa: 'sliːp', ex: 'I sleep seven hours.', exIt: 'Dormo sette ore.' },
        { t: 'to clean', it: 'pulire', ipa: 'kliːn', ex: 'I clean the kitchen on Sunday.', exIt: 'Pulisco la cucina la domenica.' },
        { t: 'clothes', it: 'vestiti', ipa: 'kləʊðz', ex: 'My clothes are in the washing machine.', exIt: 'I miei vestiti sono in lavatrice.' },
        { t: 'early', it: 'presto', ipa: 'ˈɜːli', ex: 'I always arrive early.', exIt: 'Arrivo sempre presto.' },
        { t: 'late', it: 'tardi, in ritardo', ipa: 'leɪt', ex: 'Sorry, I am late.', exIt: 'Scusa, sono in ritardo.' },
        { t: 'every day', it: 'ogni giorno', ipa: 'ˈevri deɪ', ex: 'I study English every day.', exIt: 'Studio inglese ogni giorno.' },
      ]
    },

    /* ---------------- A2 ---------------- */
    {
      id: 'en-u3', livello: 'A2', emo: '💼', titolo: 'Lavoro e ufficio',
      parole: [
        { t: 'job', it: 'lavoro (impiego)', ipa: 'dʒɒb', ex: 'She found a new job.', exIt: 'Ha trovato un nuovo lavoro.' },
        { t: 'work', it: 'lavoro (attività), lavorare', ipa: 'wɜːk', ex: 'I work from home on Fridays.', exIt: 'Il venerdì lavoro da casa.' },
        { t: 'meeting', it: 'riunione', ipa: 'ˈmiːtɪŋ', ex: 'The meeting starts at nine.', exIt: 'La riunione inizia alle nove.' },
        { t: 'colleague', it: 'collega', ipa: 'ˈkɒliːɡ', ex: 'My colleague is on holiday.', exIt: 'Il mio collega è in ferie.' },
        { t: 'boss', it: 'capo', ipa: 'bɒs', ex: 'My boss wants the report today.', exIt: 'Il mio capo vuole il rapporto oggi.' },
        { t: 'salary', it: 'stipendio', ipa: 'ˈsæləri', ex: 'The salary is not great.', exIt: 'Lo stipendio non è granché.' },
        { t: 'deadline', it: 'scadenza', ipa: 'ˈdedlaɪn', ex: 'We missed the deadline.', exIt: 'Abbiamo sforato la scadenza.' },
        { t: 'to hire', it: 'assumere', ipa: 'ˈhaɪə', ex: 'They hired three people.', exIt: 'Hanno assunto tre persone.' },
        { t: 'to apply', it: 'candidarsi', ipa: 'əˈplaɪ', ex: 'I applied for that job.', exIt: 'Mi sono candidato per quel lavoro.' },
        { t: 'interview', it: 'colloquio', ipa: 'ˈɪntəvjuː', ex: 'I have an interview tomorrow.', exIt: 'Domani ho un colloquio.' },
        { t: 'skill', it: 'competenza, abilità', ipa: 'skɪl', ex: 'Listening is an underrated skill.', exIt: 'Ascoltare è una competenza sottovalutata.' },
        { t: 'team', it: 'squadra, gruppo', ipa: 'tiːm', ex: 'Our team is small but fast.', exIt: 'Il nostro gruppo è piccolo ma veloce.' },
        { t: 'customer', it: 'cliente', ipa: 'ˈkʌstəmə', ex: 'The customer is waiting.', exIt: 'Il cliente sta aspettando.' },
        { t: 'to earn', it: 'guadagnare', ipa: 'ɜːn', ex: 'He earns more than me.', exIt: 'Guadagna più di me.' },
        { t: 'overtime', it: 'straordinari', ipa: 'ˈəʊvətaɪm', ex: 'I did a lot of overtime last month.', exIt: 'Ho fatto molti straordinari il mese scorso.' },
        { t: 'to quit', it: 'licenziarsi, smettere', ipa: 'kwɪt', ex: 'She quit after two years.', exIt: 'Si è licenziata dopo due anni.' },
      ]
    },
    {
      id: 'en-u4', livello: 'A2', emo: '✈️', titolo: 'Viaggi e trasporti',
      parole: [
        { t: 'flight', it: 'volo', ipa: 'flaɪt', ex: 'Our flight was delayed.', exIt: 'Il nostro volo era in ritardo.' },
        { t: 'luggage', it: 'bagagli', ipa: 'ˈlʌɡɪdʒ', ex: 'My luggage did not arrive.', exIt: 'I miei bagagli non sono arrivati.' },
        { t: 'ticket', it: 'biglietto', ipa: 'ˈtɪkɪt', ex: 'A return ticket, please.', exIt: 'Un biglietto di andata e ritorno, per favore.' },
        { t: 'platform', it: 'binario', ipa: 'ˈplætfɔːm', ex: 'The train leaves from platform four.', exIt: 'Il treno parte dal binario quattro.' },
        { t: 'to board', it: 'imbarcarsi', ipa: 'bɔːd', ex: 'We board in ten minutes.', exIt: 'Ci imbarchiamo fra dieci minuti.' },
        { t: 'delay', it: 'ritardo', ipa: 'dɪˈleɪ', ex: 'There is a two-hour delay.', exIt: 'C\'è un ritardo di due ore.' },
        { t: 'to book', it: 'prenotare', ipa: 'bʊk', ex: 'I booked a room for two nights.', exIt: 'Ho prenotato una camera per due notti.' },
        { t: 'abroad', it: 'all\'estero', ipa: 'əˈbrɔːd', ex: 'He has been living abroad for years.', exIt: 'Vive all\'estero da anni.' },
        { t: 'journey', it: 'viaggio (tragitto)', ipa: 'ˈdʒɜːni', ex: 'The journey takes four hours.', exIt: 'Il tragitto dura quattro ore.' },
        { t: 'to miss', it: 'perdere (un mezzo)', ipa: 'mɪs', ex: 'I missed the last train.', exIt: 'Ho perso l\'ultimo treno.' },
        { t: 'crowded', it: 'affollato', ipa: 'ˈkraʊdɪd', ex: 'The bus was crowded.', exIt: 'L\'autobus era affollato.' },
        { t: 'to get lost', it: 'perdersi', ipa: 'ɡet lɒst', ex: 'We got lost in the old town.', exIt: 'Ci siamo persi nel centro storico.' },
        { t: 'nearby', it: 'lì vicino', ipa: 'ˌnɪəˈbaɪ', ex: 'Is there a pharmacy nearby?', exIt: 'C\'è una farmacia qui vicino?' },
        { t: 'trip', it: 'gita, viaggio breve', ipa: 'trɪp', ex: 'It was a short business trip.', exIt: 'È stato un breve viaggio di lavoro.' },
        { t: 'to rent', it: 'noleggiare, affittare', ipa: 'rent', ex: 'We rented a car for the weekend.', exIt: 'Abbiamo noleggiato un\'auto per il fine settimana.' },
        { t: 'on time', it: 'in orario', ipa: 'ɒn taɪm', ex: 'The train arrived on time.', exIt: 'Il treno è arrivato in orario.' },
      ]
    },

    /* ---------------- B1 ---------------- */
    {
      id: 'en-u5', livello: 'B1', emo: '🫀', titolo: 'Carattere e sentimenti',
      parole: [
        { t: 'reliable', it: 'affidabile', ipa: 'rɪˈlaɪəbl', ex: 'She is the most reliable person here.', exIt: 'È la persona più affidabile qui.' },
        { t: 'stubborn', it: 'testardo', ipa: 'ˈstʌbən', ex: 'He is too stubborn to admit it.', exIt: 'È troppo testardo per ammetterlo.' },
        { t: 'shy', it: 'timido', ipa: 'ʃaɪ', ex: 'I was very shy as a child.', exIt: 'Da bambino ero molto timido.' },
        { t: 'confident', it: 'sicuro di sé', ipa: 'ˈkɒnfɪdənt', ex: 'He sounded confident in the interview.', exIt: 'Sembrava sicuro di sé al colloquio.' },
        { t: 'annoyed', it: 'infastidito', ipa: 'əˈnɔɪd', ex: 'I was annoyed by the noise.', exIt: 'Ero infastidito dal rumore.' },
        { t: 'upset', it: 'turbato, dispiaciuto', ipa: 'ʌpˈset', ex: 'She was upset about the news.', exIt: 'Era dispiaciuta per la notizia.' },
        { t: 'to look forward to', it: 'non vedere l\'ora di', ipa: 'lʊk ˈfɔːwəd tuː', ex: 'I am looking forward to seeing you.', exIt: 'Non vedo l\'ora di vederti.' },
        { t: 'to be fed up with', it: 'essere stufo di', ipa: 'fed ʌp wɪð', ex: 'I am fed up with waiting.', exIt: 'Sono stufo di aspettare.' },
        { t: 'to mind', it: 'dare fastidio, importare', ipa: 'maɪnd', ex: 'Do you mind if I open the window?', exIt: 'Ti dà fastidio se apro la finestra?' },
        { t: 'to care about', it: 'tenere a', ipa: 'keə əˈbaʊt', ex: 'He really cares about his team.', exIt: 'Tiene davvero alla sua squadra.' },
        { t: 'proud', it: 'orgoglioso', ipa: 'praʊd', ex: 'I am proud of you.', exIt: 'Sono orgoglioso di te.' },
        { t: 'aware', it: 'consapevole', ipa: 'əˈweə', ex: 'I was not aware of the problem.', exIt: 'Non ero consapevole del problema.' },
        { t: 'willing', it: 'disposto', ipa: 'ˈwɪlɪŋ', ex: 'She is willing to help us.', exIt: 'È disposta ad aiutarci.' },
        { t: 'to complain', it: 'lamentarsi', ipa: 'kəmˈpleɪn', ex: 'He complains about everything.', exIt: 'Si lamenta di tutto.' },
        { t: 'to trust', it: 'fidarsi di', ipa: 'trʌst', ex: 'I trust him completely.', exIt: 'Mi fido di lui completamente.' },
        { t: 'to be used to', it: 'essere abituato a', ipa: 'juːst tuː', ex: 'I am used to working late.', exIt: 'Sono abituato a lavorare fino a tardi.' },
      ]
    },
    {
      id: 'en-u6', livello: 'B1', emo: '🔗', titolo: 'Verbi frasali indispensabili',
      parole: [
        { t: 'to give up', it: 'arrendersi, smettere', ipa: 'ɡɪv ʌp', ex: 'Do not give up now.', exIt: 'Non arrenderti adesso.' },
        { t: 'to find out', it: 'scoprire', ipa: 'faɪnd aʊt', ex: 'I found out the truth yesterday.', exIt: 'Ho scoperto la verità ieri.' },
        { t: 'to work out', it: 'funzionare, risolversi; allenarsi', ipa: 'wɜːk aʊt', ex: 'It worked out better than expected.', exIt: 'È andata meglio del previsto.' },
        { t: 'to put off', it: 'rimandare', ipa: 'pʊt ɒf', ex: 'They put off the meeting again.', exIt: 'Hanno rimandato di nuovo la riunione.' },
        { t: 'to look after', it: 'prendersi cura di', ipa: 'lʊk ˈɑːftə', ex: 'She looks after her parents.', exIt: 'Si prende cura dei suoi genitori.' },
        { t: 'to run out of', it: 'restare senza', ipa: 'rʌn aʊt əv', ex: 'We ran out of time.', exIt: 'Siamo rimasti senza tempo.' },
        { t: 'to come up with', it: 'tirare fuori (un\'idea)', ipa: 'kʌm ʌp wɪð', ex: 'He came up with a good idea.', exIt: 'Ha tirato fuori una buona idea.' },
        { t: 'to get on with', it: 'andare d\'accordo con', ipa: 'ɡet ɒn wɪð', ex: 'I get on well with my boss.', exIt: 'Vado d\'accordo con il mio capo.' },
        { t: 'to turn down', it: 'rifiutare; abbassare', ipa: 'tɜːn daʊn', ex: 'They turned down my offer.', exIt: 'Hanno rifiutato la mia offerta.' },
        { t: 'to bring up', it: 'sollevare (un tema); crescere', ipa: 'brɪŋ ʌp', ex: 'Do not bring that up again.', exIt: 'Non tirare fuori di nuovo quella storia.' },
        { t: 'to point out', it: 'far notare', ipa: 'pɔɪnt aʊt', ex: 'She pointed out my mistake.', exIt: 'Mi ha fatto notare l\'errore.' },
        { t: 'to carry on', it: 'proseguire', ipa: 'ˈkæri ɒn', ex: 'Carry on, I am listening.', exIt: 'Vai avanti, ti ascolto.' },
        { t: 'to deal with', it: 'occuparsi di, affrontare', ipa: 'diːl wɪð', ex: 'I will deal with it tomorrow.', exIt: 'Me ne occupo domani.' },
        { t: 'to set up', it: 'impostare, avviare', ipa: 'set ʌp', ex: 'They set up the company in 2019.', exIt: 'Hanno avviato l\'azienda nel 2019.' },
        { t: 'to go through', it: 'attraversare, passare (un momento)', ipa: 'ɡəʊ θruː', ex: 'He is going through a hard time.', exIt: 'Sta passando un brutto periodo.' },
        { t: 'to make up for', it: 'compensare, rimediare', ipa: 'meɪk ʌp fɔː', ex: 'Nothing can make up for that.', exIt: 'Niente può rimediare a quello.' },
      ]
    },
    {
      id: 'en-u7', livello: 'B1', emo: '💷', titolo: 'Soldi e acquisti',
      parole: [
        { t: 'to afford', it: 'permettersi', ipa: 'əˈfɔːd', ex: 'I cannot afford a new car.', exIt: 'Non posso permettermi un\'auto nuova.' },
        { t: 'to save', it: 'risparmiare', ipa: 'seɪv', ex: 'We are saving for a house.', exIt: 'Stiamo risparmiando per una casa.' },
        { t: 'to spend', it: 'spendere', ipa: 'spend', ex: 'I spent too much last month.', exIt: 'Ho speso troppo il mese scorso.' },
        { t: 'to borrow', it: 'prendere in prestito', ipa: 'ˈbɒrəʊ', ex: 'Can I borrow your charger?', exIt: 'Posso prendere in prestito il tuo caricabatterie?' },
        { t: 'to lend', it: 'prestare', ipa: 'lend', ex: 'He lent me fifty euros.', exIt: 'Mi ha prestato cinquanta euro.' },
        { t: 'to owe', it: 'dovere (denaro)', ipa: 'əʊ', ex: 'I owe you a coffee.', exIt: 'Ti devo un caffè.' },
        { t: 'bill', it: 'conto, bolletta', ipa: 'bɪl', ex: 'The electricity bill went up.', exIt: 'La bolletta della luce è aumentata.' },
        { t: 'receipt', it: 'scontrino', ipa: 'rɪˈsiːt', ex: 'Keep the receipt.', exIt: 'Conserva lo scontrino.' },
        { t: 'refund', it: 'rimborso', ipa: 'ˈriːfʌnd', ex: 'I asked for a refund.', exIt: 'Ho chiesto un rimborso.' },
        { t: 'discount', it: 'sconto', ipa: 'ˈdɪskaʊnt', ex: 'They gave us a ten percent discount.', exIt: 'Ci hanno fatto uno sconto del dieci per cento.' },
        { t: 'expensive', it: 'costoso', ipa: 'ɪkˈspensɪv', ex: 'That restaurant is too expensive.', exIt: 'Quel ristorante è troppo caro.' },
        { t: 'cheap', it: 'economico', ipa: 'tʃiːp', ex: 'It was surprisingly cheap.', exIt: 'Era sorprendentemente economico.' },
        { t: 'worth', it: 'che vale', ipa: 'wɜːθ', ex: 'It is worth the money.', exIt: 'Vale i soldi che costa.' },
        { t: 'to charge', it: 'far pagare, addebitare', ipa: 'tʃɑːdʒ', ex: 'They charged me twice.', exIt: 'Mi hanno addebitato due volte.' },
        { t: 'instalment', it: 'rata', ipa: 'ɪnˈstɔːlmənt', ex: 'We pay in twelve instalments.', exIt: 'Paghiamo in dodici rate.' },
        { t: 'to be broke', it: 'essere al verde', ipa: 'brəʊk', ex: 'I am broke until Friday.', exIt: 'Sono al verde fino a venerdì.' },
      ]
    },

    /* ---------------- B2 ---------------- */
    {
      id: 'en-u8', livello: 'B2', emo: '💬', titolo: 'Opinioni e discussione',
      parole: [
        { t: 'to argue', it: 'sostenere; litigare', ipa: 'ˈɑːɡjuː', ex: 'He argued that the data was wrong.', exIt: 'Ha sostenuto che i dati fossero sbagliati.' },
        { t: 'to claim', it: 'affermare, sostenere', ipa: 'kleɪm', ex: 'They claim to be the best.', exIt: 'Affermano di essere i migliori.' },
        { t: 'to admit', it: 'ammettere', ipa: 'ədˈmɪt', ex: 'I admit I was wrong.', exIt: 'Ammetto di aver sbagliato.' },
        { t: 'to deny', it: 'negare', ipa: 'dɪˈnaɪ', ex: 'She denied everything.', exIt: 'Ha negato tutto.' },
        { t: 'evidence', it: 'prove', ipa: 'ˈevɪdəns', ex: 'There is no evidence for that.', exIt: 'Non ci sono prove di questo.' },
        { t: 'issue', it: 'questione, problema', ipa: 'ˈɪʃuː', ex: 'That is a separate issue.', exIt: 'Quella è una questione a parte.' },
        { t: 'unlikely', it: 'improbabile', ipa: 'ʌnˈlaɪkli', ex: 'It is unlikely to happen.', exIt: 'È improbabile che accada.' },
        { t: 'however', it: 'tuttavia', ipa: 'haʊˈevə', ex: 'It is cheap; however, it breaks easily.', exIt: 'È economico; tuttavia si rompe facilmente.' },
        { t: 'therefore', it: 'quindi, pertanto', ipa: 'ˈðeəfɔː', ex: 'He was late; therefore we started without him.', exIt: 'Era in ritardo; pertanto abbiamo iniziato senza di lui.' },
        { t: 'although', it: 'sebbene', ipa: 'ɔːlˈðəʊ', ex: 'Although it rained, we went out.', exIt: 'Sebbene piovesse, siamo usciti.' },
        { t: 'regardless of', it: 'a prescindere da', ipa: 'rɪˈɡɑːdləs əv', ex: 'We will go regardless of the weather.', exIt: 'Andremo a prescindere dal tempo.' },
        { t: 'to point to', it: 'indicare, suggerire', ipa: 'pɔɪnt tuː', ex: 'Everything points to a mistake.', exIt: 'Tutto indica un errore.' },
        { t: 'reasonable', it: 'ragionevole', ipa: 'ˈriːznəbl', ex: 'That sounds reasonable to me.', exIt: 'Mi sembra ragionevole.' },
        { t: 'misleading', it: 'fuorviante', ipa: 'mɪsˈliːdɪŋ', ex: 'The title is misleading.', exIt: 'Il titolo è fuorviante.' },
        { t: 'to overlook', it: 'trascurare, non notare', ipa: 'ˌəʊvəˈlʊk', ex: 'We overlooked one detail.', exIt: 'Abbiamo trascurato un dettaglio.' },
        { t: 'to bear in mind', it: 'tenere presente', ipa: 'beər ɪn maɪnd', ex: 'Bear in mind that prices change.', exIt: 'Tieni presente che i prezzi cambiano.' },
      ]
    },
    {
      id: 'en-u9', livello: 'B2', emo: '📊', titolo: 'Riunioni e progetti',
      parole: [
        { t: 'to schedule', it: 'programmare, fissare', ipa: 'ˈʃedjuːl', ex: 'Let us schedule a call for Monday.', exIt: 'Fissiamo una chiamata per lunedì.' },
        { t: 'agenda', it: 'ordine del giorno', ipa: 'əˈdʒendə', ex: 'That is not on the agenda.', exIt: 'Non è all\'ordine del giorno.' },
        { t: 'update', it: 'aggiornamento', ipa: 'ˈʌpdeɪt', ex: 'Can you give me a quick update?', exIt: 'Mi dai un aggiornamento veloce?' },
        { t: 'to follow up', it: 'dare seguito', ipa: 'ˈfɒləʊ ʌp', ex: 'I will follow up by email.', exIt: 'Darò seguito via email.' },
        { t: 'to postpone', it: 'posticipare', ipa: 'pəʊstˈpəʊn', ex: 'We had to postpone the launch.', exIt: 'Abbiamo dovuto posticipare il lancio.' },
        { t: 'to allocate', it: 'assegnare, destinare', ipa: 'ˈæləkeɪt', ex: 'We allocated more budget to testing.', exIt: 'Abbiamo destinato più budget ai test.' },
        { t: 'stakeholder', it: 'parte interessata', ipa: 'ˈsteɪkhəʊldə', ex: 'Every stakeholder must approve.', exIt: 'Ogni parte interessata deve approvare.' },
        { t: 'milestone', it: 'traguardo intermedio', ipa: 'ˈmaɪlstəʊn', ex: 'We hit the first milestone.', exIt: 'Abbiamo raggiunto il primo traguardo.' },
        { t: 'workload', it: 'carico di lavoro', ipa: 'ˈwɜːkləʊd', ex: 'My workload has doubled.', exIt: 'Il mio carico di lavoro è raddoppiato.' },
        { t: 'to outsource', it: 'esternalizzare', ipa: 'ˈaʊtsɔːs', ex: 'They outsourced the support.', exIt: 'Hanno esternalizzato l\'assistenza.' },
        { t: 'draft', it: 'bozza', ipa: 'drɑːft', ex: 'This is only a first draft.', exIt: 'Questa è solo una prima bozza.' },
        { t: 'feedback', it: 'riscontro', ipa: 'ˈfiːdbæk', ex: 'Thanks for the honest feedback.', exIt: 'Grazie per il riscontro sincero.' },
        { t: 'to sign off', it: 'approvare formalmente', ipa: 'saɪn ɒf', ex: 'The client signed off on the design.', exIt: 'Il cliente ha approvato il progetto grafico.' },
        { t: 'bottleneck', it: 'collo di bottiglia', ipa: 'ˈbɒtlnek', ex: 'Approval is the real bottleneck.', exIt: 'L\'approvazione è il vero collo di bottiglia.' },
        { t: 'to scale back', it: 'ridimensionare', ipa: 'skeɪl bæk', ex: 'We scaled back the plan.', exIt: 'Abbiamo ridimensionato il piano.' },
        { t: 'on track', it: 'in linea con i tempi', ipa: 'ɒn træk', ex: 'The project is on track.', exIt: 'Il progetto è in linea con i tempi.' },
      ]
    },
    {
      id: 'en-u10', livello: 'B2', emo: '🪤', titolo: 'Parole che ingannano',
      parole: [
        { t: 'actually', it: 'in realtà (NON attualmente)', ipa: 'ˈæktʃuəli', ex: 'Actually, I disagree.', exIt: 'In realtà, non sono d\'accordo.' },
        { t: 'eventually', it: 'alla fine (NON eventualmente)', ipa: 'ɪˈventʃuəli', ex: 'He eventually agreed.', exIt: 'Alla fine ha accettato.' },
        { t: 'sensible', it: 'assennato (NON sensibile)', ipa: 'ˈsensəbl', ex: 'That is a sensible decision.', exIt: 'È una decisione assennata.' },
        { t: 'sensitive', it: 'sensibile', ipa: 'ˈsensətɪv', ex: 'This is a sensitive topic.', exIt: 'È un argomento delicato.' },
        { t: 'to pretend', it: 'fingere (NON pretendere)', ipa: 'prɪˈtend', ex: 'Stop pretending you know.', exIt: 'Smetti di fingere di sapere.' },
        { t: 'to attend', it: 'partecipare (NON attendere)', ipa: 'əˈtend', ex: 'I attended the conference.', exIt: 'Ho partecipato alla conferenza.' },
        { t: 'to demand', it: 'esigere (NON domandare)', ipa: 'dɪˈmɑːnd', ex: 'They demanded an explanation.', exIt: 'Hanno preteso una spiegazione.' },
        { t: 'library', it: 'biblioteca (NON libreria)', ipa: 'ˈlaɪbrəri', ex: 'She works in a library.', exIt: 'Lavora in una biblioteca.' },
        { t: 'factory', it: 'fabbrica (NON fattoria)', ipa: 'ˈfæktəri', ex: 'The factory closed last year.', exIt: 'La fabbrica ha chiuso l\'anno scorso.' },
        { t: 'argument', it: 'litigio; argomentazione', ipa: 'ˈɑːɡjumənt', ex: 'They had a big argument.', exIt: 'Hanno avuto un grosso litigio.' },
        { t: 'annoying', it: 'fastidioso (NON annoiato)', ipa: 'əˈnɔɪɪŋ', ex: 'That noise is annoying.', exIt: 'Quel rumore è fastidioso.' },
        { t: 'bored', it: 'annoiato', ipa: 'bɔːd', ex: 'I was bored during the meeting.', exIt: 'Mi sono annoiato durante la riunione.' },
        { t: 'to realise', it: 'rendersi conto (NON realizzare un\'opera)', ipa: 'ˈrɪəlaɪz', ex: 'I did not realise the time.', exIt: 'Non mi ero reso conto dell\'ora.' },
        { t: 'comprehensive', it: 'completo, esaustivo', ipa: 'ˌkɒmprɪˈhensɪv', ex: 'We need a comprehensive report.', exIt: 'Ci serve un rapporto esaustivo.' },
        { t: 'to support', it: 'sostenere (NON sopportare)', ipa: 'səˈpɔːt', ex: 'I fully support your decision.', exIt: 'Sostengo pienamente la tua decisione.' },
        { t: 'to stand', it: 'sopportare; stare in piedi', ipa: 'stænd', ex: 'I cannot stand the noise.', exIt: 'Non sopporto il rumore.' },
      ]
    },
  ],

  /* ---------------- frasi per ascolto e pronuncia ---------------- */
  frasi: [
    { id: 'en-f1',  livello: 'A1', t: 'Good morning, how are you today?', it: 'Buongiorno, come stai oggi?' },
    { id: 'en-f2',  livello: 'A1', t: 'My name is Marco and I am from Italy.', it: 'Mi chiamo Marco e vengo dall\'Italia.' },
    { id: 'en-f3',  livello: 'A1', t: 'Can you say that again, please?', it: 'Puoi ripeterlo, per favore?' },
    { id: 'en-f4',  livello: 'A1', t: 'I do not understand, sorry.', it: 'Non capisco, scusa.' },
    { id: 'en-f5',  livello: 'A1', t: 'How much does this cost?', it: 'Quanto costa questo?' },
    { id: 'en-f6',  livello: 'A1', t: 'Where is the nearest station?', it: 'Dov\'è la stazione più vicina?' },
    { id: 'en-f7',  livello: 'A2', t: 'I would like a table for two, please.', it: 'Vorrei un tavolo per due, per favore.' },
    { id: 'en-f8',  livello: 'A2', t: 'Could you speak a little more slowly?', it: 'Potresti parlare un po\' più lentamente?' },
    { id: 'en-f9',  livello: 'A2', t: 'I have been waiting here for twenty minutes.', it: 'Sto aspettando qui da venti minuti.' },
    { id: 'en-f10', livello: 'A2', t: 'The train to London leaves from platform three.', it: 'Il treno per Londra parte dal binario tre.' },
    { id: 'en-f11', livello: 'A2', t: 'I am sorry, I think there has been a mistake.', it: 'Mi dispiace, credo ci sia stato un errore.' },
    { id: 'en-f12', livello: 'A2', t: 'What time do you close on Saturday?', it: 'A che ora chiudete il sabato?' },
    { id: 'en-f13', livello: 'A2', t: 'I have never been to Scotland before.', it: 'Non sono mai stato in Scozia prima.' },
    { id: 'en-f14', livello: 'A2', t: 'She usually works from home on Fridays.', it: 'Di solito lavora da casa il venerdì.' },
    { id: 'en-f15', livello: 'B1', t: 'I am afraid I will not be able to make it tonight.', it: 'Temo che non riuscirò a venire stasera.' },
    { id: 'en-f16', livello: 'B1', t: 'Would you mind if I opened the window?', it: 'Ti dispiacerebbe se aprissi la finestra?' },
    { id: 'en-f17', livello: 'B1', t: 'If I had known, I would have told you earlier.', it: 'Se l\'avessi saputo, te l\'avrei detto prima.' },
    { id: 'en-f18', livello: 'B1', t: 'It is not as difficult as it looks.', it: 'Non è difficile come sembra.' },
    { id: 'en-f19', livello: 'B1', t: 'I am looking forward to hearing from you.', it: 'Resto in attesa di una tua risposta.' },
    { id: 'en-f20', livello: 'B1', t: 'We should have booked the tickets in advance.', it: 'Avremmo dovuto prenotare i biglietti in anticipo.' },
    { id: 'en-f21', livello: 'B1', t: 'He said he would call me back this afternoon.', it: 'Ha detto che mi avrebbe richiamato questo pomeriggio.' },
    { id: 'en-f22', livello: 'B1', t: 'The more I practise, the easier it gets.', it: 'Più mi esercito, più diventa facile.' },
    { id: 'en-f23', livello: 'B1', t: 'I used to play football every Sunday morning.', it: 'Una volta giocavo a calcio ogni domenica mattina.' },
    { id: 'en-f24', livello: 'B1', t: 'Let me know if anything changes.', it: 'Fammi sapere se qualcosa cambia.' },
    { id: 'en-f25', livello: 'B1', t: 'To be honest, I am not entirely convinced.', it: 'A dire il vero, non sono del tutto convinto.' },
    { id: 'en-f26', livello: 'B1', t: 'It depends on how much time we have left.', it: 'Dipende da quanto tempo ci resta.' },
    { id: 'en-f27', livello: 'B2', t: 'I would rather deal with it now than leave it for tomorrow.', it: 'Preferirei occuparmene ora piuttosto che lasciarlo a domani.' },
    { id: 'en-f28', livello: 'B2', t: 'There is no point in arguing about it any longer.', it: 'Non ha senso continuare a discuterne.' },
    { id: 'en-f29', livello: 'B2', t: 'Had we started earlier, we would be finished by now.', it: 'Se avessimo iniziato prima, ora avremmo finito.' },
    { id: 'en-f30', livello: 'B2', t: 'The report, which was published last week, raises serious concerns.', it: 'Il rapporto, pubblicato la settimana scorsa, solleva serie preoccupazioni.' },
    { id: 'en-f31', livello: 'B2', t: 'What matters most is that everyone understands the plan.', it: 'Ciò che conta di più è che tutti capiscano il piano.' },
    { id: 'en-f32', livello: 'B2', t: 'I could not agree more with what you just said.', it: 'Non potrei essere più d\'accordo con quello che hai appena detto.' },
    { id: 'en-f33', livello: 'B2', t: 'We are running slightly behind schedule, but nothing serious.', it: 'Siamo leggermente in ritardo sui tempi, ma niente di grave.' },
    { id: 'en-f34', livello: 'B2', t: 'Bear in mind that these figures are only estimates.', it: 'Tieni presente che queste cifre sono solo stime.' },
    { id: 'en-f35', livello: 'B2', t: 'Not only was it late, it was also incomplete.', it: 'Non solo era in ritardo, era anche incompleto.' },
    { id: 'en-f36', livello: 'B2', t: 'I am inclined to think we should wait a little longer.', it: 'Sono propenso a pensare che dovremmo aspettare ancora un po\'.' },
    { id: 'en-f37', livello: 'B2', t: 'That is easier said than done, unfortunately.', it: 'Purtroppo è più facile a dirsi che a farsi.' },
    { id: 'en-f38', livello: 'B2', t: 'She managed to finish the whole thing on her own.', it: 'È riuscita a finire tutto da sola.' },
    { id: 'en-f39', livello: 'B2', t: 'The sooner we decide, the better for everyone involved.', it: 'Prima decidiamo, meglio è per tutti i coinvolti.' },
    { id: 'en-f40', livello: 'B2', t: 'I take full responsibility for the delay.', it: 'Mi assumo la piena responsabilità del ritardo.' },
  ],

  /* ---------------- grammatica ---------------- */
  gram: [
    { id: 'en-g1', livello: 'A1', tipo: 'scelta', domanda: 'She ___ to work by train every day.',
      opzioni: ['go', 'goes', 'going', 'is go'], giusta: 1,
      spiega: 'Presente semplice, terza persona singolare: si aggiunge -s (she goes).' },

    { id: 'en-g2', livello: 'A1', tipo: 'scelta', domanda: 'There ___ two chairs in the kitchen.',
      opzioni: ['is', 'are', 'have', 'has'], giusta: 1,
      spiega: '"There are" con i plurali, "there is" con i singolari.' },

    { id: 'en-g3', livello: 'A1', tipo: 'ordina', it: 'Non mi piace il caffè.',
      giusta: 'I do not like coffee', spiega: 'Negazione al presente semplice: do not + verbo base.' },

    { id: 'en-g4', livello: 'A2', tipo: 'scelta', domanda: 'I ___ my keys yesterday.',
      opzioni: ['lose', 'lost', 'have lost', 'was losing'], giusta: 1,
      spiega: 'Con "yesterday" (momento finito e preciso) si usa il past simple: lost.' },

    { id: 'en-g5', livello: 'A2', tipo: 'scelta', domanda: 'This is ___ film I have ever seen.',
      opzioni: ['the worse', 'worse', 'the worst', 'baddest'], giusta: 2,
      spiega: 'Superlativo irregolare: bad → worse → the worst.' },

    { id: 'en-g6', livello: 'A2', tipo: 'scelta', domanda: 'There is not ___ milk left.',
      opzioni: ['many', 'much', 'a few', 'lot'], giusta: 1,
      spiega: '"Much" con i non numerabili (milk), "many" con i numerabili.' },

    { id: 'en-g7', livello: 'A2', tipo: 'ordina', it: 'Stavo guardando la TV quando ha chiamato.',
      giusta: 'I was watching TV when he called',
      spiega: 'Past continuous per l\'azione in corso, past simple per quella che la interrompe.' },

    { id: 'en-g8', livello: 'A2', tipo: 'scrivi', domanda: 'Passato di "to buy":',
      giusta: ['bought'], spiega: 'buy → bought → bought. Irregolare.' },

    { id: 'en-g9', livello: 'B1', tipo: 'scelta', domanda: 'I ___ here since 2019.',
      opzioni: ['work', 'worked', 'have worked', 'am working'], giusta: 2,
      spiega: 'Present perfect con "since" o "for": un\'azione iniziata nel passato che dura ancora.' },

    { id: 'en-g10', livello: 'B1', tipo: 'scelta', domanda: 'If it ___ tomorrow, we will stay at home.',
      opzioni: ['will rain', 'rains', 'rained', 'would rain'], giusta: 1,
      spiega: 'Primo condizionale: if + presente, poi will + verbo base. Mai "will" dopo "if".' },

    { id: 'en-g11', livello: 'B1', tipo: 'scelta', domanda: 'If I ___ rich, I would travel the world.',
      opzioni: ['am', 'was', 'were', 'will be'], giusta: 2,
      spiega: 'Secondo condizionale: "if I were" è la forma corretta anche alla prima persona.' },

    { id: 'en-g12', livello: 'B1', tipo: 'scelta', domanda: 'I am used to ___ up early.',
      opzioni: ['get', 'getting', 'got', 'have got'], giusta: 1,
      spiega: 'Dopo "to be used to" (= essere abituato a) va il verbo in -ing.' },

    { id: 'en-g13', livello: 'B1', tipo: 'scelta', domanda: 'He suggested ___ a break.',
      opzioni: ['to take', 'take', 'taking', 'we taking'], giusta: 2,
      spiega: 'Dopo "suggest" si usa la forma in -ing, non l\'infinito.' },

    { id: 'en-g14', livello: 'B1', tipo: 'ordina', it: 'Mi è stato detto di aspettare qui.',
      giusta: 'I was told to wait here',
      spiega: 'Passivo: soggetto + was/were + participio passato.' },

    { id: 'en-g15', livello: 'B1', tipo: 'scelta', domanda: 'She asked me where I ___.',
      opzioni: ['live', 'lived', 'am living', 'do live'], giusta: 1,
      spiega: 'Discorso indiretto: il tempo arretra di uno (live → lived) e sparisce l\'inversione.' },

    { id: 'en-g16', livello: 'B1', tipo: 'scelta', domanda: 'You ___ have told me — I was worried.',
      opzioni: ['should', 'must', 'can', 'would'], giusta: 0,
      spiega: '"Should have + participio" = rimprovero su qualcosa che non è stato fatto.' },

    { id: 'en-g17', livello: 'B1', tipo: 'scrivi', domanda: 'Participio passato di "to bring":',
      giusta: ['brought'], spiega: 'bring → brought → brought.' },

    { id: 'en-g18', livello: 'B2', tipo: 'scelta', domanda: 'By the time we arrived, the film ___.',
      opzioni: ['started', 'has started', 'had started', 'was starting'], giusta: 2,
      spiega: 'Past perfect: l\'azione più lontana nel passato fra due azioni passate.' },

    { id: 'en-g19', livello: 'B2', tipo: 'scelta', domanda: '___ we left earlier, we would have caught the train.',
      opzioni: ['If', 'Had', 'Should', 'Were'], giusta: 1,
      spiega: 'Inversione formale del terzo condizionale: "Had we left" = "If we had left".' },

    { id: 'en-g20', livello: 'B2', tipo: 'scelta', domanda: 'I would rather you ___ not mention it.',
      opzioni: ['do', 'did', 'will', 'would'], giusta: 1,
      spiega: 'Dopo "would rather + soggetto" si usa il passato con valore di presente.' },

    { id: 'en-g21', livello: 'B2', tipo: 'scelta', domanda: 'Not only ___ late, but he also forgot the documents.',
      opzioni: ['he was', 'was he', 'he is', 'is he'], giusta: 1,
      spiega: 'Dopo "not only" a inizio frase serve l\'inversione: was he.' },

    { id: 'en-g22', livello: 'B2', tipo: 'scelta', domanda: 'I had my car ___ last week.',
      opzioni: ['repair', 'repaired', 'to repair', 'repairing'], giusta: 1,
      spiega: 'Causativo "have something done": ho fatto riparare l\'auto (da qualcun altro).' },

    { id: 'en-g23', livello: 'B2', tipo: 'ordina', it: 'Il rapporto che hai chiesto è pronto.',
      giusta: 'The report you asked for is ready',
      spiega: 'Relativa senza pronome (contact clause) e preposizione a fine frase: molto naturale in inglese.' },

    { id: 'en-g24', livello: 'B2', tipo: 'scelta', domanda: 'He denied ___ anything wrong.',
      opzioni: ['to do', 'doing', 'do', 'having do'], giusta: 1,
      spiega: 'Dopo "deny", "admit", "avoid" si usa sempre la forma in -ing.' },
  ],
});
