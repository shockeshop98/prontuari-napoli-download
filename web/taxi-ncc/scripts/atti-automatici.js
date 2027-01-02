/* Testo standard di consultazione, in sola lettura.
   Il collega trascrive nel proprio verbale soltanto le diciture pertinenti. */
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
  // L’invio del verbale con il titolo è già indicato: non ripetere la stessa chiusura.
  // Gli invii ad altri uffici, in particolare all’UMC, restano distinti.
  const titleWithCopy = /(?:La licenza|L[’']autorizzazione(?: NCC)?)\s+(?:è ritirata|viene ritirata)(?: in esecuzione del provvedimento \[…\])?\s+e sarà (?:trasmessa|inviata)\s+(?:all[’']Ufficio Corso Pubblico|al Corso Pubblico)\s+con copia del (?:presente )?verbale\./iu;
  const repeatedClose = /\s+Copia del (?:presente )?verbale (?:sarà|verrà) (?:inviata|trasmessa) (?:all[’']Ufficio Corso Pubblico|al Corso Pubblico)\.\s*$/iu;
  function withoutDuplicateCorso(text) {
    return typeof text === 'string' && titleWithCopy.test(text) ? text.replace(repeatedClose, '') : text;
  }
  w.prontuarioSenzaInvioDuplicato = withoutDuplicateCorso;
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
    // Il titolo locale è riferito a Napoli: trascrivere solo se pertinente al titolo verificato.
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
    const generated = automatic(item, roadType, section);
    const part = section.querySelector('.staticFormulaPart');
    const raw = generated === null ? part?.textContent : generated;
    const text = withoutDuplicateCorso(raw);
    if (part && (generated !== null || text !== raw)) {
      part.textContent = text;
      part.dataset.copyText = text;
    }
    // Il testo è un modello da consultare: nessun editor o comando di copia.
    section.querySelector('#copyFormula')?.remove();
    section.querySelectorAll('[contenteditable]').forEach(n => n.removeAttribute('contenteditable'));
    const heading = section.querySelector('h3');
    if (heading) heading.textContent = /relazione/i.test(heading.textContent)
      ? 'Testo standard della relazione' : 'Testo standard del verbale';
    if (!section.querySelector('.automaticFormulaHint')) {
      const hint = document.createElement('p');
      hint.className = 'muted automaticFormulaHint';
      hint.textContent = 'Trascrivere solo le diciture pertinenti ai fatti accertati e agli atti effettivamente eseguiti.';
      section.querySelector('.formulaText')?.after(hint);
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
  const style = document.createElement('style');
  style.textContent = '.automaticFormulaHint{font-size:.9rem;margin:.5rem 0}';
  document.head.append(style);
})();
