(function () {
  'use strict';
  const dati = window.TELAIO_DATI || [];
  const $ = id => document.getElementById(id);
  const el = (tag, text, cls) => {const n=document.createElement(tag); if(text!=null)n.textContent=text;if(cls)n.className=cls;return n;};
  const tipo=$('tipo'), marca=$('marca'), modello=$('modello'), anno=$('anno'), result=$('risultato');
  const tipi={auto:'Autovetture',furgone:'Furgoni e veicoli commerciali',moto:'Motocicli',scooter:'Scooter',autocarro:'Autocarri'};
  const sort=a=>[...new Set(a)].sort((x,y)=>x.localeCompare(y,'it',{numeric:true,sensitivity:'base'}));
  function options(sel,values,placeholder) {
    sel.replaceChildren(new Option(placeholder,''));
    values.forEach(([value,label])=>sel.add(new Option(label,value)));
    sel.disabled=values.length===0;
  }
  const matches=()=>dati.filter(d=>d.tipo===tipo.value && d.marca===marca.value && d.modello===modello.value);
  const hide=()=>{result.hidden=true;result.replaceChildren();};
  function onTipo() {
    options(marca,sort(dati.filter(d=>d.tipo===tipo.value).map(d=>d.marca)).map(x=>[x,x]),'Scegli marca');
    options(modello,[],'Scegli modello');options(anno,[],'Scegli anno');hide();
  }
  function onMarca() {
    options(modello,sort(dati.filter(d=>d.tipo===tipo.value&&d.marca===marca.value).map(d=>d.modello)).map(x=>[x,x]),'Scegli modello');
    options(anno,[],'Scegli anno');hide();
  }
  function onModello() {
    const years=[];
    if(modello.value)for(let y=new Date().getFullYear()+1;y>=1950;y--)years.push([String(y),String(y)]);
    options(anno,years,'Scegli anno');hide();
  }
  function source(d) {
    const a=el('a','Apri il manuale del costruttore'+(d.pagina?' · PDF p. '+d.pagina:''),'source');
    a.href=d.fonte;a.rel='noopener noreferrer';return a;
  }
  function diagram(d) {
    const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
    svg.setAttribute('viewBox','0 0 300 145');svg.setAttribute('class','zone');svg.setAttribute('role','img');
    svg.setAttribute('aria-label','Schema generico orientativo della zona indicata');
    const bike=['moto','scooter'].includes(d.tipo);
    if(bike) {
      svg.innerHTML='<g stroke="#526d80" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="49" cy="103" r="22"/><circle cx="247" cy="103" r="22"/><path d="M49 103l32-66 26 44 66 8 34-32 40 46M81 37l-13-9m14 11 25-8 43 23 37-3 32 19-30 20-76-9M116 81l25-24 34 31M173 89l41-24"/></g>';
      const pt=d.area==='sterzo'?[84,41]:d.area==='posteriore'?[207,65]:[155,90];
      const c=document.createElementNS(ns,'circle');c.setAttribute('cx',pt[0]);c.setAttribute('cy',pt[1]);c.setAttribute('r','9');c.setAttribute('fill','#e4b359');c.setAttribute('stroke','#8f641d');svg.append(c);
    } else {
      svg.innerHTML='<g fill="none" stroke="#526d80" stroke-width="2.5" stroke-linejoin="round"><path d="M103 8q-15 5-18 25v79q2 21 18 25h94q17-4 18-25V33q-3-20-18-25z"/><path d="M92 39l15 11h86l15-11M92 107l15-11h86l15 11M107 50v46m86-46v46"/><path d="M85 34h-6v20h6m130-20h6v20h-6M85 98h-6v20h6m130-20h6v20h-6"/></g>';
      const pts={bagagliaio:[194,115],pavimento:[184,69],cofano:[177,27],passaruota:[207,31],longherone:[207,36],telaio:[150,72],laterale:[197,85]};
      const pt=pts[d.area]||[150,72];const c=document.createElementNS(ns,'circle');
      c.setAttribute('cx',pt[0]);c.setAttribute('cy',pt[1]);c.setAttribute('r','8');c.setAttribute('fill','#e4b359');c.setAttribute('stroke','#8f641d');svg.append(c);
      const text=document.createElementNS(ns,'text');text.setAttribute('x','150');text.setAttribute('y','23');text.setAttribute('text-anchor','middle');text.setAttribute('font-size','9');text.setAttribute('fill','#526d80');text.textContent='ANT.';svg.append(text);
    }
    return svg;
  }
  function showCard(d,mode,year,other) {
    result.hidden=false;result.replaceChildren();
    result.append(el('span',mode==='reference'?'RIFERIMENTO DI ALTRO ANNO':mode==='interval'?'INDICAZIONE ORIENTATIVA':'POSIZIONE DEL TELAIO','eyebrow dark'));
    result.append(el('h2',d.marca+' '+d.modello));
    if(mode==='reference')result.append(el('p','Stai consultando il manuale del '+d.anno+', non una conferma per il '+year+'.','warning'));
    if(mode==='interval')result.append(el('p','Anno intermedio: indicazione orientativa da confermare sulla versione effettiva.','warning'));
    if(d.annoTipo==='edizione')result.append(el('p','Riferimento: edizione del manuale '+d.anno+'. Verifica generazione e allestimento.','warning'));
    if(!['EU','IT/EU'].includes(d.mercato))result.append(el('p','Manuale '+d.mercato+': verifica la corrispondenza con il veicolo in Italia.','warning'));
    const box=el('div',null,'loc');box.append(el('strong','Dove cercare'),el('p',d.posizione));result.append(box);
    if(d.altra)result.append(el('p',d.altra,'extra'));
    if(d.nota)result.append(el('p',d.nota,'hint'));
    result.append(diagram(d),el('p','Schema generico, non in scala.','zone-note'));
    result.append(el('p','Fonte: manuale '+d.marca+' · '+d.anno+' · '+d.mercato,'hint'),source(d));
    if(other)result.append(el('p','Per l’anno selezionato verifica il manuale specifico del veicolo.','hint'));
  }
  function onAnno() {
    hide();if(!anno.value)return;
    const year=Number(anno.value), refs=matches().sort((a,b)=>a.anno-b.anno);
    const exact=refs.find(d=>d.anno===year);
    if(exact){showCard(exact,'exact',year);return;}
    const before=[...refs].reverse().find(d=>d.anno<year),after=refs.find(d=>d.anno>year);
    if(before&&after&&before.area===after.area&&before.posizione===after.posizione&&before.mercato===after.mercato){
      showCard(before,'interval',year,true);
      result.append(el('p','Manuali di confronto: '+before.anno+' e '+after.anno+'.','hint'),source(after));return;
    }
    result.hidden=false;result.append(el('span','ANNO NON DOCUMENTATO','eyebrow dark'),el('h2',marca.value+' '+modello.value+' · '+year));
    result.append(el('p','Non c’è una fonte per l’anno selezionato. Non è possibile confermare la posizione.','warning'));
    result.append(el('p','Puoi consultare un manuale di un altro anno come riferimento, non come conferma.','hint'));
    const list=el('div',null,'links');
    [...refs].sort((a,b)=>Math.abs(a.anno-year)-Math.abs(b.anno-year)).slice(0,4).forEach(d=>{
      const b=el('button','Consulta manuale '+d.anno);b.type='button';b.addEventListener('click',()=>showCard(d,'reference',year));list.append(b);
    });result.append(list);
  }
  options(tipo,Object.entries(tipi).filter(([k])=>dati.some(d=>d.tipo===k)).map(([k,v])=>[k,v]),'Scegli tipologia');
  options(marca,[],'Scegli marca');options(modello,[],'Scegli modello');options(anno,[],'Scegli anno');
  tipo.addEventListener('change',onTipo);marca.addEventListener('change',onMarca);
  modello.addEventListener('change',onModello);anno.addEventListener('change',onAnno);
  $('reset').addEventListener('click',()=>{tipo.value='';onTipo();tipo.focus();});
  $('coverage').textContent= new Set(dati.map(d=>d.marca+'|'+d.modello)).size+' modelli e '+dati.length+' riferimenti documentali disponibili. Catalogo non esaustivo.';
})();
