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
