'use strict';
const fontiSanzioni = Object.freeze({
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
  SURAPLOC:{nome:'SURAP · nuova modulistica locazioni, D.D. 34/2026',url:'https://surap.regione.campania.it/index.php/comunicazioni/nuova-modulistica-loc-brevi-nov2026'},
  SURAP:{nome:'SURAP · SCIA e variazioni',url:'https://surap.regione.campania.it/modulistica/strutture-ricettive'}
});
const tutti=['aff','bb','cav','alt','loc'], lr17=['aff','cav','alt'], extra=['aff','bb','cav','alt'];
const d145='D.L. 145/2023, art. 13-ter', l17='L.R. Campania 17/2001', l5='L.R. Campania 5/2001',l16='L.R. Campania 16/2019, art. 13';
const sanzioni = [
['N01','N','CIN mancante',tutti,d145+' (possesso e assegnazione del CIN)',d145+', c. 9, primo periodo',800,8000,'Verifica attribuzione in banca dati, date e regime applicabile. Non dedurre l’assenza del CIN da un cartello mancante. Per l’ospitalità meramente gratuita consulta le FAQ ministeriali. Prima di contestare verifica se è in corso la procedura BDSR «struttura mancante»: la FAQ 2.3 esclude le sanzioni durante l’istruttoria di 30 giorni; il CIN «non verificato» già rilasciato è utilizzabile. Le FAQ 3.2 e 3.5 distinguono 30 giorni da attribuzione CUSR nei termini oppure 10 giorni dalla scadenza del termine regionale in caso di mancata attribuzione nei tempi.',['DL145','MITUR']],
['N02','N','CIN non esposto o non indicato nell’annuncio',tutti,d145+', c. 6',d145+', c. 9, secondo periodo',500,5000,'Distingui mancata esposizione esterna e mancata indicazione nell’annuncio. Per l’annuncio registra URL, data e soggetto che lo ha pubblicato. Verifica gli obblighi di titolare, locatore, intermediario o piattaforma e il contraddittorio indicato nelle FAQ. Importo riferito a ciascuna struttura o unità interessata; rimozione immediata quando c’è un annuncio irregolare.',['DL145','MITUR']],
['N03','N','Locazioni: rilevatori o estintori non conformi',['loc'],d145+', c. 7',d145+', c. 9',600,6000,'Solo locazioni brevi o turistiche, anche non imprenditoriali: verifica dispositivi, funzionamento e collocazione. Verifica le condizioni dell’eventuale esonero dai rilevatori secondo le FAQ; non estenderlo agli estintori. La legge riferisce l’importo a ciascuna violazione accertata. Non applicare questa voce a B&B, affittacamere o CAV in quanto strutture ricettive.',['DL145','MITUR']],
['N04','N','Locazione imprenditoriale senza SCIA',['loc'],d145+', c. 8',d145+', c. 9, ultimo periodo',2000,10000,'Accerta l’esercizio in forma imprenditoriale e verifica il fascicolo SUAP. La mancata esibizione sul posto non prova l’omessa presentazione. Questa voce non è la SCIA delle strutture extralberghiere. Dal periodo d’imposta 2026 (L. 178/2020, art. 1 c. 595, come modificato dalla L. 199/2025, art. 1 c. 17) la soglia per la presunzione imprenditoriale delle locazioni brevi è più di due appartamenti destinati dallo stesso soggetto, non tre annunci. Controlla le pratiche di avvio e variazione, anche per le unità in precedenza non imprenditoriali che proseguono l’attività. Una o due unità non escludono l’esercizio imprenditoriale.',['DL145','MITUR','SURAPLOC']],
['R01','R','Esercizio senza regolare SCIA',lr17,'L.R. 16/2014, art. 1 c. 50',l17+', art. 15 c. 1 (L.R. 16/2014, art. 1 c. 69 lett. a)',2000,10000,'Solo strutture disciplinate dalla L.R. 17/2001; non usare per il B&B. Accerta esercizio effettivo e stato degli atti al SUAP. La mancata esibizione non equivale a SCIA mai presentata. Resta fermo l’art. 19, c. 6, L. 241/1990.',['LR17','LR2014','SURAP']],
['R02','R','Superamento della capacità ricettiva consentita',lr17,l17+', disciplina della tipologia e capacità risultante dagli atti',l17+', art. 15 c. 5',500,2000,'Confronta pratica e ultima variazione SUAP, planimetria e uso ricettivo effettivamente accertato. Il solo rinvenimento di letti aggiuntivi non basta a qualificare il fatto. La norma riferisce l’importo a ogni violazione accertata e fa salvo lo stato di necessità per i rifugi di montagna.',['LR17','SURAP']],
['R03','R','Omissione della tabella prezzi',lr17,l17+', art. 12 c. 6; L.R. 16/2014, art. 1 c. 59',l17+', art. 15 c. 2',300,900,'Verifica esposizione visibile nella zona di ricevimento o recapito e in ciascuna camera o unità abitativa. Importo riferito a ogni violazione accertata.',['LR17','LR2014']],
['R04','R','Prezzi superiori a quelli comunicati',lr17,l17+', art. 12',l17+', art. 15 c. 3',500,2000,'Confronta tariffa realmente applicata e ultima comunicazione riferita al periodo e al servizio. Importo riferito a ogni violazione accertata.',['LR17']],
['R05','R','Omessa comunicazione dei prezzi nei termini',lr17,l17+', art. 12 c. 1',l17+', art. 15 c. 4',300,900,'Riscontra il termine pertinente e le ricevute della comunicazione regionale; non confondere comunicazione ed esposizione.',['LR17']],
['R06','R','Pubblicità di servizi o tipologia difformi',lr17,l17+', art. 15 c. 7',l17+', art. 15 c. 7',500,3000,'Acquisisci ciò che è stato pubblicizzato, attribuiscilo al titolare e confrontalo con il dichiarato. Clausola: salvo che il fatto costituisca reato.',['LR17']],
['R07','R','B&B senza regolare SCIA',['bb'],'L.R. 16/2014, art. 1 c. 50; '+l5+', art. 1',l5+', art. 10 c. 1',1550,4130,'Verifica che l’attività sia un B&B, che sia effettivamente esercitata e che manchi una regolare SCIA nel fascicolo. Resta fermo l’art. 19, c. 6, L. 241/1990.',['LR5','LR2014','SURAP']],
['R08','R','B&B: tabella tariffe non esposta',['bb'],l5+', art. 6 c. 1',l5+', art. 10 c. 2',155,365,'Verifica se la tabella delle tariffe è esposta in modo visibile nei locali destinati all’esercizio.',['LR5']],
['R09','R','B&B: prezzi superiori a quelli esposti',['bb'],l5+', art. 10 c. 3',l5+', art. 10 c. 3',258,1033,'Documenta prezzo esposto e importo richiesto o applicato per lo stesso servizio, periodo e condizioni.',['LR5']],
['R10','R','B&B: superamento della capacità ricettiva',['bb'],l5+', artt. 1 e 10 c. 4',l5+', art. 10 c. 4',258,1033,'Verifica capacità consentita in base a legge e atti; documenta l’uso ricettivo dei vani. Non applicare gli importi della L.R. 17/2001.',['LR5','SURAP']],
['R11','R','CUSR non utilizzato, errato o ingannevole',tutti,l16+', cc. 1–2',l16+', c. 4',500,1000,'Circoscrivi promozione, commercializzazione o comunicazione e confronta il codice con quello attribuito. La legge prevede l’importo per ciascuna attività interessata e individua il Comune. Se lo stesso fatto è già sanzionato dalla normativa regionale, verifica l’art. 13-ter, c. 10, D.L. 145/2023 prima di contestare anche la sanzione nazionale.',['LR16','DL145']],
['R13','R','Omessa comunicazione dei flussi turistici',lr17,l17+', art. 14 c. 1',l17+', art. 15 c. 6',100,100,'Riguarda le tipologie disciplinate dalla L.R. 17/2001. Verifica obbligo, periodo, canale regionale vigente, ricevute e possibili deroghe. Non è Alloggiati Web. Non applicare questo importo al B&B o alla locazione.', ['LR17','SIN']],
['R12','R','Locazione breve: omessa comunicazione al Comune',['loc'],l16+', c. 5-quater',l16+', c. 5-quinquies',500,2000,'Identifica la specifica comunicazione dovuta al Comune, la scadenza e l’eventuale pratica presente. Questa scheda riguarda l’omessa comunicazione comunale, non automaticamente gli adempimenti di pubblica sicurezza o l’omessa SCIA imprenditoriale.',['LR16','SURAPLOC']]
];
const esitiDiffida=Object.freeze({
  potenziale:'Diffida da valutare',
  istruttoria:'Istruttoria necessaria',
  esclusa:'Fuori dalla diffida art. 6'
});
const motiviDiffida=Object.freeze({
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
 N02:['Codici e annunci','CIN già ottenuto, ma non esposto o non indicato nell’annuncio','cin non esposto manca targhetta targa cartello insegna annuncio online booking airbnb pubblicita codice fuori ingresso'],
 N03:['Sicurezza','Estintore o rilevatori mancanti o non conformi','estintori mancante assente antincendio rilevatore rivelatore gas monossido carbonio sensore co allarme'],
 N04:['Avvio e titolo','Locazione imprenditoriale esercitata senza SCIA','senza scia scia assente scia mancante manca scia autorizzazione licenza permesso impresa abusiva terzo appartamento tre appartamenti terzo alloggio tre alloggi terza unità due appartamenti 3 appartamenti 3 alloggi'],
 R01:['Avvio e titolo','Struttura in esercizio senza SCIA regolare','senza scia scia assente scia mancante manca scia autorizzazione licenza permesso abusivo abusiva'],
 R02:['Camere e posti letto','Capacità ricettiva superata: camere o posti letto in più','sovrannumero sovraffollamento sovracapacita extra letti letto aggiunto eccedenza posti letto in piu cameretta vano difformita planimetria capienza'],
 R03:['Prezzi e tariffe','Tabella o cartellini prezzi non esposti','listino prezzi tariffa tariffe cartellino cartelli manca mancante omessa esposizione esposti esposta'],
 R04:['Prezzi e tariffe','Prezzo applicato superiore a quello comunicato','sovrapprezzo prezzo piu alto pagato chiesto tariffa maggiore dichiarata listino'],
 R05:['Prezzi e tariffe','Prezzi non comunicati nei termini','comunicazione prezzi tardiva mancata invio dichiarazione tariffe sinfonia'],
 R06:['Codici e annunci','Annuncio con tipologia, servizi o attrezzature diversi dal dichiarato','pubblicita ingannevole difforme annuncio online booking airbnb servizi falsi'],
 R07:['Avvio e titolo','B&B in esercizio senza SCIA regolare','senza scia scia assente scia mancante manca scia autorizzazione licenza permesso abusivo abusiva'],
 R08:['Prezzi e tariffe','Tabella delle tariffe non esposta','listino prezzi tariffa tariffe cartellino tabella prezzi manca mancante omessa esposizione esposti esposta'],
 R09:['Prezzi e tariffe','Prezzo applicato superiore a quello esposto','sovrapprezzo prezzo piu alto pagato chiesto tariffa maggiore esposta tabella listino'],
 R10:['Camere e posti letto','Capacità ricettiva superata: camere o posti letto in più','sovrannumero sovraffollamento sovracapacita extra letti letto aggiunto eccedenza posti letto in piu cameretta vano difformita planimetria capienza'],
 R11:['Codici e annunci','CUSR non utilizzato, errato o ingannevole','codice regionale cir cusr annuncio online booking airbnb pubblicita manca omesso assente'],
 R12:['Avvio e titolo','Locazione breve: comunicazione dovuta al Comune omessa','mancata comunicazione non imprenditoriale privato senza comunicazione non comunicata suap'],
 R13:['Flussi turistici','Movimento degli ospiti non comunicato ai fini statistici','statistica statistiche istat sinfonia flussi presenze ospiti arrivi partenze rilevatore turistico']
};
const gruppi=['Avvio e titolo','Camere e posti letto','Codici e annunci','Prezzi e tariffe','Sicurezza','Flussi turistici'];
const perTipo=(record,tipo)=>record[3].includes(({ost:'alt',fer:'alt',rel:'alt',rur:'alt',rif:'alt'})[tipo]||tipo);
const normalizza=t=>String(t).toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]+/g,' ').trim();
const ignora=new Set('a al ai alla alle allo con da dal dalla dei del della delle di e gli i il in la le lo o per sul sulla un una uno più'.split(' ').map(normalizza));
// “più” is significant for extra beds and overcharging.
ignora.delete('piu');
const token=t=>normalizza(t).split(' ').filter(x=>x&&!ignora.has(x));
function cercaCatalogo(dati, query, tipo=''){
 const terms=[...new Set(token(query))];
 if(!terms.length)return [];
 const validi=attivita.filter(a=>!tipo||a[0]===tipo);
 const match=(t,words)=>words.some(w=>w===t||(t.length>=3&&!/\d/.test(t)&&w.startsWith(t)));
 return dati.flatMap(r=>{
   const [id,,titolo]=r;
   const [gruppo,nome,alias]=casi[id], base=token([id,nome,titolo,alias,r[4],r[5],gruppo,'diffida',statiCatalogo[id][0]==='esclusa'?'esclusa':statiCatalogo[id][0]].join(' '));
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
  const id=location.pathname.match(/caso-([A-Z]\d+)\.html$/);
  const a=attivita.find(z=>z[0]===da), s=id&&sanzioni.find(z=>z[0]===id[1]);
  if(s&&perTipo(s,da)){$('caseBack').href='attivita-'+da+'.html';$('caseBack').textContent='Torna a '+a[1];}
 }
 if($('diffBack')&&sanzioni.some(a=>a[0]===da)){$('diffBack').href='caso-'+da+'.html';$('diffBack').textContent='Torna alla scheda';}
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
    const [id,,,,,,min,max]=r,p=calcolaPMR(min,max);
    const tr=body.insertRow(),th=mk('th');th.scope='row';
    const targetUrl='caso-'+id+'.html'+(scope?'?da='+scope:'');
    const a=mk('a',casi[id][1],'case-link');a.href=targetUrl;
    a.append(mk('span',id+(!scope&&tipi.length?' · '+(tipi.length<=2?tipi.map(t=>t[1]).join(' / '):tipi.length+' attività'):''),'small'));
    th.append(a);tr.append(th);
    const td=tr.insertCell();td.className='money';const m=mk('a','','amount-link');m.href=targetUrl;m.setAttribute('aria-label','Apri '+casi[id][1]);
    m.append(mk('span',f(p.cents/100,2),'pmr-current'),mk('span','Ed. '+(min===max?f(min):f(min)+'–'+f(max).slice(2)),'small edittale'));td.append(m);
   }
   target.append(table);
  };
  input.addEventListener('input',render);$('clear').addEventListener('click',()=>{input.value='';render();input.focus();});render();
 }
 if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
