(() => {
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const hero = document.querySelector('.hero');
  if (hero) {
    new IntersectionObserver(([entry]) => {
      hero.classList.toggle('hero-motion-visible', entry.isIntersecting);
    }).observe(hero);
    const syncHero = () => hero.classList.toggle('hero-motion-paused', document.hidden || document.body.matches('.modal-open, .drawer-open, .service-detail-open'));
    document.addEventListener('visibilitychange', syncHero);
    new MutationObserver(syncHero).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    syncHero();
  }

  const running = new Set();
  function enter(element, delay = 0) {
    if (preference.matches) return;
    const animation = element.animate([
      { opacity: .35, translate: '0 18px' },
      { opacity: 1, translate: '0 0' }
    ], { duration: 650, delay, easing: 'cubic-bezier(.2,.75,.25,1)', fill: 'backwards' });
    running.add(animation);
    animation.finished.catch(() => {}).finally(() => running.delete(animation));
  }
  const observer = new IntersectionObserver(entries => {
    let order = 0;
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      enter(entry.target, Math.min(order++ * 65, 195));
    });
  }, { threshold: .08 });
  // Animate the contents of transformed slider cards, not their positioning layers.
  if (!document.body.classList.contains('experience')) {
    document.querySelectorAll('.section-heading, .about-prose, .how-we-work-intro, .impact-intro, .workflow-node, .identity-card, .project-call-content, .final-call h2, .final-call > button, .footer-main, .page-intro h1, .purpose-section h2, .purpose-section .statement, .commitments li, .purpose-close').forEach(el => observer.observe(el));
  }
  document.querySelectorAll('.hero .title-line, .hero-lede, .hero-actions, .hero-youtube').forEach((el, i) => enter(el, i * 90));
  const dialog = document.querySelector('.service-detail-dialog');
  if (dialog) new MutationObserver(() => {
    if (dialog.open && !preference.matches) {
      const animation = dialog.animate([{ opacity: 0, translate: '0 20px' }, { opacity: 1, translate: '0 0' }], { duration: 300, easing: 'cubic-bezier(.2,.75,.25,1)' });
      running.add(animation);
      animation.finished.catch(() => {}).finally(() => running.delete(animation));
    }
  }).observe(dialog, { attributes: true, attributeFilter: ['open'] });
  preference.addEventListener('change', () => {
    if (preference.matches) { running.forEach(a => a.cancel()); running.clear(); }
  });
})();
