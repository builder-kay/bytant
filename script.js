function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);

  window.setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(12px)";
    toast.style.transition = "opacity 220ms ease, transform 220ms ease";
    window.setTimeout(() => toast.remove(), 240);
  }, 2600);
}

function openWhatsApp(message) {
  const phone = "233547219998";
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener");
}

function toggleModal(modal, shouldOpen) {
  if (!modal) return;
  if (shouldOpen) modal.returnFocus = document.activeElement;
  modal.classList.toggle("hidden", !shouldOpen);
  document.body.classList.toggle("modal-open", Boolean(document.querySelector('.modal:not(.hidden)')));
  if (shouldOpen) modal.querySelector('button, a, input')?.focus();
  else if (modal.returnFocus) {
    modal.returnFocus.focus();
    modal.returnFocus = null;
  }
}

function wireModal(modalId, closeId) {
  const modal = document.getElementById(modalId);
  const close = document.getElementById(closeId);
  if (!modal) return null;

  if (close) {
    close.addEventListener("click", () => toggleModal(modal, false));
  }

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      toggleModal(modal, false);
    }
  });

  return modal;
}

const contactModal = wireModal("contact-modal", "close-contact-modal");

const menuToggle = document.getElementById("menu-toggle");
const drawer = document.getElementById("mobile-drawer");
const drawerBackdrop = document.getElementById("drawer-backdrop");
const drawerClose = document.getElementById("drawer-close");

function toggleDrawer(shouldOpen) {
  if (!drawer || !drawerBackdrop || !menuToggle) return;
  drawer.classList.toggle("is-open", shouldOpen);
  drawerBackdrop.classList.toggle("is-open", shouldOpen);
  document.body.classList.toggle("drawer-open", shouldOpen);
  drawer.setAttribute("aria-hidden", String(!shouldOpen));
  drawer.inert = !shouldOpen;
  menuToggle.setAttribute("aria-expanded", String(shouldOpen));
  if (shouldOpen) drawerClose?.focus();
  else if (drawer.contains(document.activeElement)) menuToggle.focus();
}

if (drawer) drawer.inert = true;

function closeDrawer() {
  toggleDrawer(false);
}

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    const isOpen = drawer ? drawer.classList.contains("is-open") : false;
    toggleDrawer(!isOpen);
  });
}

[drawerBackdrop, drawerClose].forEach((control) => {
  if (control) control.addEventListener("click", closeDrawer);
});

document.querySelectorAll(".drawer-links a, .drawer-brand").forEach((link) => {
  link.addEventListener("click", closeDrawer);
});

document.querySelectorAll("#nav-cta-btn, [data-open-contact]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    closeDrawer();
    toggleModal(contactModal, true);
  });
});

const copyEmailBtn = document.getElementById("copy-email-btn");
if (copyEmailBtn) {
  let feedbackTimer;
  const status = document.createElement('span');
  status.className = 'copy-email-status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  copyEmailBtn.insertAdjacentElement('afterend', status);
  copyEmailBtn.addEventListener('click', async () => {
    const email = copyEmailBtn.dataset.email || 'support@bytant.com';
    clearTimeout(feedbackTimer);
    copyEmailBtn.disabled = true;
    copyEmailBtn.textContent = 'Copying...';
    status.textContent = '';
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const input = document.createElement('input');
        input.value = email;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.opacity = '0';
        copyEmailBtn.parentElement.appendChild(input);
        try {
          input.select();
          if (!document.execCommand('copy')) throw new Error('Copy failed');
        } finally {
          input.remove();
          copyEmailBtn.focus();
        }
      }
      copyEmailBtn.textContent = 'Copied!';
      copyEmailBtn.classList.add('is-copied');
      status.textContent = 'Email copied to clipboard.';
    } catch (error) {
      copyEmailBtn.textContent = 'Try again';
      copyEmailBtn.classList.remove('is-copied');
      status.textContent = `Could not copy. Please select ${email} and copy it manually.`;
    } finally {
      copyEmailBtn.disabled = false;
      feedbackTimer = window.setTimeout(() => {
        copyEmailBtn.textContent = 'Copy email';
        copyEmailBtn.classList.remove('is-copied');
        status.textContent = '';
      }, 4000);
    }
  });
}

if (window.matchMedia) {
  window.matchMedia("(min-width: 861px)").addEventListener("change", (event) => {
    if (event.matches) closeDrawer();
  });
}

