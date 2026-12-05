/* ==========================================================================
   VICEVALE STUDIO — Navigation, Dropdowns, Forms, FAQs, Blog Search & TOC
   ========================================================================== */

(function initViceMain() {
  // Global reusable form validator
  window.bindViceFormValidation = function bindViceFormValidation(form, onSuccessCallback) {
    if (!form || form.dataset.bound === '1') return;
    form.dataset.bound = '1';

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;
      const statusEl = form.querySelector('.form-status');
      const fields = form.querySelectorAll('input, select, textarea');

      fields.forEach((field) => {
        const group = field.closest('.form-group');
        const errEl = group ? group.querySelector('.form-error') : null;
        let msg = '';
        const val = field.value.trim();

        if (field.hasAttribute('required') && !val) {
          msg = 'This field is required.';
        } else if (field.type === 'email' && val) {
          const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
          if (!emailOk) msg = 'Please enter a valid email address.';
        } else if (field.type === 'tel' && val) {
          const digits = val.replace(/\D/g, '');
          if (digits.length < 7) msg = 'Please enter a valid phone number.';
        } else if (field.type === 'url' && val) {
          try {
            new URL(val.startsWith('http') ? val : `https://${val}`);
          } catch (_) {
            msg = 'Please enter a valid website URL.';
          }
        }

        if (msg) {
          isValid = false;
          field.classList.add('is-invalid');
          if (errEl) errEl.textContent = msg;
        } else {
          field.classList.remove('is-invalid');
          if (errEl) errEl.textContent = '';
        }
      });

      if (!isValid) {
        if (statusEl) {
          statusEl.className = 'form-status is-error';
          statusEl.textContent = 'Please check the highlighted fields above and try again.';
        }
        return;
      }

      if (statusEl) {
        statusEl.className = 'form-status is-success';
        statusEl.textContent =
          'Request received! Our Miami creative directors will follow up within 24 hours.';
      }
      form.reset();
      if (typeof onSuccessCallback === 'function') onSuccessCallback();
    });

    // Clear errors on input
    form.querySelectorAll('input, select, textarea').forEach((field) => {
      field.addEventListener('input', () => {
        field.classList.remove('is-invalid');
        const group = field.closest('.form-group');
        const errEl = group ? group.querySelector('.form-error') : null;
        if (errEl) errEl.textContent = '';
      });
    });
  };

  document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Navbar Scroll State
    const nav = document.querySelector('.main-nav');
    if (nav) {
      const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 36);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    // 2. Desktop Services Dropdown Toggle for click/touch accessibility
    document.querySelectorAll('.nav-item.has-dropdown').forEach((item) => {
      const trigger = item.querySelector('.nav-link');
      if (!trigger) return;
      trigger.addEventListener('click', (e) => {
        // Allow shift/ctrl click to open services overview; normal click toggles on touch or navigates if second click
        if (window.matchMedia('(hover: none)').matches && !item.classList.contains('open')) {
          e.preventDefault();
          item.classList.add('open');
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.nav-item.has-dropdown')) {
        document.querySelectorAll('.nav-item.has-dropdown.open').forEach((d) => d.classList.remove('open'));
      }
    });

    // 3. Mobile Hamburger & Drawer
    const hamburger = document.getElementById('mobileHamburger');
    const drawer = document.getElementById('mobileDrawer');
    const drawerClose = document.getElementById('mobileDrawerClose');

    function setDrawer(open) {
      if (!drawer || !hamburger) return;
      drawer.classList.toggle('is-open', open);
      hamburger.classList.toggle('is-active', open);
      hamburger.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
    }

    if (hamburger && drawer) {
      hamburger.addEventListener('click', () => setDrawer(!drawer.classList.contains('is-open')));
    }
    if (drawerClose) {
      drawerClose.addEventListener('click', () => setDrawer(false));
    }

    // Mobile Services Accordion inside Drawer
    document.querySelectorAll('[data-mobile-dropdown]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-mobile-dropdown');
        const sub = document.getElementById(targetId);
        if (sub) sub.classList.toggle('is-open');
      });
    });

    // 4. FAQ Accordions
    document.querySelectorAll('.faq-question').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const answer = item.querySelector('.faq-answer');
        const isOpen = item.classList.contains('is-open');

        // Close siblings inside same FAQ list
        const parentList = item.closest('.faq-list');
        if (parentList) {
          parentList.querySelectorAll('.faq-item.is-open').forEach((openItem) => {
            if (openItem !== item) {
              openItem.classList.remove('is-open');
              openItem.querySelector('.faq-answer').style.maxHeight = null;
              openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            }
          });
        }

        item.classList.toggle('is-open', !isOpen);
        btn.setAttribute('aria-expanded', String(!isOpen));
        answer.style.maxHeight = !isOpen ? `${answer.scrollHeight}px` : null;
      });
    });

    // 5. Bind all validated forms on page
    document.querySelectorAll('.vice-validated-form').forEach((form) => {
      window.bindViceFormValidation(form);
    });

    // 6. Blog Category Filtering & Live Search (if on blog.html)
    const blogGrid = document.getElementById('blogGrid');
    const filterButtons = document.querySelectorAll('.filter-pill[data-category]');
    const blogSearchInput = document.getElementById('blogSearchInput');
    const blogEmptyState = document.getElementById('blogEmptyState');

    if (blogGrid) {
      let activeCategory = 'all';
      let searchTerm = '';

      const applyBlogFilters = () => {
        const cards = blogGrid.querySelectorAll('.blog-card');
        let visibleCount = 0;
        cards.forEach((card) => {
          const cat = (card.getAttribute('data-category') || '').toLowerCase();
          const title = (card.getAttribute('data-title') || card.textContent).toLowerCase();
          const matchCat = activeCategory === 'all' || cat === activeCategory;
          const matchSearch = !searchTerm || title.includes(searchTerm);
          const show = matchCat && matchSearch;
          card.style.display = show ? 'flex' : 'none';
          if (show) visibleCount++;
        });
        if (blogEmptyState) {
          blogEmptyState.style.display = visibleCount === 0 ? 'block' : 'none';
        }
      };

      filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          filterButtons.forEach((b) => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          activeCategory = (btn.getAttribute('data-category') || 'all').toLowerCase();
          applyBlogFilters();
        });
      });

      if (blogSearchInput) {
        blogSearchInput.addEventListener('input', (e) => {
          searchTerm = e.target.value.trim().toLowerCase();
          applyBlogFilters();
        });
      }
    }

    // 7. Service Detail Page Table-of-Contents Scroll Spy
    const tocLinks = document.querySelectorAll('.toc-link[href^="#"]');
    if (tocLinks.length) {
      const sections = Array.from(tocLinks)
        .map((link) => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

      const updateToc = () => {
        const scrollPos = window.scrollY + 150;
        let currentId = sections[0] ? sections[0].id : '';
        sections.forEach((sec) => {
          if (sec.offsetTop <= scrollPos) currentId = sec.id;
        });
        tocLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
        });
      };

      updateToc();
      window.addEventListener('scroll', updateToc, { passive: true });
    }
  });
})();
