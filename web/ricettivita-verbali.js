/* Diciture operative: bozze locali modificabili, non attestazioni automatiche. */
(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;
 if(typeof document!=='undefined')api.mount(document);
})(typeof globalThis!=='undefined'?globalThis:this,function(){
 'use strict';
 const cases={
  "N01": {
    "forms": [
      [
        "CIN non attribuito",
        "[GESTORE E QUALIFICA] esercitava l’attività di [TIPOLOGIA]. Dalla verifica BDSR del [DATA E ORA] non risultava attribuito il CIN; risultavano [SCADENZA APPLICABILE, ESITO E STATO DELL’ISTRUTTORIA]"
      ]
    ],
    "duties": [
      "Riscontrare BDSR, decorrenza dell’obbligo e procedimenti pendenti prima della contestazione."
    ]
  },
  "N02": {
    "forms": [
      [
        "Esposizione esterna",
        "il CIN [CIN ATTRIBUITO] non risultava esposto in modo visibile all’esterno dello stabile. Il controllo riguardava [PUNTI VERIFICATI E MODALITÀ]"
      ],
      [
        "Annuncio",
        "nell’annuncio pubblicato su [PIATTAFORMA E URL], rilevato il [DATA E ORA], non era indicato il CIN attribuito [CIN]. L’autore o gestore dell’annuncio risultava [SOGGETTO E RISCONTRO]"
      ],
      [
        "Entrambe",
        "il CIN [CIN ATTRIBUITO] non risultava esposto all’esterno dello stabile nei punti verificati [PUNTI] né indicato nell’annuncio [URL, DATA, AUTORE]"
      ]
    ],
    "duties": [
      "Acquisire riscontro dell’esposizione o dell’annuncio. Per annunci di terzi verificare l’attribuzione e il contraddittorio."
    ]
  },
  "N03": {
    "forms": [
      [
        "Estintori",
        "nell’unità destinata alla locazione [GESTORE E QUALIFICA] non risultavano conformi gli estintori per [CARENZA, POSIZIONE E RISCONTRO]"
      ],
      [
        "Rilevatori",
        "nell’unità destinata alla locazione [GESTORE E QUALIFICA] non risultavano conformi i rilevatori di gas o monossido per [CARENZA E RISCONTRO], verificati [PRESUPPOSTI ED EVENTUALE ESONERO]"
      ],
      [
        "Entrambi",
        "nell’unità destinata alla locazione si rilevavano le seguenti carenze: [ESTINTORI] e [RILEVATORI]. Per questi ultimi si verificavano [PRESUPPOSTI ED EVENTUALE ESONERO]"
      ]
    ],
    "duties": [
      "Descrivere singolarmente dispositivi e riscontri; interessare l’ufficio competente per i profili di sicurezza."
    ]
  },
  "N04": {
    "forms": [
      [
        "Locazione imprenditoriale",
        "[SOGGETTO E QUALIFICA] esercitava la locazione turistica in forma imprenditoriale. Tale qualificazione risultava da [ELEMENTI ACCERTATI]; dalla verifica SUAP del [DATA] non risultava presentata la SCIA dovuta"
      ]
    ],
    "duties": [
      "Verificare forma imprenditoriale, pratica SUAP e decorrenza. La mancata esibizione non prova l’omissione."
    ]
  },
  "R01": {
    "forms": [
      [
        "SCIA non presentata",
        "[SOGGETTO E QUALIFICA] esercitava l’attività di [TIPOLOGIA]. Dalla verifica degli atti SUAP del [DATA, ESTREMI E RISCONTRO] non risultava presentata una regolare SCIA per tale attività"
      ]
    ],
    "duties": [
      "Acquisire l’esito SUAP e distinguere assenza della pratica da semplice mancata esibizione."
    ]
  },
  "R02": {
    "forms": [
      [
        "Camere",
        "l’attività di [TIPOLOGIA] utilizzava [NUMERO] camere per gli ospiti, a fronte di [NUMERO] consentite da [ATTO E DATA]. Le camere ulteriori erano [IDENTIFICAZIONE E RISCONTRO]"
      ],
      [
        "Posti letto",
        "nell’attività di [TIPOLOGIA] risultavano destinati agli ospiti [NUMERO] posti letto, a fronte di [NUMERO] consentiti da [ATTO E DATA]. L’eccedenza era riscontrata in [VANI E MODALITÀ]"
      ],
      [
        "Camere e posti letto",
        "l’attività di [TIPOLOGIA] utilizzava [NUMERO] camere e [NUMERO] posti letto per gli ospiti, a fronte di [CAMERE E POSTI CONSENTITI] risultanti da [ATTO E DATA]. Le difformità rilevate erano [VANI E RISCONTRI]"
      ]
    ],
    "duties": [
      "Confrontare ultima pratica SUAP, planimetria e uso effettivo dei vani. Non moltiplicare automaticamente la sanzione per letto."
    ]
  },
  "R03": {
    "forms": [
      [
        "Tabella",
        "nella zona di ricevimento o recapito [LUOGO VERIFICATO] non era esposta in modo visibile la tabella dei prezzi praticati"
      ],
      [
        "Camera o unità",
        "nella camera o unità [IDENTIFICAZIONE] non era esposta la tabella dei prezzi praticati. Il riscontro riguardava [PUNTO VERIFICATO]"
      ],
      [
        "Più punti",
        "la tabella dei prezzi non risultava esposta nei seguenti punti verificati: [RICEVIMENTO, CAMERE O UNITÀ E RISCONTRI]"
      ]
    ],
    "duties": [
      "Indicare esattamente ogni punto verificato; valutare la diffida solo se ricorrono i presupposti."
    ]
  },
  "R04": {
    "forms": [
      [
        "Prezzo superiore al comunicato",
        "per il servizio [SERVIZIO] nel periodo [PERIODO] veniva applicato il prezzo di € [IMPORTO], superiore a € [IMPORTO COMUNICATO] risultante da [COMUNICAZIONE E DATA]. Il prezzo applicato risultava da [DOCUMENTO O RISCONTRO]"
      ]
    ],
    "duties": [
      "Acquisire ultima comunicazione valida e riscontro del prezzo applicato per lo stesso servizio e periodo."
    ]
  },
  "R05": {
    "forms": [
      [
        "Comunicazione prezzi",
        "dalla verifica di [SISTEMA E DATA] non risultava presentata entro il [TERMINE APPLICABILE] la comunicazione dei prezzi per [ANNO E STRUTTURA]. Il riscontro era [ESITO E RICEVUTE]"
      ]
    ],
    "duties": [
      "Verificare scadenze, eventuali proroghe e ricevute Sinfonia prima di contestare."
    ]
  },
  "R06": {
    "forms": [
      [
        "Pubblicità difforme",
        "nell’annuncio [URL O SUPPORTO, DATA] l’attività era presentata come [TIPOLOGIA O SERVIZIO PUBBLICIZZATO], mentre dagli atti o dai riscontri [FONTE] risultava [TIPOLOGIA O SERVIZIO EFFETTIVO]"
      ]
    ],
    "duties": [
      "Conservare il contenuto, l’autore e il confronto con gli atti; verificare l’eventuale rilevanza penale."
    ]
  },
  "R07": {
    "forms": [
      [
        "B&B senza SCIA",
        "[SOGGETTO E QUALIFICA] esercitava l’attività di Bed & Breakfast. Dalla verifica degli atti SUAP del [DATA, ESTREMI E RISCONTRO] non risultava presentata una regolare SCIA per tale attività"
      ]
    ],
    "duties": [
      "Acquisire il riscontro SUAP. Una SCIA successiva non sana automaticamente l’esercizio precedente."
    ]
  },
  "R08": {
    "forms": [
      [
        "Tabella B&B",
        "nei locali del Bed & Breakfast non risultava esposta in modo visibile la tabella delle tariffe praticate. Il riscontro era [LUOGO E MODALITÀ DEL CONTROLLO]"
      ]
    ],
    "duties": [
      "Verificare esposizione effettiva e condizioni per l’eventuale diffida."
    ]
  },
  "R09": {
    "forms": [
      [
        "Prezzo B&B superiore all’esposto",
        "per [SERVIZIO E PERIODO] veniva applicato il prezzo di € [IMPORTO], superiore a € [IMPORTO ESPOSTO] indicato nella tabella [RIFERIMENTO]. Il prezzo applicato risultava da [RISCONTRO]"
      ]
    ],
    "duties": [
      "Acquisire tabella e prova del prezzo applicato. Verificare se gli effetti sono rimovibili."
    ]
  },
  "R10": {
    "forms": [
      [
        "Camere B&B",
        "il Bed & Breakfast utilizzava [NUMERO] camere per gli ospiti, a fronte di [NUMERO] consentite da [NORMA E ATTO]. Le camere ulteriori erano [IDENTIFICAZIONE E RISCONTRO]"
      ],
      [
        "Posti letto B&B",
        "nel Bed & Breakfast risultavano destinati agli ospiti [NUMERO] posti letto, a fronte di [NUMERO] consentiti da [NORMA E ATTO]. I posti eccedenti erano in [VANI E RISCONTRO]"
      ],
      [
        "Camere e posti letto B&B",
        "il Bed & Breakfast utilizzava [NUMERO] camere e [NUMERO] posti letto per gli ospiti, a fronte di [CAMERE E POSTI CONSENTITI] risultanti da [NORMA E ATTO]. Le difformità erano [VANI E RISCONTRI]"
      ]
    ],
    "duties": [
      "Confrontare ultima SCIA, variazioni, planimetria e uso effettivo. Separare eventuali profili di salute o sicurezza."
    ]
  },
  "R11": {
    "forms": [
      [
        "CUSR omesso",
        "nella promozione o comunicazione [SUPPORTO, URL E DATA] non era indicato il CUSR attribuito [CODICE], come risultava da [ATTO O RISCONTRO]"
      ],
      [
        "CUSR errato",
        "nella promozione o comunicazione [SUPPORTO, URL E DATA] era indicato il codice [CODICE INDICATO], diverso dal CUSR attribuito [CODICE RISCONTRATO]"
      ]
    ],
    "duties": [
      "Confrontare codice attribuito e contenuto pubblicato. Non cumulare automaticamente CIN e CUSR per il medesimo fatto."
    ]
  },
  "R12": {
    "forms": [
      [
        "Comunicazione al Comune",
        "dall’esame degli atti comunali del [DATA E RISCONTRO] non risultava presentata entro [TERMINE] la comunicazione dovuta per [ADEMPIMENTO SPECIFICO] relativa alla locazione [IDENTIFICAZIONE]"
      ]
    ],
    "duties": [
      "Verificare tipo di comunicazione dovuta, termine e ricevute comunali."
    ]
  },
  "R13": {
    "forms": [
      [
        "Flussi turistici",
        "dalla verifica di [SISTEMA O UFFICIO, DATA E RISCONTRO] non risultava trasmessa entro [TERMINE] la comunicazione statistica relativa a [PERIODO], dovuta per la struttura [TIPOLOGIA]"
      ]
    ],
    "duties": [
      "Verificare ricevute e periodo in Sinfonia. Non estendere questa voce a B&B o locazioni."
    ]
  },
  "C01": {
    "forms": [
      [
        "Informazioni imposta di soggiorno",
        "negli spazi [LUOGHI VERIFICATI] non risultavano rese disponibili agli ospiti le informazioni dovute sull’imposta di soggiorno, in particolare [INFORMAZIONI MANCANTI E RISCONTRO]"
      ]
    ],
    "duties": [
      "Verificare le modalità effettive di informazione, non solo il modello di cartello. Competenza tributaria distinta."
    ]
  },
  "C02": {
    "forms": [
      [
        "Iscrizione al sistema imposta",
        "dalla verifica con [UFFICIO E DATA] non risultava l’iscrizione al sistema dell’imposta di soggiorno per [STRUTTURA], pur ricorrendo [PRESUPPOSTI VERIFICATI]"
      ]
    ],
    "duties": [
      "Riscontrare l’iscrizione con l’ufficio competente; la mancata esibizione delle credenziali non prova l’omissione."
    ]
  },
  "C03": {
    "forms": [
      [
        "Prevenzione Legionella",
        "per la struttura [TIPOLOGIA] non risultava adempiuto [OBBLIGO SPECIFICO] previsto dall’ordinanza comunale n. 224/2007. Il riscontro consisteva in [DOCUMENTI ESAMINATI, ELEMENTI OSSERVATI E DICHIARAZIONI]"
      ]
    ],
    "duties": [
      "Indicare l’obbligo specifico e i documenti verificati. Per valutazioni tecniche interessare l’autorità competente."
    ]
  },
  "V03": {
    "forms": [
      [
        "Imposta di soggiorno",
        "dalla verifica degli atti di [UFFICIO E DATA] risultava [OMISSIONE O IRREGOLARITÀ SPECIFICA] riguardo a [DICHIARAZIONE O RIVERSAMENTO] per [PERIODO E IMPORTO]. Il riscontro era [DOCUMENTI]"
      ]
    ],
    "duties": [
      "Trasmettere gli elementi all’ufficio tributario competente. Verificare disciplina e decorrenza applicabili."
    ]
  },
  "P01": {
    "forms": [
      [
        "Comunicazione omessa",
        "per gli ospiti identificati in [ATTI RISERVATI], giunti alle ore [ORA E DATA] e con soggiorno di [DURATA], non risultava effettuata la comunicazione alla Questura entro il termine applicabile. Il riscontro era [VERIFICA RICEVUTE E POSSIBILI GUASTI]"
      ],
      [
        "Comunicazione tardiva",
        "per gli ospiti identificati in [ATTI RISERVATI], giunti alle ore [ORA E DATA] e con soggiorno di [DURATA], la comunicazione alla Questura risultava eseguita alle [ORA E DATA INVIO], come da [RICEVUTA E RISCONTRO]"
      ]
    ],
    "duties": [
      "Verificare termini, ricevute ed eventuali guasti documentati. Se emergono elementi di reato, seguire il procedimento penale previsto."
    ]
  },
  "P02": {
    "forms": [
      [
        "Identificazione ospiti",
        "le modalità di identificazione degli ospiti erano le seguenti: [MODALITÀ CONCRETAMENTE OSSERVATE]. Dai riscontri [FONTI E DICHIARAZIONI] risultava [FATTO SPECIFICO RELATIVO ALL’IDENTIFICAZIONE]"
      ]
    ],
    "duties": [
      "La sola presenza di una keybox non dimostra l’omessa identificazione. Verificare le modalità effettive e seguire l’iter competente."
    ]
  },
  "V01": {
    "forms": [
      [
        "Flussi B&B o locazione",
        "dalla verifica di [SISTEMA O UFFICIO, DATA E RISCONTRO] non risultava trasmessa la comunicazione statistica relativa a [PERIODO] per [TIPOLOGIA]"
      ]
    ],
    "duties": [
      "Verificare ricevute e obbligo applicabile. Individuare la specifica base sanzionatoria prima di contestare."
    ]
  },
  "V02": {
    "forms": [
      [
        "Requisito B&B",
        "per l’attività di Bed & Breakfast non risultava rispettato il requisito di [REQUISITO SPECIFICO], come accertato mediante [DOCUMENTI, DICHIARAZIONI E RISCONTRI]"
      ]
    ],
    "duties": [
      "Distinguere residenza e stabile domicilio. Trasmettere gli elementi all’ufficio competente per le misure di settore."
    ]
  },
  "V04": {
    "forms": [
      [
        "Prezzi B&B",
        "dalla verifica di [SISTEMA O UFFICIO, DATA E RISCONTRO] non risultava presentata entro [TERMINE APPLICABILE] la comunicazione dei prezzi del Bed & Breakfast per [ANNO]"
      ]
    ],
    "duties": [
      "Verificare scadenze e ricevute. Non applicare automaticamente al B&B la sanzione della L.R. 17/2001."
    ]
  },
  "V05": {
    "forms": [
      [
        "Impianti locazione imprenditoriale",
        "nell’unità destinata alla locazione imprenditoriale non risultava rispettato [REQUISITO IMPIANTISTICO SPECIFICO], come da [RISCONTRO E FONTE]"
      ]
    ],
    "duties": [
      "Individuare il requisito e la specifica disciplina applicabile. Non applicare automaticamente la voce per i soli dispositivi."
    ]
  }
};
 const diffStates={
  "C01": "fiscale",
  "C03": "esclusa",
  "C02": "fiscale",
  "P02": "penale",
  "P01": "penale",
  "V01": "settore",
  "V03": "fiscale",
  "V04": "settore",
  "V05": "esclusa",
  "V02": "settore",
  "N01": "esclusa",
  "N02": "potenziale",
  "N03": "esclusa",
  "N04": "esclusa",
  "R01": "esclusa",
  "R02": "istruttoria",
  "R03": "potenziale",
  "R04": "istruttoria",
  "R05": "istruttoria",
  "R06": "istruttoria",
  "R07": "istruttoria",
  "R08": "potenziale",
  "R09": "istruttoria",
  "R10": "istruttoria",
  "R11": "potenziale",
  "R12": "istruttoria",
  "R13": "istruttoria"
};
 const recidiva=new Set(['R01','R02','R03','R04','R05','R06','R13']);
 const sectorBnb=new Set(['R07','R10','V02']);
 const intro='In data [DATA], alle ore [ORA], presso [DENOMINAZIONE], sita in [INDIRIZZO], si accertava che ';
 function buildDraft(id,variant=0){
  const item=cases[id];if(!item||!item.forms[variant])throw new Error('Dicitura non disponibile');
  return intro+item.forms[variant][1]+'.';
 }
 function measures(id){
  const out=[];
  if(recidiva.has(id))out.push(['Recidiva · L.R. 17/2001, art. 15 c. 8',
   'Se ricorrono i presupposti, sanzione raddoppiata; dopo la terza recidiva nello stesso anno solare, sospensione da 3 a 6 mesi. Verificare precedenti, presupposti e autorità competente. Non è automatica al primo controllo.']);
  if(sectorBnb.has(id))out.push(['Misure di settore · L.R. 5/2001, art. 4',
   'Il Comune valuta interdizione per perdita dei requisiti o motivi di pubblica sicurezza; nei casi previsti può sospendere previa diffida. Distinguere il provvedimento dalla sanzione pecuniaria.']);
  if(id==='R01')out.push(['Procedimento SUAP',
   'Verificare con il SUAP eventuali provvedimenti di competenza ai sensi dell’art. 19 L. 241/1990; non disporli automaticamente nella scheda.']);
  if(id==='C03')out.push(['Ordinanza comunale',
   'Verificare con l’autorità competente eventuali provvedimenti previsti dall’ordinanza. Non confonderli con la sanzione pecuniaria.']);
  return out;
 }
 function diffidaDraft(){
  return 'Accertata in data [DATA] la violazione [FATTO E NORMA], verificati i presupposti dell’art. 6 D.Lgs. 103/2024 [PRIMO ACCERTAMENTO NEL QUINQUENNIO, MASSIMO NON SUPERIORE A €5.000, SANABILITÀ E ASSENZA DI ESCLUSIONI], si diffida [DESTINATARIO] a regolarizzare [VIOLAZIONE ED EFFETTI] mediante [ADEMPIMENTO] entro [TERMINE NON SUPERIORE A 20 GIORNI] dalla notificazione della presente. La regolarizzazione dovrà essere documentata con [MODALITÀ E UFFICIO]. [AVVERTENZE E DATI DI NOTIFICA].';
 }
 function el(doc,tag,cls,text){const n=doc.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n}
 // Testo standard di consultazione: nessun editor, copia o attestazione automatica.
 function editor(doc,title,initial){
  const box=el(doc,'section','rv-editor'),h=el(doc,'h3','','Testo standard '+(title==='Testo della diffida'?'della diffida':'del verbale'));
  const area=el(doc,'p','rv-text',initial);
  box.append(h,area);
  return {box,area};
 }
 function mount(doc){
  const standalone=(location.pathname.match(/caso-([A-Z]\d\d)\.html$/)||[])[1];
  for(const core of doc.querySelectorAll('.core-case')){
   const parent=core.closest('[id^="caso-"]'), id=(parent?.id.match(/^caso-([A-Z]\d\d)/)||[])[1]||standalone;
   if(!cases[id]||core.dataset.rvReady)continue;core.dataset.rvReady='1';
   const item=cases[id],edit=editor(doc,'Corpo del verbale',buildDraft(id));
   edit.box.dataset.verbaleId=id;
   if(item.forms.length>1){
    const select=el(doc,'select','rv-select');select.setAttribute('aria-label','Tipo di dicitura');
    item.forms.forEach((f,i)=>{const opt=el(doc,'option','',f[0]);opt.value=String(i);select.append(opt)});
    select.onchange=()=>{edit.area.textContent=buildDraft(id,Number(select.value))};
    edit.area.before(select);
   }
   const anchor=core.querySelector('.rv-amounts')||core.querySelector('.pmr-panel')||core.querySelector('.case-law');
   anchor.after(edit.box);
   const accessory=el(doc,'section','rv-extra rv-accessory');accessory.append(el(doc,'h3','','Sanzioni accessorie'));
   const measure=measures(id),rec=measure.find(x=>x[0].startsWith('Recidiva'));
   if(rec){
    const table=el(doc,'table','rv-accessory-table'),body=el(doc,'tbody'),row=el(doc,'tr');
    const label=el(doc,'th','',rec[0]);label.scope='row';row.append(label,el(doc,'td','',rec[1]));
    body.append(row);table.append(body);accessory.append(table);
   }else accessory.append(el(doc,'p','rv-hint','Nessuna sanzione accessoria specifica indicata per questa voce.'));
   core.append(accessory);
   const sector=measure.filter(x=>x!==rec);
   if(sector.length){const b=el(doc,'section','rv-extra');b.append(el(doc,'h3','','Misure di settore'));
    for(const [label,value] of sector)b.append(el(doc,'strong','',label),el(doc,'p','',value));core.append(b)}
   const duties=el(doc,'section','rv-extra');duties.append(el(doc,'h3','','Adempimenti e segnalazioni'));
   const list=el(doc,'ul','');for(const duty of item.duties)list.append(el(doc,'li','',duty));
   duties.append(list);
   if(['potenziale','istruttoria'].includes(diffStates[id])){
    const details=el(doc,'details','rv-diff');details.append(el(doc,'summary','','Bozza diffida, solo se applicabile'));
    details.append(el(doc,'p','rv-hint','Non è automatica: verifica presupposti, esclusioni, sanabilità e termine. È distinta dalle misure di settore.'));
    details.append(editor(doc,'Testo della diffida',diffidaDraft()).box);duties.append(details);
   }
   core.append(duties);
   // Stesso ordine di lettura del Taxi/NCC. Sposta solo i blocchi, senza riscrivere i dati.
   const norm=core.querySelector('.rv-normative'),amount=core.querySelector('.rv-amounts');
   for(const cell of amount?.querySelectorAll('.rv-money td[data-label]:not(.rv-primary-amount)')||[]){
    if(cell.textContent.trim().length>38)cell.classList.add('rv-long-value');
   }
   const sectorBlocks=[...core.querySelectorAll(':scope > .rv-extra')].filter(n=>n!==accessory&&n!==duties);
   const other=[...core.children].filter(n=>![amount,accessory,norm,edit.box,duties,...sectorBlocks].includes(n));
   // Il formato è comune al Taxi/NCC; contenuti, fonti e importi restano quelli della scheda.
   core.classList.add('rv-taxi-layout');
   const hero=core.parentElement?.querySelector(':scope > .case-hero');
   hero?.classList.add('rv-case-hero');
   for(const block of [norm,amount,accessory,edit.box,...sectorBlocks,duties,...other.filter(n=>n.classList.contains('field-check'))]){
    block?.classList.add('rv-block');
   }
   core.append(...[norm,amount,accessory,edit.box,...other,...sectorBlocks,duties].filter(Boolean));
  }
 }
 return {cases,diffStates,buildDraft,measures,diffidaDraft,mount};
});
// Carica l'interfaccia condivisa anche nelle schede autonome.
if(typeof document!=='undefined'&&document.currentScript?.src){
 const ui=document.createElement('script');ui.src=new URL('prontuari-ui.js',document.currentScript.src).href;document.head.append(ui);
}
