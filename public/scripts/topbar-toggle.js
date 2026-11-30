(function initTopbarToggle() {
  const initTopbar = (topbar) => {
    const nav = topbar.querySelector('.nav');
    const button = topbar.querySelector('.menu-toggle');
    if (!nav || !button) return;

    const closeMenu = () => {
      nav.classList.remove('open');
      button.classList.remove('open');
      button.setAttribute('aria-expanded', 'false');
    };

    button.addEventListener('click', () => {
      const isOpen = !nav.classList.contains('open');
      nav.classList.toggle('open', isOpen);
      button.classList.toggle('open', isOpen);
      button.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

    const mql = window.matchMedia('(max-width:920px)');
    const handleChange = (event) => {
      if (!event.matches) closeMenu();
    };

    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', handleChange);
    } else if (typeof mql.addListener === 'function') {
      mql.addListener(handleChange);
    }
  };

  const run = () => document.querySelectorAll('.topbar').forEach(initTopbar);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run, { once: true });
  } else {
    run();
  }
})();
