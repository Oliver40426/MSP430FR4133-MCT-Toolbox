/* Register Explorer – offlinefähig, unterstützt deutsches und älteres Datenformat. */
(() => {
  'use strict';
  const raw = window.MSP430_REGISTER_DATA;
  const data = Array.isArray(raw) ? raw : (Array.isArray(raw?.modules) ? raw.modules : []);
  const tree = document.getElementById('registerTree');
  const details = document.getElementById('registerDetails');
  const search = document.getElementById('registerSearch');
  const count = document.getElementById('registerCount');
  if (!tree || !details || !search) return;

  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm = value => String(value ?? '').toLocaleLowerCase('de').trim();
  const list = (obj, german, english) => Array.isArray(obj?.[german]) ? obj[german] : (Array.isArray(obj?.[english]) ? obj[english] : []);
  const val = (obj, german, english) => obj?.[german] ?? obj?.[english] ?? '';
  const moduleRegisters = m => list(m, 'register', 'registers');
  const childrenOf = item => list(item, 'unterregister', 'children');
  let selected = null;

  function fields(item) {
    return [
      ['Funktion', val(item, 'funktion', 'function')],
      ['Einstellmöglichkeiten', val(item, 'einstellmoeglichkeiten', 'settings')],
      ['Hinweise', val(item, 'hinweise', 'hints')]
    ].filter(([, value]) => value !== undefined && value !== null && String(value).trim() !== '');
  }
  function pageOf(item, module) { return val(item, 'seite', 'page') || val(module, 'seite', 'page'); }
  function matches(item, query) {
    if (!query) return true;
    const haystack = [item.name, val(item,'funktion','function'), val(item,'einstellmoeglichkeiten','settings'), val(item,'hinweise','hints'), val(item,'seite','page')].join(' ').toLocaleLowerCase('de');
    return haystack.includes(query) || childrenOf(item).some(child => matches(child, query));
  }
  function nodeHtml(item, module, path, query) {
    const id = path.map(v => encodeURIComponent(v)).join('|');
    const children = childrenOf(item);
    const childMatches = children.filter(child => matches(child, query));
    const hasChildren = children.length > 0;
    const open = !!query && childMatches.length > 0;
    if (hasChildren) {
      return `<details class="register-node" data-path="${esc(id)}" ${open ? 'open' : ''}>
        <summary data-register-summary="${esc(id)}"><span>${esc(item.name)}</span></summary>
        <div class="register-children">${childMatches.map(child => nodeHtml(child, module, [...path, child.name], query)).join('')}</div>
      </details>`;
    }
    return `<button type="button" class="register-leaf ${selected?.id === id ? 'active' : ''}" data-select="${esc(id)}" aria-pressed="${selected?.id === id}">${esc(item.name)}</button>`;
  }
  function render() {
    const q = norm(search.value);
    const visibleModules = data.filter(module => !q || norm(module.name).includes(q) || moduleRegisters(module).some(reg => matches(reg, q)));
    tree.innerHTML = visibleModules.map(module => {
      const registers = moduleRegisters(module).filter(reg => matches(reg, q));
      return `<details class="register-module" data-module="${esc(module.name)}" ${q ? 'open' : ''}>
        <summary>${esc(module.name)} <span class="muted">(${registers.length})</span></summary>
        <div class="register-module-content">${registers.length ? registers.map(reg => nodeHtml(reg, module, [module.name, reg.name], q)).join('') : '<div class="register-no-data">Für dieses Modul sind noch keine Registerdaten eingetragen.</div>'}</div>
      </details>`;
    }).join('') || '<p class="muted">Keine passenden Module oder Register gefunden.</p>';
    if (count) count.textContent = `${data.length} Module geladen`;
    tree.querySelectorAll('[data-select]').forEach(button => button.addEventListener('click', () => selectPath(button.dataset.select)));
    tree.querySelectorAll('[data-register-summary]').forEach(summary => summary.addEventListener('click', () => {
      // Details des Hauptregisters direkt beim Aufklappen anzeigen; kein zusätzlicher Button nötig.
      const id = summary.dataset.registerSummary;
      requestAnimationFrame(() => {
        const node = summary.parentElement;
        if (node.open) selectPath(id, false);
      });
    }));
  }
  function findPath(encoded) {
    const parts = encoded.split('|').map(v => decodeURIComponent(v));
    const module = data.find(m => m.name === parts[0]);
    if (!module) return null;
    let item = moduleRegisters(module).find(r => r.name === parts[1]);
    if (!item) return null;
    for (let i = 2; i < parts.length; i++) {
      item = childrenOf(item).find(child => child.name === parts[i]);
      if (!item) return null;
    }
    return { module, item, parts };
  }
  function selectPath(encoded, rerender = true) {
    const found = findPath(encoded);
    if (!found) return;
    selected = { id: encoded };
    const { item, module } = found;
    const page = pageOf(item, module);
    const content = fields(item);
    details.classList.remove('detail-empty');
    details.innerHTML = `<h3>${esc(item.name)}</h3>
      ${page ? `<div class="register-meta"><span>Datenblattseite: ${esc(page)}</span></div>` : ''}
      ${content.map(([title, value]) => `<section class="register-info"><h4>${esc(title)}</h4><p>${esc(value)}</p></section>`).join('') || '<p class="muted">Für dieses Element sind noch keine Detailinformationen hinterlegt.</p>'}`;
    if (rerender) render();
    const selectedButton = tree.querySelector(`[data-select="${CSS.escape(encoded)}"]`);
    const selectedSummary = tree.querySelector(`[data-register-summary="${CSS.escape(encoded)}"]`);
    const anchor = selectedButton || selectedSummary;
    if (anchor) {
      let parent = anchor.parentElement;
      while (parent && parent !== tree) {
        if (parent.tagName === 'DETAILS') parent.open = true;
        parent = parent.parentElement;
      }
      if (selectedButton) selectedButton.classList.add('active');
      if (selectedSummary) selectedSummary.classList.add('active');
    }
  }
  search.addEventListener('input', () => { selected = null; render(); });
  render();
})();
