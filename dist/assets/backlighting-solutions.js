(() => {
  const menu = document.querySelector('header nav');
  const toggle = document.querySelector('.menu');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  document.querySelector('#year').textContent = new Date().getFullYear();
  document.addEventListener('click', event => {
    document.querySelectorAll('.product-menu[open]').forEach(item => {
      if (!item.contains(event.target)) item.open = false;
    });
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') document.querySelectorAll('.product-menu[open]').forEach(item => {
      item.open = false;
      item.querySelector('summary').focus();
    });
  });
  const dialog = document.querySelector('#bl-scene-dialog');
  document.querySelectorAll('[data-scene]').forEach(button => button.addEventListener('click', () => {
    const image = document.querySelector('#bl-dialog-image');
    image.src = button.querySelector('img').src;
    image.alt = button.querySelector('img').alt;
    document.querySelector('#bl-dialog-title').textContent = button.dataset.title;
    document.querySelector('#bl-dialog-description').textContent = button.dataset.description;
    document.querySelector('#bl-dialog-inquiry').href = '/contact?product=' + encodeURIComponent('Custom LED Backlighting — ' + button.dataset.title) + '#quote';
    dialog.showModal();
  }));
  document.querySelector('.bl-dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
})();

