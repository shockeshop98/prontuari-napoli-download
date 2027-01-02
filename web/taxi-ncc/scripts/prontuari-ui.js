/* Preferiti: solo singole schede, selezionabili anche in gruppo. */
(function(){
 'use strict';
 const script=document.currentScript;if(!script?.src)return;
 const taxi=location.pathname.includes('/taxi-ncc/');
 const home=new URL(taxi?'../../':'./',script.src),favPage=new URL('preferiti.html',home);
 const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('prontuari-ui.css',script.src).href;document.head.append(css);
 const KEY='prontuari-napoli-preferiti-v2',OLD='prontuari-napoli-preferiti-v1';
 const icon='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m12 3 2.8 5.7 6.3.9-4.5 4.4 1 6.2-5.6-3-5.6 3 1-6.2-4.5-4.4 6.3-.9z"/></svg>';
 const types=['Taxi','NCC','Trazione animale'];
 const validId=id=>typeof id==='string'&&/^[a-zA-Z0-9_-]{1,90}$/.test(id);
 const valid=x=>x&&validId(x.id)&&typeof x.title==='string'&&x.title.length>0&&x.title.length<=250&&
  (x.kind==='ric-scheda'||(x.kind==='taxi-scheda'&&types.includes(x.type)));
 const key=x=>[x.kind,x.type||'',x.id].join(':');
 const compact=x=>({kind:x.kind,id:x.id,...(x.type?{type:x.type}:{}),...(x.code?{code:x.code}:{}),title:x.title});
 let memory=[],catalog=[],loaded=null;
 function parse(k){try{const a=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(a)?a.filter(valid).map(compact):[];}catch(_){return [];}}
 function read(){
  try{
   if(localStorage.getItem(KEY)===null){
    const old=parse(OLD);localStorage.setItem(KEY,JSON.stringify(old));
   }
   memory=parse(KEY);
  }catch(_){}
  return memory.slice();
 }
 function write(a){
  try{const unique=[...new Map(a.filter(valid).map(x=>[key(x),compact(x)])).values()];localStorage.setItem(KEY,JSON.stringify(unique));memory=unique;return true;}catch(_){return false;}
 }
 function url(x){
  if(x.kind==='ric-scheda')return new URL('index.html#caso-'+x.id,home).href;
  const u=new URL('taxi-ncc/index.html',home);u.searchParams.set('tipo',x.type);u.searchParams.set('scheda',x.id);return u.href;
 }
 function notify(text){
  let n=document.getElementById('ui-fav-status');
  if(!n){n=document.createElement('div');n.id='ui-fav-status';n.className='ui-fav-status';n.setAttribute('role','status');document.body.append(n);}
  n.textContent=text;clearTimeout(notify.timer);notify.timer=setTimeout(()=>{n.textContent=''},2600);
 }
 function refresh(){
  const keys=new Set(read().map(key));
  document.querySelectorAll('button[data-ui-fav]').forEach(b=>{
   const on=keys.has(b.dataset.uiFav);b.setAttribute('aria-pressed',String(on));b.classList.toggle('is-saved',on);
   b.querySelector('span').textContent=on?'Nei preferiti':'Aggiungi ai preferiti';
   b.setAttribute('aria-label',(on?'Rimuovi dai preferiti: ':'Aggiungi ai preferiti: ')+b.dataset.uiTitle);
  });
  document.querySelectorAll('[data-ui-count]').forEach(n=>{n.textContent=String(keys.size);n.hidden=!keys.size;});
  renderList();
 }
 function toggle(x){
  if(!valid(x))return;
  const a=read(),exists=a.some(v=>key(v)===key(x)),next=exists?a.filter(v=>key(v)!==key(x)):[...a,compact(x)];
  if(!write(next)){notify('Impossibile salvare i preferiti su questo dispositivo.');return;}
  refresh();notify(exists?'Rimosso dai preferiti.':'Aggiunto ai preferiti.');
 }
 function add(target,x){
  if(!target||!valid(x)||target.querySelector('.ui-fav-toggle'))return;
  const row=document.createElement('div');row.className='ui-fav-row';
  const b=document.createElement('button');b.type='button';b.className='ui-fav-toggle';
  b.dataset.uiFav=key(x);b.dataset.uiTitle=x.title;b.innerHTML=icon+'<span>Aggiungi ai preferiti</span>';
  b.addEventListener('click',()=>toggle(x));row.append(b);target.append(row);
 }
 function link(){
  const a=document.createElement('a');a.className='ui-fav-link';a.href=favPage.href;a.setAttribute('aria-label','Preferiti');
  a.innerHTML=icon+'<span>Preferiti</span><small data-ui-count hidden></small>';return a;
 }
 function ric(){
  const tools=document.querySelector('.mast-tools');if(tools&&!tools.querySelector('.ui-fav-link'))tools.prepend(link());
  document.querySelectorAll('.core-case').forEach(core=>{
   const screen=core.closest('.app-screen');
   const id=(screen?.id.match(/^caso-([A-Z]\d\d)$/)||location.pathname.match(/caso-([A-Z]\d\d)\.html$/)||[])[1];
   const hero=screen?.querySelector('.case-hero')||(!screen?document.querySelector('.case-hero'):null);
   const title=hero?.querySelector('.page-title')?.textContent.trim();
   if(id&&title)add(hero,{kind:'ric-scheda',id,code:id,title});
  });
 }
 function taxiCase(){
  const panel=document.getElementById('sanctionScreen'),hero=panel?.querySelector('.caseHero');
  if(!hero||panel.hidden||typeof activeSanctionId==='undefined'||activeSanctionId==='legend')return;
  const title=hero.querySelector('#caseTitle')?.textContent.trim(),code=hero.querySelector('.codeTag')?.textContent.trim();
  if(title)add(hero,{kind:'taxi-scheda',id:activeSanctionId,type:roadType,code,title});
 }
 function taxiInit(){
  const nav=document.querySelector('#hub-return');if(nav&&!nav.querySelector('.ui-fav-link'))nav.insertBefore(link(),nav.lastElementChild);
  const render=window.renderSanction;
  if(typeof render==='function')window.renderSanction=function(...args){const result=render.apply(this,args);taxiCase();refresh();return result;};
  const q=new URLSearchParams(location.search),type=q.get('tipo'),id=q.get('scheda'),topic=q.get('argomento');
  if(types.includes(type)){
   if(id&&validId(id))window.openSanction(id,type);
   else if(topic&&validId(topic)&&roadTopics.some(t=>t.id===topic)){window.setRoadType(type);window.setRoadTopic(topic);}
  }
  taxiCase();
 }
 function label(x){return x.kind==='ric-scheda'?'Strutture ricettive':x.type;}
 function renderList(){
  const root=document.getElementById('ui-fav-list');if(!root)return;
  root.replaceChildren();const a=read();
  if(!a.length){const p=document.createElement('p');p.className='ui-fav-empty';p.textContent='Nessuna sanzione preferita. Premi “Seleziona sanzioni” per sceglierne più di una.';root.append(p);return;}
  for(const name of ['Strutture ricettive',...types]){
   const items=a.filter(x=>label(x)===name);if(!items.length)continue;
   const section=document.createElement('section');section.className='ui-fav-group';
   const h=document.createElement('h2');h.textContent=name;section.append(h);
   for(const x of items){
    const row=document.createElement('div');row.className='ui-fav-item';
    const a=document.createElement('a');a.href=url(x);
    const title=document.createElement('strong');title.textContent=x.title;
    const sub=document.createElement('small');sub.textContent=x.code||catalog.find(v=>key(v)===key(x))?.code||'Scheda';a.append(title,sub);
    const b=document.createElement('button');b.type='button';b.className='ui-fav-remove';b.textContent='Rimuovi';
    b.setAttribute('aria-label','Rimuovi dai preferiti: '+x.title);b.addEventListener('click',()=>toggle(x));
    row.append(a,b);section.append(row);
   }
   root.append(section);
  }
 }
 const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 function loadCatalog(){
  if(!loaded)loaded=fetch(new URL('preferiti-catalogo.json',home)).then(r=>{if(!r.ok)throw Error('catalogo');return r.json();}).then(data=>{
   if(!Array.isArray(data.items))throw Error('catalogo');
   catalog=data.items.filter(valid);return catalog;
  }).catch(e=>{loaded=null;throw e;});
  return loaded;
 }
 function picker(){
  const open=document.getElementById('ui-pick-open'),panel=document.getElementById('ui-picker');if(!open||!panel)return;
  const query=document.getElementById('ui-pick-query'),filter=document.getElementById('ui-pick-filter'),
   results=document.getElementById('ui-pick-results'),count=document.getElementById('ui-pick-count'),
   save=document.getElementById('ui-pick-save'),cancel=document.getElementById('ui-pick-cancel'),
   all=document.getElementById('ui-pick-all'),none=document.getElementById('ui-pick-none');
  let chosen=new Set(),existing=[],visible=[];
  function render(){
   const terms=norm(query.value).split(' ').filter(Boolean),type=filter.value;
   visible=catalog.filter(x=>(!type||label(x)===type)&&terms.every(t=>norm([x.code,x.title,x.group,x.search,x.type].join(' ')).includes(t)));
   results.replaceChildren();
   if(!visible.length){const p=document.createElement('p');p.textContent='Nessuna scheda trovata.';results.append(p);}
   for(const x of visible){
    const row=document.createElement('label');row.className='ui-pick-row';
    const check=document.createElement('input');check.type='checkbox';check.checked=chosen.has(key(x));
    const text=document.createElement('span'),code=document.createElement('small'),title=document.createElement('strong');
    code.textContent=[label(x),x.code].filter(Boolean).join(' · ');title.textContent=x.title;text.append(code,title);row.append(check,text);
    check.addEventListener('change',()=>{if(check.checked)chosen.add(key(x));else chosen.delete(key(x));updateCount();});results.append(row);
   }
   updateCount();all.disabled=none.disabled=!visible.length;
  }
  function updateCount(){count.textContent=chosen.size+' selezionate · '+visible.length+' risultati';}
  function close(){panel.hidden=true;open.hidden=false;document.getElementById('ui-fav-list').hidden=false;open.focus();}
  open.addEventListener('click',async()=>{
   open.disabled=true;
   try{await loadCatalog();existing=read();chosen=new Set(existing.map(key));query.value='';filter.value='';panel.hidden=false;open.hidden=true;
    document.getElementById('ui-fav-list').hidden=true;render();query.focus();
   }catch(_){notify('Catalogo non disponibile. Riprova dopo aver aperto la web app online.');}
   finally{open.disabled=false;}
  });
  query.addEventListener('input',render);filter.addEventListener('change',render);
  all.addEventListener('click',()=>{visible.forEach(x=>chosen.add(key(x)));render();});
  none.addEventListener('click',()=>{visible.forEach(x=>chosen.delete(key(x)));render();});
  cancel.addEventListener('click',close);
  save.addEventListener('click',()=>{
   // Conserva eventuali schede salvate da una versione precedente non più nel catalogo.
   const known=new Set(catalog.map(key)),old=read().filter(x=>!known.has(key(x)));
   const next=[...old,...catalog.filter(x=>chosen.has(key(x))).map(compact)];
   if(!write(next)){notify('Impossibile salvare i preferiti su questo dispositivo.');return;}
   close();refresh();notify('Preferiti aggiornati.');
  });
  window.addEventListener('storage',e=>{if(!panel.hidden&&(e.key===KEY||e.key===null)){existing=read();chosen=new Set(existing.map(key));render();}});
 }
 if(taxi)taxiInit();else ric();
 picker();refresh();renderList();
 window.addEventListener('storage',e=>{if(e.key===KEY||e.key===null)refresh();});
 window.addEventListener('pageshow',refresh);
})();
