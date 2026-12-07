// Галерея, кнопки «Зберегти / Поділитися» та форма повідомлення
(function () {
  const main = document.getElementById('mainPhoto');
  const counter = document.getElementById('photoCount');
  const thumbs = document.querySelectorAll('.thumb');

  thumbs.forEach(function (t, i) {
    t.addEventListener('click', function () {
      thumbs.forEach(x => x.classList.remove('active'));
      t.classList.add('active');
      main.src = t.dataset.src;
      counter.textContent = (i + 1) + ' / ' + thumbs.length;
    });
  });

  const saveBtn = document.getElementById('saveBtn');
  saveBtn.addEventListener('click', function () {
    const on = saveBtn.classList.toggle('is-on');
    saveBtn.querySelector('span').textContent = on ? 'Збережено' : 'Зберегти';
    saveBtn.querySelector('i').className = on ? 'bi bi-bookmark-fill' : 'bi bi-bookmark';
  });

  document.getElementById('shareBtn').addEventListener('click', function () {
    const span = this.querySelector('span');
    const done = function () { span.textContent = 'Скопійовано'; setTimeout(() => span.textContent = 'Поділитися', 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done, done); else done();
  });

  document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('cName').value.trim();
    const msg = document.getElementById('cMsg').value.trim();
    const st = document.getElementById('cStatus');
    if (!name || !msg) { st.className = 'form-msg mt-3 err'; st.textContent = 'Заповніть ім\'я та повідомлення.'; return; }
    st.className = 'form-msg mt-3 ok';
    st.textContent = 'Повідомлення надіслано. Вероніка відповість на ваш email.';
    this.reset();
  });
})();
