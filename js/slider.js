/* ==========================================================================
   VICEVALE STUDIO — Interactive GTA VI Cinematic Image Slider
   ========================================================================== */

(function initViceSlider() {
  const prefix = document.documentElement.getAttribute('data-root-prefix') || '';

  // Unique collection of vibrant Vice City / Leonida visuals (zero duplicates)
  const SLIDES = [
    {
      path: 'images/hero/hero-main.jpg',
      category: 'COASTAL SUNSET',
      title: 'Ocean Causeway Dusk',
      caption: 'Neon-rimmed coastal highway winding toward the glowing Miami horizon at golden hour.'
    },
    {
      path: 'images/gallery/vice-beach-sunset.svg',
      category: 'TROPICAL BEACH',
      title: 'Vice Beach Coral Tide',
      caption: 'Turquoise surf, warm coral sand, and leaning palm silhouettes beneath a blazing sunset.'
    },
    {
      path: 'images/gallery/ocean-drive-palms.svg',
      category: 'NEON STREETS',
      title: 'Ocean Drive Art Deco Row',
      caption: 'Pastel-lit historic hotels, cyan reflections, and a classic pink boulevard cruiser.'
    },
    {
      path: 'images/portfolio/project-1.jpg',
      category: 'SPORTS CARS',
      title: 'Korsakov Apex Midnight Showroom',
      caption: 'Matte-obsidian hypercar sculpted under magenta and sunset-amber Art Deco arches.'
    },
    {
      path: 'images/gallery/leonida-duo-noir.svg',
      category: 'CHARACTER VISUAL',
      title: 'Leonida Sunset Silhouettes',
      caption: 'Cinematic outlaw silhouettes framed by glowing rim light and tropical dusk.'
    },
    {
      path: 'images/hero/hero-blog.jpg',
      category: 'NIGHTLIFE',
      title: 'Rain-Slicked Neon Boulevard',
      caption: 'Mirror-bright asphalt reflections along Miami Beach after a warm tropical downpour.'
    },
    {
      path: 'images/gallery/miami-glass-towers.svg',
      category: 'MODERN SKYLINE',
      title: 'Bayfront Glass Monoliths',
      caption: 'Pink and violet high-rises shimmering across calm Biscayne Bay waters.'
    },
    {
      path: 'images/gallery/turbo-coupe-dusk.svg',
      category: 'SPORTS CARS',
      title: 'Turbo Coupe Sunset Run',
      caption: 'Full-throttle twilight cruise down a glowing cyan-and-gold coastal expressway.'
    },
    {
      path: 'images/gallery/biscayne-speedboat.svg',
      category: 'OCEAN LANDSCAPE',
      title: 'Biscayne Offshore Pursuit',
      caption: 'White-wake offshore powerboat cutting through neon violet and turquoise swells.'
    },
    {
      path: 'images/hero/hero-contact.jpg',
      category: 'CITY SKYLINE',
      title: 'Biscayne Rooftop Horizon',
      caption: 'Panoramic twilight terrace overlooking downtown towers and harbor lights.'
    },
    {
      path: 'images/gallery/starlight-rooftop-pool.svg',
      category: 'NIGHTLIFE',
      title: 'Starlight Rooftop Infinity Pool',
      caption: 'Sky-high Miami club deck lit by magenta arches and turquoise laser beams.'
    },
    {
      path: 'images/gallery/neon-marina-bridge.svg',
      category: 'COASTAL LANDSCAPE',
      title: 'Neon Marina Suspension Bridge',
      caption: 'Illuminated magenta cables spanning the glowing harbor at twilight.'
    },
    {
      path: 'images/hero/hero-about.jpg',
      category: 'STUDIO LOFT',
      title: 'Wynwood Creative Penthouse',
      caption: 'Floor-to-ceiling twilight vistas framing our Miami design and engineering loft.'
    },
    {
      path: 'images/services/web-development.jpg',
      category: 'DIGITAL CRAFT',
      title: 'Holographic Frontend Matrix',
      caption: 'Fiber-optic magenta light streams powering sub-second interactive web builds.'
    },
    {
      path: 'images/portfolio/project-2.svg',
      category: 'NIGHTLIFE STAGE',
      title: 'Solstice Bay Waterfront Festival',
      caption: 'Laser-swept bayfront stage hosting 45,000 fans beneath sunset skies.'
    },
    {
      path: 'images/portfolio/project-3.svg',
      category: 'FINTECH UI',
      title: 'Aurelia Vault Private Treasury',
      caption: 'Iridescent glassmorphic interfaces designed for high-velocity wealth craft.'
    },
    {
      path: 'images/portfolio/project-4.svg',
      category: 'ART DECO LUXURY',
      title: 'Casa Palma Boutique Courtyard',
      caption: 'Sunset coral architecture and neon-edged poolside sanctuary on Ocean Drive.'
    },
    {
      path: 'images/services/ui-ux-design.svg',
      category: 'PRODUCT DESIGN',
      title: 'Tactile Glassmorphism Layers',
      caption: 'Tokenized interface planes balanced with neon magenta and amber depth.'
    },
    {
      path: 'images/services/digital-marketing.svg',
      category: 'CAMPAIGN PULSE',
      title: 'High-Voltage Growth Waveforms',
      caption: 'Multi-channel launch energy radiating across Miami social and search feeds.'
    },
    {
      path: 'images/services/seo-services.svg',
      category: 'SEARCH PRISM',
      title: 'Spectrum Authority Refraction',
      caption: 'Precision technical architecture splitting clean intent into organic traffic.'
    },
    {
      path: 'images/services/branding.svg',
      category: 'BRAND IDENTITY',
      title: 'Chrome & Coral Monolith',
      caption: 'Sculptural Art Deco brand geometry built to command instant recognition.'
    },
    {
      path: 'images/hero/hero-services.svg',
      category: 'CYBER ARCHITECTURE',
      title: 'Neon Archway Sanctuary',
      caption: 'Glowing magenta and gold arches reflected across dark obsidian marble.'
    }
  ];

  let currentIndex = 0;
  let isOpen = false;
  let touchStartX = 0;

  function resolveUrl(relPath) {
    return `${prefix}${relPath}`;
  }

  function normalizePath(src) {
    if (!src) return '';
    return src.replace(/^(\.\.\/)+/, '').replace(/^\/+/, '').split('?')[0].split('#')[0];
  }

  function findSlideIndex(src) {
    const clean = normalizePath(src);
    // Map blog-1.jpg (which shares hero-main artwork) to index 0
    const target = clean.endsWith('blogs/blog-1.jpg') ? 'images/hero/hero-main.jpg' : clean;
    const idx = SLIDES.findIndex((item) => target.endsWith(item.path) || item.path === target);
    return idx >= 0 ? idx : 0;
  }

  function buildSliderDOM() {
    const thumbsHTML = SLIDES.map(
      (slide, i) => `
        <button type="button" class="vice-thumb-btn" data-thumb-index="${i}" aria-label="View ${slide.title}">
          <img src="${resolveUrl(slide.path)}" alt="${slide.title}" loading="lazy" />
        </button>`
    ).join('');

    const html = `
      <div class="vice-slider-backdrop" id="viceSliderBackdrop" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Vice City Image Gallery Slider">
        <div class="vice-slider-topbar">
          <div class="vice-slider-counter" id="viceSliderCounter">1 / ${SLIDES.length}</div>
          <div style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); display: none;" id="viceSliderHint">USE &larr; &rarr; KEYS OR ESC</div>
          <button type="button" class="vice-slider-close" id="viceSliderClose" aria-label="Close image slider">&times;</button>
        </div>

        <div class="vice-slider-main">
          <button type="button" class="vice-slider-nav vice-slider-prev" id="viceSliderPrev" aria-label="Previous image">&#10094;</button>
          <div class="vice-slider-stage" id="viceSliderStage">
            <img class="vice-slider-img" id="viceSliderImg" src="" alt="" />
            <div class="vice-slider-caption-bar">
              <div>
                <div style="font-family: var(--font-mono); font-size: 0.74rem; letter-spacing: 0.14em; color: var(--neon-pink); margin-bottom: 0.25rem;" id="viceSliderCat"></div>
                <div class="vice-slider-title" id="viceSliderTitle"></div>
                <p class="vice-slider-desc" id="viceSliderDesc"></p>
              </div>
            </div>
          </div>
          <button type="button" class="vice-slider-nav vice-slider-next" id="viceSliderNext" aria-label="Next image">&#10095;</button>
        </div>

        <div class="vice-slider-thumbs" id="viceSliderThumbs">${thumbsHTML}</div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);
  }

  document.addEventListener('DOMContentLoaded', () => {
    buildSliderDOM();

    const backdrop = document.getElementById('viceSliderBackdrop');
    const imgEl = document.getElementById('viceSliderImg');
    const counterEl = document.getElementById('viceSliderCounter');
    const catEl = document.getElementById('viceSliderCat');
    const titleEl = document.getElementById('viceSliderTitle');
    const descEl = document.getElementById('viceSliderDesc');
    const closeBtn = document.getElementById('viceSliderClose');
    const prevBtn = document.getElementById('viceSliderPrev');
    const nextBtn = document.getElementById('viceSliderNext');
    const thumbsWrap = document.getElementById('viceSliderThumbs');
    const stage = document.getElementById('viceSliderStage');
    const hint = document.getElementById('viceSliderHint');

    if (hint && window.innerWidth > 768) hint.style.display = 'block';

    function renderSlide(index, direction = 'next') {
      currentIndex = (index + SLIDES.length) % SLIDES.length;
      const slide = SLIDES[currentIndex];

      imgEl.classList.remove('anim-next', 'anim-prev');
      // Force reflow so animation replays cleanly on every click
      void imgEl.offsetWidth;
      imgEl.src = resolveUrl(slide.path);
      imgEl.alt = slide.title;
      imgEl.classList.add(direction === 'prev' ? 'anim-prev' : 'anim-next');

      counterEl.textContent = `${currentIndex + 1} / ${SLIDES.length}`;
      catEl.textContent = slide.category;
      titleEl.textContent = slide.title;
      descEl.textContent = slide.caption;

      const thumbs = thumbsWrap.querySelectorAll('.vice-thumb-btn');
      thumbs.forEach((btn, i) => {
        const active = i === currentIndex;
        btn.classList.toggle('is-active', active);
        if (active) {
          btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
      });
    }

    function openSlider(startIndex) {
      isOpen = true;
      renderSlide(startIndex, 'next');
      backdrop.classList.add('is-open');
      backdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeSlider() {
      isOpen = false;
      backdrop.classList.remove('is-open');
      backdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    window.openViceSlider = openSlider;
    window.openViceSliderBySrc = (src) => openSlider(findSlideIndex(src));

    prevBtn.addEventListener('click', () => renderSlide(currentIndex - 1, 'prev'));
    nextBtn.addEventListener('click', () => renderSlide(currentIndex + 1, 'next'));
    closeBtn.addEventListener('click', closeSlider);

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop || e.target.classList.contains('vice-slider-main')) {
        closeSlider();
      }
    });

    thumbsWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('.vice-thumb-btn');
      if (!btn) return;
      const targetIdx = parseInt(btn.getAttribute('data-thumb-index'), 10);
      const dir = targetIdx < currentIndex ? 'prev' : 'next';
      renderSlide(targetIdx, dir);
    });

    // Keyboard arrow & Escape navigation
    document.addEventListener('keydown', (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') closeSlider();
      if (e.key === 'ArrowRight') renderSlide(currentIndex + 1, 'next');
      if (e.key === 'ArrowLeft') renderSlide(currentIndex - 1, 'prev');
    });

    // Touch swipe navigation on mobile
    stage.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    stage.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 45) {
        if (diff < 0) renderSlide(currentIndex + 1, 'next');
        else renderSlide(currentIndex - 1, 'prev');
      }
    }, { passive: true });

    // Delegate clicks on all gallery cards, portfolio/service/blog images, and [data-slider-src] triggers
    document.addEventListener('click', (e) => {
      // Ignore clicks on buttons or links inside cards (like "Case Details ->" or "Learn More ->")
      if (e.target.closest('a, button') && !e.target.closest('[data-slider-trigger]')) {
        return;
      }

      const triggerEl = e.target.closest('[data-slider-src], .gallery-card, .marquee-image-wrap, .service-card-media');
      if (triggerEl) {
        const explicitSrc = triggerEl.getAttribute('data-slider-src');
        const img = triggerEl.tagName === 'IMG' ? triggerEl : triggerEl.querySelector('img');
        const src = explicitSrc || (img ? img.getAttribute('src') : '');
        if (src) {
          e.preventDefault();
          openSlider(findSlideIndex(src));
        }
        return;
      }

      // Direct image click inside main content (excluding logos & icons)
      const directImg = e.target.closest('main img');
      if (directImg && !directImg.closest('.nav-logo, .top-brand-mini, .hero-bg')) {
        e.preventDefault();
        openSlider(findSlideIndex(directImg.getAttribute('src')));
      }
    });
  });
})();
