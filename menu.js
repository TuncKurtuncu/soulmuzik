(function () {
  function setOpen(open) {
    var button = document.getElementById('menu-toggle');
    var menu = document.getElementById('site-menu');
    if (!button || !menu) return;
    menu.classList.toggle('is-open', open);
    button.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
    button.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
  }

  document.addEventListener('click', function (event) {
    var toggle = event.target.closest('#menu-toggle');
    if (toggle) {
      setOpen(!toggle.classList.contains('is-open'));
      return;
    }
    if (event.target.closest('#site-menu a')) {
      setOpen(false);
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') setOpen(false);
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 720) setOpen(false);
  });
})();
