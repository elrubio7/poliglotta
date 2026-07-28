'use strict';
/* ============================================================
   FRANCESE — contenuti
   Il campo "ipa" è la lettura all'italiana. Convenzioni:
   • an/on/in = vocali nasali (l'aria passa dal naso, la n non si sente)
   • eu / u francese = suoni non italiani, segnalati caso per caso
   • le consonanti finali di solito non si pronunciano
   ============================================================ */

DB.reg({
  cod: 'fr',
  nome: 'Francese',
  bandiera: '🇫🇷',
  tag: 'fr-FR',
  tagAlt: 'fr-CA',
  partenza: 'A1',
  nota: 'Impara il sostantivo con il suo articolo: le (maschile), la (femminile).',

  unita: [

    /* ---------------- A1 ---------------- */
    {
      id: 'fr-u1', livello: 'A1', emo: '👋', titolo: 'Saluti e prime frasi',
      parole: [
        { t: 'bonjour', it: 'buongiorno', ipa: 'bonjUr (on nasale)', ex: 'Bonjour, madame.', exIt: 'Buongiorno, signora.' },
        { t: 'bonsoir', it: 'buonasera', ipa: 'bonsuAr', ex: 'Bonsoir à tous.', exIt: 'Buonasera a tutti.' },
        { t: 'salut', it: 'ciao', ipa: 'salIU', ex: 'Salut, ça va ?', exIt: 'Ciao, come va?' },
        { t: 'au revoir', it: 'arrivederci', ipa: 'o revuAr', ex: 'Au revoir et à bientôt.', exIt: 'Arrivederci e a presto.' },
        { t: "s'il vous plaît", it: 'per favore (formale)', ipa: 'sil vu plE', ex: 'Un café, s\'il vous plaît.', exIt: 'Un caffè, per favore.' },
        { t: 'merci', it: 'grazie', ipa: 'mersI', ex: 'Merci beaucoup pour tout.', exIt: 'Grazie mille di tutto.' },
        { t: 'de rien', it: 'di niente', ipa: 'de riAn (an nasale)', ex: '—Merci. —De rien.', exIt: '—Grazie. —Di niente.' },
        { t: 'excusez-moi', it: 'mi scusi', ipa: 'ekskiusé-muA', ex: 'Excusez-moi, où est la gare ?', exIt: 'Mi scusi, dov\'è la stazione?' },
        { t: 'je suis désolé', it: 'mi dispiace', ipa: 'je suì desolé', ex: 'Je suis vraiment désolé.', exIt: 'Mi dispiace davvero.' },
        { t: 'comment allez-vous ?', it: 'come sta?', ipa: 'komAn talé vU', ex: 'Bonjour, comment allez-vous ?', exIt: 'Buongiorno, come sta?' },
        { t: "je m'appelle", it: 'mi chiamo', ipa: 'je mapEl', ex: 'Je m\'appelle Marco.', exIt: 'Mi chiamo Marco.' },
        { t: 'je viens de', it: 'vengo da', ipa: 'je viAn de', ex: 'Je viens d\'Italie.', exIt: 'Vengo dall\'Italia.' },
        { t: 'je ne comprends pas', it: 'non capisco', ipa: 'je ne komprAn pa', ex: 'Pardon, je ne comprends pas.', exIt: 'Scusi, non capisco.' },
        { t: 'parlez-vous anglais ?', it: 'parla inglese?', ipa: 'parlé vu anglE', ex: 'Parlez-vous anglais ou italien ?', exIt: 'Parla inglese o italiano?' },
        { t: 'oui / non', it: 'sì / no', ipa: 'uì / non', ex: 'Oui, volontiers. Non, merci.', exIt: 'Sì, volentieri. No, grazie.' },
        { t: "d'accord", it: "d'accordo, va bene", ipa: 'dakOr', ex: 'D\'accord, on se voit là-bas.', exIt: 'Va bene, ci vediamo lì.' },
      ]
    },
    {
      id: 'fr-u2', livello: 'A1', emo: '👪', titolo: 'Persone e famiglia',
      parole: [
        { t: 'la famille', it: 'la famiglia', ipa: 'la famÌj', ex: 'Ma famille habite en Italie.', exIt: 'La mia famiglia vive in Italia.' },
        { t: 'le frère', it: 'il fratello', ipa: 'le frEr', ex: 'Mon frère est professeur.', exIt: 'Mio fratello è insegnante.' },
        { t: 'la sœur', it: 'la sorella', ipa: 'la sÖr (eu chiusa)', ex: 'J\'ai deux sœurs.', exIt: 'Ho due sorelle.' },
        { t: 'le père', it: 'il padre', ipa: 'le pEr', ex: 'Son père travaille la nuit.', exIt: 'Suo padre lavora di notte.' },
        { t: 'la mère', it: 'la madre', ipa: 'la mEr', ex: 'Ma mère cuisine très bien.', exIt: 'Mia madre cucina molto bene.' },
        { t: "l'enfant", it: 'il bambino', ipa: 'lanfAn', ex: 'L\'enfant dort déjà.', exIt: 'Il bambino dorme già.' },
        { t: "l'ami", it: 'l\'amico', ipa: 'lamI', ex: 'C\'est mon meilleur ami.', exIt: 'È il mio migliore amico.' },
        { t: 'la femme', it: 'la donna; la moglie', ipa: 'la fAm', ex: 'Sa femme est médecin.', exIt: 'Sua moglie è medico.' },
        { t: 'le mari', it: 'il marito', ipa: 'le marI', ex: 'Son mari arrive plus tard.', exIt: 'Suo marito arriva più tardi.' },
        { t: 'le voisin', it: 'il vicino di casa', ipa: 'le vuasAn', ex: 'Le voisin est très gentil.', exIt: 'Il vicino è molto gentile.' },
        { t: 'les gens', it: 'la gente', ipa: 'le jAn', ex: 'Il y a beaucoup de gens ici.', exIt: 'C\'è molta gente qui.' },
        { t: 'jeune', it: 'giovane', ipa: 'jÖn', ex: 'Elle est encore très jeune.', exIt: 'È ancora molto giovane.' },
        { t: 'vieux', it: 'vecchio', ipa: 'viÖ', ex: 'C\'est un vieux quartier.', exIt: 'È un vecchio quartiere.' },
        { t: 'marié', it: 'sposato', ipa: 'mariÉ', ex: 'Ils sont mariés depuis dix ans.', exIt: 'Sono sposati da dieci anni.' },
        { t: 'ensemble', it: 'insieme', ipa: 'ansAmbl', ex: 'Nous travaillons ensemble.', exIt: 'Lavoriamo insieme.' },
        { t: 'seul', it: 'da solo', ipa: 'sÖl', ex: 'J\'habite seul.', exIt: 'Vivo da solo.' },
      ]
    },
    {
      id: 'fr-u3', livello: 'A1', emo: '🏠', titolo: 'Casa e oggetti',
      parole: [
        { t: 'la maison', it: 'la casa', ipa: 'la mesOn', ex: 'La maison a un jardin.', exIt: 'La casa ha un giardino.' },
        { t: "l'appartement", it: 'l\'appartamento', ipa: 'lapartemAn', ex: 'Mon appartement est petit.', exIt: 'Il mio appartamento è piccolo.' },
        { t: 'la chambre', it: 'la camera', ipa: 'la sciAmbr', ex: 'La chambre est très claire.', exIt: 'La camera è molto luminosa.' },
        { t: 'la cuisine', it: 'la cucina', ipa: 'la kuisÌn', ex: 'Je suis dans la cuisine.', exIt: 'Sono in cucina.' },
        { t: 'la porte', it: 'la porta', ipa: 'la pOrt', ex: 'Ferme la porte, s\'il te plaît.', exIt: 'Chiudi la porta, per favore.' },
        { t: 'la fenêtre', it: 'la finestra', ipa: 'la fenEtr', ex: 'Tu peux ouvrir la fenêtre ?', exIt: 'Puoi aprire la finestra?' },
        { t: 'le lit', it: 'il letto', ipa: 'le lì', ex: 'Le lit est très confortable.', exIt: 'Il letto è molto comodo.' },
        { t: 'la table', it: 'il tavolo', ipa: 'la tAbl', ex: 'Les clés sont sur la table.', exIt: 'Le chiavi sono sul tavolo.' },
        { t: 'la chaise', it: 'la sedia', ipa: 'la sciEs', ex: 'Il manque deux chaises.', exIt: 'Mancano due sedie.' },
        { t: 'la clé', it: 'la chiave', ipa: 'la clÉ', ex: 'J\'ai perdu mes clés.', exIt: 'Ho perso le chiavi.' },
        { t: 'le portable', it: 'il cellulare', ipa: 'le portAbl', ex: 'Mon portable n\'a plus de batterie.', exIt: 'Il mio cellulare è scarico.' },
        { t: 'les vêtements', it: 'i vestiti', ipa: 'le vetmAn', ex: 'Les vêtements sont dans la machine.', exIt: 'I vestiti sono in lavatrice.' },
        { t: "l'argent", it: 'il denaro', ipa: 'larjAn', ex: 'Je n\'ai pas d\'argent sur moi.', exIt: 'Non ho soldi con me.' },
        { t: 'nettoyer', it: 'pulire', ipa: 'netuaiÉ', ex: 'Je dois nettoyer la cuisine.', exIt: 'Devo pulire la cucina.' },
        { t: 'chercher', it: 'cercare', ipa: 'scersciÉ', ex: 'Je cherche mes lunettes.', exIt: 'Sto cercando i miei occhiali.' },
        { t: 'avoir besoin de', it: 'aver bisogno di', ipa: 'avuAr besuAn de', ex: 'J\'ai besoin de ton aide.', exIt: 'Ho bisogno del tuo aiuto.' },
      ]
    },
    {
      id: 'fr-u4', livello: 'A1', emo: '🍽️', titolo: 'Cibo e ristorante',
      parole: [
        { t: 'le repas', it: 'il pasto', ipa: 'le repÀ', ex: 'Le repas était excellent.', exIt: 'Il pasto era eccellente.' },
        { t: 'le petit-déjeuner', it: 'la colazione', ipa: 'le petì dejönÉ', ex: 'Le petit-déjeuner est inclus.', exIt: 'La colazione è inclusa.' },
        { t: 'le dîner', it: 'la cena', ipa: 'le dinÉ', ex: 'Le dîner est à vingt heures.', exIt: 'La cena è alle venti.' },
        { t: "l'eau", it: 'l\'acqua', ipa: 'lÒ', ex: 'Une carafe d\'eau, s\'il vous plaît.', exIt: 'Una caraffa d\'acqua, per favore.' },
        { t: 'le pain', it: 'il pane', ipa: 'le pAn (nasale)', ex: 'Vous pouvez apporter du pain ?', exIt: 'Può portare del pane?' },
        { t: 'la viande', it: 'la carne', ipa: 'la viAnd', ex: 'Je ne mange pas de viande.', exIt: 'Non mangio carne.' },
        { t: 'le poisson', it: 'il pesce', ipa: 'le puasOn', ex: 'Le poisson est très frais.', exIt: 'Il pesce è molto fresco.' },
        { t: "l'addition", it: 'il conto', ipa: 'ladisiOn', ex: 'L\'addition, s\'il vous plaît.', exIt: 'Il conto, per favore.' },
        { t: 'la carte', it: 'il menù', ipa: 'la kArt', ex: 'Vous avez la carte ?', exIt: 'Avete il menù?' },
        { t: 'une table pour deux', it: 'un tavolo per due', ipa: 'iun tAbl pur dÖ', ex: 'Une table pour deux, s\'il vous plaît.', exIt: 'Un tavolo per due, per favore.' },
        { t: 'commander', it: 'ordinare', ipa: 'komandÉ', ex: 'On voudrait commander.', exIt: 'Vorremmo ordinare.' },
        { t: 'goûter', it: 'assaggiare', ipa: 'gutÉ', ex: 'Je veux goûter ce plat.', exIt: 'Voglio assaggiare questo piatto.' },
        { t: 'délicieux', it: 'delizioso', ipa: 'delisiÖ', ex: 'C\'est vraiment délicieux.', exIt: 'È davvero delizioso.' },
        { t: 'avoir faim', it: 'avere fame', ipa: 'avuAr fAn', ex: 'J\'ai très faim.', exIt: 'Ho molta fame.' },
        { t: 'avoir soif', it: 'avere sete', ipa: 'avuAr suAf', ex: 'Tu as soif ?', exIt: 'Hai sete?' },
        { t: 'le pourboire', it: 'la mancia', ipa: 'le purbuAr', ex: 'On laisse un pourboire ?', exIt: 'Lasciamo una mancia?' },
      ]
    },

    /* ---------------- A2 ---------------- */
    {
      id: 'fr-u5', livello: 'A2', emo: '🚉', titolo: 'Città e trasporti',
      parole: [
        { t: 'la ville', it: 'la città', ipa: 'la vÌl', ex: 'La ville est très calme.', exIt: 'La città è molto tranquilla.' },
        { t: 'la rue', it: 'la strada, la via', ipa: 'la rIU', ex: 'J\'habite dans cette rue.', exIt: 'Abito in questa via.' },
        { t: 'la gare', it: 'la stazione', ipa: 'la gAr', ex: 'La gare est juste à côté.', exIt: 'La stazione è proprio accanto.' },
        { t: "l'arrêt", it: 'la fermata', ipa: 'larÈ', ex: 'L\'arrêt est en face.', exIt: 'La fermata è di fronte.' },
        { t: 'le billet', it: 'il biglietto', ipa: 'le biiÈ', ex: 'Deux billets pour Lyon, s\'il vous plaît.', exIt: 'Due biglietti per Lione, per favore.' },
        { t: 'le quai', it: 'il binario', ipa: 'le kÈ', ex: 'Le train part du quai cinq.', exIt: 'Il treno parte dal binario cinque.' },
        { t: 'changer', it: 'cambiare (mezzo)', ipa: 'sciangÉ', ex: 'Il faut changer à Lille.', exIt: 'Bisogna cambiare a Lille.' },
        { t: 'le retard', it: 'il ritardo', ipa: 'le retAr', ex: 'Le train a vingt minutes de retard.', exIt: 'Il treno ha venti minuti di ritardo.' },
        { t: 'à droite / à gauche', it: 'a destra / a sinistra', ipa: 'a druAt / a gÒsc', ex: 'Tournez à droite puis à gauche.', exIt: 'Giri a destra poi a sinistra.' },
        { t: 'tout droit', it: 'sempre dritto', ipa: 'tu druÀ', ex: 'Continuez tout droit.', exIt: 'Continui sempre dritto.' },
        { t: 'près de', it: 'vicino a', ipa: 'prE de', ex: 'Il y a une pharmacie près d\'ici ?', exIt: 'C\'è una farmacia qui vicino?' },
        { t: 'loin', it: 'lontano', ipa: 'luAn', ex: 'C\'est loin d\'ici ?', exIt: 'È lontano da qui?' },
        { t: 'le coin', it: 'l\'angolo', ipa: 'le kuAn', ex: 'On se retrouve au coin de la rue.', exIt: 'Ci troviamo all\'angolo della via.' },
        { t: 'se garer', it: 'parcheggiare', ipa: 'se garÉ', ex: 'On ne peut pas se garer ici.', exIt: 'Non si può parcheggiare qui.' },
        { t: 'les embouteillages', it: 'gli ingorghi', ipa: 'les ambutejÀj', ex: 'Il y a des embouteillages à cette heure.', exIt: 'C\'è traffico a quest\'ora.' },
        { t: 'à pied', it: 'a piedi', ipa: 'a piÉ', ex: 'Je préfère y aller à pied.', exIt: 'Preferisco andarci a piedi.' },
      ]
    },
    {
      id: 'fr-u6', livello: 'A2', emo: '🗓️', titolo: 'Tempo e appuntamenti',
      parole: [
        { t: "aujourd'hui", it: 'oggi', ipa: 'ojurduÌ', ex: 'Aujourd\'hui je ne travaille pas.', exIt: 'Oggi non lavoro.' },
        { t: 'demain', it: 'domani', ipa: 'demAn', ex: 'Demain matin j\'ai le temps.', exIt: 'Domani mattina ho tempo.' },
        { t: 'hier', it: 'ieri', ipa: 'iEr', ex: 'Hier il a plu toute la journée.', exIt: 'Ieri è piovuto tutto il giorno.' },
        { t: 'la semaine', it: 'la settimana', ipa: 'la semEn', ex: 'La semaine prochaine je suis à Paris.', exIt: 'La prossima settimana sono a Parigi.' },
        { t: 'le week-end', it: 'il fine settimana', ipa: 'le uikEnd', ex: 'Tu fais quoi ce week-end ?', exIt: 'Cosa fai questo fine settimana?' },
        { t: 'le rendez-vous', it: 'l\'appuntamento', ipa: 'le randevÙ', ex: 'J\'ai un rendez-vous à quinze heures.', exIt: 'Ho un appuntamento alle quindici.' },
        { t: "l'heure", it: 'l\'ora', ipa: 'lÖr', ex: 'Quelle heure est-il ?', exIt: 'Che ore sono?' },
        { t: 'tôt / tard', it: 'presto / tardi', ipa: 'tÒ / tAr', ex: 'Je me lève très tôt.', exIt: 'Mi alzo molto presto.' },
        { t: 'maintenant', it: 'adesso', ipa: 'mantnAn', ex: 'Maintenant je ne peux pas.', exIt: 'Adesso non posso.' },
        { t: 'plus tard', it: 'più tardi', ipa: 'plIU tAr', ex: 'Je t\'appelle plus tard.', exIt: 'Ti chiamo più tardi.' },
        { t: 'toujours / jamais', it: 'sempre / mai', ipa: 'tujÙr / jamÈ', ex: 'Il arrive toujours en retard et ne prévient jamais.', exIt: 'Arriva sempre in ritardo e non avvisa mai.' },
        { t: 'parfois', it: 'a volte', ipa: 'parfuÀ', ex: 'Parfois je travaille le samedi.', exIt: 'A volte lavoro il sabato.' },
        { t: 'il fait froid', it: 'fa freddo', ipa: 'il fe fruÀ', ex: 'Aujourd\'hui il fait très froid.', exIt: 'Oggi fa molto freddo.' },
        { t: 'il pleut', it: 'piove', ipa: 'il plÖ', ex: 'Il pleut depuis ce matin.', exIt: 'Piove da stamattina.' },
        { t: 'durer', it: 'durare', ipa: 'diurÉ', ex: 'Le film dure deux heures.', exIt: 'Il film dura due ore.' },
        { t: 'être en retard', it: 'essere in ritardo', ipa: 'Etr an retAr', ex: 'Désolé, je suis en retard.', exIt: 'Scusa, sono in ritardo.' },
      ]
    },
    {
      id: 'fr-u7', livello: 'A2', emo: '🩺', titolo: 'Corpo e salute',
      parole: [
        { t: 'la tête', it: 'la testa', ipa: 'la tEt', ex: 'J\'ai mal à la tête.', exIt: 'Ho mal di testa.' },
        { t: 'le dos', it: 'la schiena', ipa: 'le dÒ', ex: 'J\'ai mal au dos.', exIt: 'Ho mal di schiena.' },
        { t: 'la jambe', it: 'la gamba', ipa: 'la jAmb', ex: 'Il s\'est cassé la jambe.', exIt: 'Si è rotto una gamba.' },
        { t: 'le bras', it: 'il braccio', ipa: 'le brÀ', ex: 'Lève le bras.', exIt: 'Alza il braccio.' },
        { t: 'la main', it: 'la mano', ipa: 'la mAn', ex: 'Donne-moi la main.', exIt: 'Dammi la mano.' },
        { t: 'le pied', it: 'il piede', ipa: 'le piÉ', ex: 'J\'ai mal au pied droit.', exIt: 'Mi fa male il piede destro.' },
        { t: 'avoir mal à', it: 'aver male a', ipa: 'avuAr mal a', ex: 'Où as-tu mal ?', exIt: 'Dove ti fa male?' },
        { t: 'être malade', it: 'essere malato', ipa: 'Etr malAd', ex: 'Je suis malade depuis lundi.', exIt: 'Sono malato da lunedì.' },
        { t: 'le médecin', it: 'il medico', ipa: 'le medsAn', ex: 'Je vais chez le médecin demain.', exIt: 'Domani vado dal medico.' },
        { t: 'la pharmacie', it: 'la farmacia', ipa: 'la farmasÌ', ex: 'La pharmacie ferme à vingt heures.', exIt: 'La farmacia chiude alle venti.' },
        { t: "l'ordonnance", it: 'la ricetta medica', ipa: 'lordonAns', ex: 'Il vous faut une ordonnance.', exIt: 'Le serve una ricetta.' },
        { t: 'la fièvre', it: 'la febbre', ipa: 'la fiEvr', ex: 'Elle a beaucoup de fièvre.', exIt: 'Ha molta febbre.' },
        { t: 'la toux', it: 'la tosse', ipa: 'la tÙ', ex: 'J\'ai de la toux depuis hier.', exIt: 'Ho la tosse da ieri.' },
        { t: 'fatigué', it: 'stanco', ipa: 'fatighÉ', ex: 'Je suis très fatigué.', exIt: 'Sono molto stanco.' },
        { t: 'se reposer', it: 'riposarsi', ipa: 'se reposÉ', ex: 'Tu dois te reposer.', exIt: 'Devi riposarti.' },
        { t: 'se remettre', it: 'rimettersi', ipa: 'se remEtr', ex: 'J\'espère que tu vas vite te remettre.', exIt: 'Spero che ti rimetta presto.' },
      ]
    },

    /* ---------------- B1 ---------------- */
    {
      id: 'fr-u8', livello: 'B1', emo: '💼', titolo: 'Lavoro e studio',
      parole: [
        { t: 'le travail', it: 'il lavoro', ipa: 'le travÀi', ex: 'Je cherche du travail depuis mars.', exIt: 'Cerco lavoro da marzo.' },
        { t: "l'entreprise", it: 'l\'azienda', ipa: 'lantreprÌs', ex: 'L\'entreprise a cent salariés.', exIt: 'L\'azienda ha cento dipendenti.' },
        { t: 'le salaire', it: 'lo stipendio', ipa: 'le salEr', ex: 'Le salaire n\'est pas très élevé.', exIt: 'Lo stipendio non è molto alto.' },
        { t: 'le patron', it: 'il capo', ipa: 'le patrOn', ex: 'Mon patron est exigeant.', exIt: 'Il mio capo è esigente.' },
        { t: 'la réunion', it: 'la riunione', ipa: 'la reiuniOn', ex: 'La réunion commence à dix heures.', exIt: 'La riunione inizia alle dieci.' },
        { t: 'le délai', it: 'la scadenza, il termine', ipa: 'le delÈ', ex: 'Le délai expire vendredi.', exIt: 'Il termine scade venerdì.' },
        { t: 'embaucher', it: 'assumere', ipa: 'ambosciÉ', ex: 'Ils vont embaucher trois personnes.', exIt: 'Assumeranno tre persone.' },
        { t: "l'entretien", it: 'il colloquio', ipa: 'lantretiAn', ex: 'J\'ai un entretien lundi.', exIt: 'Ho un colloquio lunedì.' },
        { t: 'la candidature', it: 'la candidatura', ipa: 'la candidatIUr', ex: 'J\'ai envoyé ma candidature.', exIt: 'Ho inviato la mia candidatura.' },
        { t: 'apprendre', it: 'imparare', ipa: 'aprAndr', ex: 'J\'apprends l\'allemand.', exIt: 'Sto imparando il tedesco.' },
        { t: "l'examen", it: 'l\'esame', ipa: 'legsamAn', ex: 'J\'ai réussi l\'examen.', exIt: 'Ho superato l\'esame.' },
        { t: 'réussir', it: 'riuscire, superare', ipa: 'reiusÌr', ex: 'Elle a réussi avec une bonne note.', exIt: 'Ha superato con un buon voto.' },
        { t: "l'expérience", it: 'l\'esperienza', ipa: 'lexperiAns', ex: 'Il a beaucoup d\'expérience.', exIt: 'Ha molta esperienza.' },
        { t: 'être responsable de', it: 'essere responsabile di', ipa: 'Etr responsAbl de', ex: 'Qui est responsable de ça ?', exIt: 'Chi è responsabile di questo?' },
        { t: 'les heures supplémentaires', it: 'gli straordinari', ipa: 'les Ör siuplemantEr', ex: 'J\'ai fait beaucoup d\'heures supplémentaires.', exIt: 'Ho fatto molti straordinari.' },
        { t: 'démissionner', it: 'dimettersi', ipa: 'demisionÉ', ex: 'Elle a démissionné après deux ans.', exIt: 'Si è dimessa dopo due anni.' },
      ]
    },
    {
      id: 'fr-u9', livello: 'B1', emo: '🫀', titolo: 'Carattere e sentimenti',
      parole: [
        { t: 'gentil', it: 'gentile', ipa: 'jantÌ', ex: 'Ton frère est très gentil.', exIt: 'Tuo fratello è molto gentile.' },
        { t: 'fiable', it: 'affidabile', ipa: 'fiAbl', ex: 'C\'est la personne la plus fiable ici.', exIt: 'È la persona più affidabile qui.' },
        { t: 'têtu', it: 'testardo', ipa: 'tetIU', ex: 'Tu es vraiment têtu.', exIt: 'Sei davvero testardo.' },
        { t: 'timide', it: 'timido', ipa: 'timÌd', ex: 'Enfant, j\'étais timide.', exIt: 'Da bambino ero timido.' },
        { t: "s'énerver", it: 'innervosirsi', ipa: 'senervÉ', ex: 'Ne t\'énerve pas pour ça.', exIt: 'Non innervosirti per questo.' },
        { t: 'manquer à', it: 'mancare a', ipa: 'mankÉ a', ex: 'Tu me manques beaucoup.', exIt: 'Mi manchi molto.' },
        { t: 'avoir envie de', it: 'aver voglia di', ipa: 'avuAr anvÌ de', ex: 'Tu as envie d\'un café ?', exIt: 'Ti va un caffè?' },
        { t: 'en avoir marre de', it: 'essere stufo di', ipa: 'an avuAr mAr de', ex: 'J\'en ai marre d\'attendre.', exIt: 'Sono stufo di aspettare.' },
        { t: 'se rendre compte', it: 'rendersi conto', ipa: 'se randr kOnt', ex: 'Je ne m\'en suis pas rendu compte.', exIt: 'Non me ne sono reso conto.' },
        { t: "s'inquiéter", it: 'preoccuparsi', ipa: 'sankietÉ', ex: 'Ne t\'inquiète pas.', exIt: 'Non preoccuparti.' },
        { t: 'fier de', it: 'orgoglioso di', ipa: 'fiEr de', ex: 'Je suis fier de toi.', exIt: 'Sono orgoglioso di te.' },
        { t: 'faire confiance à', it: 'fidarsi di', ipa: 'fEr konfiAns a', ex: 'Je lui fais entièrement confiance.', exIt: 'Mi fido di lui completamente.' },
        { t: 'oser', it: 'osare', ipa: 'osÉ', ex: 'Il n\'a pas osé le lui dire.', exIt: 'Non ha osato dirglielo.' },
        { t: 'se plaindre', it: 'lamentarsi', ipa: 'se plAndr', ex: 'Il se plaint de tout.', exIt: 'Si lamenta di tutto.' },
        { t: 'supporter', it: 'sopportare', ipa: 'siuportÉ', ex: 'Je ne supporte pas ce bruit.', exIt: 'Non sopporto questo rumore.' },
        { t: 'avoir hâte de', it: 'non veder l\'ora di', ipa: 'avuAr At de', ex: 'J\'ai hâte de te voir.', exIt: 'Non vedo l\'ora di vederti.' },
      ]
    },

    /* ---------------- B2 ---------------- */
    {
      id: 'fr-u10', livello: 'B2', emo: '🗣️', titolo: 'Espressioni e connettivi',
      parole: [
        { t: 'en fait', it: 'in realtà', ipa: 'an fEt', ex: 'En fait, j\'y avais déjà pensé.', exIt: 'In realtà ci avevo già pensato.' },
        { t: "c'est-à-dire", it: 'cioè', ipa: 'setadÌr', ex: 'C\'est-à-dire que tu ne viens pas.', exIt: 'Cioè non vieni.' },
        { t: 'quant à', it: 'quanto a', ipa: 'kan a', ex: 'Quant au prix, on en parle après.', exIt: 'Quanto al prezzo, ne parliamo dopo.' },
        { t: 'malgré', it: 'nonostante', ipa: 'malgrÉ', ex: 'Il est venu malgré la pluie.', exIt: 'È venuto nonostante la pioggia.' },
        { t: 'cependant', it: 'tuttavia', ipa: 'sependAn', ex: 'C\'est bon marché ; cependant ça casse vite.', exIt: 'È economico; tuttavia si rompe presto.' },
        { t: 'par conséquent', it: 'di conseguenza', ipa: 'par konsekAn', ex: 'Il était en retard, par conséquent on a commencé sans lui.', exIt: 'Era in ritardo, di conseguenza abbiamo iniziato senza di lui.' },
        { t: 'mener à bien', it: 'portare a termine', ipa: 'menÉ a biAn', ex: 'Ils ont mené le projet à bien.', exIt: 'Hanno portato a termine il progetto.' },
        { t: 'abandonner', it: 'arrendersi, abbandonare', ipa: 'abandonÉ', ex: 'N\'abandonne pas maintenant.', exIt: 'Non arrenderti adesso.' },
        { t: 'se mettre d\'accord', it: 'mettersi d\'accordo', ipa: 'se metr dakOr', ex: 'On n\'arrive pas à se mettre d\'accord.', exIt: 'Non riusciamo a metterci d\'accordo.' },
        { t: 'tenir compte de', it: 'tenere conto di', ipa: 'tenÌr kOnt de', ex: 'Il faut tenir compte des coûts.', exIt: 'Bisogna tenere conto dei costi.' },
        { t: 'ça vaut la peine', it: 'ne vale la pena', ipa: 'sa vo la pEn', ex: 'Ça vaut la peine d\'essayer.', exIt: 'Vale la pena provarci.' },
        { t: 'donner un coup de main', it: 'dare una mano', ipa: 'donÉ an ku de mAn', ex: 'Tu me donnes un coup de main ?', exIt: 'Mi dai una mano?' },
        { t: "s'en sortir", it: 'cavarsela', ipa: 'san sortÌr', ex: 'Ils s\'en sont sortis tout seuls.', exIt: 'Se la sono cavata da soli.' },
        { t: 'peut-être', it: 'forse', ipa: 'pötEtr', ex: 'Il viendra peut-être demain.', exIt: 'Forse verrà domani.' },
        { t: 'heureusement', it: 'per fortuna', ipa: 'örösmAn', ex: 'Heureusement que tu as prévenu.', exIt: 'Per fortuna hai avvisato.' },
        { t: 'ça m\'est égal', it: 'per me è uguale', ipa: 'sa me egAl', ex: 'Ça m\'est égal, décide toi.', exIt: 'Per me è uguale, decidi tu.' },
      ]
    },
  ],

  /* ---------------- frasi ---------------- */
  frasi: [
    { id: 'fr-f1',  livello: 'A1', t: 'Bonjour, comment ça va ?', it: 'Buongiorno, come va?' },
    { id: 'fr-f2',  livello: 'A1', t: "Je m'appelle Marco et je viens d'Italie.", it: 'Mi chiamo Marco e vengo dall\'Italia.' },
    { id: 'fr-f3',  livello: 'A1', t: 'Pardon, je ne comprends pas.', it: 'Scusi, non capisco.' },
    { id: 'fr-f4',  livello: 'A1', t: 'Pouvez-vous parler plus lentement ?', it: 'Può parlare più lentamente?' },
    { id: 'fr-f5',  livello: 'A1', t: 'Combien ça coûte ?', it: 'Quanto costa?' },
    { id: 'fr-f6',  livello: 'A1', t: 'Où est la gare, s\'il vous plaît ?', it: 'Dov\'è la stazione, per favore?' },
    { id: 'fr-f7',  livello: 'A1', t: 'Une table pour deux, s\'il vous plaît.', it: 'Un tavolo per due, per favore.' },
    { id: 'fr-f8',  livello: 'A1', t: "L'addition, s'il vous plaît.", it: 'Il conto, per favore.' },
    { id: 'fr-f9',  livello: 'A2', t: 'Je cherche une pharmacie près d\'ici.', it: 'Sto cercando una farmacia qui vicino.' },
    { id: 'fr-f10', livello: 'A2', t: "J'attends le bus depuis vingt minutes.", it: 'Aspetto l\'autobus da venti minuti.' },
    { id: 'fr-f11', livello: 'A2', t: 'Hier je suis allé chez le médecin.', it: 'Ieri sono andato dal medico.' },
    { id: 'fr-f12', livello: 'A2', t: 'Le train part du quai numéro cinq.', it: 'Il treno parte dal binario numero cinque.' },
    { id: 'fr-f13', livello: 'A2', t: 'Le week-end, je me lève généralement tard.', it: 'Nel fine settimana di solito mi alzo tardi.' },
    { id: 'fr-f14', livello: 'A2', t: 'Je crois qu\'il y a eu une erreur.', it: 'Credo ci sia stato un errore.' },
    { id: 'fr-f15', livello: 'A2', t: "Je ne suis jamais allé en Belgique.", it: 'Non sono mai stato in Belgio.' },
    { id: 'fr-f16', livello: 'A2', t: 'À quelle heure fermez-vous le samedi ?', it: 'A che ora chiudete il sabato?' },
    { id: 'fr-f17', livello: 'B1', t: 'Je voudrais réserver une chambre pour deux nuits.', it: 'Vorrei prenotare una camera per due notti.' },
    { id: 'fr-f18', livello: 'B1', t: "Si j'avais plus de temps, j'apprendrais aussi l'espagnol.", it: 'Se avessi più tempo, imparerei anche lo spagnolo.' },
    { id: 'fr-f19', livello: 'B1', t: 'Je ne pense pas que ce soit une bonne idée.', it: 'Non penso che sia una buona idea.' },
    { id: 'fr-f20', livello: 'B1', t: "Quand je suis arrivé, tout le monde était déjà parti.", it: 'Quando sono arrivato, se n\'erano già andati tutti.' },
    { id: 'fr-f21', livello: 'B1', t: "J'espère que tu vas vite te remettre.", it: 'Spero che ti rimetta presto.' },
    { id: 'fr-f22', livello: 'B1', t: "Plus je m'entraîne, plus ça devient facile.", it: 'Più mi alleno, più diventa facile.' },
    { id: 'fr-f23', livello: 'B1', t: 'Avant, je jouais au foot tous les dimanches.', it: 'Una volta giocavo a calcio tutte le domeniche.' },
    { id: 'fr-f24', livello: 'B1', t: 'Préviens-moi si quelque chose change.', it: 'Avvisami se qualcosa cambia.' },
    { id: 'fr-f25', livello: 'B1', t: 'Pour être honnête, je ne suis pas totalement convaincu.', it: 'A dire il vero, non sono del tutto convinto.' },
    { id: 'fr-f26', livello: 'B1', t: 'Ça dépend du temps qu\'il nous reste.', it: 'Dipende dal tempo che ci resta.' },
    { id: 'fr-f27', livello: 'B1', t: 'On aurait dû réserver à l\'avance.', it: 'Avremmo dovuto prenotare in anticipo.' },
    { id: 'fr-f28', livello: 'B1', t: "Il m'a dit qu'il me rappellerait cet après-midi.", it: 'Mi ha detto che mi avrebbe richiamato questo pomeriggio.' },
    { id: 'fr-f29', livello: 'B2', t: "Je préfère m'en occuper maintenant plutôt que demain.", it: 'Preferisco occuparmene ora piuttosto che domani.' },
    { id: 'fr-f30', livello: 'B2', t: 'Ça ne sert à rien de continuer à en discuter.', it: 'Non serve a niente continuare a discuterne.' },
    { id: 'fr-f31', livello: 'B2', t: "Le plus important, c'est que tout le monde comprenne le plan.", it: 'La cosa più importante è che tutti capiscano il piano.' },
    { id: 'fr-f32', livello: 'B2', t: 'Nous avons un léger retard, mais rien de grave.', it: 'Abbiamo un leggero ritardo, ma niente di grave.' },
    { id: 'fr-f33', livello: 'B2', t: 'Gardez à l\'esprit que ces chiffres ne sont que des estimations.', it: 'Tenete presente che queste cifre sono solo stime.' },
    { id: 'fr-f34', livello: 'B2', t: 'Non seulement il est arrivé en retard, mais il a aussi oublié les documents.', it: 'Non solo è arrivato in ritardo, ma ha anche dimenticato i documenti.' },
    { id: 'fr-f35', livello: 'B2', t: "J'aurais tendance à attendre encore un peu.", it: 'Sarei propenso ad aspettare ancora un po\'.' },
    { id: 'fr-f36', livello: 'B2', t: "C'est plus facile à dire qu'à faire.", it: 'È più facile a dirsi che a farsi.' },
    { id: 'fr-f37', livello: 'B2', t: 'Elle a réussi à tout terminer toute seule.', it: 'È riuscita a finire tutto da sola.' },
    { id: 'fr-f38', livello: 'B2', t: 'Plus tôt nous déciderons, mieux ce sera pour tout le monde.', it: 'Prima decideremo, meglio sarà per tutti.' },
    { id: 'fr-f39', livello: 'B2', t: 'Je prends l\'entière responsabilité du retard.', it: 'Mi assumo la piena responsabilità del ritardo.' },
    { id: 'fr-f40', livello: 'B2', t: 'Bien que cela semble difficile, ça vaut la peine d\'essayer.', it: 'Anche se sembra difficile, vale la pena provarci.' },
  ],

  /* ---------------- grammatica ---------------- */
  gram: [
    { id: 'fr-g1', livello: 'A1', tipo: 'scelta', domanda: 'Je ___ italien.',
      opzioni: ['suis', 'es', 'est', 'sont'], giusta: 0,
      spiega: 'être: je suis, tu es, il est, nous sommes, vous êtes, ils sont.' },

    { id: 'fr-g2', livello: 'A1', tipo: 'scelta', domanda: '___ table est grande.',
      opzioni: ['Le', 'La', "L'", 'Les'], giusta: 1,
      spiega: 'Table è femminile: la table. L\'articolo va imparato con la parola.' },

    { id: 'fr-g3', livello: 'A1', tipo: 'scelta', domanda: 'Je ___ pas de voiture.',
      opzioni: ["n'ai", 'ai', 'ai ne', 'non ai'], giusta: 0,
      spiega: 'Negazione a due pezzi: ne ... pas. Davanti a vocale ne diventa n\'.' },

    { id: 'fr-g4', livello: 'A1', tipo: 'scelta', domanda: 'Il y a ___ pain sur la table.',
      opzioni: ['de', 'du', 'le', 'un'], giusta: 1,
      spiega: 'Partitivo: du (maschile), de la (femminile), des (plurale). Come "del pane".' },

    { id: 'fr-g5', livello: 'A1', tipo: 'ordina', it: 'Ho molta fame.',
      giusta: "J'ai très faim", spiega: 'La fame si "ha": avoir faim, avoir soif, avoir froid.' },

    { id: 'fr-g6', livello: 'A2', tipo: 'scelta', domanda: 'Hier, j\'___ un film.',
      opzioni: ['ai regardé', 'suis regardé', 'regardais', 'regarde'], giusta: 0,
      spiega: 'Passé composé con "avoir" per la maggior parte dei verbi: j\'ai regardé.' },

    { id: 'fr-g7', livello: 'A2', tipo: 'scelta', domanda: 'Hier, je ___ allé au cinéma.',
      opzioni: ['ai', 'suis', 'étais', 'avais'], giusta: 1,
      spiega: 'Verbi di movimento e riflessivi fanno il passé composé con "être": je suis allé.' },

    { id: 'fr-g8', livello: 'A2', tipo: 'scelta', domanda: 'Quand j\'étais petit, je ___ souvent au foot.',
      opzioni: ['ai joué', 'jouais', 'joue', 'jouerai'], giusta: 1,
      spiega: 'Abitudine nel passato: imperfetto (jouais).' },

    { id: 'fr-g9', livello: 'A2', tipo: 'scelta', domanda: 'Je vais ___ Italie cet été.',
      opzioni: ['à', 'en', 'au', 'dans'], giusta: 1,
      spiega: 'Paesi femminili: en Italie, en France. Maschili: au Portugal, au Japon.' },

    { id: 'fr-g10', livello: 'A2', tipo: 'scelta', domanda: 'C\'est une ___ idée.',
      opzioni: ['bon', 'bonne', 'bons', 'bien'], giusta: 1,
      spiega: 'L\'aggettivo concorda: idée è femminile → bonne.' },

    { id: 'fr-g11', livello: 'A2', tipo: 'ordina', it: 'Mi alzo alle sei.',
      giusta: 'Je me lève à six heures', spiega: 'Verbo riflessivo: il pronome (me) va prima del verbo.' },

    { id: 'fr-g12', livello: 'A2', tipo: 'scrivi', domanda: 'Participio passato di "prendre":',
      giusta: ['pris'], spiega: 'prendre → pris. Come apprendre → appris, comprendre → compris.' },

    { id: 'fr-g13', livello: 'B1', tipo: 'scelta', domanda: 'Il faut que tu ___ tout de suite.',
      opzioni: ['viens', 'viennes', 'viendras', 'venais'], giusta: 1,
      spiega: 'Dopo "il faut que" si usa il congiuntivo: que tu viennes.' },

    { id: 'fr-g14', livello: 'B1', tipo: 'scelta', domanda: 'Je ne pense pas que ce ___ vrai.',
      opzioni: ['est', 'soit', 'sera', 'était'], giusta: 1,
      spiega: 'La negazione di pensare/credere porta il congiuntivo: que ce soit.' },

    { id: 'fr-g15', livello: 'B1', tipo: 'scelta', domanda: 'Si j\'avais le temps, je ___.',
      opzioni: ['viens', 'viendrai', 'viendrais', 'vienne'], giusta: 2,
      spiega: 'Ipotesi: si + imperfetto, poi condizionale presente (viendrais).' },

    { id: 'fr-g16', livello: 'B1', tipo: 'scelta', domanda: 'Le livre ___ je t\'ai parlé est excellent.',
      opzioni: ['que', 'qui', 'dont', 'où'], giusta: 2,
      spiega: '"parler DE quelque chose" → il relativo diventa "dont".' },

    { id: 'fr-g17', livello: 'B1', tipo: 'scelta', domanda: 'Tu as vu Marie ? Oui, je ___ ai vue hier.',
      opzioni: ['la', 'l\'', 'lui', 'le'], giusta: 1,
      spiega: 'Pronome diretto femminile "la" che si elide davanti a vocale: je l\'ai vue.' },

    { id: 'fr-g18', livello: 'B1', tipo: 'ordina', it: 'Gliene ho parlato ieri.',
      giusta: "Je lui en ai parlé hier",
      spiega: 'Ordine dei pronomi: lui (a lui) prima di en (di ciò).' },

    { id: 'fr-g19', livello: 'B2', tipo: 'scelta', domanda: 'Le rapport ___ publié la semaine dernière.',
      opzioni: ['a', 'a été', 'est', 'avait'], giusta: 1,
      spiega: 'Passivo al passato: a été + participio.' },

    { id: 'fr-g20', livello: 'B2', tipo: 'scelta', domanda: 'Bien qu\'il ___ tard, il est resté.',
      opzioni: ['est', 'était', 'soit', 'sera'], giusta: 2,
      spiega: '"Bien que" regge sempre il congiuntivo: bien qu\'il soit tard.' },

    { id: 'fr-g21', livello: 'B2', tipo: 'scelta', domanda: 'Les fleurs que j\'ai ___ sont belles.',
      opzioni: ['acheté', 'achetées', 'achetés', 'achetée'], giusta: 1,
      spiega: 'Con "avoir" il participio concorda con l\'oggetto se questo viene PRIMA: que → les fleurs → achetées.' },

    { id: 'fr-g22', livello: 'B2', tipo: 'scelta', domanda: 'Je fais ___ ma voiture.',
      opzioni: ['réparer', 'réparé', 'à réparer', 'réparant'], giusta: 0,
      spiega: 'Causativo "faire + infinito": faccio riparare l\'auto da qualcun altro.' },

    { id: 'fr-g23', livello: 'B2', tipo: 'ordina', it: 'Non appena arriverà, glielo dirò.',
      giusta: "Dès qu'il arrivera je le lui dirai",
      spiega: 'Dopo "dès que" il francese usa il futuro (non il presente come l\'italiano).' },

    { id: 'fr-g24', livello: 'B2', tipo: 'scrivi', domanda: 'Congiuntivo presente di "faire", terza persona singolare:',
      giusta: ['fasse', "qu'il fasse", 'il fasse'], spiega: 'que je fasse, que tu fasses, qu\'il fasse.' },
  ],
});
