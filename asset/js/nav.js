/**
 * ProVoice Esports — Navigation (Mobile Toggle + Scroll Background)
 */
(function () {
  var nav = document.getElementById('nav');
  var toggle = document.querySelector('.nav__toggle');
  var drawer = document.getElementById('nav-drawer');
  if (!nav) return;

  /* Full background when scrolled */
  var scrollThreshold = 60;
  function updateNavBackground() {
    if (window.scrollY > scrollThreshold) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  }
  window.addEventListener('scroll', function () {
    requestAnimationFrame(updateNavBackground);
  }, { passive: true });
  updateNavBackground();

  if (!toggle || !drawer) return;

  function openMenu() {
    nav.classList.add('nav--open');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    nav.classList.remove('nav--open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function toggleMenu() {
    if (nav.classList.contains('nav--open')) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  toggle.addEventListener('click', toggleMenu);

  var closeBtn = drawer.querySelector('.nav__drawer-close');
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);

  drawer.querySelectorAll('.nav__drawer-link').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('nav--open')) {
      closeMenu();
    }
  });
})();
