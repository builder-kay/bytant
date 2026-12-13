(() => {
  const header = document.querySelector('.site-header');
  const drawer = document.querySelector('.mobile-drawer');
  const backdrop = document.querySelector('.drawer-backdrop');
  const toggle = header?.querySelector('.menu-toggle');
  const close = drawer?.querySelector('.drawer-close');
  if (!header || !drawer || !backdrop || !toggle) return;
  const mobile = matchMedia('(max-width: 860px)');
  let scheduled = false;

  function setOpen(open) {
    drawer.classList.toggle('is-open', open);
    backdrop.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    drawer.inert = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    document.body.classList.toggle('drawer-open', open);
    if (open) close?.focus();
    else if (drawer.contains(document.activeElement)) toggle.focus();
  }
  function updateScrollState() {
    header.classList.toggle('is-mobile-scrolled', mobile.matches && window.scrollY > 48);
    scheduled = false;
  }
  toggle.addEventListener('click', () => setOpen(!drawer.classList.contains('is-open')));
  close?.addEventListener('click', () => setOpen(false));
  backdrop.addEventListener('click', () => setOpen(false));
  drawer.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && drawer.classList.contains('is-open')) setOpen(false);
    if (event.key !== 'Tab' || !drawer.classList.contains('is-open')) return;
    const focusable = [...drawer.querySelectorAll('a[href], button:not([disabled])')];
    const first = focusable[0], last = focusable.at(-1);
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  window.addEventListener('scroll', () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(updateScrollState); }
  }, { passive: true });
  mobile.addEventListener('change', updateScrollState);
  updateScrollState();
})();
