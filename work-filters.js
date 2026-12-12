(() => {
  const buttons = [...document.querySelectorAll('[data-work-filter]')];
  const items = [...document.querySelectorAll('[data-work-type]')];
  const note = document.querySelector('[data-client-note]');
  const rail = document.querySelector('.project-slider');
  const position = document.querySelector('[data-work-position]');
  const prev = document.querySelector('[data-work-scroll="prev"]');
  const next = document.querySelector('[data-work-scroll="next"]');
  if (!buttons.length || !items.length) return;
  let suppressClickUntil = 0;
  let drag = null;

  const visibleItems = () => rail
    ? [...rail.children].filter(item => !item.hidden)
    : items.filter(item => !item.hidden);
  const itemOffset = item => item.getBoundingClientRect().left - rail.getBoundingClientRect().left + rail.scrollLeft;
  function syncRailControls() {
    if (!rail) return;
    const visible = visibleItems();
    const target = rail.scrollLeft + Math.min(rail.clientWidth * .35, 260);
    let current = visible.findIndex(item => itemOffset(item) + item.offsetWidth * .55 >= target);
    if (current < 0) current = Math.max(0, visible.length - 1);
    if (position) position.textContent = String(current + 1).padStart(2, '0') + ' / ' + String(visible.length).padStart(2, '0');
    if (prev) prev.disabled = !visible.length || rail.scrollLeft <= 3;
    if (next) next.disabled = !visible.length || rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 3;
  }

  function moveRail(direction) {
    if (!rail) return;
    const visible = visibleItems();
    const current = visible.findIndex(item => itemOffset(item) + item.offsetWidth > rail.scrollLeft + 12);
    const index = direction > 0
      ? Math.min(visible.length - 1, Math.max(0, current + 1))
      : Math.max(0, current <= 0 ? 0 : current - 1);
    const target = visible[index];
    if (target) rail.scrollTo({ left: itemOffset(target), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  if (rail) {
    rail.addEventListener('scroll', () => requestAnimationFrame(syncRailControls), { passive: true });
    window.addEventListener('resize', syncRailControls);
    rail.addEventListener('keydown', event => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft' || event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        const visible = visibleItems();
        if (!visible.length) return;
        let index = visible.findIndex(item => itemOffset(item) + item.offsetWidth > rail.scrollLeft + 12);
        if (index < 0) index = visible.length - 1;
        if (event.key === 'ArrowRight') index = Math.min(visible.length - 1, index + 1);
        if (event.key === 'ArrowLeft') index = Math.max(0, index - 1);
        if (event.key === 'Home') index = 0;
        if (event.key === 'End') index = visible.length - 1;
        rail.scrollTo({ left: itemOffset(visible[index]), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      }
    });
    rail.addEventListener('pointerdown', event => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      drag = { x: event.clientX, scroll: rail.scrollLeft, moved: false };
    });
    window.addEventListener('pointermove', event => {
      if (!drag) return;
      const delta = event.clientX - drag.x;
      if (Math.abs(delta) > 5) {
        drag.moved = true;
        rail.dataset.dragging = 'true';
        rail.scrollLeft = drag.scroll - delta;
        event.preventDefault();
      }
    }, { passive: false });
    const stopDragging = () => {
      if (!drag) return;
      if (drag.moved) suppressClickUntil = Date.now() + 250;
      drag = null;
      delete rail.dataset.dragging;
      syncRailControls();
    };
    window.addEventListener('pointerup', stopDragging);
    window.addEventListener('pointercancel', stopDragging);
    rail.addEventListener('click', event => {
      if (Date.now() < suppressClickUntil) {
        event.preventDefault();
        event.stopPropagation();
      }
    }, true);
  }
  if (prev) prev.addEventListener('click', () => moveRail(-1));
  if (next) next.addEventListener('click', () => moveRail(1));
  const available = new Set(items.map(item => item.dataset.workType));
  const availableServices = new Set(items.flatMap(item => (item.dataset.workServices || '').split(/\s+/).filter(Boolean)));
  buttons.forEach(button => {
    const category = button.dataset.workFilter;
    if (category !== 'all' && !available.has(category) && !availableServices.has(category)) button.hidden = true;
    button.addEventListener('click', () => {
      items.forEach(item => {
        const services = (item.dataset.workServices || '').split(/\s+/);
        item.hidden = category !== 'all' && item.dataset.workType !== category && !services.includes(category);
      });
      buttons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
      if (note) note.hidden = category !== 'client';
      if (rail && items.some(item => item.closest('.project-slider') === rail)) rail.scrollTo({ left: 0, behavior: 'auto' });
      requestAnimationFrame(syncRailControls);
    });
  });
  requestAnimationFrame(syncRailControls);
})();
