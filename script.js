// Перевірка форми підписки (є лише на головній)
const subscribeForm = document.getElementById('subscribeForm');
if (subscribeForm) {
  subscribeForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const msg = document.getElementById('formMsg');
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !emailOk) {
      msg.className = 'form-msg err';
      msg.textContent = 'Будь ласка, вкажіть ім\'я та коректний email.';
      return;
    }
    msg.className = 'form-msg ok';
    msg.textContent = 'Дякуємо, ' + name + '! Ви підписані на новини.';
    this.reset();
  });
}

// Закривати мобільне меню після кліку по пункту
document.querySelectorAll('#navMenu .nav-link').forEach(function (link) {
  link.addEventListener('click', function () {
    const menu = document.getElementById('navMenu');
    if (menu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// Безпечний доступ до localStorage
const store = {
  get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};

// Обрані оголошення (серце на картках)
(function () {
  const KEY = 'board:favs';
  let favs = [];
  try { favs = JSON.parse(store.get(KEY)) || []; } catch (e) { favs = []; }

  document.querySelectorAll('.notice-card').forEach(function (card) {
    const title = card.querySelector('h3');
    if (!title) return;
    const id = title.textContent.trim();
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'fav-btn';
    btn.innerHTML = '<i class="bi"></i>';
    function paint() {
      const on = favs.indexOf(id) !== -1;
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', on);
      btn.setAttribute('aria-label', on ? 'Прибрати з обраних' : 'Додати в обрані');
      btn.firstChild.className = on ? 'bi bi-heart-fill' : 'bi bi-heart';
    }
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      const i = favs.indexOf(id);
      if (i === -1) favs.push(id); else favs.splice(i, 1);
      store.set(KEY, JSON.stringify(favs));
      paint();
      document.dispatchEvent(new Event('favschange'));
    });
    paint();
    card.appendChild(btn);
  });
})();

// Кнопка «Вгору»
(function () {
  const up = document.createElement('button');
  up.type = 'button';
  up.className = 'to-top';
  up.setAttribute('aria-label', 'Повернутися вгору');
  up.innerHTML = '<i class="bi bi-arrow-up"></i>';
  up.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  document.body.appendChild(up);
  window.addEventListener('scroll', function () {
    up.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });
})();

// Банер про cookie
(function () {
  if (store.get('board:cookies')) return;
  const bar = document.createElement('div');
  bar.className = 'cookie-bar';
  bar.setAttribute('role', 'dialog');
  bar.setAttribute('aria-label', 'Файли cookie');
  bar.innerHTML = '<p class="mb-0">Ми використовуємо файли cookie, щоб сайт працював зручніше. Продовжуючи користуватися дошкою, ви погоджуєтеся з їх використанням.</p>' +
                  '<button type="button" class="btn btn-board btn-sm">Зрозуміло</button>';
  bar.querySelector('button').addEventListener('click', function () {
    store.set('board:cookies', '1');
    bar.remove();
  });
  document.body.appendChild(bar);
})();
