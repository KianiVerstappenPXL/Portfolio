(function () {
  const header = document.querySelector('header');
  const headerRight = header?.querySelector('.header-right');

  if (!header) return;

  // 1. Hamburger button
  const btn = document.createElement('button');
  btn.className = 'hamburger';
  btn.setAttribute('aria-label', 'Open navigation');
  btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = '<span></span><span></span><span></span>';

  if (headerRight) {
    headerRight.appendChild(btn);
  } else {
    header.appendChild(btn);
  }

  // 2. Overlay — pointer-events off by default, only on when open
  const overlay = document.createElement('div');
  overlay.className = 'nav-overlay';
  overlay.setAttribute('aria-hidden', 'true');
  overlay.style.pointerEvents = 'none'; // KEY: never block page by default
  document.body.appendChild(overlay);

  // 3. Mobile nav drawer
  const topNav = header.querySelector('.top-nav');
  const drawer = document.createElement('nav');
  drawer.className = 'mobile-nav';
  drawer.setAttribute('aria-label', 'Mobile navigation');

  if (topNav) {
    topNav.querySelectorAll('a').forEach(link => {
      drawer.appendChild(link.cloneNode(true));
    });
  }

  document.body.appendChild(drawer);

  // ── Toggle helpers ────────────────────────────────────────────────────────

  const MOBILE_BREAKPOINT = 1024;

  function isMobile() {
    return window.innerWidth < MOBILE_BREAKPOINT;
  }

  function openNav() {
    btn.classList.add('open');
    drawer.classList.add('open');
    overlay.classList.add('open');
    overlay.style.pointerEvents = 'auto'; // enable clicks on overlay when open
    btn.setAttribute('aria-expanded', 'true');
    if (isMobile()) {
      document.body.style.overflow = 'hidden';
    }
  }

  function closeNav() {
    btn.classList.remove('open');
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    overlay.style.pointerEvents = 'none'; // disable immediately on close
    btn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function toggleNav() {
    drawer.classList.contains('open') ? closeNav() : openNav();
  }

  btn.addEventListener('click', toggleNav);
  overlay.addEventListener('click', closeNav);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeNav();
  });

  drawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeNav);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) closeNav();
  });
})();