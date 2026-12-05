/* ==========================================================================
   VICEVALE STUDIO — Custom Neon Cursor, Follow Glow & Click Ripple Effects
   ========================================================================== */

(function initViceCursor() {
  const isTouchDevice =
    window.matchMedia('(hover: none)').matches ||
    window.matchMedia('(pointer: coarse)').matches;

  // Create subtle click ripple / neon pulse even on touch devices for buttons/links
  document.addEventListener('click', (event) => {
    const interactive = event.target.closest(
      'a, button, .btn, .portfolio-card, .service-card, .blog-card, .faq-question, .filter-pill, .float-btn, img'
    );
    if (!interactive) return;

    const ripple = document.createElement('span');
    ripple.className = 'neon-ripple';
    ripple.style.left = `${event.clientX}px`;
    ripple.style.top = `${event.clientY}px`;
    document.body.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
  });

  if (isTouchDevice) return;

  document.body.classList.add('has-custom-cursor');

  const dot = document.createElement('div');
  dot.className = 'vice-cursor-dot';
  const ring = document.createElement('div');
  ring.className = 'vice-cursor-ring';
  const glow = document.createElement('div');
  glow.className = 'vice-cursor-glow';

  document.body.appendChild(glow);
  document.body.appendChild(ring);
  document.body.appendChild(dot);

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  let glowX = mouseX;
  let glowY = mouseY;
  let visible = false;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!visible) {
      visible = true;
      dot.style.opacity = '1';
      ring.style.opacity = '1';
      glow.style.opacity = '1';
    }
    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;

    const target = e.target;
    const isLinkOrBtn = Boolean(
      target.closest('a, button, .btn, .filter-pill, .faq-question, .float-btn, input, select, textarea, .vice-slider-nav, .vice-thumb-btn, .vice-slider-close')
    );
    const isMedia = Boolean(
      target.closest('.marquee-card, .portfolio-card, .gallery-card, .service-card-media, .vice-slider-stage, img')
    );

    ring.classList.toggle('is-hover-link', isLinkOrBtn && !isMedia);
    ring.classList.toggle('is-hover-media', isMedia);
  });

  document.addEventListener('mouseleave', () => {
    visible = false;
    dot.style.opacity = '0';
    ring.style.opacity = '0';
    glow.style.opacity = '0';
  });

  window.addEventListener('mousedown', () => {
    ring.classList.add('is-clicking');
  });

  window.addEventListener('mouseup', () => {
    ring.classList.remove('is-clicking');
  });

  function animateCursor() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;

    const scaleSuffix = ring.classList.contains('is-clicking') ? ' scale(0.76)' : '';
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)${scaleSuffix}`;
    glow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0) translate(-50%, -50%)`;

    requestAnimationFrame(animateCursor);
  }

  requestAnimationFrame(animateCursor);
})();
