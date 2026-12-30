
const tg = window.Telegram && window.Telegram.WebApp;

if (tg) {
  tg.ready();
  tg.expand();
}

const content = document.getElementById('content');
const navButtons = document.querySelectorAll('.nav-button');
const ownerModal = document.getElementById('ownerModal');

function renderPage(page) {
  navButtons.forEach(button => {
    button.classList.toggle('active', button.dataset.page === page);
  });

  if (page === 'vacancies') {
    content.innerHTML = `
      <h2>Вакансии</h2>
      <p>Здесь будут появляться актуальные предложения о работе.</p>
      <div class="empty-note">
        Пока вакансии не добавлены. Когда подключим управление, их можно будет публиковать здесь.
      </div>
    `;
  } else {
    content.innerHTML = `
      <h2>Меню</h2>
      <p>Выберите интересующий раздел Business Hub.</p>
      <div class="empty-note">
        Здесь будут размещены услуги, предложения и полезная информация.
      </div>
    `;
  }
}

navButtons.forEach(button => {
  button.addEventListener('click', () => {
    renderPage(button.dataset.page);
  });
});

document.getElementById('ownerButton').addEventListener('click', () => {
  ownerModal.classList.remove('hidden');
  document.getElementById('ownerCode').focus();
});

document.getElementById('closeModal').addEventListener('click', () => {
  ownerModal.classList.add('hidden');
});

ownerModal.addEventListener('click', event => {
  if (event.target === ownerModal) {
    ownerModal.classList.add('hidden');
  }
});

document.getElementById('submitCode').addEventListener('click', () => {
  document.getElementById('codeHint').textContent =
    'Проверка кода пока не подключена. Для настоящей проверки нужна серверная часть.';
});

renderPage('vacancies');