const projectInquiryForm = document.getElementById("project-inquiry-form");
if (projectInquiryForm) {
  const requestedService = new URLSearchParams(window.location.search).get("service");
  const serviceSelect = projectInquiryForm.elements.namedItem("projectType");
  if (requestedService && serviceSelect) {
    const match = [...serviceSelect.options].find(option => option.value.toLowerCase() === requestedService.toLowerCase());
    if (match) serviceSelect.value = match.value;
  }
  projectInquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(projectInquiryForm);
    const field = name => String(data.get(name) || '').replace(/\r\n?/g, '\n').trim();
    const optionalDetails = [
      ["Organization", field("organization")],
      ["WhatsApp", field("whatsapp")],
      ["Budget range", field("budget")],
      ["Expected timeline", field("timeline")],
    ].filter(([, value]) => value).map(([label, value]) => `• *${label}:* ${value}`);
    const message = [
      "*BYTANT TECHNOLOGIES | NEW INQUIRY*",
      "",
      `*Inquiry type:* ${field("inquiryType") || "Project inquiry"}`,
      "",
      "*CONTACT DETAILS*",
      `*Name:* ${field("name")}`,
      `*Email / Phone:* ${field("contact")}`,
      ...optionalDetails,
      "",
      "*AREA OF INTEREST*",
      field("projectType"),
      "",
      "*PROJECT DESCRIPTION*",
      field("summary"),
      ...(field("additionalNotes") ? ["", "*ADDITIONAL CONTEXT*", field("additionalNotes")] : []),
      "",
      "I would love to discuss the next steps. Thank you.",
    ].join("\n");
    openWhatsApp(message);
  });
}

function setupActiveNavigation() {
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"], .drawer-links a[href^="#"]'));
  if (!navLinks.length) return;

  const aboutIds = new Set([
    "mission",
    "who-we-are",
  ]);

  const trackedIds = ["home", "what-we-do", "products", "services", "open-source", ...aboutIds];
  const sections = trackedIds
    .map((id) => document.getElementById(id))
    .filter(Boolean)
    .sort((a, b) => a.offsetTop - b.offsetTop);
  if (!sections.length) return;

  function navKeyForSection(sectionId) {
    if (!sectionId || sectionId === "home") return sectionId === "home" ? "home" : null;
    if (aboutIds.has(sectionId)) return "about";
    return sectionId;
  }

  function setActiveLink(activeKey) {
    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      const key = link.dataset.nav || (href ? href.slice(1) : "");
      const isActive = Boolean(activeKey) && key === activeKey;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function updateActiveFromScroll() {
    const offset = window.innerHeight * 0.38;
    let current = null;

    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= offset) {
        current = section;
      }
    });

    // Near the very top, force Home even though #home wraps the page
    if (window.scrollY < 80) {
      current = document.getElementById("home");
    }

    setActiveLink(navKeyForSection(current ? current.id : null));
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const href = link.getAttribute("href");
      if (!href || href.length <= 1) return;
      const sectionId = href.slice(1);
      setActiveLink(navKeyForSection(sectionId));
    });
  });

  updateActiveFromScroll();
  window.addEventListener("scroll", updateActiveFromScroll, { passive: true });
  window.addEventListener("resize", updateActiveFromScroll);
  window.addEventListener("hashchange", updateActiveFromScroll);
}

setupActiveNavigation();

// Reveal effects are progressively enhanced: content stays visible unless this observer is ready.
(() => {
  const home = document.body.classList.contains("experience");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (home && !reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px 40px 0px" });
    document.querySelectorAll(".experience .reveal").forEach((element) => observer.observe(element));
    document.body.classList.add("reveal-motion-ready");
  } else if (!home && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.16 });
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
  }
})();

