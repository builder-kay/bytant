(() => {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  if (preference.matches) return;
  const key = 'bytant-byte-greeting';
  try { if (sessionStorage.getItem(key)) return; } catch {}
  let shown = false;
  let timer;
  let host;
  const busy = () => document.hidden || document.body.matches('.drawer-open, .modal-open, .service-detail-open');
  function hide() {
    clearTimeout(timer);
    if (host) { host.remove(); host = null; }
  }
  async function show() {
    if (shown || busy() || preference.matches) return;
    shown = true;
    const image = new Image();
    image.src = 'assets/img/byte-peek.webp';
    try { await image.decode(); } catch { return; }
    if (busy() || preference.matches) { shown = false; return; }
    host = document.createElement('div');
    host.className = 'byte-peek';
    host.setAttribute('aria-hidden', 'true');
    host.innerHTML = '<span class="byte-hello">Hi!</span><div class="byte-character"><span class="byte-pose byte-smile"></span><span class="byte-pose byte-wink"></span></div>';
    document.body.appendChild(host);
    try { sessionStorage.setItem(key, '1'); } catch {}
    timer = setTimeout(hide, 6500);
    window.removeEventListener('scroll', onScroll);
  }
  function onScroll() {
    if (scrollY < Math.max(350, innerHeight * .7) || shown) return;
    clearTimeout(timer);
    timer = setTimeout(show, 350);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden) hide(); });
  new MutationObserver(() => { if (busy()) hide(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  preference.addEventListener('change', () => { if (preference.matches) { hide(); window.removeEventListener('scroll', onScroll); } });
})();
