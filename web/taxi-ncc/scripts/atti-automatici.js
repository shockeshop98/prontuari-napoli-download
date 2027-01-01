/* Bozza operativa: gli atti previsti dalla scheda sono già nel testo.
   Il testo è modificabile: prima della copia vanno eliminati gli atti non eseguiti. */
(function () {
  'use strict';
  const w = window;
  const patente = 'La patente di guida viene ritirata e sarà trasmessa alla Prefettura – U.T.G. di Napoli, unitamente a copia del presente verbale.';
  const guida = 'Al conducente viene rilasciato permesso provvisorio di guida per il solo tempo necessario a condurre il veicolo presso […], luogo di custodia indicato dall’interessato.';
  const documento = 'Il documento di circolazione è ritirato e sarà trasmesso con copia del verbale all’UMC entro cinque giorni.';
  const circolazione = 'Al conducente viene rilasciato permesso provvisorio di circolazione per il solo tempo necessario a condurre il veicolo, per la via più breve, presso […], luogo di custodia indicato dall’interessato.';
  const fermo = 'Il veicolo è sottoposto a fermo amministrativo per la durata della sospensione del documento di circolazione e affidato in custodia a […], che lo custodirà presso […], come da separato verbale.';
  const sequestro = 'Il veicolo è sottoposto a sequestro ai fini della confisca e affidato in custodia a […], che lo custodirà presso […], come da separato verbale. Il documento di circolazione è trattenuto.';
  const join = (...s) => s.filter(Boolean).join(' ');
  const clauses = w.prontuarioRevisionClauseText;
  if (clauses) Object.assign(clauses, {
    patente: join(patente, guida), documento,
    trasferimento: circolazione, fermo, sequestro
  });
  const originalDefinition = w.prontuarioUltimeDefinition;
  if (originalDefinition) w.prontuarioUltimeDefinition = (item, type, base) => {
    const model = originalDefinition(item, type, base);
    if (!model || !Array.isArray(model.acts)) return model;
    const vehicle = model.acts.some(a => a.id === 'atti-veicolo');
    return {...model, acts: model.acts.filter(a => a.id !== 'atti-veicolo').map(a => {
      if (a.id === 'patente') return {...a, text: join(patente, guida)};
      if (a.id === 'sequestro') return {...a, text: sequestro};
      if (a.id === 'documento' && (vehicle || /Permesso di trasferimento, fermo e custodia/i.test(a.text))) return {...a, text: join(documento, circolazione, fermo)};
      return a;
    })};
  };
  function automatic(item, type, section) {
    if (section.hasAttribute('data-revision-code')) {
      const base = w.prontuarioRevisionFormula(item, []);
      let text = w.prontuarioRevisionFormula(item, w.prontuarioRevisionClauses(item));
      // Il ritiro della licenza non sostituisce la frase originale sull'invio del verbale.
      const close = 'Copia del presente verbale sarà trasmessa all’Ufficio Corso Pubblico.';
      if (base.endsWith(close) && !text.endsWith(close)) text = join(text, close);
      return text;
    }
    if (section.hasAttribute('data-seconda-code')) {
      const variant = section.querySelector('[name="seconda-variant"]:checked')?.value;
      const acts = item.inactive ? [] : item.scope === 'equina' ? ['ritiro'] :
        item.code === 'I01' && item.scope === 'taxi' ? ['documento'] : [];
      let text = w.prontuarioSecondFormula(item, variant, false, acts);
      if (acts.includes('documento')) text = text.replace(
        'Il documento di circolazione è ritirato e sarà trasmesso con copia del verbale all’UMC entro cinque giorni.',
        join(documento, circolazione, fermo));
      return text;
    }
    if (!section.hasAttribute('data-terza-code')) return null;
    const model = w.prontuarioTerzaDefinition(item, type);
    if (!model) return null;
    const choice = Number(section.querySelector('[name="terza-choice"]:checked')?.value || 0);
    const category = model.options[choice - 1]?.category || model.category;
    const acts = model.acts.filter(a => (!a.category || a.category === category));
    // Il titolo locale è una bozza per Napoli: l'operatore elimina la frase se il titolo proviene da altro Comune.
    return w.prontuarioTerzaFormula(item, type, choice, acts.map(a => a.id), false, {napoli: true});
  }
  const actSelectors = '[data-revision-act],[data-seconda-act],[data-seconda-verbale],[data-terza-act],[data-terza-verbale],[data-terza-napoli],[data-local-act]';
  function enhance() {
    const panel = document.getElementById('sanctionScreen');
    const section = panel?.querySelector('.staticFormula');
    if (!section || panel.hidden) return;
    const item = typeof findCase === 'function' ? findCase(activeSanctionId) : null;
    if (!item) return;
    for (const control of section.querySelectorAll(actSelectors)) {
      (control.closest('fieldset.revisionActs') || control.closest('label') || control).remove();
    }
    section.querySelectorAll('[data-local-atti]').forEach(n => n.remove());
    section.querySelectorAll('p.muted, .staticOperationalUse').forEach(n => {
      if (/attestazioni selezionate|Usare solo la voce pertinente|Compilare lo stato degli adempimenti/i.test(n.textContent)) n.remove();
    });
    const text = automatic(item, roadType, section);
    if (text === null) return;
    const part = section.querySelector('.staticFormulaPart');
    if (!part) return;
    part.textContent = text;
    part.dataset.copyText = text;
    part.setAttribute('contenteditable', 'plaintext-only');
    part.setAttribute('role', 'textbox');
    part.setAttribute('aria-label', 'Testo modificabile del verbale');
    part.setAttribute('aria-multiline', 'true');
    part.classList.add('automaticFormulaEditor');
    if (!section.querySelector('.automaticFormulaHint')) {
      const hint = document.createElement('p');
      hint.className = 'muted automaticFormulaHint';
      hint.textContent = 'Bozza modificabile: elimina le frasi sugli atti non eseguiti o non applicabili prima di copiare.';
      part.closest('.formulaText').after(hint);
    }
  }
  const render = w.renderSanction;
  if (typeof render === 'function') w.renderSanction = function (...args) {
    const result = render.apply(this, args);
    enhance();
    return result;
  };
  document.addEventListener('change', event => {
    if (event.target.matches('[name="seconda-variant"],[name="terza-choice"]')) enhance();
  });
  document.addEventListener('input', event => {
    const part = event.target.closest('.automaticFormulaEditor');
    if (part) part.dataset.copyText = part.innerText.trim();
  });
  const style = document.createElement('style');
  style.textContent = '.automaticFormulaEditor{white-space:pre-wrap;min-height:3em;outline:none;border-radius:6px}.automaticFormulaEditor:focus{box-shadow:0 0 0 2px #18747b}.automaticFormulaHint{font-size:.9rem;margin:.5rem 0}';
  document.head.append(style);
})();