function setupHomeInteractions() {
  const grid = document.getElementById("product-grid");
  const filterGroup = document.querySelector(".project-filters");
  const slider = document.querySelector(".product-slider");
  if (grid && filterGroup && slider) {
    const cards = [...grid.querySelectorAll(".product-card")];
    const filters = [...filterGroup.querySelectorAll("[data-project-filter]")];
    const previous = slider.querySelector(".product-slide-prev");
    const next = slider.querySelector(".product-slide-next");
    const status = slider.querySelector(".product-slide-status");
    let visibleCards = cards;
    const updateControls = () => {
      const activeIndex = visibleCards.reduce((current, card, index) => {
        const rect = card.getBoundingClientRect();
        const trackRect = grid.getBoundingClientRect();
        return current === -1 && rect.right > trackRect.left + 24 ? index : current;
      }, -1);
      const index = Math.max(0, activeIndex);
      previous.disabled = visibleCards.length < 2 || grid.scrollLeft <= 24;
      next.disabled = visibleCards.length < 2 || grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 2;
      previous.parentElement.hidden = visibleCards.length < 2;
      status.textContent = `Product ${index + 1} of ${visibleCards.length}`;
    };
    const move = direction => {
      const card = visibleCards[0];
      if (!card) return;
      const gap = parseFloat(getComputedStyle(grid).columnGap) || 0;
      grid.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: "smooth" });
    };
    const filterProjects = category => {
      cards.forEach(card => { card.hidden = category !== "all" && !(card.dataset.services || "").split(/\s+/).includes(category); });
      visibleCards = cards.filter(card => !card.hidden);
      visibleCards.forEach((card, index) => {
        card.setAttribute("aria-roledescription", "slide");
        card.setAttribute("aria-label", `Product ${index + 1} of ${visibleCards.length}`);
      });
      filters.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.projectFilter === category)));
      grid.scrollTo({ left: 0, behavior: "auto" });
      updateControls();
    };
    previous.addEventListener("click", () => move(-1));
    next.addEventListener("click", () => move(1));
    filters.forEach(button => button.addEventListener("click", () => filterProjects(button.dataset.projectFilter)));
    grid.addEventListener("scroll", updateControls, { passive: true });
    let drag = null;
    let suppressClick = false;
    grid.addEventListener("dragstart", event => event.preventDefault());
    grid.addEventListener("pointerdown", event => {
      if (event.pointerType === "touch" || event.button !== 0 || event.target.closest("a, button")) return;
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY, scrollLeft: grid.scrollLeft, moved: false };
    });
    grid.addEventListener("pointermove", event => {
      if (!drag || drag.id !== event.pointerId) return;
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      if (!drag.moved && Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) { drag = null; return; }
      if (Math.abs(dx) > 5) {
        drag.moved = true;
        grid.setPointerCapture(event.pointerId);
        suppressClick = true;
        grid.scrollLeft = drag.scrollLeft - dx;
      }
    });
    const endDrag = event => {
      if (!drag || drag.id !== event.pointerId) return;
      if (grid.hasPointerCapture(event.pointerId)) grid.releasePointerCapture(event.pointerId);
      drag = null;
      if (suppressClick) setTimeout(() => { suppressClick = false; }, 0);
    };
    grid.addEventListener("pointerup", endDrag);
    grid.addEventListener("pointercancel", endDrag);
    grid.addEventListener("click", event => {
      if (!suppressClick) return;
      event.preventDefault();
      event.stopPropagation();
      suppressClick = false;
    }, true);
    grid.addEventListener("keydown", event => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      move(event.key === "ArrowRight" ? 1 : -1);
    });
    grid.addEventListener("wheel", event => {
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      const atStart = grid.scrollLeft <= 0;
      const atEnd = grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 1;
      if ((event.deltaY < 0 && atStart) || (event.deltaY > 0 && atEnd)) return;
      event.preventDefault();
      grid.scrollLeft += event.deltaY;
    }, { passive: false });
    filterProjects("all");
    window.addEventListener("resize", updateControls);
  }

  const tablist = document.querySelector(".audience-tabs[role=tablist]");
  if (tablist) {
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    const activate = (tab, focus = false) => {
      tabs.forEach((item) => {
        const selected = item === tab;
        item.setAttribute("aria-selected", String(selected));
        item.tabIndex = selected ? 0 : -1;
        const panel = document.getElementById(item.getAttribute("aria-controls"));
        if (panel) panel.hidden = !selected;
      });
      if (focus) tab.focus();
    };
    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activate(tab));
      tab.addEventListener("keydown", (event) => {
        let next = index;
        if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = tabs.length - 1;
        else return;
        event.preventDefault();
        activate(tabs[next], true);
      });
    });
  }
}
setupHomeInteractions();

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  closeDrawer();
  toggleModal(contactModal, false);
});

// Keep only the mobile menu control visible once the visitor leaves the top.
(() => {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const mobile = window.matchMedia('(max-width: 860px)');
  let scheduled = false;
  function update() {
    header.classList.toggle('is-mobile-scrolled', mobile.matches && window.scrollY > 48);
    scheduled = false;
  }
  window.addEventListener('scroll', () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(update); }
  }, { passive: true });
  mobile.addEventListener('change', update);
  update();
})();

// Keep keyboard navigation inside the open mobile menu.
if (drawer) drawer.addEventListener('keydown', event => {
  if (event.key !== 'Tab' || !drawer.classList.contains('is-open')) return;
  const focusable = [...drawer.querySelectorAll('a[href], button:not([disabled])')];
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
});
