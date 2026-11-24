(() => {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window)) return;
  const moments = [
    { selector: '#who-we-are', greeting: 'Hi!' },
    { selector: '#products', greeting: 'Take a look!' },
    { selector: '.final-call', greeting: "Let's build!" }
  ].map(moment => ({ ...moment, element: document.querySelector(moment.selector), used: false, visible: false })).filter(moment => moment.element);
  const cooldown = 75000;
  let lastShown = -Infinity;
  let appearances = 0;
  let idleTimer;
  let hideTimer;
  let host;
  let loading = false;
  let lastScroll = performance.now();
  const image = new Image();
  const busy = () => document.hidden || document.body.matches('.drawer-open, .modal-open, .service-detail-open');
  function hide() {
    clearTimeout(hideTimer);
    if (host) { host.remove(); host = null; }
  }
  function eligible(moment) {
    return moment.visible && !moment.used && !preference.matches && !busy() && !host && appearances < 3 && performance.now() - lastShown >= cooldown;
  }
  async function show(moment) {
    if (loading || !eligible(moment)) return;
    loading = true;
    image.src = 'assets/img/byte-peek.webp';
    try { await image.decode(); } catch { loading = false; return; }
    loading = false;
    if (!eligible(moment) || performance.now() - lastScroll < 1600) return;
    host = document.createElement('div');
    host.className = 'byte-peek';
    host.setAttribute('aria-hidden', 'true');
    host.innerHTML = '<span class="byte-hello"></span><div class="byte-character"><span class="byte-pose byte-smile"></span><span class="byte-pose byte-wink"></span></div>';
    host.querySelector('.byte-hello').textContent = moment.greeting;
    document.body.appendChild(host);
    moment.used = true;
    appearances++;
    lastShown = performance.now();
    hideTimer = setTimeout(hide, 6500);
  }
  function schedule() {
    clearTimeout(idleTimer);
    if (busy() || preference.matches || host || appearances >= 3) return;
    const moment = moments.find(eligible);
    if (moment) idleTimer = setTimeout(() => show(moment), Math.max(0, 1700 - (performance.now() - lastScroll)));
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const moment = moments.find(item => item.element === entry.target);
      if (moment) moment.visible = entry.isIntersecting;
    });
    schedule();
  }, { rootMargin: '-15% 0px -20% 0px', threshold: 0 });
  moments.forEach(moment => observer.observe(moment.element));
  window.addEventListener('scroll', () => { lastScroll = performance.now(); schedule(); }, { passive: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden) hide(); else schedule(); });
  new MutationObserver(() => { if (busy()) { clearTimeout(idleTimer); hide(); } else schedule(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  preference.addEventListener('change', () => { clearTimeout(idleTimer); if (preference.matches) hide(); else schedule(); });
})();
