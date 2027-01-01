/* Preferiti locali condivisi dai moduli. Nessuna modifica ai dati dei prontuari. */
(function(){
 'use strict';
 const script=document.currentScript;
 if(!script||!script.src)return;
 const taxi=location.pathname.includes('/taxi-ncc/');
 const home=new URL(taxi?'../../':'./',script.src);
 const favPage=new URL('preferiti.html',home);
 const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('prontuari-ui.css',script.src).href;document.head.append(css);
 const KEY='prontuari-napoli-preferiti-v1';
 const icon='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m12 3 2.8 5.7 6.3.9-4.5 4.4 1 6.2-5.6-3-5.6 3 1-6.2-4.5-4.4 6.3-.9z"/></svg>';
 const types=['Taxi','NCC','Trazione animale'];
 const validId=id=>typeof id==='string'&&/^[a-zA-Z0-9_-]{1,90}$/.test(id);
 const valid=x=>x&&validId(x.id)&&typeof x.title==='string'&&x.title.length>0&&x.title.length<=250&&
  (['ric-scheda','ric-attivita'].includes(x.kind)||(['taxi-scheda','taxi-sezione'].includes(x.kind)&&types.includes(x.type)));
 const key=x=>[x.kind,x.type||'',x.id].join(':');
 let memory=[];
 function read(){
  try{const a=JSON.parse(localStorage.getItem(KEY)||'[]');if(Array.isArray(a))memory=a.filter(valid);}
  catch(_){}return memory.slice();
 }
 function write(a){
  try{localStorage.setItem(KEY,JSON.stringify(a));memory=a;return true;}catch(_){return false;}
 }
 function url(x){
  if(x.kind==='ric-scheda')return new URL('index.html#caso-'+x.id,home).href;
  if(x.kind==='ric-attivita')return new URL('index.html#attivita-'+x.id,home).href;
  const u=new URL('taxi-ncc/index.html',home);
  u.searchParams.set('tipo',x.type);
  u.searchParams.set(x.kind==='taxi-scheda'?'scheda':'argomento',x.id);
  return u.href;
 }
 function notify(text){
  let n=document.getElementById('ui-fav-status');
  if(!n){n=document.createElement('div');n.id='ui-fav-status';n.className='ui-fav-status';n.setAttribute('role','status');document.body.append(n);}
  n.textContent=text;clearTimeout(notify.timer);notify.timer=setTimeout(()=>{n.textContent=''},2600);
 }
 function refresh(){
  const keys=new Set(read().map(key));
  document.querySelectorAll('button[data-ui-fav]').forEach(b=>{
   const on=keys.has(b.dataset.uiFav);
   b.setAttribute('aria-pressed',String(on));b.classList.toggle('is-saved',on);
   b.querySelector('span').textContent=on?'Nei preferiti':'Aggiungi ai preferiti';
   b.setAttribute('aria-label',(on?'Rimuovi dai preferiti: ':'Aggiungi ai preferiti: ')+b.dataset.uiTitle);
  });
  document.querySelectorAll('[data-ui-count]').forEach(n=>{n.textContent=String(keys.size);n.hidden=!keys.size;});
  if(document.getElementById('ui-fav-list'))renderList();
 }
 function toggle(x){
  if(!valid(x))return;
  const a=read(),exists=a.some(v=>key(v)===key(x));
  const next=exists?a.filter(v=>key(v)!==key(x)):[...a,x];
  if(!write(next)){notify('Impossibile salvare i preferiti su questo dispositivo.');return;}
  refresh();notify(exists?'Rimosso dai preferiti.':'Aggiunto ai preferiti.');
 }
 function button(x){
  const b=document.createElement('button');b.type='button';b.className='ui-fav-toggle';
  b.dataset.uiFav=key(x);b.dataset.uiTitle=x.title;b.innerHTML=icon+'<span>Aggiungi ai preferiti</span>';
  b.addEventListener('click',()=>toggle(x));return b;
 }
 function add(target,x){
  if(!target||!valid(x)||target.querySelector('.ui-fav-toggle'))return;
  const row=document.createElement('div');row.className='ui-fav-row';row.append(button(x));
  const heading=target.matches('.app-screen')?target.querySelector('h1,h2'):null;
  if(heading)heading.after(row);else target.append(row);
 }
 function link(){
  const a=document.createElement('a');a.className='ui-fav-link';a.href=favPage.href;a.setAttribute('aria-label','Preferiti');
  a.innerHTML=icon+'<span>Preferiti</span><small data-ui-count hidden></small>';return a;
 }
 function ric(){
  const tools=document.querySelector('.mast-tools');
  if(tools&&!tools.querySelector('.ui-fav-link'))tools.prepend(link());
  document.querySelectorAll('.core-case').forEach(core=>{
   const screen=core.closest('.app-screen');
   const id=(screen?.id.match(/^caso-([A-Z]\d\d)$/)||location.pathname.match(/caso-([A-Z]\d\d)\.html$/)||[])[1];
   const hero=screen?.querySelector('.case-hero')||(!screen?document.querySelector('.case-hero'):null);
   const title=hero?.querySelector('.page-title')?.textContent.trim();
   if(id&&title)add(hero,{kind:'ric-scheda',id,title});
  });
  document.querySelectorAll('.app-screen[id^="attivita-"]').forEach(screen=>{
   const id=screen.id.slice(9),title=screen.querySelector('h1,h2')?.textContent.trim();
   if(title)add(screen,{kind:'ric-attivita',id,title});
  });
 }
 function taxiCase(){
  const panel=document.getElementById('sanctionScreen'),hero=panel?.querySelector('.caseHero');
  if(!hero||panel.hidden||typeof activeSanctionId==='undefined'||activeSanctionId==='legend')return;
  const title=hero.querySelector('#caseTitle')?.textContent.trim();
  if(title)add(hero,{kind:'taxi-scheda',id:activeSanctionId,type:roadType,title});
 }
 function taxiTopic(){
  if(typeof roadTopic==='undefined'||!roadTopic||roadTopic==='all')return;
  const topic=roadTopics.find(t=>t.id===roadTopic),head=document.querySelector('#roadResults .resultsHeading');
  if(topic&&head)add(head,{kind:'taxi-sezione',id:topic.id,type:roadType,title:topic.title});
 }
 function taxiInit(){
  const nav=document.querySelector('#hub-return');
  if(nav&&!nav.querySelector('.ui-fav-link'))nav.insertBefore(link(),nav.lastElementChild);
  const render=window.renderSanction;
  if(typeof render==='function')window.renderSanction=function(...args){const result=render.apply(this,args);taxiCase();refresh();return result;};
  const road=window.renderRoad;
  if(typeof road==='function')window.renderRoad=function(...args){const result=road.apply(this,args);taxiTopic();refresh();return result;};
  const q=new URLSearchParams(location.search),type=q.get('tipo'),id=q.get('scheda'),topic=q.get('argomento');
  if(types.includes(type)){
   if(id&&validId(id))window.openSanction(id,type);
   else if(topic&&validId(topic)&&roadTopics.some(t=>t.id===topic)){
    window.setRoadType(type);window.setRoadTopic(topic);
   }
  }
  taxiCase();taxiTopic();
 }
 function renderList(){
  const root=document.getElementById('ui-fav-list');if(!root)return;
  root.replaceChildren();const a=read();
  if(!a.length){const p=document.createElement('p');p.className='ui-fav-empty';p.textContent='Nessun preferito. Apri una scheda o una sezione e premi “Aggiungi ai preferiti”.';root.append(p);return;}
  for(const [label,kinds] of [['Strutture ricettive',['ric-scheda','ric-attivita']],['Taxi, NCC e trazione animale',['taxi-scheda','taxi-sezione']]]){
   const items=a.filter(x=>kinds.includes(x.kind));if(!items.length)continue;
   const section=document.createElement('section');section.className='ui-fav-group';
   const h=document.createElement('h2');h.textContent=label;section.append(h);
   for(const x of items){
    const row=document.createElement('div');row.className='ui-fav-item';
    const a=document.createElement('a');a.href=url(x);
    const title=document.createElement('strong');title.textContent=x.title;
    const sub=document.createElement('small');sub.textContent=[x.type,x.id, x.kind.endsWith('scheda')?'Scheda':'Sezione'].filter(Boolean).join(' · ');
    a.append(title,sub);
    const b=document.createElement('button');b.type='button';b.className='ui-fav-remove';b.textContent='Rimuovi';
    b.setAttribute('aria-label','Rimuovi dai preferiti: '+x.title);b.addEventListener('click',()=>toggle(x));
    row.append(a,b);section.append(row);
   }
   root.append(section);
  }
 }
 if(taxi)taxiInit();else ric();
 refresh();renderList();
 window.addEventListener('storage',e=>{if(e.key===KEY||e.key===null)refresh();});
 window.addEventListener('pageshow',refresh);
})();
