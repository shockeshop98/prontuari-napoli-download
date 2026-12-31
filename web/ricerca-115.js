'use strict';
const fontiSanzioni = Object.freeze({
  TUIR26:{nome:'Gazzetta Ufficiale · D.Lgs. 117/2026, art. 207 (locazioni brevi)',url:'https://www.gazzettaufficiale.it/atto/vediMenuHTML?atto.codiceRedazionale=26G00131&atto.dataPubblicazioneGazzetta=2026-07-03&tipoSerie=serie_generale&tipoVigenza=originario'},
  SCIA26:{nome:'Regione Campania · modulistica SCIA e comunicazioni 2026',url:'https://www.regione.campania.it/aree-tematiche/cultura-turismo/strutture-ricettive-locazioni-brevi/operatori-comunalisuap/modelli-scia-comunicazioni'},
  LEG224:{nome:'Comune di Napoli · O.S. 224 del 6 febbraio 2007, punti 1–7',url:'https://www.comune.napoli.it/flex/cm/pages/ServeAttachment.php/L/IT/D/D.5ffeb671c0601ae31e6d/P/BLOB%3AID%3D4012#page=3'},
  LEGSUAP:{nome:'Comune di Napoli · Indicazioni operative SUAP, strutture extralberghiere',url:'https://static-www.comune.napoli.it/wp-content/uploads/2025/08/ALL._A_INDICAZIONI_OPERATIVE_STRUTTURE_RICETTIVE_E_LOCAZIONI_BREVI.pdf#page=1'},
  LEG15:{nome:'Ministero della Salute · Linee guida Legionellosi 2015',url:'https://www.salute.gov.it/new/it/pubblicazione/linee-guida-la-prevenzione-ed-il-controllo-della-legionellosi/'},
  TUEL7:{nome:'Ministero dell’Interno · TUEL, art. 7-bis',url:'https://dait.interno.gov.it/documenti/tuoel-ottobre-2025.pdf#page=63'},
  CDS:{nome:'Giustizia amministrativa · Consiglio di Stato, sentenza 9101/2025',url:'https://www.giustizia-amministrativa.it/web/guest/-/105486-1372?_com_liferay_asset_publisher_web_portlet_AssetPublisherPortlet_INSTANCE_M2jdZL26fejg_viewSingleAsset=true'},
  TAR:{nome:'Giustizia amministrativa · TAR Toscana, sentenza 1361/2026',url:'https://mdp.giustizia-amministrativa.it/visualizza/?nodeRef=&nomeFile=202601361_01.html&nrg=202500616&schema=tar_fi&subDir=Provvedimenti'},
  L199:{nome:'Gazzetta Ufficiale · L. 199/2025, art. 1 c. 17',url:'https://www.gazzettaufficiale.it/eli/gu/2026/01/21/16/so/2/sg/pdf#page=8'},
  TRIB:{nome:'Normattiva · D.Lgs. 23/2011, art. 4',url:'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2011-03-14;23'},
  TRIB2027:{nome:'MEF · D.Lgs. 147/2026, art. 12 (novità dal 2027)',url:'https://def.finanze.it/DocTribFrontend/getAttoNormativoDetail.do?ACTION=getArticolo&articolo=Articolo+12&codiceOrdinamento=0000000000000120000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000&id=%7BA0FC32A0-0000-C81F-9652-82EFF7E82EED%7D'},
  STAT:{nome:'ISTAT · Rilevazione movimento dei clienti',url:'https://www.istat.it/informazioni-sulla-rilevazione/movimento-dei-clienti-negli-esercizi-ricettivi/'},
  GEIS:{nome:'MEF · Regolamento imposta di soggiorno Napoli (DCC 12/2020), artt. 2, 8, 9',url:'https://www1.finanze.gov.it/finanze2/dipartimentopolitichefiscali/fiscalitalocale/nuova_at/download_lib.php?key=0900f2308052c842&nome=278041_CIMUNIC-04na20f839AM.pdf'},
  PS:{nome:'Questura di Napoli · Alloggiati Web',url:'https://questure.poliziadistato.it/it/Napoli/articolo/8865cd3ef6f68f1c082829213'},
  PS2021:{nome:'Gazzetta Ufficiale · D.M. 16 settembre 2021',url:'https://www.gazzettaufficiale.it/eli/id/2021/10/14/21A06000/sg'},
  TULPS:{nome:'Normattiva · R.D. 773/1931 (TULPS), artt. 17 e 109',url:'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1931-06-18;773'},
  SINFAQ:{nome:'Regione Campania · FAQ Sinfonia Turismo Smart, aprile 2026',url:'https://www.regione.campania.it/sites/default/assets/asset/documents/faq-sinfonia-turismo-smart-17-aprile-2026.pdf'},
  SINAVV:{nome:'Regione Campania · Sinfonia Turismo Smart e avvisi',url:'https://www.regione.campania.it/aree-tematiche/cultura-turismo/strutture-ricettive-locazioni-brevi/sinfonia-turismo-smart-sistema-monitoraggio-accoglienza-ricettivita-turistica'},
  L689:{nome:'Normattiva · L. 689/1981, artt. 13–18',url:'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:1981-11-24;689'},
  DIFF0:{nome:'Gazzetta Ufficiale · D.Lgs. 103/2024, testo integrale',url:'https://www.gazzettaufficiale.it/eli/id/2024/07/18/24G00121/SG'},
  PMR:{nome:'Testo vigente · L. 689/1981, art. 16 (PMR)',url:'https://def.finanze.it/DocTribFrontend/getAttoNormativoDetail.do?ACTION=getArticolo&articolo=Articolo+16&codiceOrdinamento=0000000000000160000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000&id=%7BA40A7102-72BD-4307-B0DF-71676D4B2D5F%7D'},
  LR13:{nome:'Regione Campania · L.R. 13/1983, art. 6 (PMR)',url:'https://www.regione.campania.it/normativa/item.php?b79f7d70f28fffc18af20b3afb0a87ac=067168967fd9a6c0e548e2facf79d17a&id_doc_type=1&id_tema=10&pgCode=G19I231R1263&refresh=on'},
  FIX:{nome:'Regione Campania · Rassegna Avvocatura, sanzioni in misura fissa',url:'https://sito.regione.campania.it/avvocatura/rassegna01_08_2006.pdf#page=70'},
  DIFF:{nome:'Gazzetta Ufficiale · D.Lgs. 103/2024, art. 6',url:'https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.codiceRedazionale=24G00121&art.dataPubblicazioneGazzetta=2024-07-18&art.flagTipoArticolo=0&art.idArticolo=6&art.idGruppo=0&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.progressivo=0&art.versione=1'},
  SIN:{nome:'Regione Campania · monitoraggio e flussi turistici',url:'https://www.regione.campania.it/informazioni-utili/come-fare-per/comunicare-prezzi-strutture-ricettive-monitorare-flussi-turistici-adempiere-agli-obblighi-di-legge'},
  DL145:{nome:'Testo vigente · D.L. 145/2023, art. 13-ter',url:'https://def.finanze.it/DocTribFrontend/getArticoloDetailFromResultList.do?FROM_SEARCH=true&codiceOrdinamento=0000000000000139999900003000000000000000000000000000000000000000000000000000000000000000000000000000&id=%7B899CF08C-DA08-4423-96B7-9DAC64B1F76C%7D&idAttoNormativo=%7BA7CCCBF3-EB62-4C07-98F2-58447D07ACAD%7D&numeroArticolo=Articolo+13+ter'},
  MITUR:{nome:'Ministero del Turismo · FAQ BDSR',url:'https://www.ministeroturismo.gov.it/faq-banca-dati-strutture-ricettive-bdsr/'},
  LR17:{nome:'Regione Campania · L.R. 17/2001',url:'https://www.regione.campania.it/normativa/item.php?25a99636d340201ca19723d96c08cf6e=cf88ca713bbe9fc2927b36b2506e66f6&b79f7d70f28fffc18af20b3afb0a87ac=4eda140084b286c7a5a9d2f8282c2f95&pgCode=G19I231R476&refresh=on'},
  LR5:{nome:'Regione Campania · L.R. 5/2001',url:'https://www.regione.campania.it/normativa/item.php?b79f7d70f28fffc18af20b3afb0a87ac=91f741d1e009dae1ca75be18b1010916&id_doc_type=1&id_tema=12&pgCode=G19I231R492&refresh=on'},
  LR16:{nome:'Regione Campania · L.R. 16/2019, art. 13',url:'https://www.regione.campania.it/normativa/item.php?b79f7d70f28fffc18af20b3afb0a87ac=8e10a43de6be29c7e37a5004f74670e7&id_doc_type=1&id_tema=17&pgCode=G19I231R1845&refresh=on'},
  LR2014:{nome:'Regione Campania · L.R. 16/2014, art. 1',url:'https://www.regione.campania.it/normativa/item.php?b79f7d70f28fffc18af20b3afb0a87ac=2ff0f192279ce06a6e70722e6f84b11e&id_doc_type=1&id_tema=1&pgCode=G19I231R228&refresh=on'},
  LR2023:{nome:'Regione Campania · L.R. 11/2023 (BURC)',url:'https://www.regione.campania.it/normativa/userFile/documents/attachments/2036_11_2023Storico.pdf'},
  GUIDA26:{nome:'Regione Campania · Guida strutture ricettive, maggio 2026',url:'https://www.regione.campania.it/sites/default/files/2026-05/Guida%20come%20orientarsi%20agg%20mag%202026.pdf'},
  DGR552:{nome:'Regione Campania · D.G.R. 552/2023, allegato, punto 9',url:'https://www.regione.campania.it/sites/default/assets/asset/documents/modalita-cusr-per-locazioni-brevi.pdf#page=3'},
  SURAPLOC:{nome:'Regione Campania · D.D. 34/2026, modelli locazioni (allegati A–C)',url:'https://burc.regione.campania.it/eBurcWeb/directServlet?ATTACH_ID=240358&DOCUMENT_ID=156606'},
  SURAP:{nome:'SURAP · SCIA e variazioni',url:'https://surap.regione.campania.it/modulistica/strutture-ricettive'}
});
const tutti=['aff','bb','cav','alt','loc'], lr17=['aff','cav','alt'], extra=['aff','bb','cav','alt'];
const tassa=['aff','bb','cav','fer','loc'];
const d145='D.L. 145/2023, art. 13-ter', l17='L.R. Campania 17/2001', l5='L.R. Campania 5/2001',l16='L.R. Campania 16/2019, art. 13';
const sanzioni = [
['N01','N','CIN mancante',tutti,d145+' (possesso e assegnazione del CIN)',d145+', c. 9, primo periodo',800,8000,'Verifica attribuzione in banca dati, date e regime applicabile. Non dedurre l’assenza del CIN da un cartello mancante. Per l’ospitalità meramente gratuita consulta le FAQ ministeriali. Prima di contestare verifica se è in corso la procedura BDSR «struttura mancante»: la FAQ 2.3 esclude le sanzioni durante l’istruttoria di 30 giorni; il CIN «non verificato» già rilasciato è utilizzabile. Le FAQ 3.2 e 3.5 distinguono 30 giorni da attribuzione CUSR nei termini oppure 10 giorni dalla scadenza del termine regionale in caso di mancata attribuzione nei tempi.',['DL145','MITUR']],
['N02','N','CIN non esposto o non indicato nell’annuncio',tutti,d145+', c. 6',d145+', c. 9, secondo periodo',500,5000,'Distingui mancata esposizione all’esterno dello stabile e mancata indicazione nell’annuncio. FAQ 5.2 ammette modalità alternative alla targhetta purché il CIN sia adeguatamente evidente al pubblico e siano rispettati i vincoli. Per l’annuncio registra URL, data e autore. Se pubblicato da intermediario o piattaforma, il titolare è sanzionabile solo se, dopo contraddittorio, risulta inadempiente nella comunicazione del proprio CIN (FAQ 1.7). Importo riferito a ciascuna struttura o unità interessata; rimozione immediata quando c’è un annuncio irregolare.',['DL145','MITUR']],
['N03','N','Locazioni: rilevatori o estintori non conformi',['loc'],d145+', c. 7',d145+', c. 9',600,6000,'Solo locazioni brevi o turistiche, anche non imprenditoriali. Estintori: almeno uno per ogni 200 m² o frazione e almeno uno per piano, accessibili e visibili, capacità minima 13A e carica almeno 6 kg o 6 litri (FAQ 4.10–4.12); verifica manutenzione. Rilevatori funzionanti di gas combustibile e CO con allarme: esonero solo se manca l’impianto a gas ed è escluso con certezza il rischio di gas o CO (FAQ 4.3). L’estintore condominiale non sostituisce quello dell’unità. Non estendere l’esonero agli estintori. La legge riferisce l’importo a ciascuna violazione accertata. Non applicare questa voce a B&B, affittacamere o CAV in quanto strutture ricettive.',['DL145','MITUR']],
['N04','N','Locazione imprenditoriale senza SCIA',['loc'],d145+', c. 8',d145+', c. 9, ultimo periodo',2000,10000,'Accerta l’esercizio in forma imprenditoriale e verifica il fascicolo SUAP. La mancata esibizione sul posto non prova l’omessa presentazione. Questa voce non è la SCIA delle strutture extralberghiere. Dal periodo d’imposta 2026 (L. 178/2020, art. 1 c. 595, come modificato dalla L. 199/2025, art. 1 c. 17) la soglia per la presunzione imprenditoriale delle locazioni brevi è più di due appartamenti destinati dallo stesso soggetto, non tre annunci. Controlla le pratiche di avvio e variazione, anche per le unità in precedenza non imprenditoriali che proseguono l’attività. Una o due unità non escludono l’esercizio imprenditoriale. Dal 1° gennaio 2027 il riferimento nel nuovo TUIR è D.Lgs. 117/2026, art. 207, c. 4. Il D.D. 34/2026 approva i modelli di avvio/variazione per locazioni imprenditoriali e non imprenditoriali.',['DL145','MITUR','SURAPLOC','L199','TUIR26']],
['R01','R','Esercizio senza regolare SCIA',lr17,'L.R. 16/2014, art. 1 c. 50',l17+', art. 15 c. 1 (L.R. 16/2014, art. 1 c. 69 lett. a)',2000,10000,'Solo strutture disciplinate dalla L.R. 17/2001; non usare per il B&B. Accerta esercizio effettivo e stato degli atti al SUAP. La mancata esibizione non equivale a SCIA mai presentata. Resta fermo l’art. 19, c. 6, L. 241/1990.',['LR17','LR2014','SURAP','SCIA26']],
['R02','R','Superamento della capacità ricettiva consentita',lr17,l17+', disciplina della tipologia e capacità risultante dagli atti',l17+', art. 15 c. 5',500,2000,'Confronta pratica e ultima variazione SUAP, planimetria e uso ricettivo effettivamente accertato. Il solo rinvenimento di letti aggiuntivi non basta a qualificare il fatto. La norma riferisce l’importo a ogni violazione accertata, non a ogni letto in automatico, e fa salvo lo stato di necessità per i rifugi di montagna. Confronta anche i limiti legali e dimensionali applicabili alla tipologia.',['LR17','SURAP']],
['R03','R','Omissione della tabella prezzi',lr17,l17+', art. 12 c. 6; L.R. 16/2014, art. 1 c. 59',l17+', art. 15 c. 2',300,900,'Verifica tabella prezzi visibile nel ricevimento/recapito e cartellino in ogni camera o unità abitativa. La comunicazione dei prezzi va scaricata ed esibita in caso di controllo; ove si usino cartellini personalizzati, verificare informazioni e loghi prescritti. Importo riferito a ogni violazione accertata; non moltiplicare senza accertare i singoli fatti.',['LR17','LR2014','SINFAQ']],
['R04','R','Prezzi superiori a quelli comunicati',lr17,l17+', art. 12',l17+', art. 15 c. 3',500,2000,'Confronta tariffa realmente applicata e ultima comunicazione riferita al periodo e al servizio. Importo riferito a ogni violazione accertata.',['LR17']],
['R05','R','Omessa comunicazione dei prezzi nei termini',lr17,l17+', art. 12 c. 1; L.R. 16/2014, art. 1 c. 59-bis',l17+', art. 15 c. 4',300,900,'Verifica l’archivio delle comunicazioni in Sinfonia Turismo Smart: non viene inviata ricevuta e-mail. Comunicazione annuale obbligatoria entro il 1° ottobre per l’anno seguente; variazione entro il 1° marzo facoltativa secondo FAQ regionali. Per le tariffe 2026 il termine 2025 è stato prorogato al 30 novembre 2025. Per il 2027: 1° ottobre 2026 salvo ulteriori deroghe. Non contestare la sola assenza di una variazione facoltativa.',['LR17','LR2014','SINFAQ','SINAVV']],
['R06','R','Pubblicità di servizi o tipologia difformi',lr17,l17+', art. 15 c. 7',l17+', art. 15 c. 7',500,3000,'Acquisisci ciò che è stato pubblicizzato, attribuiscilo al titolare e confrontalo con il dichiarato. Clausola: salvo che il fatto costituisca reato.',['LR17']],
['R07','R','B&B senza regolare SCIA',['bb'],'L.R. 16/2014, art. 1 c. 50; '+l5+', art. 1',l5+', art. 10 c. 1',1550,4130,'Verifica che l’attività sia un B&B, che sia effettivamente esercitata e che manchi una regolare SCIA nel fascicolo. Resta fermo l’art. 19, c. 6, L. 241/1990.',['LR5','LR2014','SURAP','SCIA26']],
['R08','R','B&B: tabella tariffe non esposta',['bb'],l5+', art. 6 c. 1',l5+', art. 10 c. 2',155,365,'Verifica se la tabella delle tariffe è esposta in modo visibile nei locali destinati all’esercizio.',['LR5']],
['R09','R','B&B: prezzi superiori a quelli esposti',['bb'],l5+', art. 10 c. 3',l5+', art. 10 c. 3',258,1033,'Documenta prezzo esposto e importo richiesto o applicato per lo stesso servizio, periodo e condizioni.',['LR5']],
['R10','R','B&B: superamento della capacità ricettiva',['bb'],l5+', artt. 1 e 10 c. 4',l5+', art. 10 c. 4',258,1033,'Verifica capacità consentita in base a legge e atti; documenta l’uso ricettivo dei vani. Non applicare gli importi della L.R. 17/2001.',['LR5','SURAP']],
['R11','R','CUSR non utilizzato, errato o ingannevole',tutti,l16+', cc. 1–2',l16+', c. 4',500,1000,'Circoscrivi promozione, commercializzazione o comunicazione e confronta il codice con quello attribuito. La legge prevede €500–1.000 per ciascuna attività interessata e individua il Comune. Per locazioni brevi, l’allegato D.G.R. 552/2023 riporta €1.000; la guida regionale aggiornata a maggio 2026 conferma la fascia di legge €500–1.000. Il PMR €333,33 è il calcolo ordinario sulla fascia di legge; verifica istruzioni scritte dell’ufficio per la deliberazione. Se lo stesso fatto è già sanzionato dalla normativa regionale, verifica l’art. 13-ter, c. 10, D.L. 145/2023 prima di contestare anche la sanzione nazionale.',['LR16','DL145','DGR552','GUIDA26']],
['R13','R','Omessa comunicazione dei flussi turistici',lr17,l17+', art. 14 c. 1',l17+', art. 15 c. 6',100,100,'Riguarda le tipologie disciplinate dalla L.R. 17/2001. Verifica obbligo e periodo: l’art. 14 c. 1 indica il quinto giorno del mese successivo. Dal 1° gennaio 2026 il canale regionale è Sinfonia Turismo Smart; controlla i modelli C/59, le registrazioni e le eventuali deroghe prima di contestare. Non è Alloggiati Web. Non applicare questo importo al B&B o alla locazione.', ['LR17','SIN','SINFAQ','SINAVV']],
['R12','R','Locazione breve: omessa comunicazione al Comune',['loc'],l16+', c. 5-quater',l16+', c. 5-quinquies',500,2000,'Identifica il preciso adempimento ex c. 5-quater: lett. a) dati dell’alloggio e dell’esercente prima dell’avvio; lett. b) dichiarazione sui requisiti igienico-sanitari e sicurezza prima dell’avvio; lett. d) periodi di locazione ove dovuti ai fini dell’imposta. Verifica scadenze, ricevute e se il fascicolo SUAP contiene già quanto dovuto. Questa scheda riguarda l’omessa comunicazione comunale, non automaticamente gli adempimenti di pubblica sicurezza o l’omessa SCIA imprenditoriale.',['LR16','SURAPLOC']],
['C01','C','Omessa informazione sull’imposta di soggiorno',tassa,'Regolamento Napoli imposta di soggiorno, art. 8 c. 1 lett. a)','Regolamento Napoli, art. 9 c. 3; art. 7-bis D.Lgs. 267/2000',100,500,'Verifica l’informazione agli ospiti sulle modalità di applicazione, misura ed esenzioni negli spazi dedicati; non presumere una forma specifica del cartello. Accerta che il soggetto sia tenuto e che la struttura ricada nell’art. 2. Gli ostelli della gioventù sono espressamente esclusi. Per case religiose, residenze rurali e rifugi verifica la concreta riconducibilità a una categoria imponibile. Il calcolo PMR è teorico ex art. 16 L. 689/1981: confermare con ufficio competente eventuale importo speciale deliberato e procedura.',['GEIS','L689']],
['C02','C','Omessa iscrizione al sistema imposta di soggiorno',tassa,'Regolamento Napoli imposta di soggiorno, art. 8 c. 1 lett. f)','Regolamento Napoli, art. 9 c. 2; art. 7-bis D.Lgs. 267/2000',200,500,'Accerta mancata iscrizione dovuta nel sistema comunale (Tourist Tax/GEIS), con riscontro dell’ufficio: non basta la mancata esibizione di credenziali. Verifica obbligo e soggetto responsabile. Distinta dall’omessa dichiarazione o riversamento, che seguono il regime tributario. Gli ostelli della gioventù sono esclusi dall’art. 2. Il PMR è teorico: confermare eventuale importo speciale e procedura con ufficio competente.',['GEIS','L689']],
['C03','C','Legionella: omessa prevenzione e gestione del rischio',extra,'O.S. Napoli n. 224 del 06/02/2007, punti 1 e 2','O.S. n. 224/2007, punto 5 (importi dell’ordinanza)',150,900,'Per le strutture ricettive, non per le pure locazioni brevi/turistiche. Accerta omissione di responsabile, valutazione del rischio, controlli/manutenzioni documentati nel registro o misure dovute in caso di rischio (campionamento ove previsto). Non basta che non venga esibito un generico certificato; chiedi riscontro della documentazione effettiva. Punto 4: verifiche tecniche ASL. Il punto 5 indica €150–900 e successiva ordinanza di adeguamento; il punto 6 prevede sospensione per inottemperanza reiterata; punto 7 richiama art. 260 R.D. 1265/1934 in caso di comprovata diffusione causata dall’inottemperanza. PMR aritmetico €300,00 sulla fascia scritta nell’O.S.; prima della contestazione confermare base legale, importo e competenza con l’ufficio: art. 7-bis TUEL prevede €25–500 salvo diversa norma di legge. Non applicare automaticamente sanzioni diverse o multiple.',['LEG224','LEGSUAP','LEG15','TUEL7','L689','DIFF']],
['V03','V','Imposta di soggiorno: dichiarazione o riversamento omessi',tassa,'D.Lgs. 23/2011 art. 4 c. 1-ter; D.L. 50/2017 art. 4 c. 5-ter; regolamento Napoli art. 8','Regime tributario, distinta istruttoria e competenza fiscale',null,null,'Verifica con l’ufficio imposta di soggiorno: comunicazioni e riversamenti trimestrali entro il 15 del mese successivo secondo regolamento Napoli; dichiarazione annuale nazionale entro il 30 giugno dell’anno successivo. Non usare le vecchie fasce amministrative del regolamento 2019. La sanzione tributaria dipende dal tipo di violazione e dal momento in cui è commessa; D.Lgs. 147/2026 art. 12 introduce nuove disposizioni per violazioni dal 1° gennaio 2027. Non applicare PMR L. 689/1981 o diffida generale.',['GEIS','TRIB','TRIB2027']],
['P01','P','Omessa o tardiva comunicazione degli ospiti alla Questura',tutti,'Art. 109 c. 3 TULPS; art. 19-bis D.L. 113/2018; D.M. 7/1/2013 come modificato 16/9/2021','Art. 17 TULPS: arresto fino a tre mesi o ammenda fino a €206, ove ne ricorrano gli elementi',null,null,'Verifica arrivo degli ospiti, obbligo e ricevute di trasmissione: entro 24 ore dall’arrivo, entro 6 ore per soggiorni non superiori a 24 ore. Per locatori e sublocatori l’art. 19-bis riguarda contratti inferiori a 30 giorni. Valuta documentate modalità alternative in caso di guasto del portale ai sensi del decreto. Verifica conservazione delle ricevute per cinque anni. Non acquisire credenziali né confondere con Sinfonia; applica il procedimento di P.G. e le direttive competenti, non il PMR amministrativo.',['PS','PS2021','TULPS']],
['P02','P','Identificazione degli ospiti: check-in a distanza',['aff','bb','cav','alt','loc'],'Art. 109 cc. 1 e 3 TULPS; art. 19-bis D.L. 113/2018','Art. 17 TULPS, se accertata violazione dell’obbligo',null,null,'Verifica che gli ospiti siano effettivamente identificati al momento dell’accesso. La sola trasmissione anticipata di una foto del documento non basta; il Consiglio di Stato n. 9101/2025 ammette identificazione de visu anche mediante videocollegamento idoneo all’ingresso, come richiamato dal TAR Toscana n. 1361/2026. La presenza di una keybox non dimostra da sola l’illecito. Verifica le concrete modalità e le direttive della Questura.',['TULPS','PS','CDS','TAR']],
['V01','V','B&B o locazione: flussi statistici non comunicati',['bb','loc'],'L.R. 16/2019, art. 13 c. 5; B&B L.R. 5/2001, art. 9 c. 2','Obbligo documentato; base sanzionatoria specifica da verificare',null,null,'Verifica movimentazione turistica in Sinfonia Turismo Smart. La FAQ regionale conferma l’obbligo anche per locazioni brevi/turistiche. Per il B&B verifica art. 9 L.R. 5/2001. Non estendere automaticamente la sanzione fissa dell’art. 15 c. 6 L.R. 17/2001: identificare l’eventuale norma sanzionatoria applicabile e l’autorità competente prima di contestare.',['LR16','LR5','SINFAQ','SINAVV','STAT']],
['V02','V','B&B: requisiti o residenza/domicilio non rispettati',['bb'],'L.R. 5/2001, art. 1 (requisiti) e art. 4 (misure comunali)','Misure amministrative di settore; nessun PMR automatico',null,null,'Verifica la concreta tipologia, residenza o stabile domicilio, marchio identificativo esterno (art. 9-bis, distinto dal CIN), servizi minimi (compresa colazione), caratteristiche dei locali e planimetria. Trasmetti gli esiti al SUAP per i provvedimenti di competenza; non assimilare una singola irregolarità alla SCIA mai presentata. Se la capacità è superata consulta R10; per profili sanitari o sicurezza applica la disciplina specifica.',['LR5','LR2014','SURAP']],
['V04','V','B&B: omessa comunicazione dei prezzi',['bb'],'L.R. 16/2014, art. 1 c. 59-bis','Obbligo regionale; specifica sanzione pecuniaria da individuare',null,null,'Anche il B&B comunica i prezzi in Sinfonia, come conferma la FAQ regionale aprile 2026. Comunicazione annuale entro il 1° ottobre per l’anno seguente, salvo proroghe; modifica del 1° marzo facoltativa. L’art. 10 L.R. 5/2001 non prevede una sanzione specifica per omissione della comunicazione: non trasporre l’art. 15 c. 4 L.R. 17/2001. Se manca la tabella esposta, consulta R08.',['LR5','LR2014','SINFAQ','GUIDA26']],
['V05','V','Locazione imprenditoriale: impianti non conformi',['loc'],d145+', c. 7, primo periodo','Art. 13-ter c. 9: sanzioni della specifica disciplina statale o regionale',null,null,'Accerta la natura imprenditoriale e il preciso requisito impiantistico previsto dalla disciplina applicabile. Non confondere gli impianti con gli estintori e rilevatori (N03). Verifica con ufficio competente documentazione, violazione e provvedimenti di sicurezza; il comma 9 non stabilisce un importo unico per questa fattispecie.',['DL145','MITUR']]
];
const esitiDiffida=Object.freeze({
  fiscale:'Procedura da verificare con ufficio',
  penale:'Non applicabile (penale)',
  settore:'Misure di settore da verificare',
  potenziale:'Diffida da valutare',
  istruttoria:'Istruttoria necessaria',
  esclusa:'Fuori dalla diffida art. 6'
});
const motiviDiffida=Object.freeze({
  C01:['fiscale','Obbligo informativo regolamentare distinto dall’omesso tributo. L’art. 1 c. 3 D.Lgs. 103/2024 esclude i controlli fiscali: prima di applicare la diffida verificare natura del controllo e direttive dell’ufficio competente.'],
  C03:['esclusa','Tutela della salute: esclusa dalla diffida di 20 giorni ex art. 6 D.Lgs. 103/2024. Distinta ordinanza di adeguamento con termini propri (punto 5 O.S. 224/2007); verifica con ASL e ufficio competente.'],
  C02:['fiscale','Adempimento connesso alla gestione tributaria: non applicare automaticamente la diffida dei controlli sulle attività economiche; verificare procedura e competenza.'],
  P02:['penale','Verificare il fatto e gli elementi dell’eventuale illecito; nessun PMR amministrativo o automatismo basato sul tipo di serratura.'],
  P01:['penale','Percorso di polizia giudiziaria; la diffida amministrativa ex art. 6 non estingue il reato.'],
  V01:['settore','Prima di valutare la diffida occorre individuare con certezza la violazione e la norma sanzionatoria applicabile.'],
  V03:['fiscale','Controlli fiscali esclusi dal D.Lgs. 103/2024, art. 1 c. 3. Procedura e sanzioni tributarie distinte.'],
  V04:['settore','Prima di valutare la diffida individua la norma sanzionatoria applicabile; non attribuire al B&B la sanzione prevista per le strutture L.R. 17/2001.'],
  V05:['esclusa','Gli obblighi di sicurezza sono esclusi dalla diffida generale. Verificare disciplina e provvedimenti di settore.'],
  V02:['settore','L’art. 4 L.R. 5/2001 e l’art. 19 L. 241/1990 possono prevedere provvedimenti distinti; non attribuire automaticamente alla diffida generale la regolarizzazione dei requisiti.'],
  N01:['esclusa','Massimo edittale di €8.000: supera la soglia. Un CIN non attribuito non equivale a un CIN già assegnato ma non esposto.'],
  N02:['potenziale','Verifica che il CIN sia attribuito e separa cartello esterno e annuncio. Per l’annuncio verifica anche l’obbligo di rimozione immediata previsto dalla norma e il coordinamento con CUSR: il termine non è un via libera a lasciare online l’annuncio irregolare. Per locazione non imprenditoriale verifica il campo di applicazione del decreto.'],
  N03:['esclusa','Massimo edittale di €6.000 e obblighi di sicurezza. Non attendere la diffida generale per i provvedimenti di competenza.'],
  N04:['esclusa','Massimo edittale di €10.000: supera la soglia.'],
  R01:['esclusa','Massimo edittale di €10.000: supera la soglia.'],
  R02:['istruttoria','Importo entro soglia, ma non basta. Documenta l’effettiva eccedenza e separa il semplice scostamento dal titolo dai profili di salute, sicurezza o incolumità. Verifica se è possibile cessare l’eccedenza e rimuoverne le conseguenze; una nuova pratica non sana automaticamente il passato.'],
  R03:['potenziale','L’esposizione conforme può rimuovere l’omissione; documenta tutti i punti dovuti.'],
  R04:['istruttoria','Verifica se gli effetti sui clienti sono concretamente rimovibili, ad esempio con restituzioni documentate quando pertinenti. Cambiare il listino non basta.'],
  R05:['istruttoria','Verifica se la comunicazione tardiva è ammissibile e sufficiente a rimuovere gli effetti: la scadenza trascorsa non si presume sanabile.'],
  R06:['istruttoria','Verifica cessazione della pubblicità, effetti sugli ospiti e possibile rilevanza penale. Se è reato, l’art. 6 non opera.'],
  R07:['istruttoria','Il massimo è €4.130, sotto soglia: non escludere per importo e non dare la diffida per scontata. Verifica sanabilità, natura dell’attività, requisiti e distinta competenza SUAP per conformazione, sospensione o interdizione. Una SCIA successiva non regolarizza automaticamente l’esercizio passato.'],
  R08:['potenziale','L’esposizione visibile della tabella può rimuovere l’omissione.'],
  R09:['istruttoria','Verifica se gli effetti del sovrapprezzo sono concretamente rimovibili. Non basta aggiornare la tabella.'],
  R10:['istruttoria','Verifica cessazione dell’uso eccedente e rimozione degli effetti; separa profili di salute, sicurezza e incolumità.'],
  R11:['potenziale','L’inserimento o la rettifica del CUSR può essere rimedio se la violazione e i suoi effetti sono sanabili. Verifica precedenti e sovrapposizione con il CIN sullo stesso fatto.'],
  R12:['istruttoria','Verifica se il caso rientra nell’art. 6, soprattutto per locazione non imprenditoriale, e se il deposito tardivo rimuove le conseguenze dell’omissione.'],
  R13:['istruttoria','Verifica con l’ufficio competente se i flussi mancanti del periodo siano ancora acquisibili e l’omissione sanabile; una trasmissione tardiva non basta da sola a chiudere il procedimento.']
});
if(typeof module!=='undefined')module.exports={sanzioni,fontiSanzioni,esitiDiffida,motiviDiffida};

