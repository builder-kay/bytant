(() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const impactGrid = document.querySelector('.impact-grid');
  const countUp = count => {
    const rawTarget = count.dataset.countTarget;
    if (!rawTarget || !/^\d+(?:\.\d+)?$/.test(rawTarget)) return;
    const target = Number(rawTarget);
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
  if (impactGrid && 'IntersectionObserver' in window) {
    const impactObserver = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      impactGrid.querySelectorAll('.impact-count').forEach(countUp);
      impactObserver.unobserve(impactGrid);
    }, { threshold: .35 });
    impactObserver.observe(impactGrid);
  }

  const workflow = document.querySelector('#mission .build-workflow');
  if (workflow) {
    let frame = 0;
    const updateTimeline = () => {
      frame = 0;
      if (reducedMotion.matches) { workflow.style.setProperty('--timeline-progress', '92%'); return; }
      const bounds = workflow.getBoundingClientRect();
      const span = window.innerHeight + bounds.height;
      const progress = Math.max(0, Math.min(1, (window.innerHeight - bounds.top) / span));
      workflow.style.setProperty('--timeline-progress', `${(progress * 92).toFixed(2)}%`);
    };
    const scheduleTimeline = () => { if (!frame) frame = requestAnimationFrame(updateTimeline); };
    addEventListener('scroll', scheduleTimeline, { passive: true });
    addEventListener('resize', scheduleTimeline);
    reducedMotion.addEventListener?.('change', scheduleTimeline);
    updateTimeline();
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
