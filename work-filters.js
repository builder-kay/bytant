(() => {
  const buttons = [...document.querySelectorAll('[data-work-filter]')];
  const items = [...document.querySelectorAll('[data-work-type]')];
  const note = document.querySelector('[data-client-note]');
  if (!buttons.length || !items.length) return;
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
    });
  });
})();
