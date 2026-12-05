/* ==========================================================================
   VICEVALE STUDIO — Scroll Reveals, Background Parallax & Metric Counters
   ========================================================================== */

(function initViceAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Smooth Scroll Reveals
  const revealNodes = document.querySelectorAll('[data-reveal]');
  if (revealNodes.length) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealNodes.forEach((el) => el.classList.add('is-revealed'));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      revealNodes.forEach((el) => revealObserver.observe(el));
    }
  }

  // 2. Animated Counters
  const counters = document.querySelectorAll('[data-counter]');
  if (counters.length && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const targetVal = parseFloat(el.getAttribute('data-counter') || '0');
          const suffix = el.getAttribute('data-suffix') || '';
          const duration = 1200;
          const start = performance.now();

          function step(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(targetVal * eased);
            el.textContent = `${current}${suffix}`;
            if (progress < 1) requestAnimationFrame(step);
          }

          requestAnimationFrame(step);
          observer.unobserve(el);
        });
      },
      { threshold: 0.45 }
    );
    counters.forEach((c) => counterObserver.observe(c));
  }

  // 3. Smooth Parallax on Selected Backgrounds
  if (!prefersReducedMotion) {
    const parallaxTargets = document.querySelectorAll('[data-parallax]');
    if (parallaxTargets.length) {
      let ticking = false;
      const updateParallax = () => {
        const scrollY = window.scrollY;
        parallaxTargets.forEach((el) => {
          const speed = parseFloat(el.getAttribute('data-parallax') || '0.18');
          const rect = el.parentElement ? el.parentElement.getBoundingClientRect() : el.getBoundingClientRect();
          if (rect.bottom >= -150 && rect.top <= window.innerHeight + 150) {
            const offset = scrollY * speed;
            el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.06)`;
          }
        });
        ticking = false;
      };

      window.addEventListener(
        'scroll',
        () => {
          if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
          }
        },
        { passive: true }
      );
    }
  }
})();
