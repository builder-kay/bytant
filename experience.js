(() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const impactGrid = document.querySelector('.impact-grid');
  if (impactGrid) {
    const countUp = count => {
      const target = Number(count.dataset.count);
      const suffix = count.dataset.suffix || '';
      if (reducedMotion.matches) { count.textContent = `${target}${suffix}`; return; }
      const startedAt = performance.now();
      const duration = 1250;
      const tick = now => {
        const progress = Math.min((now - startedAt) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        count.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      count.textContent = `0${suffix}`;
      requestAnimationFrame(tick);
    };
    const impactObserver = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      impactGrid.classList.add('is-counting');
      impactGrid.querySelectorAll('.impact-count').forEach(countUp);
      impactObserver.unobserve(impactGrid);
    }, { threshold: .35 });
    impactObserver.observe(impactGrid);
  }

  const progress = document.querySelector('.reading-progress');
  let scheduled = false;
  function updateProgress() {
    const distance = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${distance > 0 ? scrollY / distance : 0})`;
    scheduled = false;
  }
  addEventListener('scroll', () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(updateProgress); }
  }, { passive: true });
  addEventListener('resize', updateProgress);
  updateProgress();
})();
