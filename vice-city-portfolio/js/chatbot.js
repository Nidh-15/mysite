/* ==========================================================================
   VICEVALE STUDIO — Interactive Neon Chatbot Widget
   ========================================================================== */

(function initViceChatbot() {
  const depth = document.documentElement.getAttribute('data-root-prefix') || '';

  const chatHTML = `
    <aside class="vice-chatbot-panel" id="viceChatbotPanel" aria-hidden="true" aria-label="ViceVale AI Concierge">
      <div class="chatbot-header">
        <div class="chatbot-title-wrap">
          <div class="chatbot-avatar">VV</div>
          <div>
            <div style="font-family: var(--font-display); font-weight: 700; font-size: 0.94rem;">Vance Concierge</div>
            <div style="font-size: 0.72rem; color: var(--vice-cyan);">● Online in Miami Studio</div>
          </div>
        </div>
        <button type="button" class="chatbot-close" id="viceChatClose" aria-label="Close chatbot">&times;</button>
      </div>

      <div class="chatbot-messages" id="viceChatMessages">
        <div class="chat-msg bot">
          Welcome to <strong>VICEVALE Studio</strong>. Looking to launch a flagship web experience, UI/UX system, or Vice-grade brand identity? Ask me anything below.
        </div>
      </div>

      <div class="chatbot-quick-replies" id="viceChatQuick">
        <button type="button" class="quick-chip" data-q="What services do you offer?">Services</button>
        <button type="button" class="quick-chip" data-q="What is your pricing and timeline?">Pricing &amp; Timeline</button>
        <button type="button" class="quick-chip" data-q="Where is your studio located?">Miami Studio</button>
        <button type="button" class="quick-chip" data-q="I want to start a project">Start a Project</button>
      </div>

      <form class="chatbot-form" id="viceChatForm">
        <input type="text" id="viceChatInput" placeholder="Ask about services, timeline..." autocomplete="off" aria-label="Chat message" />
        <button type="submit" class="chatbot-send">Send</button>
      </form>
    </aside>
  `;

  function getReply(text) {
    const q = text.toLowerCase();
    if (q.includes('service') || q.includes('web') || q.includes('ui') || q.includes('seo') || q.includes('brand') || q.includes('market')) {
      return `We specialize in five core disciplines: <strong>Web Development</strong>, <strong>UI/UX Design</strong>, <strong>Digital Marketing</strong>, <strong>SEO Services</strong>, and <strong>Brand Identity</strong>. <a href="${depth}services.html" style="color: var(--neon-pink); text-decoration: underline;">Explore all services &rarr;</a>`;
    }
    if (q.includes('price') || q.includes('cost') || q.includes('budget') || q.includes('timeline') || q.includes('how long')) {
      return `Flagship websites &amp; brand systems typically range from <strong>$6,500 to $35,000+</strong> and ship in <strong>3 to 8 weeks</strong>. Want a custom quote? Click "Start a Project" or open our quick enquiry form.`;
    }
    if (q.includes('miami') || q.includes('where') || q.includes('locat') || q.includes('address')) {
      return `Our creative loft is in the <strong>Wynwood Arts District, Miami, FL</strong> (2450 NW 2nd Ave), serving bold founders globally. Call us at <strong>+1 (305) 894-2026</strong>.`;
    }
    if (q.includes('start') || q.includes('book') || q.includes('call') || q.includes('talk') || q.includes('hire') || q.includes('project')) {
      return `Let's lock it in! You can <a href="#" id="chatOpenPopupLink" style="color: var(--sunset-gold); text-decoration: underline;">open the VIP Project Brief</a> right now or message us directly on <a href="https://wa.me/13058942026" target="_blank" rel="noopener" style="color: var(--vice-cyan); text-decoration: underline;">WhatsApp</a>.`;
    }
    return `Got it! Our Miami team can craft a tailored roadmap for that. Reach us at <strong>hello@vicevale.studio</strong> or <a href="${depth}contact.html" style="color: var(--neon-pink); text-decoration: underline;">visit our Contact page &rarr;</a>`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.body.insertAdjacentHTML('beforeend', chatHTML);

    const panel = document.getElementById('viceChatbotPanel');
    const closeBtn = document.getElementById('viceChatClose');
    const messagesEl = document.getElementById('viceChatMessages');
    const form = document.getElementById('viceChatForm');
    const input = document.getElementById('viceChatInput');
    const quickChips = document.querySelectorAll('.quick-chip');

    function toggleChat(forceState) {
      const open = typeof forceState === 'boolean' ? forceState : !panel.classList.contains('is-open');
      panel.classList.toggle('is-open', open);
      panel.setAttribute('aria-hidden', String(!open));
      if (open) setTimeout(() => input.focus(), 180);
    }

    window.toggleViceChatbot = toggleChat;

    document.querySelectorAll('[data-toggle-chatbot]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        toggleChat();
      });
    });

    closeBtn.addEventListener('click', () => toggleChat(false));

    function appendMessage(content, sender) {
      const div = document.createElement('div');
      div.className = `chat-msg ${sender}`;
      if (sender === 'user') {
        div.textContent = content;
      } else {
        div.innerHTML = content;
      }
      messagesEl.appendChild(div);
      messagesEl.scrollTop = messagesEl.scrollHeight;

      const popupTrigger = div.querySelector('#chatOpenPopupLink');
      if (popupTrigger && window.openVicePopup) {
        popupTrigger.addEventListener('click', (e) => {
          e.preventDefault();
          toggleChat(false);
          window.openVicePopup();
        });
      }
    }

    function sendUserQuery(text) {
      const trimmed = text.trim();
      if (!trimmed) return;
      appendMessage(trimmed, 'user');
      input.value = '';
      setTimeout(() => {
        appendMessage(getReply(trimmed), 'bot');
      }, 360);
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      sendUserQuery(input.value);
    });

    quickChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        sendUserQuery(chip.getAttribute('data-q') || chip.textContent);
      });
    });
  });
})();
