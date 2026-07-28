'use strict';
/* ============================================================
   TEDESCO — contenuti
   L'articolo fa parte della parola: impara "der Tisch", non "Tisch".
   Il campo "ipa" è la lettura all'italiana (sc = come in "scena",
   h = aspirata, ü/ö = suoni non italiani, spiegati caso per caso).
   ============================================================ */

DB.reg({
  cod: 'de',
  nome: 'Tedesco',
  bandiera: '🇩🇪',
  tag: 'de-DE',
  tagAlt: 'de-AT',
  partenza: 'A1',
  nota: 'Impara sempre il sostantivo con il suo articolo: der (maschile), die (femminile), das (neutro).',

  unita: [

    /* ---------------- A1 ---------------- */
    {
      id: 'de-u1', livello: 'A1', emo: '👋', titolo: 'Saluti e prime frasi',
      parole: [
        { t: 'Hallo', it: 'ciao', ipa: 'hAllo (h aspirata)', ex: 'Hallo, wie geht es dir?', exIt: 'Ciao, come stai?' },
        { t: 'Guten Morgen', it: 'buongiorno (mattina)', ipa: 'gUten mOrghen', ex: 'Guten Morgen, Frau Weber.', exIt: 'Buongiorno, signora Weber.' },
        { t: 'Guten Tag', it: 'buongiorno (giornata)', ipa: 'gUten tAk', ex: 'Guten Tag, ich habe einen Termin.', exIt: 'Buongiorno, ho un appuntamento.' },
        { t: 'Guten Abend', it: 'buonasera', ipa: 'gUten Abent', ex: 'Guten Abend zusammen.', exIt: 'Buonasera a tutti.' },
        { t: 'Tschüss', it: 'ciao (congedo)', ipa: 'ciUss', ex: 'Tschüss, bis morgen!', exIt: 'Ciao, a domani!' },
        { t: 'bitte', it: 'per favore; prego', ipa: 'bItte', ex: 'Einen Kaffee, bitte.', exIt: 'Un caffè, per favore.' },
        { t: 'danke', it: 'grazie', ipa: 'dAnke', ex: 'Vielen Dank für alles.', exIt: 'Grazie mille di tutto.' },
        { t: 'Entschuldigung', it: 'scusi, permesso', ipa: 'entsciUldigung', ex: 'Entschuldigung, wo ist der Bahnhof?', exIt: 'Scusi, dov\'è la stazione?' },
        { t: 'Es tut mir leid', it: 'mi dispiace', ipa: 'es tut mir lait', ex: 'Es tut mir wirklich leid.', exIt: 'Mi dispiace davvero.' },
        { t: 'Wie geht es Ihnen?', it: 'come sta? (formale)', ipa: 'vi ghet es Inen', ex: 'Guten Tag, wie geht es Ihnen?', exIt: 'Buongiorno, come sta?' },
        { t: 'Ich heiße', it: 'mi chiamo', ipa: 'ih hAisse', ex: 'Ich heiße Marco.', exIt: 'Mi chiamo Marco.' },
        { t: 'Ich komme aus', it: 'vengo da', ipa: 'ih kOmme aus', ex: 'Ich komme aus Italien.', exIt: 'Vengo dall\'Italia.' },
        { t: 'Ich verstehe nicht', it: 'non capisco', ipa: 'ih fersctEe niht', ex: 'Entschuldigung, ich verstehe nicht.', exIt: 'Scusi, non capisco.' },
        { t: 'Sprechen Sie Englisch?', it: 'parla inglese?', ipa: 'sprEhen si Ennglisc', ex: 'Sprechen Sie Englisch oder Italienisch?', exIt: 'Parla inglese o italiano?' },
        { t: 'ja / nein', it: 'sì / no', ipa: 'ia / nain', ex: 'Ja, gerne. Nein, danke.', exIt: 'Sì, volentieri. No, grazie.' },
        { t: 'vielleicht', it: 'forse', ipa: 'filAiht', ex: 'Vielleicht komme ich später.', exIt: 'Forse vengo più tardi.' },
      ]
    },
    {
      id: 'de-u2', livello: 'A1', emo: '👪', titolo: 'Persone e famiglia',
      parole: [
        { t: 'die Familie', it: 'la famiglia', ipa: 'di famIlie', ex: 'Meine Familie wohnt in Italien.', exIt: 'La mia famiglia vive in Italia.' },
        { t: 'der Bruder', it: 'il fratello', ipa: 'der brUder', ex: 'Mein Bruder ist Lehrer.', exIt: 'Mio fratello è insegnante.' },
        { t: 'die Schwester', it: 'la sorella', ipa: 'di scvEster', ex: 'Ich habe zwei Schwestern.', exIt: 'Ho due sorelle.' },
        { t: 'der Vater', it: 'il padre', ipa: 'der fAter', ex: 'Sein Vater arbeitet nachts.', exIt: 'Suo padre lavora di notte.' },
        { t: 'die Mutter', it: 'la madre', ipa: 'di mUtter', ex: 'Meine Mutter kocht sehr gut.', exIt: 'Mia madre cucina molto bene.' },
        { t: 'das Kind', it: 'il bambino', ipa: 'das kind', ex: 'Das Kind schläft schon.', exIt: 'Il bambino dorme già.' },
        { t: 'der Freund', it: 'l\'amico; il fidanzato', ipa: 'der froind', ex: 'Er ist mein bester Freund.', exIt: 'È il mio migliore amico.' },
        { t: 'die Frau', it: 'la donna; la moglie', ipa: 'di frau', ex: 'Seine Frau ist Ärztin.', exIt: 'Sua moglie è medico.' },
        { t: 'der Mann', it: 'l\'uomo; il marito', ipa: 'der mann', ex: 'Ihr Mann kommt später.', exIt: 'Suo marito arriva più tardi.' },
        { t: 'der Nachbar', it: 'il vicino di casa', ipa: 'der nAhbar', ex: 'Der Nachbar ist sehr nett.', exIt: 'Il vicino è molto gentile.' },
        { t: 'die Leute', it: 'la gente', ipa: 'di lOite', ex: 'Hier sind viele Leute.', exIt: 'Qui c\'è molta gente.' },
        { t: 'jung', it: 'giovane', ipa: 'iung', ex: 'Sie ist noch sehr jung.', exIt: 'È ancora molto giovane.' },
        { t: 'alt', it: 'vecchio; di età', ipa: 'alt', ex: 'Wie alt bist du?', exIt: 'Quanti anni hai?' },
        { t: 'verheiratet', it: 'sposato', ipa: 'ferhAiratet', ex: 'Sie sind seit zehn Jahren verheiratet.', exIt: 'Sono sposati da dieci anni.' },
        { t: 'zusammen', it: 'insieme', ipa: 'zusAmmen (z = ts)', ex: 'Wir arbeiten zusammen.', exIt: 'Lavoriamo insieme.' },
        { t: 'allein', it: 'da solo', ipa: 'alAin', ex: 'Ich wohne allein.', exIt: 'Vivo da solo.' },
      ]
    },
    {
      id: 'de-u3', livello: 'A1', emo: '🏠', titolo: 'Casa e oggetti',
      parole: [
        { t: 'das Haus', it: 'la casa', ipa: 'das haus', ex: 'Das Haus hat einen Garten.', exIt: 'La casa ha un giardino.' },
        { t: 'die Wohnung', it: 'l\'appartamento', ipa: 'di vOnung', ex: 'Meine Wohnung ist klein.', exIt: 'Il mio appartamento è piccolo.' },
        { t: 'das Zimmer', it: 'la stanza', ipa: 'das zImmer (ts)', ex: 'Das Zimmer ist sehr hell.', exIt: 'La stanza è molto luminosa.' },
        { t: 'die Küche', it: 'la cucina', ipa: 'di kIUhe (ü = i con labbra a u)', ex: 'Ich bin in der Küche.', exIt: 'Sono in cucina.' },
        { t: 'die Tür', it: 'la porta', ipa: 'di tIUr', ex: 'Mach bitte die Tür zu.', exIt: 'Chiudi la porta, per favore.' },
        { t: 'das Fenster', it: 'la finestra', ipa: 'das fEnster', ex: 'Kannst du das Fenster öffnen?', exIt: 'Puoi aprire la finestra?' },
        { t: 'das Bett', it: 'il letto', ipa: 'das bett', ex: 'Das Bett ist sehr bequem.', exIt: 'Il letto è molto comodo.' },
        { t: 'der Tisch', it: 'il tavolo', ipa: 'der tisc', ex: 'Die Schlüssel liegen auf dem Tisch.', exIt: 'Le chiavi sono sul tavolo.' },
        { t: 'der Stuhl', it: 'la sedia', ipa: 'der sctul', ex: 'Wir brauchen noch zwei Stühle.', exIt: 'Ci servono ancora due sedie.' },
        { t: 'der Schlüssel', it: 'la chiave', ipa: 'der sclIUssel', ex: 'Ich habe meinen Schlüssel verloren.', exIt: 'Ho perso la chiave.' },
        { t: 'das Handy', it: 'il cellulare', ipa: 'das hEndi', ex: 'Mein Handy ist leer.', exIt: 'Il mio cellulare è scarico.' },
        { t: 'die Kleidung', it: 'i vestiti', ipa: 'di klAidung', ex: 'Die Kleidung ist in der Waschmaschine.', exIt: 'I vestiti sono in lavatrice.' },
        { t: 'das Geld', it: 'il denaro', ipa: 'das gheld', ex: 'Ich habe kein Geld dabei.', exIt: 'Non ho soldi con me.' },
        { t: 'putzen', it: 'pulire', ipa: 'pUtzen', ex: 'Ich muss die Küche putzen.', exIt: 'Devo pulire la cucina.' },
        { t: 'suchen', it: 'cercare', ipa: 'sUhen', ex: 'Ich suche meine Brille.', exIt: 'Sto cercando i miei occhiali.' },
        { t: 'brauchen', it: 'avere bisogno di', ipa: 'brAuhen', ex: 'Ich brauche deine Hilfe.', exIt: 'Ho bisogno del tuo aiuto.' },
      ]
    },
    {
      id: 'de-u4', livello: 'A1', emo: '🛒', titolo: 'Cibo e spesa',
      parole: [
        { t: 'das Essen', it: 'il cibo, il pasto', ipa: 'das Essen', ex: 'Das Essen war sehr gut.', exIt: 'Il cibo era molto buono.' },
        { t: 'das Frühstück', it: 'la colazione', ipa: 'das frIUsctIUk', ex: 'Frühstück gibt es ab sieben.', exIt: 'La colazione è dalle sette.' },
        { t: 'das Wasser', it: 'l\'acqua', ipa: 'das vAsser', ex: 'Ein Wasser ohne Kohlensäure, bitte.', exIt: 'Un\'acqua naturale, per favore.' },
        { t: 'das Brot', it: 'il pane', ipa: 'das brot', ex: 'Ich kaufe Brot beim Bäcker.', exIt: 'Compro il pane dal panettiere.' },
        { t: 'das Fleisch', it: 'la carne', ipa: 'das flaisc', ex: 'Ich esse kein Fleisch.', exIt: 'Non mangio carne.' },
        { t: 'der Käse', it: 'il formaggio', ipa: 'der kEse', ex: 'Der Käse ist aus Bayern.', exIt: 'Il formaggio è della Baviera.' },
        { t: 'das Obst', it: 'la frutta', ipa: 'das opst', ex: 'Ich esse jeden Tag Obst.', exIt: 'Mangio frutta ogni giorno.' },
        { t: 'einkaufen', it: 'fare la spesa', ipa: 'Ainkaufen', ex: 'Ich gehe am Samstag einkaufen.', exIt: 'Sabato vado a fare la spesa.' },
        { t: 'die Rechnung', it: 'il conto', ipa: 'di rEhnung', ex: 'Die Rechnung, bitte.', exIt: 'Il conto, per favore.' },
        { t: 'bezahlen', it: 'pagare', ipa: 'betzAlen', ex: 'Kann ich mit Karte bezahlen?', exIt: 'Posso pagare con la carta?' },
        { t: 'bestellen', it: 'ordinare', ipa: 'besctEllen', ex: 'Wir möchten bestellen.', exIt: 'Vorremmo ordinare.' },
        { t: 'lecker', it: 'buono, gustoso', ipa: 'lEker', ex: 'Das schmeckt sehr lecker.', exIt: 'È molto buono.' },
        { t: 'Hunger haben', it: 'avere fame', ipa: 'hUngher hAben', ex: 'Ich habe großen Hunger.', exIt: 'Ho molta fame.' },
        { t: 'Durst haben', it: 'avere sete', ipa: 'durst hAben', ex: 'Hast du Durst?', exIt: 'Hai sete?' },
        { t: 'der Supermarkt', it: 'il supermercato', ipa: 'der sUpermarkt', ex: 'Der Supermarkt schließt um acht.', exIt: 'Il supermercato chiude alle otto.' },
        { t: 'billig / teuer', it: 'economico / caro', ipa: 'bIllih / tOier', ex: 'Hier ist alles teuer.', exIt: 'Qui è tutto caro.' },
      ]
    },

    /* ---------------- A2 ---------------- */
    {
      id: 'de-u5', livello: 'A2', emo: '🚉', titolo: 'Città e trasporti',
      parole: [
        { t: 'die Stadt', it: 'la città', ipa: 'di sctatt', ex: 'Die Stadt ist sehr ruhig.', exIt: 'La città è molto tranquilla.' },
        { t: 'die Straße', it: 'la strada', ipa: 'di sctrAsse', ex: 'Ich wohne in dieser Straße.', exIt: 'Abito in questa via.' },
        { t: 'der Bahnhof', it: 'la stazione', ipa: 'der bAnhof', ex: 'Der Bahnhof ist gleich um die Ecke.', exIt: 'La stazione è dietro l\'angolo.' },
        { t: 'die Haltestelle', it: 'la fermata', ipa: 'di hAltesctelle', ex: 'Die Haltestelle ist gegenüber.', exIt: 'La fermata è di fronte.' },
        { t: 'die Fahrkarte', it: 'il biglietto', ipa: 'di fArkarte', ex: 'Zwei Fahrkarten nach Berlin, bitte.', exIt: 'Due biglietti per Berlino, per favore.' },
        { t: 'das Gleis', it: 'il binario', ipa: 'das glais', ex: 'Der Zug fährt von Gleis fünf.', exIt: 'Il treno parte dal binario cinque.' },
        { t: 'umsteigen', it: 'cambiare (mezzo)', ipa: 'Umsctaighen', ex: 'Du musst in München umsteigen.', exIt: 'Devi cambiare a Monaco.' },
        { t: 'die Verspätung', it: 'il ritardo', ipa: 'di fersptEtung', ex: 'Der Zug hat zwanzig Minuten Verspätung.', exIt: 'Il treno ha venti minuti di ritardo.' },
        { t: 'rechts / links', it: 'a destra / a sinistra', ipa: 'rehts / links', ex: 'Gehen Sie rechts, dann links.', exIt: 'Vada a destra, poi a sinistra.' },
        { t: 'geradeaus', it: 'sempre dritto', ipa: 'gherAdeaus', ex: 'Gehen Sie immer geradeaus.', exIt: 'Vada sempre dritto.' },
        { t: 'in der Nähe', it: 'nelle vicinanze', ipa: 'in der nEe', ex: 'Gibt es eine Apotheke in der Nähe?', exIt: 'C\'è una farmacia qui vicino?' },
        { t: 'weit', it: 'lontano', ipa: 'vait', ex: 'Ist es weit von hier?', exIt: 'È lontano da qui?' },
        { t: 'die Ecke', it: 'l\'angolo', ipa: 'di Ecke', ex: 'Wir treffen uns an der Ecke.', exIt: 'Ci vediamo all\'angolo.' },
        { t: 'parken', it: 'parcheggiare', ipa: 'pArken', ex: 'Hier darf man nicht parken.', exIt: 'Qui non si può parcheggiare.' },
        { t: 'der Stau', it: 'l\'ingorgo', ipa: 'der sctau', ex: 'Wir standen zwei Stunden im Stau.', exIt: 'Siamo stati due ore nel traffico.' },
        { t: 'zu Fuß', it: 'a piedi', ipa: 'tsu fuss', ex: 'Ich gehe lieber zu Fuß.', exIt: 'Preferisco andare a piedi.' },
      ]
    },
    {
      id: 'de-u6', livello: 'A2', emo: '🗓️', titolo: 'Tempo e appuntamenti',
      parole: [
        { t: 'heute', it: 'oggi', ipa: 'hOite', ex: 'Heute arbeite ich nicht.', exIt: 'Oggi non lavoro.' },
        { t: 'morgen', it: 'domani', ipa: 'mOrghen', ex: 'Morgen früh habe ich Zeit.', exIt: 'Domani mattina ho tempo.' },
        { t: 'gestern', it: 'ieri', ipa: 'ghEstern', ex: 'Gestern hat es geregnet.', exIt: 'Ieri è piovuto.' },
        { t: 'die Woche', it: 'la settimana', ipa: 'di vOhe', ex: 'Nächste Woche bin ich in Wien.', exIt: 'La prossima settimana sono a Vienna.' },
        { t: 'das Wochenende', it: 'il fine settimana', ipa: 'das vOhenende', ex: 'Was machst du am Wochenende?', exIt: 'Cosa fai nel fine settimana?' },
        { t: 'der Termin', it: 'l\'appuntamento', ipa: 'der termIn', ex: 'Ich habe einen Termin um drei.', exIt: 'Ho un appuntamento alle tre.' },
        { t: 'die Uhrzeit', it: 'l\'ora', ipa: 'di Urtsait', ex: 'Wie spät ist es?', exIt: 'Che ore sono?' },
        { t: 'früh / spät', it: 'presto / tardi', ipa: 'friU / spEt', ex: 'Ich stehe sehr früh auf.', exIt: 'Mi alzo molto presto.' },
        { t: 'jetzt', it: 'adesso', ipa: 'ietst', ex: 'Jetzt kann ich nicht.', exIt: 'Adesso non posso.' },
        { t: 'später', it: 'più tardi', ipa: 'sptEter', ex: 'Ich rufe dich später an.', exIt: 'Ti chiamo più tardi.' },
        { t: 'immer / nie', it: 'sempre / mai', ipa: 'Immer / ni', ex: 'Er kommt immer zu spät und sagt nie Bescheid.', exIt: 'Arriva sempre tardi e non avvisa mai.' },
        { t: 'manchmal', it: 'a volte', ipa: 'mAnhmal', ex: 'Manchmal arbeite ich am Samstag.', exIt: 'A volte lavoro il sabato.' },
        { t: 'es ist kalt', it: 'fa freddo', ipa: 'es ist kalt', ex: 'Heute ist es sehr kalt.', exIt: 'Oggi fa molto freddo.' },
        { t: 'es regnet', it: 'piove', ipa: 'es rEgnet', ex: 'Es regnet seit heute Morgen.', exIt: 'Piove da stamattina.' },
        { t: 'dauern', it: 'durare', ipa: 'dAuern', ex: 'Der Film dauert zwei Stunden.', exIt: 'Il film dura due ore.' },
        { t: 'sich verabreden', it: 'darsi appuntamento', ipa: 'sih ferAbreden', ex: 'Wir haben uns für Freitag verabredet.', exIt: 'Ci siamo dati appuntamento per venerdì.' },
      ]
    },
    {
      id: 'de-u7', livello: 'A2', emo: '🩺', titolo: 'Corpo e salute',
      parole: [
        { t: 'der Kopf', it: 'la testa', ipa: 'der kopf', ex: 'Mein Kopf tut weh.', exIt: 'Mi fa male la testa.' },
        { t: 'der Rücken', it: 'la schiena', ipa: 'der rIUken', ex: 'Ich habe Rückenschmerzen.', exIt: 'Ho mal di schiena.' },
        { t: 'das Bein', it: 'la gamba', ipa: 'das bain', ex: 'Er hat sich das Bein gebrochen.', exIt: 'Si è rotto una gamba.' },
        { t: 'der Arm', it: 'il braccio', ipa: 'der arm', ex: 'Heb den Arm.', exIt: 'Alza il braccio.' },
        { t: 'die Hand', it: 'la mano', ipa: 'di hand', ex: 'Gib mir deine Hand.', exIt: 'Dammi la mano.' },
        { t: 'der Fuß', it: 'il piede', ipa: 'der fuss', ex: 'Mein rechter Fuß tut weh.', exIt: 'Mi fa male il piede destro.' },
        { t: 'wehtun', it: 'far male', ipa: 'vEtun', ex: 'Wo tut es weh?', exIt: 'Dove fa male?' },
        { t: 'krank', it: 'malato', ipa: 'krank', ex: 'Ich bin seit Montag krank.', exIt: 'Sono malato da lunedì.' },
        { t: 'der Arzt', it: 'il medico', ipa: 'der artst', ex: 'Ich gehe morgen zum Arzt.', exIt: 'Domani vado dal medico.' },
        { t: 'die Apotheke', it: 'la farmacia', ipa: 'di apotEke', ex: 'Die Apotheke hat bis acht offen.', exIt: 'La farmacia è aperta fino alle otto.' },
        { t: 'das Rezept', it: 'la ricetta medica', ipa: 'das retsEpt', ex: 'Dafür brauchen Sie ein Rezept.', exIt: 'Per questo le serve una ricetta.' },
        { t: 'das Fieber', it: 'la febbre', ipa: 'das fIber', ex: 'Sie hat hohes Fieber.', exIt: 'Ha la febbre alta.' },
        { t: 'der Husten', it: 'la tosse', ipa: 'der hUsten', ex: 'Ich habe seit gestern Husten.', exIt: 'Ho la tosse da ieri.' },
        { t: 'müde', it: 'stanco', ipa: 'mIUde', ex: 'Ich bin sehr müde.', exIt: 'Sono molto stanco.' },
        { t: 'sich ausruhen', it: 'riposarsi', ipa: 'sih Ausruen', ex: 'Du musst dich ausruhen.', exIt: 'Devi riposarti.' },
        { t: 'gute Besserung', it: 'guarisci presto', ipa: 'gUte bEsserung', ex: 'Gute Besserung!', exIt: 'Rimettiti presto!' },
      ]
    },

    /* ---------------- B1 ---------------- */
    {
      id: 'de-u8', livello: 'B1', emo: '💼', titolo: 'Lavoro e studio',
      parole: [
        { t: 'die Arbeit', it: 'il lavoro', ipa: 'di Arbait', ex: 'Ich suche seit März Arbeit.', exIt: 'Cerco lavoro da marzo.' },
        { t: 'die Firma', it: 'l\'azienda', ipa: 'di fIrma', ex: 'Die Firma hat hundert Mitarbeiter.', exIt: 'L\'azienda ha cento dipendenti.' },
        { t: 'das Gehalt', it: 'lo stipendio', ipa: 'das ghehAlt', ex: 'Das Gehalt ist nicht besonders hoch.', exIt: 'Lo stipendio non è particolarmente alto.' },
        { t: 'der Chef', it: 'il capo', ipa: 'der scef', ex: 'Mein Chef ist sehr streng.', exIt: 'Il mio capo è molto severo.' },
        { t: 'die Besprechung', it: 'la riunione', ipa: 'di besprEhung', ex: 'Die Besprechung beginnt um zehn.', exIt: 'La riunione inizia alle dieci.' },
        { t: 'die Frist', it: 'la scadenza', ipa: 'di frist', ex: 'Die Frist läuft am Freitag ab.', exIt: 'La scadenza è venerdì.' },
        { t: 'einstellen', it: 'assumere', ipa: 'Ainsctellen', ex: 'Sie wollen drei Leute einstellen.', exIt: 'Vogliono assumere tre persone.' },
        { t: 'das Vorstellungsgespräch', it: 'il colloquio di lavoro', ipa: 'das fOrsctellungsghesprEh', ex: 'Ich habe am Montag ein Vorstellungsgespräch.', exIt: 'Lunedì ho un colloquio.' },
        { t: 'die Bewerbung', it: 'la candidatura', ipa: 'di bevErbung', ex: 'Ich habe meine Bewerbung geschickt.', exIt: 'Ho inviato la mia candidatura.' },
        { t: 'die Ausbildung', it: 'la formazione professionale', ipa: 'di Ausbildung', ex: 'Er macht eine Ausbildung als Koch.', exIt: 'Sta facendo una formazione da cuoco.' },
        { t: 'die Prüfung', it: 'l\'esame', ipa: 'di prIUfung', ex: 'Ich habe die Prüfung bestanden.', exIt: 'Ho superato l\'esame.' },
        { t: 'bestehen', it: 'superare (un esame)', ipa: 'besctEen', ex: 'Sie hat mit guter Note bestanden.', exIt: 'Ha superato con un buon voto.' },
        { t: 'die Erfahrung', it: 'l\'esperienza', ipa: 'di erfArung', ex: 'Er hat viel Erfahrung.', exIt: 'Ha molta esperienza.' },
        { t: 'zuständig sein', it: 'essere responsabile di', ipa: 'tsUsctendih sain', ex: 'Wer ist dafür zuständig?', exIt: 'Chi è responsabile di questo?' },
        { t: 'die Überstunden', it: 'gli straordinari', ipa: 'di IUbersctunden', ex: 'Letzten Monat hatte ich viele Überstunden.', exIt: 'Il mese scorso ho fatto molti straordinari.' },
        { t: 'kündigen', it: 'licenziarsi, disdire', ipa: 'kIUndighen', ex: 'Sie hat nach zwei Jahren gekündigt.', exIt: 'Si è licenziata dopo due anni.' },
      ]
    },
    {
      id: 'de-u9', livello: 'B1', emo: '🫀', titolo: 'Carattere e sentimenti',
      parole: [
        { t: 'nett', it: 'gentile, simpatico', ipa: 'nett', ex: 'Dein Bruder ist sehr nett.', exIt: 'Tuo fratello è molto gentile.' },
        { t: 'zuverlässig', it: 'affidabile', ipa: 'tsuferlEssih', ex: 'Sie ist die zuverlässigste Person hier.', exIt: 'È la persona più affidabile qui.' },
        { t: 'stur', it: 'testardo', ipa: 'sctur', ex: 'Du bist wirklich stur.', exIt: 'Sei davvero testardo.' },
        { t: 'schüchtern', it: 'timido', ipa: 'sciUhtern', ex: 'Als Kind war ich schüchtern.', exIt: 'Da bambino ero timido.' },
        { t: 'sich ärgern', it: 'arrabbiarsi', ipa: 'sih Erghern', ex: 'Ärgere dich nicht darüber.', exIt: 'Non arrabbiarti per questo.' },
        { t: 'vermissen', it: 'sentire la mancanza di', ipa: 'fermIssen', ex: 'Ich vermisse dich sehr.', exIt: 'Mi manchi molto.' },
        { t: 'Lust haben auf', it: 'aver voglia di', ipa: 'lust hAben auf', ex: 'Hast du Lust auf einen Kaffee?', exIt: 'Ti va un caffè?' },
        { t: 'genervt sein', it: 'essere infastidito', ipa: 'ghenErft sain', ex: 'Ich bin genervt von dem Lärm.', exIt: 'Sono infastidito dal rumore.' },
        { t: 'sich freuen auf', it: 'non vedere l\'ora di', ipa: 'sih frOien auf', ex: 'Ich freue mich auf das Wochenende.', exIt: 'Non vedo l\'ora che arrivi il fine settimana.' },
        { t: 'merken', it: 'accorgersi', ipa: 'mErken', ex: 'Ich habe es nicht gemerkt.', exIt: 'Non me ne sono accorto.' },
        { t: 'sich Sorgen machen', it: 'preoccuparsi', ipa: 'sih sOrghen mAhen', ex: 'Mach dir keine Sorgen.', exIt: 'Non preoccuparti.' },
        { t: 'stolz auf', it: 'orgoglioso di', ipa: 'sctolts auf', ex: 'Ich bin stolz auf dich.', exIt: 'Sono orgoglioso di te.' },
        { t: 'vertrauen', it: 'fidarsi di', ipa: 'fertrAuen', ex: 'Ich vertraue ihm völlig.', exIt: 'Mi fido di lui completamente.' },
        { t: 'sich beschweren', it: 'lamentarsi (formalmente)', ipa: 'sih bescvEren', ex: 'Er beschwert sich über alles.', exIt: 'Si lamenta di tutto.' },
        { t: 'aushalten', it: 'sopportare', ipa: 'Aushalten', ex: 'Diesen Lärm halte ich nicht aus.', exIt: 'Questo rumore non lo sopporto.' },
        { t: 'gewöhnt sein an', it: 'essere abituato a', ipa: 'ghevIUnt sain an', ex: 'Ich bin an lange Tage gewöhnt.', exIt: 'Sono abituato alle giornate lunghe.' },
      ]
    },

    /* ---------------- B2 ---------------- */
    {
      id: 'de-u10', livello: 'B2', emo: '🔗', titolo: 'Verbi separabili e connettivi',
      parole: [
        { t: 'anfangen', it: 'cominciare', ipa: 'Anfanghen', ex: 'Wir fangen um neun an.', exIt: 'Cominciamo alle nove.' },
        { t: 'aufhören', it: 'smettere', ipa: 'AufhIUren', ex: 'Hör bitte damit auf.', exIt: 'Smettila, per favore.' },
        { t: 'vorschlagen', it: 'proporre', ipa: 'fOrsclaghen', ex: 'Ich schlage einen Kompromiss vor.', exIt: 'Propongo un compromesso.' },
        { t: 'zusammenfassen', it: 'riassumere', ipa: 'tsusAmmenfassen', ex: 'Fassen Sie bitte kurz zusammen.', exIt: 'Riassuma brevemente, per favore.' },
        { t: 'sich durchsetzen', it: 'imporsi, farsi valere', ipa: 'sih dUrhsetsen', ex: 'Sie hat sich am Ende durchgesetzt.', exIt: 'Alla fine si è imposta.' },
        { t: 'verschieben', it: 'rimandare', ipa: 'fersciben', ex: 'Wir müssen den Termin verschieben.', exIt: 'Dobbiamo rimandare l\'appuntamento.' },
        { t: 'aufgeben', it: 'arrendersi', ipa: 'Aufgheben', ex: 'Gib jetzt nicht auf.', exIt: 'Non arrenderti adesso.' },
        { t: 'herausfinden', it: 'scoprire', ipa: 'herAusfinden', ex: 'Ich habe die Wahrheit herausgefunden.', exIt: 'Ho scoperto la verità.' },
        { t: 'darauf hinweisen', it: 'far notare', ipa: 'darAuf hInvaisen', ex: 'Sie hat auf den Fehler hingewiesen.', exIt: 'Ha fatto notare l\'errore.' },
        { t: 'trotzdem', it: 'nonostante ciò', ipa: 'trOtsdem', ex: 'Es regnete; trotzdem sind wir gegangen.', exIt: 'Pioveva; nonostante ciò siamo andati.' },
        { t: 'obwohl', it: 'sebbene', ipa: 'obvOl', ex: 'Obwohl es spät war, blieb er.', exIt: 'Sebbene fosse tardi, è rimasto.' },
        { t: 'deshalb', it: 'perciò', ipa: 'dEshalb', ex: 'Er kam zu spät, deshalb haben wir angefangen.', exIt: 'È arrivato tardi, perciò abbiamo iniziato.' },
        { t: 'allerdings', it: 'tuttavia', ipa: 'Allerdings', ex: 'Es ist günstig, allerdings nicht sehr gut.', exIt: 'È conveniente, tuttavia non molto buono.' },
        { t: 'außerdem', it: 'inoltre', ipa: 'Ausserdem', ex: 'Außerdem fehlt uns die Zeit.', exIt: 'Inoltre ci manca il tempo.' },
        { t: 'berücksichtigen', it: 'tenere in considerazione', ipa: 'berIUksihtighen', ex: 'Wir müssen die Kosten berücksichtigen.', exIt: 'Dobbiamo tenere conto dei costi.' },
        { t: 'es lohnt sich', it: 'ne vale la pena', ipa: 'es lont sih', ex: 'Es lohnt sich, es zu versuchen.', exIt: 'Vale la pena provarci.' },
      ]
    },
  ],

  /* ---------------- frasi ---------------- */
  frasi: [
    { id: 'de-f1',  livello: 'A1', t: 'Hallo, wie geht es dir?', it: 'Ciao, come stai?' },
    { id: 'de-f2',  livello: 'A1', t: 'Ich heiße Marco und komme aus Italien.', it: 'Mi chiamo Marco e vengo dall\'Italia.' },
    { id: 'de-f3',  livello: 'A1', t: 'Entschuldigung, ich verstehe nicht.', it: 'Scusi, non capisco.' },
    { id: 'de-f4',  livello: 'A1', t: 'Können Sie bitte langsamer sprechen?', it: 'Può parlare più lentamente, per favore?' },
    { id: 'de-f5',  livello: 'A1', t: 'Was kostet das?', it: 'Quanto costa?' },
    { id: 'de-f6',  livello: 'A1', t: 'Wo ist der Bahnhof, bitte?', it: 'Dov\'è la stazione, per favore?' },
    { id: 'de-f7',  livello: 'A1', t: 'Einen Tisch für zwei Personen, bitte.', it: 'Un tavolo per due persone, per favore.' },
    { id: 'de-f8',  livello: 'A1', t: 'Die Rechnung, bitte.', it: 'Il conto, per favore.' },
    { id: 'de-f9',  livello: 'A2', t: 'Ich suche eine Apotheke in der Nähe.', it: 'Sto cercando una farmacia qui vicino.' },
    { id: 'de-f10', livello: 'A2', t: 'Ich warte seit zwanzig Minuten auf den Bus.', it: 'Aspetto l\'autobus da venti minuti.' },
    { id: 'de-f11', livello: 'A2', t: 'Gestern bin ich zum Arzt gegangen.', it: 'Ieri sono andato dal medico.' },
    { id: 'de-f12', livello: 'A2', t: 'Der Zug fährt von Gleis fünf ab.', it: 'Il treno parte dal binario cinque.' },
    { id: 'de-f13', livello: 'A2', t: 'Am Wochenende stehe ich meistens spät auf.', it: 'Nel fine settimana di solito mi alzo tardi.' },
    { id: 'de-f14', livello: 'A2', t: 'Ich glaube, da ist ein Fehler passiert.', it: 'Credo che ci sia stato un errore.' },
    { id: 'de-f15', livello: 'A2', t: 'Ich war noch nie in Berlin.', it: 'Non sono mai stato a Berlino.' },
    { id: 'de-f16', livello: 'A2', t: 'Wann haben Sie am Samstag geöffnet?', it: 'Quando siete aperti il sabato?' },
    { id: 'de-f17', livello: 'B1', t: 'Ich möchte ein Zimmer für zwei Nächte reservieren.', it: 'Vorrei prenotare una camera per due notti.' },
    { id: 'de-f18', livello: 'B1', t: 'Wenn ich mehr Zeit hätte, würde ich auch Spanisch lernen.', it: 'Se avessi più tempo, imparerei anche lo spagnolo.' },
    { id: 'de-f19', livello: 'B1', t: 'Ich glaube nicht, dass das eine gute Idee ist.', it: 'Non credo che sia una buona idea.' },
    { id: 'de-f20', livello: 'B1', t: 'Als ich ankam, waren schon alle weg.', it: 'Quando sono arrivato, se n\'erano già andati tutti.' },
    { id: 'de-f21', livello: 'B1', t: 'Ich hoffe, dass du bald wieder gesund bist.', it: 'Spero che tu ti rimetta presto.' },
    { id: 'de-f22', livello: 'B1', t: 'Je mehr ich übe, desto leichter wird es.', it: 'Più mi esercito, più diventa facile.' },
    { id: 'de-f23', livello: 'B1', t: 'Früher habe ich jeden Sonntag Fußball gespielt.', it: 'Una volta giocavo a calcio ogni domenica.' },
    { id: 'de-f24', livello: 'B1', t: 'Sag mir Bescheid, falls sich etwas ändert.', it: 'Fammi sapere se qualcosa cambia.' },
    { id: 'de-f25', livello: 'B1', t: 'Ehrlich gesagt bin ich nicht ganz überzeugt.', it: 'A dire il vero non sono del tutto convinto.' },
    { id: 'de-f26', livello: 'B1', t: 'Das hängt davon ab, wie viel Zeit uns bleibt.', it: 'Dipende da quanto tempo ci resta.' },
    { id: 'de-f27', livello: 'B1', t: 'Wir hätten früher reservieren sollen.', it: 'Avremmo dovuto prenotare prima.' },
    { id: 'de-f28', livello: 'B1', t: 'Er hat gesagt, dass er mich heute Nachmittag anruft.', it: 'Ha detto che mi chiama questo pomeriggio.' },
    { id: 'de-f29', livello: 'B2', t: 'Ich kümmere mich lieber jetzt darum als morgen.', it: 'Preferisco occuparmene ora piuttosto che domani.' },
    { id: 'de-f30', livello: 'B2', t: 'Es hat keinen Sinn, weiter darüber zu diskutieren.', it: 'Non ha senso continuare a discuterne.' },
    { id: 'de-f31', livello: 'B2', t: 'Am wichtigsten ist, dass alle den Plan verstehen.', it: 'La cosa più importante è che tutti capiscano il piano.' },
    { id: 'de-f32', livello: 'B2', t: 'Wir sind leicht im Verzug, aber nichts Ernstes.', it: 'Siamo leggermente in ritardo, ma niente di grave.' },
    { id: 'de-f33', livello: 'B2', t: 'Bedenken Sie, dass diese Zahlen nur Schätzungen sind.', it: 'Tenga presente che queste cifre sono solo stime.' },
    { id: 'de-f34', livello: 'B2', t: 'Er kam nicht nur zu spät, er vergaß auch die Unterlagen.', it: 'Non solo è arrivato tardi, ha anche dimenticato i documenti.' },
    { id: 'de-f35', livello: 'B2', t: 'Ich neige dazu, noch etwas abzuwarten.', it: 'Sono propenso ad aspettare ancora un po\'.' },
    { id: 'de-f36', livello: 'B2', t: 'Das ist leichter gesagt als getan.', it: 'È più facile a dirsi che a farsi.' },
    { id: 'de-f37', livello: 'B2', t: 'Sie hat es ganz allein geschafft.', it: 'Ce l\'ha fatta tutta da sola.' },
    { id: 'de-f38', livello: 'B2', t: 'Je früher wir entscheiden, desto besser für alle.', it: 'Prima decidiamo, meglio è per tutti.' },
    { id: 'de-f39', livello: 'B2', t: 'Ich übernehme die volle Verantwortung für die Verspätung.', it: 'Mi assumo la piena responsabilità del ritardo.' },
    { id: 'de-f40', livello: 'B2', t: 'Obwohl es schwierig scheint, lohnt es sich zu versuchen.', it: 'Anche se sembra difficile, vale la pena provarci.' },
  ],

  /* ---------------- grammatica ---------------- */
  gram: [
    { id: 'de-g1', livello: 'A1', tipo: 'scelta', domanda: '___ Tisch ist neu.',
      opzioni: ['Der', 'Die', 'Das', 'Den'], giusta: 0,
      spiega: 'Tisch è maschile: der Tisch. L\'articolo va imparato insieme alla parola.' },

    { id: 'de-g2', livello: 'A1', tipo: 'scelta', domanda: 'Ich ___ aus Italien.',
      opzioni: ['komme', 'kommst', 'kommt', 'kommen'], giusta: 0,
      spiega: 'ich komme, du kommst, er/sie kommt, wir kommen, ihr kommt, sie kommen.' },

    { id: 'de-g3', livello: 'A1', tipo: 'scelta', domanda: 'Morgen ___ ich nach Berlin.',
      opzioni: ['ich fahre', 'fahre', 'fahre ich', 'ich fahren'], giusta: 2,
      spiega: 'Il verbo resta al secondo posto: se la frase inizia con "morgen", il soggetto va dopo il verbo.' },

    { id: 'de-g4', livello: 'A1', tipo: 'scelta', domanda: 'Ich habe ___ Bruder.',
      opzioni: ['ein', 'einen', 'einem', 'eines'], giusta: 1,
      spiega: 'Accusativo maschile: der → den, ein → einen. Il complemento oggetto cambia forma.' },

    { id: 'de-g5', livello: 'A1', tipo: 'ordina', it: 'Ho molta fame.',
      giusta: 'Ich habe großen Hunger', spiega: 'Hunger è maschile e qui è oggetto: großen Hunger (accusativo).' },

    { id: 'de-g6', livello: 'A2', tipo: 'scelta', domanda: 'Ich fahre ___ dem Bus.',
      opzioni: ['mit', 'in', 'auf', 'für'], giusta: 0,
      spiega: '"mit" regge sempre il dativo: mit dem Bus, mit der Bahn.' },

    { id: 'de-g7', livello: 'A2', tipo: 'scelta', domanda: 'Gestern ___ ich einen Film gesehen.',
      opzioni: ['bin', 'habe', 'war', 'hatte'], giusta: 1,
      spiega: 'Perfekt con "haben" per quasi tutti i verbi; "sein" per movimento e cambio di stato.' },

    { id: 'de-g8', livello: 'A2', tipo: 'scelta', domanda: 'Gestern ___ ich nach Hause gegangen.',
      opzioni: ['habe', 'bin', 'war', 'hatte'], giusta: 1,
      spiega: 'Verbi di movimento (gehen, fahren, kommen) fanno il Perfekt con "sein".' },

    { id: 'de-g9', livello: 'A2', tipo: 'scelta', domanda: 'Das Buch liegt ___ dem Tisch.',
      opzioni: ['auf', 'auf den', 'an den', 'über den'], giusta: 0,
      spiega: 'Stato in luogo (wo?) → dativo: auf dem Tisch. Moto (wohin?) → accusativo: auf den Tisch.' },

    { id: 'de-g10', livello: 'A2', tipo: 'scelta', domanda: 'Ich muss heute früh ___.',
      opzioni: ['aufstehen', 'stehe auf', 'aufzustehen', 'auf stehen'], giusta: 0,
      spiega: 'Con un verbo modale il verbo separabile resta intero e va in fondo: muss ... aufstehen.' },

    { id: 'de-g11', livello: 'A2', tipo: 'ordina', it: 'Mi alzo alle sei.',
      giusta: 'Ich stehe um sechs auf',
      spiega: 'Verbo separabile in frase semplice: il prefisso "auf" si stacca e va in fondo.' },

    { id: 'de-g12', livello: 'A2', tipo: 'scrivi', domanda: 'Participio passato di "sprechen":',
      giusta: ['gesprochen'], spiega: 'sprechen → gesprochen. Verbo forte: la vocale cambia.' },

    { id: 'de-g13', livello: 'B1', tipo: 'scelta', domanda: 'Ich weiß, dass er morgen ___.',
      opzioni: ['kommt', 'kommt an', 'ankommt', 'an kommt'], giusta: 2,
      spiega: 'Nelle secondarie con "dass" il verbo va in fondo e il separabile si ricompone: ankommt.' },

    { id: 'de-g14', livello: 'B1', tipo: 'scelta', domanda: 'Ich helfe ___ Freund.',
      opzioni: ['meinen', 'meinem', 'mein', 'meines'], giusta: 1,
      spiega: '"helfen" regge il dativo: ich helfe meinem Freund. Come danken, folgen, gehören.' },

    { id: 'de-g15', livello: 'B1', tipo: 'scelta', domanda: 'Wenn ich Zeit ___, würde ich mitkommen.',
      opzioni: ['habe', 'hätte', 'hatte', 'haben'], giusta: 1,
      spiega: 'Konjunktiv II per l\'ipotesi irreale: hätte, wäre, würde.' },

    { id: 'de-g16', livello: 'B1', tipo: 'scelta', domanda: 'Das ist der Mann, ___ ich gestern gesehen habe.',
      opzioni: ['der', 'den', 'dem', 'dessen'], giusta: 1,
      spiega: 'Nella relativa il pronome prende il caso del suo ruolo: qui è oggetto → den.' },

    { id: 'de-g17', livello: 'B1', tipo: 'scelta', domanda: 'Ich freue mich ___ das Wochenende.',
      opzioni: ['für', 'auf', 'an', 'über'], giusta: 1,
      spiega: 'sich freuen AUF = non vedere l\'ora (futuro); sich freuen ÜBER = essere contento di (passato).' },

    { id: 'de-g18', livello: 'B1', tipo: 'ordina', it: 'Non ho tempo di aiutarti.',
      giusta: 'Ich habe keine Zeit dir zu helfen',
      spiega: 'Costruzione con "zu": zu + infinito in fondo. Con helfen il pronome va al dativo (dir).' },

    { id: 'de-g19', livello: 'B2', tipo: 'scelta', domanda: 'Der Bericht ___ letzte Woche veröffentlicht.',
      opzioni: ['hat', 'wurde', 'war', 'ist'], giusta: 1,
      spiega: 'Passivo al passato: wurde + participio.' },

    { id: 'de-g20', livello: 'B2', tipo: 'scelta', domanda: 'Obwohl es spät ___, blieb er noch.',
      opzioni: ['war', 'war es', 'es war', 'ist'], giusta: 0,
      spiega: '"Obwohl" introduce una secondaria: il verbo coniugato va in ultima posizione.' },

    { id: 'de-g21', livello: 'B2', tipo: 'scelta', domanda: 'Er tut so, als ___ er nichts wüsste.',
      opzioni: ['ob', 'wenn', 'dass', 'wie'], giusta: 0,
      spiega: '"als ob" + Konjunktiv II = come se. Anche "als" da solo, ma allora il verbo va subito dopo.' },

    { id: 'de-g22', livello: 'B2', tipo: 'scelta', domanda: 'Ich lasse mein Auto ___.',
      opzioni: ['reparieren', 'repariert', 'zu reparieren', 'reparierend'], giusta: 0,
      spiega: '"lassen" + infinito = far fare qualcosa da qualcun altro.' },

    { id: 'de-g23', livello: 'B2', tipo: 'ordina', it: 'Più presto decidiamo, meglio è.',
      giusta: 'Je früher wir entscheiden desto besser ist es',
      spiega: 'Costruzione "je ... desto": nella parte con "je" il verbo va in fondo, dopo "desto" al secondo posto.' },

    { id: 'de-g24', livello: 'B2', tipo: 'scrivi', domanda: 'Konjunktiv II di "sein" alla prima persona:',
      giusta: ['wäre'], spiega: 'ich wäre, du wärst, er wäre. Serve per ipotesi e cortesia.' },
  ],
});
