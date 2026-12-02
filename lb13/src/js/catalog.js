// Фільтрація карток каталогу за назвою.
document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.querySelector('[data-search-input]');
  const cards = Array.from(document.querySelectorAll('.catalog-card'));

  if (!searchInput || cards.length === 0) return;

  searchInput.addEventListener('input', (event) => {
    const query = event.currentTarget.value.trim().toLocaleLowerCase('uk');
    cards.forEach((card) => {
      const title = card.dataset.title || '';
      card.hidden = query.length > 0 && !title.includes(query);
    });
  });
});
