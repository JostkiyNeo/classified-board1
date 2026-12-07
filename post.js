// Форма створення оголошення: живий попередній перегляд і підсумок
(function () {
  const title = document.getElementById('title');
  const prevTitle = document.getElementById('prevTitle');
  const planRadios = document.querySelectorAll('input[name="plan"]');
  const prevPlan = document.getElementById('prevPlan');
  const topLine = document.getElementById('topLine');
  const total = document.getElementById('totalSum');
  const photoInput = document.getElementById('photoInput');

  title.addEventListener('input', function () { prevTitle.textContent = title.value.trim() || 'Назва оголошення'; });

  function updatePlan() {
    const sum = Number(document.querySelector('input[name="plan"]:checked').value);
    total.textContent = sum + ' UAH';
    topLine.style.display = sum ? '' : 'none';
    prevPlan.textContent = sum ? 'Обрано ТОП-розміщення' : 'Обрано стандартне розміщення';
  }
  planRadios.forEach(r => r.addEventListener('change', updatePlan));
  updatePlan();

  photoInput.addEventListener('change', function () {
    const f = photoInput.files[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    document.getElementById('uploadedThumb').src = url;
    document.getElementById('previewPhoto').src = url;
  });

  const msg = document.getElementById('postMsg');
  document.getElementById('draftBtn').addEventListener('click', function () {
    msg.className = 'form-msg mt-3 ok';
    msg.textContent = 'Чернетку збережено.';
  });

  document.getElementById('postForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const email = document.getElementById('uemail').value.trim();
    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!title.value.trim() || !document.getElementById('price').value.trim() ||
        !document.getElementById('uname').value.trim() || !okEmail) {
      msg.className = 'form-msg mt-3 err';
      msg.textContent = 'Заповніть назву, ціну, ім\'я та коректний email.';
      return;
    }
    msg.className = 'form-msg mt-3 ok';
    msg.textContent = 'Оголошення «' + title.value.trim() + '» опубліковано. Сума до сплати: ' + total.textContent + '.';
  });
})();