'use strict';
const statiCatalogo = typeof module==='undefined' ? motiviDiffida : require('./sanzioni.js').motiviDiffida;
const attivita = [
 ['aff','Affittacamere','affittacamere camere in affitto guest house guesthouse','L.R. 17/2001 · art. 2'],
 ['bb','Bed & Breakfast (B&B)','bb b b bed breakfast bnb bed and breakfast','L.R. 5/2001'],
 ['cav','Case e appartamenti per vacanze (CAV)','cav casa vacanze case vacanze appartamento vacanze','L.R. 17/2001 · art. 3'],
 ['ost','Ostelli per la gioventù','ostello ostelli hostel','L.R. 17/2001'],
 ['fer','Case per ferie','casa per ferie case ferie','L.R. 17/2001'],
 ['rel','Case religiose di ospitalità','casa religiosa ospitalita religiosa','L.R. 17/2001'],
 ['rur','Residenze rurali (Country House)','countryhouse country house casa rurale residenza rurale','L.R. 17/2001'],
 ['rif','Rifugi di montagna','rifugio rifugi rifugio alpino montagna','L.R. 17/2001'],
 ['loc','Locazioni brevi e turistiche','affitto breve affitti brevi affitto turistico locazione breve locazione turistica','Distinte dalle case vacanze (CAV)']
];
const casi = {
 N01:['Codici e annunci','CIN non ottenuto','senza cin manca cin cin assente codice identificativo nazionale non attribuito non assegnato bdsr struttura mancante'],
 N02:['Codici e annunci','CIN non esposto o assente nell’annuncio','cin non esposto cin assente mancante manca targhetta targa cartello insegna annuncio online booking airbnb pubblicita codice fuori ingresso'],
 N03:['Sicurezza','Estintori o rilevatori mancanti/non conformi','estintore estintori mancante assente antincendio rilevatore rivelatore gas monossido carbonio sensore co allarme'],
 N04:['Avvio e titolo','Locazione imprenditoriale esercitata senza SCIA','senza scia scia assente scia mancante scia inesistente manca scia non presentata presentazione omessa autorizzazione licenza permesso impresa abusiva terzo appartamento tre appartamenti terzo alloggio tre alloggi terza unità due appartamenti 3 appartamenti 3 alloggi'],
 R01:['Avvio e titolo','Struttura in esercizio senza SCIA regolare','senza scia scia assente scia mancante scia inesistente manca scia non presentata presentazione omessa autorizzazione licenza permesso abusivo abusiva'],
 R02:['Camere e posti letto','Capacità ricettiva superata','sovrannumero sovraffollamento sovracapacita camera aggiuntiva camere aggiuntive camera in piu camere in piu 4 camere 8 letti extra letti letto aggiunto letto in piu posto letto in piu eccedenza posti letto in piu cameretta vano difformita planimetria capienza'],
 R03:['Prezzi e tariffe','Tabella o cartellini prezzi non esposti','listino prezzi tariffa tariffe cartellino cartello cartelli manca mancante omessa esposizione esposti esposta'],
 R04:['Prezzi e tariffe','Prezzo applicato superiore a quello comunicato','sovrapprezzo prezzo piu alto pagato chiesto tariffa maggiore dichiarata listino'],
 R05:['Prezzi e tariffe','Prezzi non comunicati nei termini','comunicazione prezzi tardiva mancata invio dichiarazione tariffe sinfonia'],
 R06:['Codici e annunci','Pubblicità difforme dai dati dichiarati','pubblicita ingannevole difforme annuncio online booking airbnb servizi falsi'],
 R07:['Avvio e titolo','B&B in esercizio senza SCIA regolare','senza scia scia assente scia mancante scia inesistente manca scia non presentata presentazione omessa autorizzazione licenza permesso abusivo abusiva'],
 R08:['Prezzi e tariffe','Tabella delle tariffe non esposta','listino prezzi tariffa tariffe cartellino cartello tabella prezzi manca mancante omessa esposizione esposti esposta'],
 R09:['Prezzi e tariffe','Prezzo applicato superiore a quello esposto','sovrapprezzo prezzo piu alto pagato chiesto tariffa maggiore esposta tabella listino'],
 R10:['Camere e posti letto','Capacità ricettiva superata','sovrannumero sovraffollamento sovracapacita camera aggiuntiva camere aggiuntive camera in piu camere in piu 4 camere 8 letti extra letti letto aggiunto letto in piu posto letto in piu eccedenza posti letto in piu cameretta vano difformita planimetria capienza'],
 R11:['Codici e annunci','CUSR non utilizzato, errato o ingannevole','codice regionale cir cusr annuncio online booking airbnb pubblicita manca omesso assente'],
 R12:['Avvio e titolo','Locazione breve: comunicazione dovuta al Comune omessa','mancata comunicazione non imprenditoriale privato senza comunicazione non comunicata suap'],
 C01:['Imposta di soggiorno','Informazione sull’imposta di soggiorno mancante','tassa soggiorno imposta soggiorno tabella tassa cartello informazioni esenzioni tributo tourist tax informativa mancata omessa esposizione'],
 C03:['Sicurezza','Legionella: prevenzione e controlli omessi','legionellosi legionella documento valutazione rischio registro manutenzione controlli analisi acqua campionamento responsabile autocontrollo certificato legionella ordinanza 224'],
 C02:['Imposta di soggiorno','Iscrizione al sistema imposta di soggiorno omessa','geis tourist tax tassa soggiorno imposta soggiorno mancata iscrizione censimento registrazione non registrato'],
 P02:['Pubblica sicurezza','Identificazione ospiti irregolare','checkin check in self check in keybox key box serratura codice remoto riconoscimento de visu documento identità videocollegamento'],
 P01:['Pubblica sicurezza','Alloggiati Web: comunicazione ospiti omessa o tardiva','questura tulps schedine alloggiati web ospite ospiti comunicazione nominativi mancata omessa registrazione ps 109'],
 V01:['Flussi turistici','B&B o locazione: flussi statistici omessi','sinfonia istat statistica rilevatore turistico arrivi presenze flussi ospiti c59 omissione mancata comunicazione'],
 V03:['Imposta di soggiorno','Dichiarazioni o riversamenti omessi: regime tributario','tassa imposta soggiorno geis tourist tax tributo pagamento omesso versamento riversamento dichiarazione trimestrale annuale mancata'],
 V02:['Requisiti e SUAP','B&B: requisiti o residenza/domicilio non rispettati','residenza domicilio titolare colazione bagno metratura superficie requisiti agibilita difformita camere marchio b&b'],
 V04:['Prezzi e tariffe','B&B: prezzi non comunicati','comunicazione prezzi tardiva mancata invio dichiarazione tariffe sinfonia'],
 V05:['Sicurezza','Locazione imprenditoriale: impianti non conformi','impianto impianti elettrico gas conformità dichiarazione conformita dico sicurezza impiantistica'],
 R13:['Flussi turistici','Flussi statistici non comunicati','statistica statistiche istat sinfonia flussi presenze ospiti arrivi partenze rilevatore turistico']
};
const gruppi=['Avvio e titolo','Camere e posti letto','Codici e annunci','Prezzi e tariffe','Sicurezza','Flussi turistici','Imposta di soggiorno','Pubblica sicurezza','Requisiti e SUAP'];
const perTipo=(record,tipo)=>record[3].includes(tipo)||record[3].includes(({ost:'alt',fer:'alt',rel:'alt',rur:'alt',rif:'alt'})[tipo]||tipo);
const normalizza=t=>String(t).toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]+/g,' ').trim();
const ignora=new Set('a al ai alla alle allo con da dal dalla dei del della delle di e gli i il in la le lo o per sul sulla un una uno più'.split(' ').map(normalizza));
// “più” is significant for extra beds and overcharging.
ignora.delete('piu');
const token=t=>normalizza(t).split(' ').filter(x=>x&&!ignora.has(x));
function cercaCatalogo(dati, query, tipo=''){
 const normalized=normalizza(query).replace(/\b(?:camera|camere|letto|letti|posto letto|posti letto) (?:in )?piu\b/g,'sovracapacita').replace(/\b(?:articolo|art)\s*(\d+)\s*(?:comma|co|c)\s*(\d+)\b/g,'art$1c$2');
 const terms=[...new Set(token(normalized))];
 if(!terms.length)return [];
 const validi=attivita.filter(a=>!tipo||a[0]===tipo);
 const match=(t,words)=>words.some(w=>w===t||(t.length>=3&&!/\d/.test(t)&&w.startsWith(t)));
 return dati.flatMap(r=>{
   const [id,,titolo]=r;
   const [gruppo,nome,alias]=casi[id];
   const norme=normalizza(r[4]+' '+r[5]).replace(/\b(?:articolo|art)\s*(\d+)\s*(?:comma|co|c)\s*(\d+)\b/g,'art$1c$2');
   const base=token([id,nome,titolo,alias,r[4],r[5],norme,gruppo,'diffida',statiCatalogo[id][0]].join(' '));
   const containsArticle=terms.some(t=>/^art\d+c\d+$/.test(t));
   if(containsArticle&&!terms.filter(t=>/^art\d+c\d+$/.test(t)).every(t=>base.includes(t)))return [];
   const specifici=validi.filter(a=>perTipo(r,a[0])).flatMap(a=>{
     const tt=token(a[1]+' '+a[2]); 
     if(!terms.every(t=>match(t,base)||match(t,tt)))return [];
     const exact=token(nome), alt=token(alias);
     return [{a,n:terms.reduce((s,t)=>s+(exact.includes(t)?6:alt.includes(t)?4:match(t,base)?2:1),0)}];
   });
   return specifici.length?[{r,tipi:specifici.map(x=>x.a),score:Math.max(...specifici.map(x=>x.n))}]:[];
 }).sort((a,b)=>b.score-a.score);
}
if(typeof module!=='undefined')module.exports={attivita,casi,gruppi,perTipo,normalizza,cercaCatalogo};

