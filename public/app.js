const API_URL = '/api/items';

const list = document.getElementById('items-list');
const count = document.getElementById('count');
const listMessage = document.getElementById('list-message');
const filterSelect = document.getElementById('category-filter');
const form = document.getElementById('item-form');
const formMessage = document.getElementById('form-message');

function showMessage(element, text, type) {
  element.textContent = text;
  element.className = `message ${type}`;
  element.hidden = false;
}

function hideMessage(element) {
  element.hidden = true;
}

function createCard(item) {
  const li = document.createElement('li');
  li.className = 'card';

  const badge = document.createElement('span');
  badge.className = 'badge';
  badge.textContent = item.category;

  const title = document.createElement('h3');
  title.textContent = item.title;

  const place = document.createElement('p');
  place.textContent = `Found at: ${item.foundAt}`;

  const date = document.createElement('p');
  date.textContent = `Date: ${item.dateFound}`;

  const status = document.createElement('p');
  status.className = item.claimed ? 'status claimed' : 'status waiting';
  status.textContent = item.claimed ? 'Claimed' : 'Waiting for owner';

  li.append(badge, title, place, date, status);
  return li;
}

function renderItems(items) {
  list.innerHTML = '';
  count.textContent = `(${items.length})`;

  if (items.length === 0) {
    showMessage(listMessage, 'No items found for this filter.', 'error');
    return;
  }

  hideMessage(listMessage);
  items.forEach((item) => list.append(createCard(item)));
}

async function loadItems() {
  const category = filterSelect.value;
  const url = category ? `${API_URL}?category=${encodeURIComponent(category)}` : API_URL;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      showMessage(listMessage, data.error, 'error');
      return;
    }

    renderItems(data);
  } catch (error) {
    showMessage(listMessage, 'Could not connect to the server.', 'error');
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  hideMessage(formMessage);

  const formData = new FormData(form);
  const newItem = {
    title: formData.get('title'),
    category: formData.get('category'),
    foundAt: formData.get('foundAt'),
    dateFound: formData.get('dateFound'),
    claimed: formData.get('claimed') === 'on',
  };

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newItem),
    });
    const data = await response.json();

    if (!response.ok) {
      showMessage(formMessage, data.error, 'error');
      return;
    }

    showMessage(formMessage, `"${data.title}" was added.`, 'success');
    form.reset();

    const currentFilter = filterSelect.value;
    if (!currentFilter || currentFilter === data.category) {
      hideMessage(listMessage);
      list.prepend(createCard(data));
      count.textContent = `(${list.children.length})`;
    }
  } catch (error) {
    showMessage(formMessage, 'Could not connect to the server.', 'error');
  }
});

filterSelect.addEventListener('change', loadItems);

loadItems();