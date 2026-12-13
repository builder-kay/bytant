(() => {
  const frame = document.querySelector('.site-header .brand-logo-frame');
  const motion = frame?.querySelector('.brand-logo-motion');
  if (!frame || !motion || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (connection?.saveData || ['slow-2g', '2g'].includes(connection?.effectiveType)) return;

  const src = 'assets/img/bytant-nav-logo-animated.webp';
  const preload = new Image();
  let withinLoadWindow = true;
  const timeout = window.setTimeout(() => {
    withinLoadWindow = false;
    preload.onload = null;
  }, 3500);

  preload.onload = () => {
    window.clearTimeout(timeout);
    if (!withinLoadWindow) return;
    motion.addEventListener('load', () => frame.classList.add('is-motion-ready'), { once: true });
    motion.src = src;
    if (motion.complete && motion.naturalWidth) frame.classList.add('is-motion-ready');
  };

  preload.src = src;
})();
