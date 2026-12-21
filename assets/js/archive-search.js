/* Filter the existing archive in place; no external service or data needed. */
(function () {
  const search = document.querySelector('[data-archive-search]');
  const archive = document.querySelector('#main .archive');
  if (!search || !archive) return;
  const input = search.querySelector('input');
  const clear = search.querySelector('button');
  const status = search.querySelector('[role="status"]');
  const normalize = value => value.normalize('NFKC').toLocaleLowerCase().trim();
  const entries = Array.from(archive.querySelectorAll('.list__item')).map(node => ({
    node, text: normalize(node.textContent).replace(/\s+/g, ' ')
  }));
  const groups = Array.from(archive.querySelectorAll('.publication-group')).map(node => ({
    node, count: node.querySelector('.publication-count'), open: node.open,
    entries: entries.filter(entry => node.contains(entry.node))
  }));
  const years = Array.from(archive.querySelectorAll('.archive__subtitle')).map(node => {
    const items = [];
    for (let item = node.nextElementSibling; item && !item.matches('.archive__subtitle'); item = item.nextElementSibling) {
      if (item.matches('.list__item')) items.push(item);
    }
    return { node, items };
  });
  let searching = false;

  function filter() {
    const query = normalize(input.value);
    const terms = query ? query.split(/\s+/) : [];
    const active = terms.length > 0;
    if (active && !searching) groups.forEach(group => { group.open = group.node.open; });
    let matches = 0;
    entries.forEach(entry => {
      const visible = terms.every(term => entry.text.includes(term));
      entry.node.hidden = !visible;
      if (visible) matches++;
    });
    groups.forEach(group => {
      const count = group.entries.filter(entry => !entry.node.hidden).length;
      group.node.hidden = active && count === 0;
      if (group.count) group.count.textContent = '(' + count + ')';
      if (active) group.node.open = count > 0;
      else if (searching) group.node.open = group.open;
    });
    years.forEach(year => { year.node.hidden = active && !year.items.some(item => !item.hidden); });
    clear.hidden = !input.value;
    status.textContent = !active ? '' : matches ? '검색 결과 ' + matches + '개' : '검색 결과가 없습니다.';
    searching = active;
  }

  function revealEntry() {
    if (!location.hash.startsWith('#entry-')) return;
    const entry = document.getElementById(location.hash.slice(1));
    if (!entry || !archive.contains(entry)) return;
    if (searching) { input.value = ''; filter(); }
    const group = entry.closest('.publication-group');
    if (group) group.open = true;
    requestAnimationFrame(() => entry.scrollIntoView({ block: 'start' }));
  }
  if (entries.length) search.hidden = false;
  input.addEventListener('input', filter);
  function reset() { input.value = ''; filter(); input.focus(); }
  clear.addEventListener('click', reset);
  input.addEventListener('keydown', event => {
    if (event.key === 'Escape') { event.preventDefault(); reset(); }
  });
  window.addEventListener('hashchange', revealEntry);
  if (location.hash) {
    if (document.readyState === 'complete') revealEntry();
    else window.addEventListener('load', revealEntry, { once: true });
  }
})();
