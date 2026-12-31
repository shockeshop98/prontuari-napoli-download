'use strict';
const $=id=>document.getElementById(id);
const mk=(tag,txt='',cls='')=>{const el=document.createElement(tag);if(txt)el.textContent=txt;if(cls)el.className=cls;return el;};
const link=(txt,href,cls='')=>{const a=mk('a',txt,cls);a.href=href;return a;};
const ext=(txt,href)=>{const a=link(txt,href);a.target='_blank';a.rel='noopener noreferrer';return a;};
const nfmt=new Intl.NumberFormat('it-IT',{maximumFractionDigits:0,useGrouping:'always'});
const money=(min,max)=>min===max?'€ '+nfmt.format(min):'€ '+nfmt.format(min)+'–'+nfmt.format(max);
const centfmt=new Intl.NumberFormat('it-IT',{minimumFractionDigits:2,maximumFractionDigits:2,useGrouping:'always'});
const inEuro=c=>'€ '+centfmt.format(c/100);
function pmrPanel(min,max){
 const p=calcolaPMR(min,max), box=mk('section','','pmr-panel');
 box.append(mk('h3','Pagamento in misura ridotta (PMR)'),mk('p',inEuro(p.cents),'amount pmr-amount'));
 const d=mk('dl','','pmr-calcolo');
 if(p.fissa){
  d.append(mk('dt','Sanzione in misura fissa ÷ 3'),mk('dd',inEuro(p.terzoCentesimi)));
 }else{
  d.append(mk('dt','Doppio del minimo'),mk('dd',inEuro(p.doppioCentesimi)),mk('dt','Un terzo del massimo'),mk('dd',inEuro(p.terzoCentesimi)));
 }
 box.append(d,mk('p',p.fissa?'Sanzione fissa: criterio del terzo.':p.criterio==='pari'?'I due criteri coincidono.':'Si applica il '+(p.criterio==='doppio'?'doppio del minimo':'terzo del massimo')+', più favorevole al trasgressore.'));
 box.append(mk('p','Entro 60 giorni dalla contestazione immediata o dalla notifica, ove ammesso, oltre alle spese. Importo base, senza recidiva o cumuli. Se una diffida è prevista e ottemperata in tempo, per la violazione sanata non è dovuta sanzione.','small'));
 return box;
}
const set={};
let active='', currentRoute='home', previousType='';
const searchKey=()=>currentRoute==='schede'?'all':active;
function searchTable(results,{scope='',withTypes=false,name='Violazioni',fromAll=false}={}){
 const table=mk('table');table.setAttribute('aria-label',name);
 const head=table.createTHead().insertRow();
 for(const [t,c] of [['Caso',''],['PMR / Edittale','money']]){const th=mk('th',t,c);th.scope='col';head.append(th);}
 const body=table.createTBody();
 for(const {r,tipi} of results){
  const [id,,,,,,min,max]=r,[,titolo]=casi[id];
  const tr=body.insertRow(), th=mk('th');th.scope='row';
  const a=link(titolo,'#scheda/'+id+(scope?'/'+scope:fromAll?'/all':''),'case-link');
  a.append(mk('span',id+(withTypes&&tipi?.length?' · '+(tipi.length<=3?tipi.map(t=>t[1]).join(' / '):tipi.length+' attività') : ''),'small'));
  th.append(a);tr.append(th);
  const td=tr.insertCell();td.className='money';
  const p=calcolaPMR(min,max);td.append(mk('span',inEuro(p.cents),'pmr-current'));
  td.append(mk('span','Ed. '+money(min,max),'small edittale'));
 }
 return table;
}
function tileIcon(id){
 const paths={aff:'<path d="M3 18V7m0 7h18v4M3 18h18M6 14v-3h5v3m2 0V9h5a3 3 0 0 1 3 3v2"/>',bb:'<path d="M4 13h16M6 13V9a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v4M4 13v6m16-6v6M4 17h16"/>',cav:'<path d="M3 10l9-7 9 7v11H3zM9 21v-7h6v7"/>',ost:'<path d="M4 4v17m16-17v17M4 7h16M4 12h16M4 17h16M7 7V5m0 12v-2"/>',fer:'<path d="M4 10l8-6 8 6v10H4zM8 14h2m4 0h2M8 17h2m4 0h2"/>',rel:'<path d="M12 2v5m-3-3h6M5 10 12 7l7 3v11H5zM10 21v-6h4v6"/>',rur:'<path d="M3 11l9-7 9 7M5 10v10h14V10M9 20v-6h6v6M2 20h20"/>',rif:'<path d="M2 20 9 5l5 8 3-4 5 11zM7 9l2 2 2-2"/>',loc:'<path d="M3 10l9-7 9 7v10H3zM10 15a2 2 0 1 1 4 0 2 2 0 0 1-4 0zm2 2v3"/>'};
 const icon=mk('span','','tile-icon');icon.setAttribute('aria-hidden','true');icon.innerHTML='<svg viewBox="0 0 24 24">'+paths[id]+'</svg>';return icon;
}
function homeOrType(tipo,all=false) {
 const section=$('defaultView');section.replaceChildren();
 const label=attivita.find(a=>a[0]===tipo);
 if(!label&&!all){
  const title=mk('div','','section-head');title.append(mk('h2','Scegli l’attività'),mk('span',attivita.length+' tipologie','count-chip'));section.append(title);
  const grid=mk('div','','grid');
  for(const [id,nome,,norma] of attivita){const a=link('','#attivita/'+id,'tile'), t=mk('div');t.append(mk('span',nome,'tile-name'),mk('span',norma,'tile-law'));a.append(tileIcon(id),t);grid.append(a);}
  section.append(grid);return;
 }
 const list=all?sanzioni:sanzioni.filter(r=>perTipo(r,tipo));
 for(const gruppo of gruppi){
  const rows=list.filter(r=>casi[r[0]][0]===gruppo);
  if(rows.length)section.append(mk('h3',gruppo),searchTable(rows.map(r=>({r,tipi:attivita.filter(a=>perTipo(r,a[0]))})),{scope:tipo,withTypes:all,fromAll:all,name:gruppo}));
 }
}
function refreshSearch(){
 const q=$('ricerca').value, has=!!q.trim();set[searchKey()]=q;$('clear').hidden=!q;
 $('hits').hidden=!has;$('defaultView').hidden=has;
 $('pmrHint').hidden=!has&&!active&&currentRoute!=='schede';
 $('homeQuick').hidden=currentRoute!=='home'||has;
 if(!has)return;
 const results=cercaCatalogo(sanzioni,q,active);
 $('count').textContent=results.length===1?'1 caso trovato':results.length+' casi trovati';
 $('resultTable').replaceChildren(results.length?searchTable(results,{scope:active,withTypes:!active,fromAll:currentRoute==='schede',name:'Risultati per violazione'}):mk('p','Nessun caso trovato. Prova con una parola più breve o cerca da Tutte le attività.'));
}
function showCase(r,tipo) {
 const [id,sc,,types,ob,reg,min,max,check,fon]=r;
 const [stato,motivo]=motiviDiffida[id];
 const h=mk('h2',casi[id][1]);h.tabIndex=-1;
 const top=mk('div','','meta');top.append(mk('span',id,'pill'),mk('span',sc==='N'?'Norma nazionale':'Regione Campania','pill'));
 const card=mk('div','','panel');
 card.append(mk('p','Fascia edittale','muted'),mk('p',money(min,max),'amount'),pmrPanel(min,max));
 for(const [ttl,v] of [['Obbligo',ob],['Norma sanzionatoria',reg],['Cosa accertare',check]])card.append(mk('h3',ttl),mk('p',v));
 const note=mk('div','','note '+(stato==='esclusa'?'excluded':stato==='potenziale'?'possible':''));note.append(mk('strong','Diffida · '+esitiDiffida[stato]),mk('p',motivo),link('Presupposti e procedura','#diffida'));card.append(note);
 if(id==='R02')card.append(mk('p','Esempio affittacamere: 3 camere e 6 posti dagli atti, 4 vani e 8 letti rilevati. Prima verifica ultime variazioni SUAP, uso ricettivo effettivo e sicurezza.','muted'));
 if(id==='N02'||id==='R11')card.append(mk('p','Non sommare automaticamente CIN e CUSR: se lo stesso fatto è già sanzionato dalla normativa regionale, verifica l’art. 13-ter, c. 10, D.L. 145/2023.'));
 const d=mk('details');d.append(mk('summary','Fonti ufficiali'));const ul=mk('ul','','refs');
 for(const k of [...new Set([...fon,'PMR',...(sc==='R'?['LR13']:[]),...(min===max?['FIX']:[])])]){const li=mk('li');li.append(ext(fontiSanzioni[k].nome,fontiSanzioni[k].url));ul.append(li);}d.append(ul);card.append(d);
 const applicable=tipo?attivita.filter(a=>a[0]===tipo):attivita.filter(a=>perTipo(r,a[0]));
 $('scheda').replaceChildren(h,top,mk('p',applicable.map(a=>a[1]).join(' · '),'muted scope'),card);
 return h;
}
function route({initial=false}={}){
 const [page,key,from]=location.hash.slice(1).split('/');
 const tipo=page==='attivita'&&attivita.some(a=>a[0]===key)?key:'';
 const voce=page==='scheda'&&sanzioni.find(r=>r[0]===key);
 const okFrom=voce&&attivita.some(a=>a[0]===from&&perTipo(voce,a[0]))?from:'';
 const isGuide=['diffida','fonti','info'].includes(page);
 const was=currentRoute;
 const current=voce?'scheda':isGuide?page:tipo?'attivita':page==='schede'?'schede':'home';currentRoute=current;
 if(was==='attivita')previousType=active;
 if(current==='home')previousType='';
 $('dashboard').hidden=!!voce||isGuide;
 $('scheda').hidden=!voce;for(const name of ['diffida','fonti','info'])$(name).hidden=current!==name;
 const tab=current==='scheda'||current==='schede'?'schede':current==='diffida'?'fonti':current==='attivita'?'home':current;
 document.querySelectorAll('.bottom-nav a').forEach(a=>{if(a.dataset.tab===tab)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 $('hero').hidden=current!=='home';
 const back=$('back');back.hidden=['home','schede','fonti','info'].includes(current);back.textContent='Tutte le attività';back.href='#home';
 let focus;
 if(voce){
  if(okFrom){back.href='#attivita/'+okFrom;back.textContent='Torna a '+attivita.find(a=>a[0]===okFrom)[1];}
  else {back.href=from==='all'?'#schede':'#home';back.textContent='Torna alle schede';}
  focus=showCase(voce,okFrom);
 }
 else if(isGuide){if(current==='diffida'){back.hidden=false;if(was==='scheda'&&route.lastCase){back.href=route.lastCase;back.textContent='Torna alla scheda';}else{back.href='#fonti';back.textContent='Torna alle norme';}}focus=$(page+'-h');}
 else{
  active=tipo;const prior=$('activityTitle');if(prior)prior.remove();
  if(tipo||current==='schede'){
   const [nome,desc]=tipo?attivita.find(a=>a[0]===tipo).filter((_,i)=>i===1||i===3):['Tutte le schede','Consulta i casi per argomento o cerca direttamente la violazione.'];
   const box=mk('div');box.id='activityTitle';focus=mk('h2',nome);focus.tabIndex=-1;box.append(mk('span',tipo?'TIPO DI ATTIVITÀ':'CATALOGO SANZIONI','eyebrow-dark'),focus,mk('p',desc,'muted'));$('dashboard').prepend(box);
  }
  $('searchLabel').textContent=tipo?'Cerca in questa attività':'Cerca una violazione';
  $('ricerca').value=set[searchKey()]||'';homeOrType(tipo,current==='schede');refreshSearch();
 }
 if(voce)route.lastCase=location.hash;
 if(!initial){window.scrollTo(0,0);if(focus)focus.focus({preventScroll:true});}
}
$('ricerca').addEventListener('input',refreshSearch);
$('clear').addEventListener('click',()=>{$('ricerca').value='';refreshSearch();$('ricerca').focus();});
$('brand').addEventListener('click',()=>{set['']='';if(currentRoute==='home'){$('ricerca').value='';refreshSearch();}});
$('numTypes').textContent=attivita.length;$('numCases').textContent=sanzioni.length;
$('diffSource').append(ext(fontiSanzioni.DIFF.nome,fontiSanzioni.DIFF.url));
const additional={
 COMUNE:{nome:'Comune di Napoli · strutture extralberghiere e locazioni',url:'https://www.comune.napoli.it/articolo_tematico/sviluppo-e-impresa-suap/strutture-ricettive-extralberghiere-e-locazione-breve/'},
 PS:{nome:'Questura di Napoli · Alloggiati Web',url:'https://questure.poliziadistato.it/it/Napoli/articolo/8865cd3ef6f68f1c082829213'},
 GEIS:{nome:'Comune di Napoli · imposta di soggiorno, regolamento',url:'https://static-www.comune.napoli.it/wp-content/uploads/2025/09/Testo_Coordinato_del_Regolamento_sull_Imposta_di_Soggiorno_2019.pdf'},
 LEG:{nome:'Ministero della Salute · prevenzione legionellosi',url:'https://www.salute.gov.it/new/it/pubblicazione/linee-guida-la-prevenzione-ed-il-controllo-della-legionellosi/'},
 VV:{nome:'Vigili del Fuoco · prevenzione incendi, attività ricettive',url:'https://www.vigilfuoco.it/servizi-le-aziende-e-i-professionisti/prevenzione-incendi/testi-coordinati-di-prevenzione/testi-coordinati-di-prevenzione-regole-tecniche-suddivise-per-attivita?page=20'}
};
const library={...fontiSanzioni,...additional};
for(const [title,ids] of [['Norme nazionali e procedura',['DL145','PMR','DIFF','MITUR']],['Norme e adempimenti regionali',['LR17','LR5','LR16','LR2014','LR2023','LR13','FIX','SURAP','SURAPLOC','SIN']],['Napoli e altri controlli',['COMUNE','PS','GEIS','LEG','VV']]]){
 const group=mk('section','','panel source-group'),list=mk('ul','','source-list');group.append(mk('h3',title));
 for(const k of ids){const f=library[k];if(!f)continue;const li=mk('li');li.append(ext(f.nome,f.url));list.append(li);}group.append(list);$('sourceList').append(group);
}
window.addEventListener('hashchange',()=>route());route({initial:true});
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
