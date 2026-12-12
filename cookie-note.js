(() => {
  const key = 'bytant-cookie-joke-dismissed';
  try { if (sessionStorage.getItem(key)) return; } catch {}
  let note;
  let dismissed = false;
  const busy = () => document.hidden || document.body.matches('.drawer-open, .modal-open, .service-detail-open') || document.querySelector('.byte-peek');
  function dismiss() {
    dismissed = true;
    try { sessionStorage.setItem(key, '1'); } catch {}
    if (note) note.remove();
    document.body.classList.remove("cookie-note-visible");
    observer.disconnect();
  }
  function show() {
    if (dismissed) return;
    if (note) { note.hidden = !!busy(); document.body.classList.toggle("cookie-note-visible", !note.hidden); return; }
    if (busy()) return;
    note = document.createElement('aside');
    note.className = 'cookie-note';
    note.setAttribute('aria-label', 'A quick note about cookies');
    note.innerHTML = '<div class="cookie-note-copy"><strong>Our CEO ate all the cookies.</strong><p>No tracking cookies here. Just a team building for Africa.</p></div><div class="cookie-note-actions"><button type="button">Fair enough</button><a href="privacy.html">Privacy</a></div>';
    note.querySelector('button').addEventListener('click', dismiss);
    document.body.appendChild(note);
    document.body.classList.add("cookie-note-visible");
  }
  const observer = new MutationObserver(show);
  setTimeout(() => {
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'], childList: true });
    document.addEventListener('visibilitychange', show);
    show();
  }, 4500);
})();
