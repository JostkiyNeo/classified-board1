// Реєстрація: показ пароля, індикатор надійності, перевірка форми
(function () {
  const form = document.getElementById('registerForm');
  if (!form) return;

  const pass = document.getElementById('regPass');
  const pass2 = document.getElementById('regPass2');
  const matchErr = document.getElementById('matchErr');
  const msg = document.getElementById('regMsg');
  const strength = document.querySelector('.strength');
  const strengthText = document.getElementById('strengthText');

  // Показати / сховати пароль
  document.querySelectorAll('.pass-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const input = document.getElementById(btn.dataset.target);
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.querySelector('i').className = show ? 'bi bi-eye-slash' : 'bi bi-eye';
      btn.setAttribute('aria-label', show ? 'Сховати пароль' : 'Показати пароль');
    });
  });

  // Надійність пароля
  const labels = ['Дуже слабкий', 'Слабкий', 'Нормальний', 'Добрий', 'Надійний'];
  function score(v) {
    let s = 0;
    if (v.length >= 8) s++;
    if (/[a-zа-яіїєґ]/.test(v) && /[A-ZА-ЯІЇЄҐ]/.test(v)) s++;
    if (/\d/.test(v)) s++;
    if (/[^\w\s]/.test(v) || v.length >= 12) s++;
    return s;
  }
  pass.addEventListener('input', function () {
    const s = pass.value ? score(pass.value) : 0;
    strength.dataset.level = s;
    strengthText.textContent = pass.value ? 'Надійність: ' + labels[s].toLowerCase() : 'Використайте літери, цифри та символи.';
    checkMatch();
  });

  function checkMatch() {
    const bad = pass2.value.length > 0 && pass.value !== pass2.value;
    pass2.setCustomValidity(bad ? 'mismatch' : '');
    pass2.classList.toggle('is-invalid', bad);
    return !bad;
  }
  pass2.addEventListener('input', checkMatch);

  // Прибирати червону рамку під час виправлення
  form.querySelectorAll('input, select').forEach(function (el) {
    el.addEventListener('input', function () {
      if (el !== pass2) el.classList.toggle('is-invalid', !el.checkValidity());
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    checkMatch();
    let ok = true;
    form.querySelectorAll('input[required], select[required]').forEach(function (el) {
      const valid = el.checkValidity();
      el.classList.toggle('is-invalid', !valid);
      if (!valid) ok = false;
    });
    if (!ok) {
      msg.className = 'form-msg err mt-3 mb-0';
      msg.textContent = 'Перевірте виділені поля та спробуйте ще раз.';
      const first = form.querySelector('.is-invalid');
      if (first) first.focus();
      return;
    }
    const name = document.getElementById('regName').value.trim();
    msg.className = 'form-msg ok mt-3 mb-0';
    msg.textContent = 'Вітаємо, ' + name + '! Акаунт створено. Перевірте пошту, щоб підтвердити email.';
    // Тут можна відправити дані на сервер: fetch('/api/register', { method: 'POST', body: new FormData(form) })
    form.reset();
    strength.dataset.level = 0;
    strengthText.textContent = 'Використайте літери, цифри та символи.';
  });
})();