'use strict';
// Art. 16 L. 689/1981; integer cents with denominator three avoid double rounding.
function calcolaPMR(min,max){
 if(!Number.isFinite(min)||!Number.isFinite(max)||min<0||max<min)throw new Error('Fascia non valida');
 const mc=Math.round(min*100),xc=Math.round(max*100),fissa=mc===xc;
 const doppioNumeratore=6*mc, terzoNumeratore=xc;
 const criterio=fissa?'fissa':doppioNumeratore<terzoNumeratore?'doppio':doppioNumeratore===terzoNumeratore?'pari':'terzo';
 const numer=fissa?terzoNumeratore:Math.min(doppioNumeratore,terzoNumeratore);
 const cents=Math.floor((numer+1)/3); // rounding to nearest cent, thirds only
 return {fissa,criterio,doppioCentesimi:fissa?null:2*mc,terzoCentesimi:Math.floor((terzoNumeratore+1)/3),cents};
}
if(typeof module!=='undefined')module.exports={calcolaPMR};

'use strict';
(function(){
 const route=location.hash.slice(1).split('/');
 if((location.pathname==='/'||location.pathname.endsWith('/index.html'))&&route[0]&&route[0]!=='home'){
  const p={schede:'schede.html',fonti:'norme.html',diffida:'diffida.html',info:'info.html'};
  let target=p[route[0]];
  if(route[0]==='attivita'&&attivita.some(a=>a[0]===route[1])) target='attivita-'+route[1]+'.html';
  if(route[0]==='scheda'&&sanzioni.some(a=>a[0]===route[1])) target='caso-'+route[1]+'.html'+(route[2]&&attivita.some(a=>a[0]===route[2])?'?da='+route[2]:'');
  if(target)location.replace(target);
 }
 const $=id=>document.getElementById(id);
 const q=new URLSearchParams(location.search), da=q.get('da');
 if($('caseBack')&&attivita.some(a=>a[0]===da)){
  const id=location.pathname.match(/caso-([A-Z]\d+)(?:\.html)?\/?$/i);
  const a=attivita.find(z=>z[0]===da), s=id&&sanzioni.find(z=>z[0]===id[1].toUpperCase());
  if(s&&perTipo(s,da)){$('caseBack').href='attivita-'+da+'.html';$('caseBack').textContent='Torna a '+a[1];const d=document.querySelector('a[href^="diffida.html?da="]');if(d)d.href='diffida.html?da='+s[0]+'&tipo='+da;}
 }
 if($('diffBack')&&sanzioni.some(a=>a[0]===da)){const t=q.get('tipo');const r=sanzioni.find(a=>a[0]===da);$('diffBack').href='caso-'+da+'.html'+(attivita.some(a=>a[0]===t)&&perTipo(r,t)?'?da='+t:'');$('diffBack').textContent='Torna alla scheda';}
 const input=$('ricerca');
 if(input){
  const scope=input.closest('[data-search-scope]').dataset.searchScope;
  const mk=(tag,txt,cls)=>{const a=document.createElement(tag);if(txt)a.textContent=txt;if(cls)a.className=cls;return a;};
  const f=(v,d=0)=>'€ '+Number(v).toLocaleString('it-IT',{minimumFractionDigits:d,maximumFractionDigits:d,useGrouping:'always'});
  const render=()=>{
   const value=input.value.trim(), active=Boolean(value);
   $('clear').hidden=!input.value;$('hits').hidden=!active;
   const list=$('elenco-schede');if(list)list.hidden=active;
   if(!active)return;
   const results=cercaCatalogo(sanzioni,value,scope);
   $('count').textContent=results.length+' '+(results.length===1?'caso trovato':'casi trovati');
   const target=$('resultTable');target.replaceChildren();
   if(!results.length){target.append(mk('p','Nessun caso trovato. Prova con un sinonimo o scegli un’attività.'));return;}
   const table=mk('table');table.setAttribute('aria-label','Risultati per violazione');const head=table.createTHead().insertRow();
   for(const [name,cls] of [['Caso',''],['PMR / Edittale','money']]){const th=mk('th',name,cls);th.scope='col';head.append(th);}
   const body=table.createTBody();
   for(const {r,tipi} of results){
    const [id,sc,,,,,min,max]=r,p=min==null?null:calcolaPMR(min,max);
    const tr=body.insertRow(),th=mk('th');th.scope='row';
    const targetUrl='caso-'+id+'.html'+(scope?'?da='+scope:'');
    const a=mk('a',casi[id][1],'case-link');a.href=targetUrl;
    if(!scope&&tipi.length)a.append(mk('span',tipi.length<=2?tipi.map(t=>t[1]).join(' / '):(sc==='R'&&r[3].some(t=>['aff','cav','alt'].includes(t))?'L.R. 17/2001':tipi.length+' attività'),'small'));
    const stato=motiviDiffida[id][0], badges={potenziale:'Diffida: possibile',istruttoria:'Diffida: verifica sanabilità',esclusa:'Diffida: esclusa',fiscale:'Procedura da verificare',penale:'Penale · no PMR',settore:'Verifica di settore'};a.append(mk('span',badges[stato],'case-flag flag-'+stato));th.append(a);tr.append(th);
    const td=tr.insertCell();td.className='money';const m=mk('a','','amount-link');m.href=targetUrl;m.setAttribute('aria-label','Apri '+casi[id][1]);
    m.append(mk('span',(p?f(p.cents/100,2)+(sc==='C'||id==='R11'?'*':''):(sc==='P'?'Penale':'Da valutare')),'pmr-current'),mk('span',(p?'Ed. '+(min===max?f(min):f(min)+'–'+f(max).slice(2)):'No PMR automatico'),'small edittale'));td.append(m);
   }
   target.append(table);
  };
  input.addEventListener('input',render);$('clear').addEventListener('click',()=>{input.value='';render();input.focus();});render();
 }
 const updateOnline=()=>{if($('offlineNotice'))$('offlineNotice').hidden=navigator.onLine;};updateOnline();addEventListener('online',updateOnline);addEventListener('offline',updateOnline);
 if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
})();

