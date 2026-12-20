// Mobile menu and Services sub-menu. Everything else on the site is plain HTML/CSS.
(function () {
  var body = document.body;
  var toggle = document.querySelector('.menu-toggle');
  var folder = document.querySelector('.has-sub');
  var subToggle = document.querySelector('.sub-toggle');

  function setSub(open) {
    folder.classList.toggle('open', open);
    subToggle.setAttribute('aria-expanded', String(open));
  }
  function setMenu(open) {
    body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (!open) setSub(false);
  }

  toggle.addEventListener('click', function () { setMenu(!body.classList.contains('menu-open')); });
  subToggle.addEventListener('click', function () { setSub(!folder.classList.contains('open')); });
  document.querySelector('.sub-back button').addEventListener('click', function () { setSub(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  window.matchMedia('(min-width: 800px)').addEventListener('change', function () { setMenu(false); });
})();
