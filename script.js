const button = document.getElementById('load');
const users = document.getElementById('users');
const status = document.getElementById('status');

function createCard(user) {
  const card = document.createElement('article');
  card.className = 'card';

  const img = document.createElement('img');
  img.src = user.picture.large;
  img.alt = 'Фото користувача';
  card.appendChild(img);

  const fields = [
    ['Cell', user.cell],
    ['Country', user.location.country],
    ['Postcode', user.location.postcode]
  ];
  // У таблиці варіанта 15 postcode наведено двічі; показуємо один раз.
  fields.forEach(([label, value]) => {
    const p = document.createElement('p');
    p.textContent = `${label}: ${value}`;
    card.appendChild(p);
  });
  return card;
}

button.addEventListener('click', () => {
  button.disabled = true;
  status.textContent = 'Завантаження...';
  fetch('https://randomuser.me/api/?results=5')
    .then(response => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then(data => {
      if (!Array.isArray(data.results) || !data.results.length) {
        throw new Error('Відсутні дані користувачів');
      }
      users.replaceChildren(...data.results.map(createCard));
      status.textContent = 'Дані успішно завантажено.';
    })
    .catch(error => {
      status.textContent = `Помилка завантаження: ${error.message}. Спробуйте ще раз.`;
    })
    .finally(() => {
      button.disabled = false;
    });
});