'use strict';
// Works for a resized Android WebView and for mobile browsers with an overlaid IME.
(function(){
 function focusScrollDelta(rect, top, height, align=false) {
  if(!(height>0))return 0;
  const padding=12, lower=top+height-padding;
  if(align||rect.bottom>lower||rect.top<top+padding) return Math.round(rect.top-top-padding);
  return 0;
 }
 if(typeof module!=='undefined'&&module.exports){module.exports={focusScrollDelta};return;}
 const root=document.documentElement;
 const vv=window.visualViewport;
 let nativeOpen=false,nativeHeight=0,frame=0,lastHeight=window.innerHeight;
 let active=null,closing=false;
 const isSearch=el=>el instanceof HTMLInputElement&&el.type==='search'&&el.closest('.app-screen.active,.search-panel');
 const view=()=>{
  const top=vv?vv.offsetTop:0;
  let height=vv?vv.height:window.innerHeight;
  if(nativeOpen&&nativeHeight>0)height=Math.min(height,nativeHeight);
  return {top,height};
 };
 const sync=()=>{
  const editing=!!active&&document.activeElement===active;
  const small=window.matchMedia('(max-width: 760px), (max-height: 480px)').matches;
  const keyboard=editing&&(small||nativeOpen);
  root.classList.toggle('search-editing',keyboard);
  const {height}=view();
  const overlap=keyboard?Math.max(0,window.innerHeight-height):0;
  root.style.setProperty('--ime-overlap',Math.ceil(overlap)+'px');
  document.querySelectorAll('.keyboard-done').forEach(b=>b.hidden=!(keyboard&&b.closest('.search-panel')===active.closest('.search-panel')));
 };
 const ensure=(align=false)=>{
  if(!active||document.activeElement!==active)return;
  sync();
  if(!root.classList.contains('search-editing'))return;
  const {top,height}=view();
  const delta=focusScrollDelta(active.getBoundingClientRect(),top,height,align);
  if(delta)window.scrollBy(0,delta);
 };
 const queue=(align=false)=>{
  cancelAnimationFrame(frame);
  frame=requestAnimationFrame(()=>{frame=0;ensure(align);});
 };
 const finish=()=>{
  if(active){active.blur();active=null;}
  sync();
  try{if(window.ProntuarioKeyboard)window.ProntuarioKeyboard.dismissKeyboard();}catch(_){}
 };
 window.__finishSearch=finish;
 window.__setNativeKeyboard=(open,height)=>{
  const was=nativeOpen; nativeOpen=!!open; nativeHeight=Number(height)||0;
  if(nativeOpen&&!was)queue(true);
  else if(nativeOpen)queue(false);
  else if(was){finish();}
  sync();
 };
 document.querySelectorAll('.search-panel').forEach(panel=>{
  const button=document.createElement('button');button.type='button';button.className='keyboard-done';button.hidden=true;button.textContent='Fine';button.setAttribute('aria-label','Chiudi tastiera e mostra risultati');
  panel.append(button);
  button.addEventListener('pointerdown',e=>e.preventDefault());
  button.addEventListener('click',finish);
 });
 document.addEventListener('focusin',e=>{
  if(!isSearch(e.target))return;
  active=e.target;sync();queue(true);
  // IME animations on Android can resize asynchronously.
  [100,250,450].forEach(ms=>setTimeout(()=>{if(active===e.target)ensure(false);},ms));
 });
 document.addEventListener('focusout',e=>{
  if(active!==e.target)return;
  setTimeout(()=>{if(document.activeElement!==active){active=null;sync();}},0);
 });
 document.addEventListener('keydown',e=>{if(isSearch(e.target)&&(e.key==='Enter'||e.key==='Escape')){e.preventDefault();finish();}});
 const viewportChanged=()=>{
  const {height}=view();const changed=Math.abs(height-lastHeight)>8;lastHeight=height;
  if(changed&&active)queue(false);
  sync();
 };
 window.addEventListener('resize',viewportChanged);
 if(vv)vv.addEventListener('resize',viewportChanged);
 sync();
})();
