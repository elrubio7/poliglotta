'use strict';
/* ============================================================
   SPAGNOLO — contenuti
   Il campo "ipa" qui è la lettura all'italiana: più utile dei
   simboli fonetici quando parti da zero. La vocale in MAIUSCOLO
   è quella su cui cade l'accento.
   ============================================================ */

DB.reg({
  cod: 'es',
  nome: 'Spagnolo',
  bandiera: '🇪🇸',
  tag: 'es-ES',
  tagAlt: 'es-MX',
  partenza: 'A1',
  nota: 'Spagnolo di Spagna. La z e la c davanti a e/i si leggono come il "th" inglese di think.',

  unita: [

    /* ---------------- A1 ---------------- */
    {
      id: 'es-u1', livello: 'A1', emo: '👋', titolo: 'Saluti e prime frasi',
      parole: [
        { t: 'hola', it: 'ciao', ipa: 'Ola (h muta)', ex: '¡Hola! ¿Qué tal?', exIt: 'Ciao! Come va?' },
        { t: 'buenos días', it: 'buongiorno', ipa: 'buEnos dIas', ex: 'Buenos días, señora.', exIt: 'Buongiorno, signora.' },
        { t: 'buenas tardes', it: 'buon pomeriggio', ipa: 'buEnas tArdes', ex: 'Buenas tardes a todos.', exIt: 'Buon pomeriggio a tutti.' },
        { t: 'buenas noches', it: 'buonasera, buonanotte', ipa: 'buEnas nOces', ex: 'Buenas noches, hasta mañana.', exIt: 'Buonanotte, a domani.' },
        { t: 'por favor', it: 'per favore', ipa: 'por favOr', ex: 'Un café, por favor.', exIt: 'Un caffè, per favore.' },
        { t: 'gracias', it: 'grazie', ipa: 'grAthias', ex: 'Muchas gracias por todo.', exIt: 'Grazie mille di tutto.' },
        { t: 'de nada', it: 'prego, di niente', ipa: 'de nAda', ex: '—Gracias. —De nada.', exIt: '—Grazie. —Di niente.' },
        { t: 'perdona', it: 'scusa', ipa: 'perdOna', ex: 'Perdona, ¿tienes un momento?', exIt: 'Scusa, hai un momento?' },
        { t: 'lo siento', it: 'mi dispiace', ipa: 'lo siEnto', ex: 'Lo siento mucho.', exIt: 'Mi dispiace molto.' },
        { t: '¿cómo estás?', it: 'come stai?', ipa: 'cOmo estAs', ex: 'Hola Ana, ¿cómo estás?', exIt: 'Ciao Ana, come stai?' },
        { t: 'me llamo', it: 'mi chiamo', ipa: 'me yAmo', ex: 'Me llamo Marco.', exIt: 'Mi chiamo Marco.' },
        { t: 'soy de', it: 'vengo da', ipa: 'soi de', ex: 'Soy de Italia.', exIt: 'Vengo dall\'Italia.' },
        { t: 'no entiendo', it: 'non capisco', ipa: 'no entiEndo', ex: 'Perdona, no entiendo.', exIt: 'Scusa, non capisco.' },
        { t: 'hasta luego', it: 'a dopo, arrivederci', ipa: 'Asta luEgo', ex: 'Nos vemos, hasta luego.', exIt: 'Ci vediamo, a dopo.' },
        { t: 'sí / no', it: 'sì / no', ipa: 'si / no', ex: 'Sí, claro. No, gracias.', exIt: 'Sì, certo. No, grazie.' },
        { t: 'vale', it: 'va bene, ok', ipa: 'bAle', ex: 'Vale, nos vemos allí.', exIt: 'Va bene, ci vediamo lì.' },
      ]
    },
    {
      id: 'es-u2', livello: 'A1', emo: '👪', titolo: 'Persone e famiglia',
      parole: [
        { t: 'la familia', it: 'la famiglia', ipa: 'la famIlia', ex: 'Mi familia es pequeña.', exIt: 'La mia famiglia è piccola.' },
        { t: 'el hermano', it: 'il fratello', ipa: 'el ermAno', ex: 'Mi hermano vive en Madrid.', exIt: 'Mio fratello vive a Madrid.' },
        { t: 'la hermana', it: 'la sorella', ipa: 'la ermAna', ex: 'Tengo dos hermanas.', exIt: 'Ho due sorelle.' },
        { t: 'el padre', it: 'il padre', ipa: 'el pAdre', ex: 'Su padre es médico.', exIt: 'Suo padre è medico.' },
        { t: 'la madre', it: 'la madre', ipa: 'la mAdre', ex: 'Mi madre cocina muy bien.', exIt: 'Mia madre cucina molto bene.' },
        { t: 'el hijo', it: 'il figlio', ipa: 'el Ijo (j come una c aspirata)', ex: 'Tienen un hijo pequeño.', exIt: 'Hanno un figlio piccolo.' },
        { t: 'el amigo', it: 'l\'amico', ipa: 'el amIgo', ex: 'Es mi mejor amigo.', exIt: 'È il mio migliore amico.' },
        { t: 'el novio', it: 'il fidanzato', ipa: 'el nObio', ex: 'Su novio es alemán.', exIt: 'Il suo fidanzato è tedesco.' },
        { t: 'el vecino', it: 'il vicino di casa', ipa: 'el bethIno', ex: 'El vecino es muy simpático.', exIt: 'Il vicino è molto simpatico.' },
        { t: 'el niño', it: 'il bambino', ipa: 'el nIgno', ex: 'El niño está durmiendo.', exIt: 'Il bambino sta dormendo.' },
        { t: 'la gente', it: 'la gente', ipa: 'la jEnte', ex: 'Hay mucha gente aquí.', exIt: 'C\'è molta gente qui.' },
        { t: 'joven', it: 'giovane', ipa: 'jOben', ex: 'Es demasiado joven.', exIt: 'È troppo giovane.' },
        { t: 'mayor', it: 'più grande, anziano', ipa: 'mayOr', ex: 'Mi hermano mayor tiene treinta años.', exIt: 'Mio fratello maggiore ha trent\'anni.' },
        { t: 'casado', it: 'sposato', ipa: 'casAdo', ex: 'Están casados desde 2015.', exIt: 'Sono sposati dal 2015.' },
        { t: 'solo', it: 'da solo', ipa: 'sOlo', ex: 'Vivo solo.', exIt: 'Vivo da solo.' },
        { t: 'juntos', it: 'insieme', ipa: 'jUntos', ex: 'Trabajamos juntos.', exIt: 'Lavoriamo insieme.' },
      ]
    },
    {
      id: 'es-u3', livello: 'A1', emo: '🏠', titolo: 'Casa e oggetti',
      parole: [
        { t: 'la casa', it: 'la casa', ipa: 'la cAsa', ex: 'Su casa es muy grande.', exIt: 'La sua casa è molto grande.' },
        { t: 'el piso', it: 'l\'appartamento', ipa: 'el pIso', ex: 'Vivo en un piso pequeño.', exIt: 'Vivo in un appartamento piccolo.' },
        { t: 'la habitación', it: 'la stanza', ipa: 'la abitathiOn', ex: 'La habitación tiene dos ventanas.', exIt: 'La stanza ha due finestre.' },
        { t: 'la cocina', it: 'la cucina', ipa: 'la cothIna', ex: 'Estoy en la cocina.', exIt: 'Sono in cucina.' },
        { t: 'la puerta', it: 'la porta', ipa: 'la puErta', ex: 'Cierra la puerta, por favor.', exIt: 'Chiudi la porta, per favore.' },
        { t: 'la ventana', it: 'la finestra', ipa: 'la bentAna', ex: 'Abre la ventana.', exIt: 'Apri la finestra.' },
        { t: 'la cama', it: 'il letto', ipa: 'la cAma', ex: 'La cama es muy cómoda.', exIt: 'Il letto è molto comodo.' },
        { t: 'la mesa', it: 'il tavolo', ipa: 'la mEsa', ex: 'Las llaves están en la mesa.', exIt: 'Le chiavi sono sul tavolo.' },
        { t: 'la silla', it: 'la sedia', ipa: 'la sIya', ex: 'Faltan dos sillas.', exIt: 'Mancano due sedie.' },
        { t: 'la llave', it: 'la chiave', ipa: 'la yAbe', ex: 'He perdido las llaves.', exIt: 'Ho perso le chiavi.' },
        { t: 'el móvil', it: 'il cellulare', ipa: 'el mObil', ex: 'Mi móvil no tiene batería.', exIt: 'Il mio cellulare non ha batteria.' },
        { t: 'la ropa', it: 'i vestiti', ipa: 'la rrOpa', ex: 'La ropa está en la lavadora.', exIt: 'I vestiti sono in lavatrice.' },
        { t: 'el dinero', it: 'il denaro', ipa: 'el dinEro', ex: 'No llevo dinero encima.', exIt: 'Non ho soldi con me.' },
        { t: 'limpiar', it: 'pulire', ipa: 'limpiAr', ex: 'Tengo que limpiar la cocina.', exIt: 'Devo pulire la cucina.' },
        { t: 'ordenar', it: 'mettere in ordine', ipa: 'ordenAr', ex: 'Ordena tu habitación.', exIt: 'Metti in ordine la tua stanza.' },
        { t: 'buscar', it: 'cercare', ipa: 'buscAr', ex: 'Estoy buscando mis gafas.', exIt: 'Sto cercando i miei occhiali.' },
      ]
    },
    {
      id: 'es-u4', livello: 'A1', emo: '🍽️', titolo: 'Cibo e ristorante',
      parole: [
        { t: 'la comida', it: 'il cibo, il pranzo', ipa: 'la comIda', ex: 'La comida está muy rica.', exIt: 'Il cibo è molto buono.' },
        { t: 'el desayuno', it: 'la colazione', ipa: 'el desayUno', ex: 'El desayuno está incluido.', exIt: 'La colazione è inclusa.' },
        { t: 'la cena', it: 'la cena', ipa: 'la thEna', ex: 'La cena es a las nueve.', exIt: 'La cena è alle nove.' },
        { t: 'el agua', it: 'l\'acqua', ipa: 'el Agua', ex: 'Un agua sin gas, por favor.', exIt: 'Un\'acqua naturale, per favore.' },
        { t: 'el pan', it: 'il pane', ipa: 'el pan', ex: '¿Nos trae más pan?', exIt: 'Ci porta altro pane?' },
        { t: 'la carne', it: 'la carne', ipa: 'la cArne', ex: 'No como carne.', exIt: 'Non mangio carne.' },
        { t: 'el pescado', it: 'il pesce (da mangiare)', ipa: 'el pescAdo', ex: 'El pescado está fresco.', exIt: 'Il pesce è fresco.' },
        { t: 'la cuenta', it: 'il conto', ipa: 'la cuEnta', ex: 'La cuenta, por favor.', exIt: 'Il conto, per favore.' },
        { t: 'la mesa para dos', it: 'un tavolo per due', ipa: 'la mEsa pAra dos', ex: 'Una mesa para dos, por favor.', exIt: 'Un tavolo per due, per favore.' },
        { t: 'la carta', it: 'il menù', ipa: 'la cArta', ex: '¿Me trae la carta?', exIt: 'Mi porta il menù?' },
        { t: 'probar', it: 'assaggiare, provare', ipa: 'probAr', ex: 'Quiero probar la paella.', exIt: 'Voglio assaggiare la paella.' },
        { t: 'pedir', it: 'ordinare, chiedere', ipa: 'pedIr', ex: 'Vamos a pedir ya.', exIt: 'Ordiniamo adesso.' },
        { t: 'rico', it: 'buono (di sapore)', ipa: 'rrIco', ex: '¡Qué rico está esto!', exIt: 'Com\'è buono questo!' },
        { t: 'la propina', it: 'la mancia', ipa: 'la propIna', ex: 'Deja una propina.', exIt: 'Lascia una mancia.' },
        { t: 'tener hambre', it: 'avere fame', ipa: 'tenEr Ambre', ex: 'Tengo mucha hambre.', exIt: 'Ho molta fame.' },
        { t: 'tener sed', it: 'avere sete', ipa: 'tenEr sed', ex: '¿Tienes sed?', exIt: 'Hai sete?' },
      ]
    },

    /* ---------------- A2 ---------------- */
    {
      id: 'es-u5', livello: 'A2', emo: '🚌', titolo: 'Città e spostarsi',
      parole: [
        { t: 'la ciudad', it: 'la città', ipa: 'la thiudAd', ex: 'Es una ciudad muy tranquila.', exIt: 'È una città molto tranquilla.' },
        { t: 'la calle', it: 'la strada, la via', ipa: 'la cAye', ex: 'Vivo en la calle Mayor.', exIt: 'Abito in via Mayor.' },
        { t: 'la parada', it: 'la fermata', ipa: 'la parAda', ex: 'La parada está enfrente.', exIt: 'La fermata è di fronte.' },
        { t: 'el billete', it: 'il biglietto', ipa: 'el biyEte', ex: 'Dos billetes de ida y vuelta.', exIt: 'Due biglietti di andata e ritorno.' },
        { t: 'el andén', it: 'il binario', ipa: 'el andEn', ex: 'El tren sale del andén cinco.', exIt: 'Il treno parte dal binario cinque.' },
        { t: 'coger', it: 'prendere (un mezzo)', ipa: 'cojEr', ex: 'Cojo el metro cada día.', exIt: 'Prendo la metro ogni giorno.' },
        { t: 'perder', it: 'perdere', ipa: 'perdEr', ex: 'He perdido el último tren.', exIt: 'Ho perso l\'ultimo treno.' },
        { t: 'girar', it: 'girare, svoltare', ipa: 'jirAr', ex: 'Gire a la derecha.', exIt: 'Giri a destra.' },
        { t: 'a la derecha', it: 'a destra', ipa: 'a la derEcia', ex: 'Está a la derecha del banco.', exIt: 'È a destra della banca.' },
        { t: 'a la izquierda', it: 'a sinistra', ipa: 'a la ithkiErda', ex: 'La farmacia está a la izquierda.', exIt: 'La farmacia è a sinistra.' },
        { t: 'todo recto', it: 'sempre dritto', ipa: 'tOdo rrEcto', ex: 'Siga todo recto.', exIt: 'Vada sempre dritto.' },
        { t: 'cerca / lejos', it: 'vicino / lontano', ipa: 'thErca / lEjos', ex: 'Está cerca, no lejos.', exIt: 'È vicino, non lontano.' },
        { t: 'la esquina', it: 'l\'angolo', ipa: 'la eskIna', ex: 'Nos vemos en la esquina.', exIt: 'Ci vediamo all\'angolo.' },
        { t: 'el barrio', it: 'il quartiere', ipa: 'el bArrio', ex: 'Es un barrio muy vivo.', exIt: 'È un quartiere molto vivace.' },
        { t: 'aparcar', it: 'parcheggiare', ipa: 'aparcAr', ex: 'Aquí no se puede aparcar.', exIt: 'Qui non si può parcheggiare.' },
        { t: 'el atasco', it: 'l\'ingorgo', ipa: 'el atAsco', ex: 'Hay mucho atasco a esta hora.', exIt: 'C\'è molto traffico a quest\'ora.' },
      ]
    },
    {
      id: 'es-u6', livello: 'A2', emo: '🗓️', titolo: 'Tempo, giorni e meteo',
      parole: [
        { t: 'hoy', it: 'oggi', ipa: 'oi', ex: 'Hoy no trabajo.', exIt: 'Oggi non lavoro.' },
        { t: 'mañana', it: 'domani; mattina', ipa: 'magnAna', ex: 'Mañana por la mañana.', exIt: 'Domani mattina.' },
        { t: 'ayer', it: 'ieri', ipa: 'ayEr', ex: 'Ayer llovió todo el día.', exIt: 'Ieri è piovuto tutto il giorno.' },
        { t: 'la semana', it: 'la settimana', ipa: 'la semAna', ex: 'La semana que viene.', exIt: 'La prossima settimana.' },
        { t: 'el fin de semana', it: 'il fine settimana', ipa: 'el fin de semAna', ex: '¿Qué haces el fin de semana?', exIt: 'Cosa fai nel fine settimana?' },
        { t: 'temprano', it: 'presto', ipa: 'temprAno', ex: 'Me levanto muy temprano.', exIt: 'Mi alzo molto presto.' },
        { t: 'tarde', it: 'tardi; pomeriggio', ipa: 'tArde', ex: 'Llego tarde otra vez.', exIt: 'Arrivo di nuovo tardi.' },
        { t: 'ahora', it: 'adesso', ipa: 'aOra', ex: 'Ahora no puedo.', exIt: 'Adesso non posso.' },
        { t: 'luego', it: 'dopo, più tardi', ipa: 'luEgo', ex: 'Te llamo luego.', exIt: 'Ti chiamo dopo.' },
        { t: 'siempre / nunca', it: 'sempre / mai', ipa: 'siEmpre / nUnca', ex: 'Siempre llega tarde, nunca avisa.', exIt: 'Arriva sempre tardi, non avvisa mai.' },
        { t: 'hace frío', it: 'fa freddo', ipa: 'Athe frIo', ex: 'Hoy hace mucho frío.', exIt: 'Oggi fa molto freddo.' },
        { t: 'hace calor', it: 'fa caldo', ipa: 'Athe calOr', ex: 'En agosto hace calor.', exIt: 'Ad agosto fa caldo.' },
        { t: 'llover', it: 'piovere', ipa: 'yobEr', ex: 'Va a llover esta tarde.', exIt: 'Pioverà questo pomeriggio.' },
        { t: 'el tiempo', it: 'il tempo (meteo e durata)', ipa: 'el tiEmpo', ex: '¿Qué tiempo hace?', exIt: 'Che tempo fa?' },
        { t: 'la hora', it: 'l\'ora', ipa: 'la Ora', ex: '¿Qué hora es?', exIt: 'Che ore sono?' },
        { t: 'durar', it: 'durare', ipa: 'durAr', ex: 'La película dura dos horas.', exIt: 'Il film dura due ore.' },
      ]
    },
    {
      id: 'es-u7', livello: 'A2', emo: '🩺', titolo: 'Corpo e salute',
      parole: [
        { t: 'la cabeza', it: 'la testa', ipa: 'la cabEtha', ex: 'Me duele la cabeza.', exIt: 'Mi fa male la testa.' },
        { t: 'la espalda', it: 'la schiena', ipa: 'la espAlda', ex: 'Tengo dolor de espalda.', exIt: 'Ho mal di schiena.' },
        { t: 'la pierna', it: 'la gamba', ipa: 'la piErna', ex: 'Se ha roto una pierna.', exIt: 'Si è rotto una gamba.' },
        { t: 'el brazo', it: 'il braccio', ipa: 'el brAtho', ex: 'Levanta el brazo.', exIt: 'Alza il braccio.' },
        { t: 'la mano', it: 'la mano', ipa: 'la mAno', ex: 'Dame la mano.', exIt: 'Dammi la mano.' },
        { t: 'el pie', it: 'il piede', ipa: 'el pie', ex: 'Me duele el pie derecho.', exIt: 'Mi fa male il piede destro.' },
        { t: 'doler', it: 'fare male', ipa: 'dolEr', ex: 'Me duele mucho.', exIt: 'Mi fa molto male.' },
        { t: 'estar enfermo', it: 'essere malato', ipa: 'estAr enfErmo', ex: 'Está enfermo desde el lunes.', exIt: 'È malato da lunedì.' },
        { t: 'el médico', it: 'il medico', ipa: 'el mEdico', ex: 'Voy al médico mañana.', exIt: 'Domani vado dal medico.' },
        { t: 'la farmacia', it: 'la farmacia', ipa: 'la farmAthia', ex: '¿Hay una farmacia cerca?', exIt: 'C\'è una farmacia qui vicino?' },
        { t: 'la receta', it: 'la ricetta medica', ipa: 'la rrethEta', ex: 'Necesito una receta.', exIt: 'Mi serve una ricetta.' },
        { t: 'la fiebre', it: 'la febbre', ipa: 'la fiEbre', ex: 'Tiene fiebre alta.', exIt: 'Ha la febbre alta.' },
        { t: 'la tos', it: 'la tosse', ipa: 'la tos', ex: 'Tengo tos desde ayer.', exIt: 'Ho la tosse da ieri.' },
        { t: 'cansado', it: 'stanco', ipa: 'cansAdo', ex: 'Estoy muy cansado.', exIt: 'Sono molto stanco.' },
        { t: 'descansar', it: 'riposare', ipa: 'descansAr', ex: 'Necesitas descansar.', exIt: 'Hai bisogno di riposare.' },
        { t: 'ponerse mejor', it: 'rimettersi', ipa: 'ponErse mejOr', ex: 'Espero que te pongas mejor.', exIt: 'Spero che ti rimetta.' },
      ]
    },

    /* ---------------- B1 ---------------- */
    {
      id: 'es-u8', livello: 'B1', emo: '💼', titolo: 'Lavoro e studio',
      parole: [
        { t: 'el trabajo', it: 'il lavoro', ipa: 'el trabAjo', ex: 'Busco trabajo desde marzo.', exIt: 'Cerco lavoro da marzo.' },
        { t: 'la empresa', it: 'l\'azienda', ipa: 'la emprEsa', ex: 'La empresa tiene cien empleados.', exIt: 'L\'azienda ha cento dipendenti.' },
        { t: 'el sueldo', it: 'lo stipendio', ipa: 'el suEldo', ex: 'El sueldo no es muy alto.', exIt: 'Lo stipendio non è molto alto.' },
        { t: 'el jefe', it: 'il capo', ipa: 'el jEfe', ex: 'Mi jefe es exigente.', exIt: 'Il mio capo è esigente.' },
        { t: 'la reunión', it: 'la riunione', ipa: 'la rreuniOn', ex: 'La reunión es a las diez.', exIt: 'La riunione è alle dieci.' },
        { t: 'el plazo', it: 'la scadenza', ipa: 'el plAtho', ex: 'El plazo termina el viernes.', exIt: 'La scadenza è venerdì.' },
        { t: 'contratar', it: 'assumere', ipa: 'contratAr', ex: 'Van a contratar a dos personas.', exIt: 'Assumeranno due persone.' },
        { t: 'la entrevista', it: 'il colloquio', ipa: 'la entrebIsta', ex: 'Tengo una entrevista el lunes.', exIt: 'Ho un colloquio lunedì.' },
        { t: 'aprender', it: 'imparare', ipa: 'aprendEr', ex: 'Estoy aprendiendo alemán.', exIt: 'Sto imparando il tedesco.' },
        { t: 'la carrera', it: 'il corso di laurea; la carriera', ipa: 'la carrEra', ex: 'Estudia la carrera de Derecho.', exIt: 'Studia giurisprudenza.' },
        { t: 'el examen', it: 'l\'esame', ipa: 'el eksAmen', ex: 'He aprobado el examen.', exIt: 'Ho superato l\'esame.' },
        { t: 'aprobar', it: 'superare (un esame)', ipa: 'aprobAr', ex: 'Aprobó con buena nota.', exIt: 'Ha superato con un buon voto.' },
        { t: 'la beca', it: 'la borsa di studio', ipa: 'la bEca', ex: 'Consiguió una beca.', exIt: 'Ha ottenuto una borsa di studio.' },
        { t: 'exigente', it: 'esigente', ipa: 'eksijEnte', ex: 'Es un cliente muy exigente.', exIt: 'È un cliente molto esigente.' },
        { t: 'el horario', it: 'l\'orario', ipa: 'el orArio', ex: 'Tengo un horario flexible.', exIt: 'Ho un orario flessibile.' },
        { t: 'dejar el trabajo', it: 'lasciare il lavoro', ipa: 'dejAr el trabAjo', ex: 'Dejó el trabajo el año pasado.', exIt: 'Ha lasciato il lavoro l\'anno scorso.' },
      ]
    },
    {
      id: 'es-u9', livello: 'B1', emo: '🫀', titolo: 'Carattere e sentimenti',
      parole: [
        { t: 'simpático', it: 'simpatico', ipa: 'simpAtico', ex: 'Tu hermano es muy simpático.', exIt: 'Tuo fratello è molto simpatico.' },
        { t: 'majo', it: 'carino, in gamba (colloquiale)', ipa: 'mAjo', ex: 'Qué majo es tu vecino.', exIt: 'Com\'è simpatico il tuo vicino.' },
        { t: 'testarudo', it: 'testardo', ipa: 'testarUdo', ex: 'Eres muy testarudo.', exIt: 'Sei molto testardo.' },
        { t: 'tímido', it: 'timido', ipa: 'tImido', ex: 'De pequeño era tímido.', exIt: 'Da piccolo era timido.' },
        { t: 'enfadarse', it: 'arrabbiarsi', ipa: 'enfadArse', ex: 'No te enfades conmigo.', exIt: 'Non arrabbiarti con me.' },
        { t: 'echar de menos', it: 'sentire la mancanza di', ipa: 'eciAr de mEnos', ex: 'Te echo mucho de menos.', exIt: 'Mi manchi molto.' },
        { t: 'tener ganas de', it: 'aver voglia di', ipa: 'tenEr gAnas de', ex: 'Tengo ganas de verte.', exIt: 'Ho voglia di vederti.' },
        { t: 'estar harto de', it: 'essere stufo di', ipa: 'estAr Arto de', ex: 'Estoy harto de esperar.', exIt: 'Sono stufo di aspettare.' },
        { t: 'darse cuenta', it: 'rendersi conto', ipa: 'dArse cuEnta', ex: 'No me di cuenta.', exIt: 'Non me ne sono reso conto.' },
        { t: 'preocuparse', it: 'preoccuparsi', ipa: 'preocupArse', ex: 'No te preocupes.', exIt: 'Non preoccuparti.' },
        { t: 'orgulloso', it: 'orgoglioso', ipa: 'orguyOso', ex: 'Estoy orgulloso de ti.', exIt: 'Sono orgoglioso di te.' },
        { t: 'fiarse de', it: 'fidarsi di', ipa: 'fiArse de', ex: 'No me fío de él.', exIt: 'Non mi fido di lui.' },
        { t: 'atreverse a', it: 'osare', ipa: 'atrebErse a', ex: 'No se atrevió a decírselo.', exIt: 'Non ha osato dirglielo.' },
        { t: 'quejarse', it: 'lamentarsi', ipa: 'kejArse', ex: 'Se queja de todo.', exIt: 'Si lamenta di tutto.' },
        { t: 'soportar', it: 'sopportare', ipa: 'soportAr', ex: 'No soporto este ruido.', exIt: 'Non sopporto questo rumore.' },
        { t: 'apetecer', it: 'andare (di fare qualcosa)', ipa: 'apetethEr', ex: '¿Te apetece un café?', exIt: 'Ti va un caffè?' },
      ]
    },

    /* ---------------- B2 ---------------- */
    {
      id: 'es-u10', livello: 'B2', emo: '🗣️', titolo: 'Espressioni e verbi utili',
      parole: [
        { t: 'de hecho', it: 'in effetti, anzi', ipa: 'de Ecio', ex: 'De hecho, ya lo había pensado.', exIt: 'In effetti, ci avevo già pensato.' },
        { t: 'o sea', it: 'cioè', ipa: 'o sEa', ex: 'O sea, que no vienes.', exIt: 'Cioè, non vieni.' },
        { t: 'en cuanto a', it: 'per quanto riguarda', ipa: 'en cuAnto a', ex: 'En cuanto al precio, hablamos luego.', exIt: 'Per quanto riguarda il prezzo, ne parliamo dopo.' },
        { t: 'a pesar de', it: 'nonostante', ipa: 'a pesAr de', ex: 'Vino a pesar de la lluvia.', exIt: 'È venuto nonostante la pioggia.' },
        { t: 'sin embargo', it: 'tuttavia', ipa: 'sin embArgo', ex: 'Es caro; sin embargo, funciona.', exIt: 'È caro; tuttavia funziona.' },
        { t: 'por lo tanto', it: 'quindi, pertanto', ipa: 'por lo tAnto', ex: 'Llegó tarde, por lo tanto empezamos sin él.', exIt: 'È arrivato tardi, quindi abbiamo iniziato senza di lui.' },
        { t: 'llevar a cabo', it: 'portare a termine', ipa: 'yebAr a cAbo', ex: 'Llevaron a cabo el proyecto.', exIt: 'Hanno portato a termine il progetto.' },
        { t: 'darse por vencido', it: 'darsi per vinto', ipa: 'dArse por benthIdo', ex: 'Nunca se da por vencido.', exIt: 'Non si dà mai per vinto.' },
        { t: 'ponerse de acuerdo', it: 'mettersi d\'accordo', ipa: 'ponErse de acuErdo', ex: 'No conseguimos ponernos de acuerdo.', exIt: 'Non riusciamo a metterci d\'accordo.' },
        { t: 'tener en cuenta', it: 'tenere presente', ipa: 'tenEr en cuEnta', ex: 'Ten en cuenta el horario.', exIt: 'Tieni presente l\'orario.' },
        { t: 'valer la pena', it: 'valere la pena', ipa: 'balEr la pEna', ex: 'Vale la pena intentarlo.', exIt: 'Vale la pena provarci.' },
        { t: 'echar una mano', it: 'dare una mano', ipa: 'eciAr Una mAno', ex: '¿Me echas una mano?', exIt: 'Mi dai una mano?' },
        { t: 'salir adelante', it: 'cavarsela, andare avanti', ipa: 'salIr adelAnte', ex: 'Salieron adelante solos.', exIt: 'Ce l\'hanno fatta da soli.' },
        { t: 'a lo mejor', it: 'forse', ipa: 'a lo mejOr', ex: 'A lo mejor viene mañana.', exIt: 'Forse viene domani.' },
        { t: 'menos mal', it: 'meno male', ipa: 'mEnos mal', ex: 'Menos mal que avisaste.', exIt: 'Meno male che hai avvisato.' },
        { t: 'da igual', it: 'fa lo stesso', ipa: 'da iguAl', ex: 'Me da igual, decide tú.', exIt: 'Per me è uguale, decidi tu.' },
      ]
    },
  ],

  /* ---------------- frasi ---------------- */
  frasi: [
    { id: 'es-f1',  livello: 'A1', t: 'Hola, ¿cómo estás?', it: 'Ciao, come stai?' },
    { id: 'es-f2',  livello: 'A1', t: 'Me llamo Marco y soy de Italia.', it: 'Mi chiamo Marco e vengo dall\'Italia.' },
    { id: 'es-f3',  livello: 'A1', t: 'Perdona, no entiendo.', it: 'Scusa, non capisco.' },
    { id: 'es-f4',  livello: 'A1', t: '¿Puedes hablar más despacio, por favor?', it: 'Puoi parlare più lentamente, per favore?' },
    { id: 'es-f5',  livello: 'A1', t: '¿Cuánto cuesta esto?', it: 'Quanto costa questo?' },
    { id: 'es-f6',  livello: 'A1', t: '¿Dónde está la estación?', it: 'Dov\'è la stazione?' },
    { id: 'es-f7',  livello: 'A1', t: 'Una mesa para dos, por favor.', it: 'Un tavolo per due, per favore.' },
    { id: 'es-f8',  livello: 'A1', t: 'La cuenta, por favor.', it: 'Il conto, per favore.' },
    { id: 'es-f9',  livello: 'A2', t: 'Estoy buscando una farmacia por aquí cerca.', it: 'Sto cercando una farmacia qui vicino.' },
    { id: 'es-f10', livello: 'A2', t: 'Llevo veinte minutos esperando el autobús.', it: 'Sto aspettando l\'autobus da venti minuti.' },
    { id: 'es-f11', livello: 'A2', t: 'Ayer fui al médico porque me dolía la cabeza.', it: 'Ieri sono andato dal medico perché mi faceva male la testa.' },
    { id: 'es-f12', livello: 'A2', t: 'El tren sale del andén número cinco.', it: 'Il treno parte dal binario numero cinque.' },
    { id: 'es-f13', livello: 'A2', t: 'Los fines de semana suelo levantarme tarde.', it: 'Nei fine settimana di solito mi alzo tardi.' },
    { id: 'es-f14', livello: 'A2', t: 'Creo que ha habido un error con mi reserva.', it: 'Credo ci sia stato un errore con la mia prenotazione.' },
    { id: 'es-f15', livello: 'A2', t: 'Nunca he estado en Argentina.', it: 'Non sono mai stato in Argentina.' },
    { id: 'es-f16', livello: 'A2', t: '¿A qué hora cerráis los sábados?', it: 'A che ora chiudete il sabato?' },
    { id: 'es-f17', livello: 'B1', t: 'Me gustaría reservar una habitación para dos noches.', it: 'Vorrei prenotare una camera per due notti.' },
    { id: 'es-f18', livello: 'B1', t: 'Si tuviera más tiempo, estudiaría alemán también.', it: 'Se avessi più tempo, studierei anche il tedesco.' },
    { id: 'es-f19', livello: 'B1', t: 'No creo que sea buena idea esperar más.', it: 'Non credo sia una buona idea aspettare ancora.' },
    { id: 'es-f20', livello: 'B1', t: 'Cuando llegué, ya se habían ido todos.', it: 'Quando sono arrivato, se n\'erano già andati tutti.' },
    { id: 'es-f21', livello: 'B1', t: 'Espero que te pongas mejor pronto.', it: 'Spero che tu ti rimetta presto.' },
    { id: 'es-f22', livello: 'B1', t: 'Cuanto más practico, más fácil me resulta.', it: 'Più mi esercito, più mi risulta facile.' },
    { id: 'es-f23', livello: 'B1', t: 'Antes jugaba al fútbol todos los domingos.', it: 'Una volta giocavo a calcio tutte le domeniche.' },
    { id: 'es-f24', livello: 'B1', t: 'Avísame si cambia algo, por favor.', it: 'Avvisami se cambia qualcosa, per favore.' },
    { id: 'es-f25', livello: 'B1', t: 'La verdad es que no estoy del todo convencido.', it: 'A dire il vero non sono del tutto convinto.' },
    { id: 'es-f26', livello: 'B1', t: 'Depende del tiempo que nos quede.', it: 'Dipende dal tempo che ci resta.' },
    { id: 'es-f27', livello: 'B1', t: 'Deberíamos haber reservado con antelación.', it: 'Avremmo dovuto prenotare in anticipo.' },
    { id: 'es-f28', livello: 'B1', t: 'Me dijo que me llamaría esta tarde.', it: 'Mi ha detto che mi avrebbe chiamato questo pomeriggio.' },
    { id: 'es-f29', livello: 'B2', t: 'Prefiero solucionarlo ahora antes que dejarlo para mañana.', it: 'Preferisco risolverlo ora piuttosto che lasciarlo a domani.' },
    { id: 'es-f30', livello: 'B2', t: 'No tiene sentido seguir discutiendo sobre esto.', it: 'Non ha senso continuare a discuterne.' },
    { id: 'es-f31', livello: 'B2', t: 'Lo que más importa es que todos entiendan el plan.', it: 'Ciò che conta di più è che tutti capiscano il piano.' },
    { id: 'es-f32', livello: 'B2', t: 'Vamos un poco retrasados, pero nada grave.', it: 'Siamo un po\' in ritardo, ma niente di grave.' },
    { id: 'es-f33', livello: 'B2', t: 'Ten en cuenta que estas cifras son solo estimaciones.', it: 'Tieni presente che queste cifre sono solo stime.' },
    { id: 'es-f34', livello: 'B2', t: 'No solo llegó tarde, sino que además olvidó los documentos.', it: 'Non solo è arrivato tardi, ma ha anche dimenticato i documenti.' },
    { id: 'es-f35', livello: 'B2', t: 'Me inclino a pensar que deberíamos esperar un poco más.', it: 'Sono propenso a pensare che dovremmo aspettare ancora un po\'.' },
    { id: 'es-f36', livello: 'B2', t: 'Del dicho al hecho hay mucho trecho.', it: 'Tra il dire e il fare c\'è di mezzo il mare.' },
    { id: 'es-f37', livello: 'B2', t: 'Consiguió terminarlo todo ella sola.', it: 'È riuscita a finire tutto da sola.' },
    { id: 'es-f38', livello: 'B2', t: 'Cuanto antes decidamos, mejor para todos.', it: 'Prima decidiamo, meglio è per tutti.' },
    { id: 'es-f39', livello: 'B2', t: 'Asumo toda la responsabilidad del retraso.', it: 'Mi assumo tutta la responsabilità del ritardo.' },
    { id: 'es-f40', livello: 'B2', t: 'Aunque parezca difícil, merece la pena intentarlo.', it: 'Anche se sembra difficile, vale la pena provarci.' },
  ],

  /* ---------------- grammatica ---------------- */
  gram: [
    { id: 'es-g1', livello: 'A1', tipo: 'scelta', domanda: 'Yo ___ italiano.',
      opzioni: ['soy', 'estoy', 'es', 'está'], giusta: 0,
      spiega: '"Ser" per ciò che sei in modo stabile (nazionalità, mestiere). "Estar" per stati e luoghi.' },

    { id: 'es-g2', livello: 'A1', tipo: 'scelta', domanda: 'El libro ___ encima de la mesa.',
      opzioni: ['es', 'está', 'hay', 'tiene'], giusta: 1,
      spiega: 'Posizione nello spazio: sempre "estar".' },

    { id: 'es-g3', livello: 'A1', tipo: 'scelta', domanda: '___ dos sillas en la cocina.',
      opzioni: ['Están', 'Son', 'Hay', 'Tienen'], giusta: 2,
      spiega: '"Hay" (dal verbo haber) per dire che qualcosa esiste. È invariabile: hay una, hay dos.' },

    { id: 'es-g4', livello: 'A1', tipo: 'scelta', domanda: 'Nosotros ___ en Madrid.',
      opzioni: ['vivo', 'vives', 'vivimos', 'viven'], giusta: 2,
      spiega: 'Verbi in -ir: vivo, vives, vive, vivimos, vivís, viven.' },

    { id: 'es-g5', livello: 'A1', tipo: 'ordina', it: 'Ho molta fame.',
      giusta: 'Tengo mucha hambre',
      spiega: 'In spagnolo la fame si "ha", come in italiano: tener hambre.' },

    { id: 'es-g6', livello: 'A2', tipo: 'scelta', domanda: 'Ayer ___ al cine con Ana.',
      opzioni: ['voy', 'iba', 'fui', 'he ido'], giusta: 2,
      spiega: 'Azione conclusa in un momento preciso del passato: indefinido (fui).' },

    { id: 'es-g7', livello: 'A2', tipo: 'scelta', domanda: 'Cuando era niño, ___ mucho al fútbol.',
      opzioni: ['jugué', 'jugaba', 'he jugado', 'juego'], giusta: 1,
      spiega: 'Abitudine nel passato: imperfetto (jugaba).' },

    { id: 'es-g8', livello: 'A2', tipo: 'scelta', domanda: 'Hoy ___ mucho trabajo.',
      opzioni: ['he tenido', 'tuve', 'tenía', 'tendré'], giusta: 0,
      spiega: 'Con "hoy", "esta semana", "este año" si usa il perfecto (he tenido).' },

    { id: 'es-g9', livello: 'A2', tipo: 'scelta', domanda: '___ gusta el café.',
      opzioni: ['Yo', 'Me', 'Mi', 'A yo'], giusta: 1,
      spiega: 'Gustar si costruisce al contrario: "me gusta" = a me piace.' },

    { id: 'es-g10', livello: 'A2', tipo: 'ordina', it: 'Mi fa male la testa.',
      giusta: 'Me duele la cabeza',
      spiega: 'Come gustar: il soggetto è la parte del corpo. Me duele / me duelen.' },

    { id: 'es-g11', livello: 'A2', tipo: 'scrivi', domanda: 'Prima persona singolare del presente di "tener":',
      giusta: ['tengo'], spiega: 'tener → tengo, tienes, tiene, tenemos, tenéis, tienen.' },

    { id: 'es-g12', livello: 'B1', tipo: 'scelta', domanda: 'Espero que ___ pronto.',
      opzioni: ['vienes', 'vengas', 'vendrás', 'venías'], giusta: 1,
      spiega: 'Dopo verbi di desiderio o speranza si usa il congiuntivo: vengas.' },

    { id: 'es-g13', livello: 'B1', tipo: 'scelta', domanda: 'No creo que ___ verdad.',
      opzioni: ['es', 'sea', 'será', 'era'], giusta: 1,
      spiega: '"No creo que" nega la certezza e chiede il congiuntivo: sea.' },

    { id: 'es-g14', livello: 'B1', tipo: 'scelta', domanda: 'Cuando ___ a casa, te llamo.',
      opzioni: ['llego', 'llegue', 'llegaré', 'llegaba'], giusta: 1,
      spiega: '"Cuando" riferito al futuro vuole il congiuntivo presente: cuando llegue.' },

    { id: 'es-g15', livello: 'B1', tipo: 'scelta', domanda: 'Si ___ más tiempo, viajaría más.',
      opzioni: ['tengo', 'tenía', 'tuviera', 'tendré'], giusta: 2,
      spiega: 'Periodo ipotetico dell\'irrealtà: si + congiuntivo imperfetto, poi condizionale.' },

    { id: 'es-g16', livello: 'B1', tipo: 'scelta', domanda: 'No ___ eso, por favor.',
      opzioni: ['dices', 'digas', 'di', 'dirás'], giusta: 1,
      spiega: 'L\'imperativo negativo usa il congiuntivo: no digas, no hagas, no vayas.' },

    { id: 'es-g17', livello: 'B1', tipo: 'ordina', it: 'Me l\'ha detto ieri.',
      giusta: 'Me lo dijo ayer',
      spiega: 'Ordine dei pronomi: prima l\'indiretto (me), poi il diretto (lo).' },

    { id: 'es-g18', livello: 'B1', tipo: 'scelta', domanda: 'Se lo dije a él, no ___ ti.',
      opzioni: ['a', 'de', 'para', 'con'], giusta: 0,
      spiega: 'La "a" personale davanti alle persone: veo a Juan, se lo dije a ti.' },

    { id: 'es-g19', livello: 'B2', tipo: 'scelta', domanda: 'Si lo ___ sabido, te lo habría dicho.',
      opzioni: ['he', 'había', 'hubiera', 'habría'], giusta: 2,
      spiega: 'Ipotesi sul passato: si + hubiera + participio, poi habría + participio.' },

    { id: 'es-g20', livello: 'B2', tipo: 'scelta', domanda: 'Aunque ___ difícil, lo intentaremos.',
      opzioni: ['es', 'sea', 'era', 'fue'], giusta: 1,
      spiega: '"Aunque" + congiuntivo quando la difficoltà è ipotetica o non si vuole confermare.' },

    { id: 'es-g21', livello: 'B2', tipo: 'scelta', domanda: 'Me pidió que ___ más despacio.',
      opzioni: ['hablo', 'hable', 'hablara', 'hablaré'], giusta: 2,
      spiega: 'Verbo principale al passato: il congiuntivo va all\'imperfetto (hablara).' },

    { id: 'es-g22', livello: 'B2', tipo: 'scelta', domanda: 'El informe ___ publicado la semana pasada.',
      opzioni: ['fue', 'estuvo', 'era', 'ha'], giusta: 0,
      spiega: 'Passivo con "ser" + participio: fue publicado.' },

    { id: 'es-g23', livello: 'B2', tipo: 'ordina', it: 'Non appena arriverà, glielo dirò.',
      giusta: 'En cuanto llegue se lo diré',
      spiega: '"En cuanto" + congiuntivo per il futuro; "se lo" perché "le lo" non esiste.' },

    { id: 'es-g24', livello: 'B2', tipo: 'scrivi', domanda: 'Gerundio di "dormir":',
      giusta: ['durmiendo'], spiega: 'Nel gerundio la o diventa u: dormir → durmiendo. Come morir → muriendo.' },
  ],
});
