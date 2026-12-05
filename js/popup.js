/* ==========================================================================
   VICEVALE STUDIO — Automatic 5-Second Neon Enquiry Popup (Per-Page Session)
   ========================================================================== */

(function initVicePopup() {
  // Unique sessionStorage key for EACH page path
  const rawPath = window.location.pathname || 'index.html';
  const pageSlug = rawPath
    .replace(/^\/+|\/+$/g, '')
    .replace(/[^a-zA-Z0-9_-]/g, '_') || 'index_html';
  const storageKey = `vicevale_popup_shown_${pageSlug}`;

  const markup = `
    <div class="vice-popup-backdrop" id="vicePopupBackdrop" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="vicePopupHeading">
      <div class="vice-popup-modal">
        <button type="button" class="popup-close-btn" id="vicePopupClose" aria-label="Close enquiry popup">&times;</button>
        <span class="eyebrow">VIP Studio Dispatch</span>
        <h2 class="section-title" id="vicePopupHeading" style="font-size: clamp(1.6rem, 3vw, 2.2rem); margin-bottom: 0.5rem;">
          Start Your <span class="text-gradient">Vice-Level</span> Project
        </h2>
        <p style="color: var(--text-secondary); font-size: 0.94rem; margin-bottom: 1.35rem;">
          Tell us what you are building and our Miami creative directors will respond within 24 hours with a tailored roadmap.
        </p>

        <form id="vicePopupForm" class="vice-validated-form" novalidate>
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="popupName">Name <span>*</span></label>
              <input class="form-control" type="text" id="popupName" name="name" placeholder="Lucia Morales" required />
              <span class="form-error"></span>
            </div>
            <div class="form-group">
              <label class="form-label" for="popupPhone">Contact Number <span>*</span></label>
              <input class="form-control" type="tel" id="popupPhone" name="phone" placeholder="+1 (305) 555-0194" required />
              <span class="form-error"></span>
            </div>
            <div class="form-group full">
              <label class="form-label" for="popupEmail">Email Address <span>*</span></label>
              <input class="form-control" type="email" id="popupEmail" name="email" placeholder="you@company.com" required />
              <span class="form-error"></span>
            </div>
            <div class="form-group full">
              <label class="form-label" for="popupService">Which service are you interested in? (Optional)</label>
              <select class="form-control" id="popupService" name="service">
                <option value="">Select a service...</option>
                <option value="Web Development">Web Development</option>
                <option value="UI/UX Design">UI/UX Design</option>
                <option value="Digital Marketing">Digital Marketing</option>
                <option value="SEO Services">SEO Services</option>
                <option value="Branding">Branding & Identity</option>
              </select>
            </div>
            <div class="form-group full">
              <label class="form-label" for="popupBrief">Tell us briefly about your project (Optional)</label>
              <textarea class="form-control" id="popupBrief" name="brief" rows="3" placeholder="Launch timeline, goals, or inspiration..."></textarea>
            </div>
          </div>

          <div style="margin-top: 1.25rem; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem;">
            <button type="submit" class="btn btn-primary" style="width: 100%;">
              <span>Submit Request</span>
              <span class="btn-icon">&rarr;</span>
            </button>
          </div>
          <div class="form-status" role="status" aria-live="polite"></div>
        </form>
      </div>
    </div>
  `;

  document.addEventListener('DOMContentLoaded', () => {
    document.body.insertAdjacentHTML('beforeend', markup);

    const backdrop = document.getElementById('vicePopupBackdrop');
    const closeBtn = document.getElementById('vicePopupClose');
    const form = document.getElementById('vicePopupForm');

    function openPopup() {
      if (!backdrop) return;
      backdrop.classList.add('is-visible');
      backdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      try {
        sessionStorage.setItem(storageKey, '1');
      } catch (e) {
        // Ignore storage errors in strict privacy modes
      }
    }

    function closePopup() {
      if (!backdrop) return;
      backdrop.classList.remove('is-visible');
      backdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      try {
        sessionStorage.setItem(storageKey, '1');
      } catch (e) {
        // Ignore storage errors
      }
    }

    window.openVicePopup = openPopup;
    window.closeVicePopup = closePopup;

    closeBtn.addEventListener('click', closePopup);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closePopup();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && backdrop.classList.contains('is-visible')) {
        closePopup();
      }
    });

    // Bind triggers like "Talk to Us" / "Let's Talk" popup openers
    document.querySelectorAll('[data-open-popup]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openPopup();
      });
    });

    // Auto-show after 5 seconds once per page per browser session
    let alreadyShown = false;
    try {
      alreadyShown = sessionStorage.getItem(storageKey) === '1';
    } catch (e) {
      alreadyShown = false;
    }

    if (!alreadyShown) {
      setTimeout(() => {
        if (!backdrop.classList.contains('is-visible')) {
          openPopup();
        }
      }, 5000);
    }

    // Bind form validation if main.js hasn't bound it yet
    if (form && window.bindViceFormValidation) {
      window.bindViceFormValidation(form, () => {
        setTimeout(closePopup, 2200);
      });
    }
  });
})();
