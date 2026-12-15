(() => {
  const menu = document.querySelector('#portfolio-masthead details');
  if (!menu) return;
  const trigger = menu.querySelector('summary');
  const closeOutside = event => {
    if (!menu.contains(event.target)) menu.open = false;
  };
  document.addEventListener('pointerdown', closeOutside);
  document.addEventListener('focusin', closeOutside);
  menu.addEventListener('keydown', event => {
    if (menu.open && event.key === 'Escape') {
      event.preventDefault();
      menu.open = false;
      trigger.focus();
    }
  });
  addEventListener('pageshow', () => { menu.open = false; });
})();
