// Фільтри, пошук і сортування в каталозі
(function () {
  const list = document.getElementById('noticeList');
  const items = Array.from(list.children);
  const input = document.getElementById('searchInput');
  const sortSel = document.getElementById('sortSelect');
  const countEl = document.getElementById('resultCount');
  const shownEl = document.getElementById('shownText');
  const emptyEl = document.getElementById('emptyMsg');
  const catBtns = document.querySelectorAll('.cat-btn');
  const favOnly = document.getElementById('onlyFav');
  let cat = 'all';

  // пошуковий запит з головної сторінки (?q=...)
  const qParam = new URLSearchParams(location.search).get('q');
  if (qParam) input.value = qParam;

  // кількість у кожній категорії
  document.querySelectorAll('[data-count]').forEach(function (el) {
    const key = el.dataset.count;
    el.textContent = key === 'all' ? items.length : items.filter(i => i.dataset.cat === key).length;
  });

  function plural(n) {
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return 'оголошення';
    return 'оголошень';
  }

  function apply() {
    const q = input.value.trim().toLowerCase();
    const kind = document.querySelector('input[name="kind"]:checked').value;
    let shown = 0;

    items.sort(function (a, b) {
      const d = a.dataset.day - b.dataset.day;
      return sortSel.value === 'new' ? -d : d;
    }).forEach(function (el) { list.appendChild(el); });

    items.forEach(function (el) {
      const okCat = cat === 'all' || el.dataset.cat === cat;
      const okQ = !q || el.textContent.toLowerCase().includes(q);
      const okKind = kind === 'all' || (kind === 'top' && el.dataset.top === '1') ||
                     (kind === 'free' && /безкоштовно/i.test(el.textContent));
      const okFav = !favOnly.checked || el.querySelector('.fav-btn.is-on');
      const visible = okCat && okQ && okKind && okFav;
      el.hidden = !visible;
      if (visible) shown++;
    });

    countEl.textContent = 'Знайдено ' + shown + ' ' + plural(shown);
    shownEl.textContent = shown ? 'Показано 1–' + shown + ' із ' + shown + ' оголошень' : 'Нічого не показано';
    emptyEl.hidden = shown !== 0;
  }

  catBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      catBtns.forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      cat = b.dataset.cat;
      apply();
    });
  });
  document.querySelectorAll('input[name="kind"]').forEach(r => r.addEventListener('change', apply));
  sortSel.addEventListener('change', apply);
  favOnly.addEventListener('change', apply);
  document.addEventListener('favschange', apply);
  input.addEventListener('input', apply);
  document.getElementById('searchForm').addEventListener('submit', function (e) { e.preventDefault(); apply(); });
  document.getElementById('resetFilters').addEventListener('click', function () {
    cat = 'all';
    catBtns.forEach(x => x.classList.toggle('active', x.dataset.cat === 'all'));
    document.getElementById('kindAll').checked = true;
    input.value = '';
    favOnly.checked = false;
    sortSel.value = 'new';
    apply();
  });

  apply();
})();
