// Керування мобільним меню та панеллю пошуку.
document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const mainMenu = document.querySelector('[data-main-menu]');
  const searchToggle = document.querySelector('[data-search-toggle]');
  const searchPanel = document.querySelector('[data-search-panel]');
  const searchInput = document.querySelector('[data-search-input]');

  if (menuToggle && mainMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainMenu.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mainMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainMenu.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if (searchPanel) {
    searchPanel.addEventListener('submit', (event) => event.preventDefault());
  }

  if (searchToggle && searchPanel) {
    searchToggle.addEventListener('click', () => {
      const isHidden = searchPanel.hasAttribute('hidden');
      searchPanel.toggleAttribute('hidden', !isHidden);
      if (isHidden && searchInput) searchInput.focus();
    });
  }
});
