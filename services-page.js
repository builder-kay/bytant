(() => {
  const timeline = document.querySelector('.steps-list');
  if (!timeline || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('services-motion-ready');

  if (!('IntersectionObserver' in window)) {
    timeline.classList.add('is-in-view');
    return;
  }

  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    timeline.classList.add('is-in-view');
    observer.disconnect();
  }, { threshold: 0.3 });
  observer.observe(timeline);
})();
