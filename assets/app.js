// 칩·검색 필터: [data-filter-scope] 안의 [data-item] 을 data-src / data-text 로 거른다.
document.querySelectorAll('[data-filter-scope]').forEach(scope => {
  const items = [...scope.querySelectorAll('[data-item]')];
  const chips = [...scope.querySelectorAll('.chip')];
  const box = scope.querySelector('input.search');
  const count = scope.querySelector('[data-count]');
  let src = 'all';
  const apply = () => {
    const q = (box ? box.value : '').trim().toLowerCase();
    let n = 0;
    items.forEach(it => {
      const ok = (src === 'all' || (it.dataset.src || '').split(' ').includes(src)) &&
                 (!q || (it.dataset.text || it.textContent).toLowerCase().includes(q));
      it.classList.toggle('hidden', !ok); if (ok) n++;
    });
    scope.querySelectorAll('[data-group]').forEach(g => {
      g.classList.toggle('hidden', !g.querySelector('[data-item]:not(.hidden)'));
    });
    if (count) count.textContent = n.toLocaleString();
  };
  chips.forEach(c => c.addEventListener('click', () => {
    chips.forEach(x => x.classList.remove('on')); c.classList.add('on'); src = c.dataset.src; apply();
  }));
  if (box) box.addEventListener('input', apply);
  apply();
});
