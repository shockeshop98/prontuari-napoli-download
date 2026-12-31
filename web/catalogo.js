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
