/* Main portfolio interactions — Deva Harsha Veerla */
(function () {
  'use strict';

  const navbar = document.getElementById('siteNavbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navBackdrop = document.getElementById('navBackdrop');
  const scrollProgress = document.getElementById('scrollProgress');

  // ── Scroll progress & navbar glass transition ──
  function handleScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (navbar) {
      navbar.classList.toggle('is-scrolled', y > 36);
    }
    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;
      scrollProgress.style.width = pct + '%';
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // ── Mobile navigation drawer ──
  function setMenuOpen(open) {
    if (!navLinks || !navToggle) return;
    navLinks.classList.toggle('is-open', open);
    navToggle.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    if (navBackdrop) navBackdrop.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-locked', open);
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.contains('is-open');
      setMenuOpen(!isOpen);
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
    if (navBackdrop) {
      navBackdrop.addEventListener('click', () => setMenuOpen(false));
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    });
  }

  // ── Cinematic scroll reveals ──
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length > 0) {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    } else {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      revealEls.forEach((el) => observer.observe(el));
    }
  }

  // ── Works gallery filter & live search ──
  const worksGrid = document.getElementById('worksGrid');
  if (worksGrid) {
    const cards = Array.from(worksGrid.querySelectorAll('.work-card'));
    const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
    const searchInput = document.getElementById('worksSearch');
    const countLabel = document.getElementById('worksCount');
    const emptyState = document.getElementById('worksEmpty');
    const resetBtn = document.getElementById('worksReset');

    let activeFilter = 'all';

    function applyWorksFilter() {
      const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
      let visible = 0;

      cards.forEach((card) => {
        const group = card.getAttribute('data-group') || '';
        const text = (card.getAttribute('data-search') || card.textContent || '').toLowerCase();
        const matchesGroup = activeFilter === 'all' || group === activeFilter;
        const matchesQuery = !query || text.includes(query);
        const show = matchesGroup && matchesQuery;

        card.hidden = !show;
        if (show) visible += 1;
      });

      if (countLabel) {
        countLabel.textContent = `Showing ${visible} of ${cards.length} stories`;
      }
      if (emptyState) {
        emptyState.hidden = visible > 0;
      }
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.getAttribute('data-filter') || 'all';
        filterButtons.forEach((b) => {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-pressed', String(b === btn));
        });
        applyWorksFilter();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', applyWorksFilter);
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeFilter = 'all';
        if (searchInput) searchInput.value = '';
        filterButtons.forEach((b) => {
          const isAll = b.getAttribute('data-filter') === 'all';
          b.classList.toggle('is-active', isAll);
          b.setAttribute('aria-pressed', String(isAll));
        });
        applyWorksFilter();
      });
    }

    applyWorksFilter();
  }

  // ── Contact form progressive enhancement (AJAX + validation feedback) ──
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const statusBox = document.getElementById('contactStatus');
    const submitBtn = contactForm.querySelector('button[type="submit"]');

    function clearFieldErrors() {
      contactForm.querySelectorAll('.field-error').forEach((el) => {
        el.textContent = '';
      });
      contactForm.querySelectorAll('.has-error').forEach((el) => {
        el.classList.remove('has-error');
      });
    }

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearFieldErrors();

      if (statusBox) {
        statusBox.hidden = true;
        statusBox.className = 'form-status';
        statusBox.textContent = '';
      }

      const originalLabel = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }

      const payload = {
        name: contactForm.elements.name.value,
        email: contactForm.elements.email.value,
        subject: contactForm.elements.subject.value,
        message: contactForm.elements.message.value,
        website: contactForm.elements.website ? contactForm.elements.website.value : ''
      };

      try {
        const res = await fetch('/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            'X-Requested-With': 'fetch'
          },
          body: JSON.stringify(payload)
        });

        const data = await res.json();

        if (!res.ok || !data.ok) {
          if (data.errors) {
            Object.entries(data.errors).forEach(([field, msg]) => {
              const errEl = contactForm.querySelector(`[data-error-for="${field}"]`);
              const inputEl = contactForm.elements[field];
              if (errEl) errEl.textContent = msg;
              if (inputEl && inputEl.closest('.form-group')) {
                inputEl.closest('.form-group').classList.add('has-error');
              }
            });
          }
          if (statusBox) {
            statusBox.hidden = false;
            statusBox.className = 'form-status is-error';
            statusBox.textContent = 'Please check the highlighted fields and try again.';
          }
          return;
        }

        contactForm.reset();
        if (statusBox) {
          statusBox.hidden = false;
          statusBox.className = 'form-status is-success';
          statusBox.textContent = data.message || 'Your message has been delivered.';
        }
      } catch (err) {
        // Fallback to standard form submit if fetch fails unexpectedly
        contactForm.submit();
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalLabel;
        }
      }
    });
  }
})();
