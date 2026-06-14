  const locations = {
    'Алтайский край': 'База «Озеро Красилово», с. Озеро-Красилово, ул. Пушкина д. 1',
    'Красноярский край': 'Парк-отель «Чайка», с. Ключи, Пионерская долина, 5',
    'Республика Тыва': 'Туристический центр «Азас», с. Тоора-Хем, ул. Ленина 5'
  };

  const serviceNames = {
    2500: '🍽 Питание',
    3200: '🎭 Аниматоры',
    4000: '🎤 Ведущий',
    1500: '🚕 Детское такси'
  };

  document.getElementById('region').addEventListener('change', function () {
    const loc = document.getElementById('location');
    const val = this.value;
    if (val && locations[val]) {
      loc.innerHTML = `<option value="${locations[val]}">${locations[val]}</option>`;
    } else {
      loc.innerHTML = '<option value="">— Сначала выберите регион —</option>';
    }
    updateSummary();
  });

  function fmt(n) {
    return n.toLocaleString('ru-RU') + ' ₽';
  }

  function formatDate(str) {
    if (!str) return '—';
    const [y, m, d] = str.split('-');
    return `${d}.${m}.${y}`;
  }

  function updateSummary() {
    const region   = document.getElementById('region').value;
    const location = document.getElementById('location').value;
    const date     = document.getElementById('event-date').value;
    const guests   = document.getElementById('guests').value;
    const base     = parseInt(document.getElementById('base-price').value) || 0;

    document.getElementById('s-region').textContent   = region   || '—';
    document.getElementById('s-location').textContent = location ? location.split(',')[0] : '—';
    document.getElementById('s-date').textContent     = formatDate(date);
    document.getElementById('s-guests').textContent   = guests ? guests + ' чел.' : '—';
    document.getElementById('s-base').textContent     = base ? fmt(base) : '—';

    const checkboxes = document.querySelectorAll('.service-option input[type="checkbox"]');
    let extras = 0;
    let serviceHTML = '';

    checkboxes.forEach(cb => {
      if (cb.checked) {
        const price = parseInt(cb.value);
        extras += price;
        serviceHTML += `
          <div class="summary-row service-row">
            <span class="label">${serviceNames[price]}</span>
            <span class="value">от ${fmt(price)}</span>
          </div>`;
      }
    });

    if (serviceHTML) {
      document.getElementById('services-summary').innerHTML = `
        <div style="font-family:'Nunito',sans-serif;font-weight:700;font-size:.78rem;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin-bottom:.5rem;">Доп. услуги</div>
        ${serviceHTML}`;
    } else {
      document.getElementById('services-summary').innerHTML = '';
    }

    const total = base + extras;
    document.getElementById('total').textContent = total > 0 ? fmt(total) : '0 ₽';
  }

  function submitBooking() {
    const email = document.getElementById('email').value.trim();
    const region = document.getElementById('region').value;
    const date = document.getElementById('event-date').value;
    const base = document.getElementById('base-price').value;

    if (!region) { alert('Пожалуйста, выберите регион.'); return; }
    if (!date)   { alert('Пожалуйста, укажите дату мероприятия.'); return; }
    if (!base)   { alert('Пожалуйста, укажите базовую стоимость.'); return; }
    if (!email)  { alert('Пожалуйста, введите email для подтверждения.'); return; }

    document.getElementById('success-overlay').classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  document.getElementById('success-overlay').addEventListener('click', function (e) {
    if (e.target === this) {
      this.classList.remove('show');
      document.body.style.overflow = '';
    }
  });