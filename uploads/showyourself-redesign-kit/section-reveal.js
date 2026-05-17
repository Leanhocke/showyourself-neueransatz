// section-reveal.js
// IntersectionObserver-basiertes Fade-in für Sektionen.
// Vanilla JS, kein Framework, kein Design.
// Einbinden: <script src="section-reveal.js"></script>
// Danach class="reveal" auf jedes Element setzen das erscheinen soll.
//
// Optionale data-Attribute:
//   data-delay="200"       → CSS transition-delay in ms
//   data-threshold="0.15"  → wie viel des Elements sichtbar sein muss (0–1)
//   data-from="bottom"     → Richtung: bottom (default) | left | right | top

(function () {
  const DEFAULT_THRESHOLD = 0.15;
  const DEFAULT_FROM      = 'bottom';

  // CSS für die Reveal-Animation — anpassen oder überschreiben
  const style = document.createElement('style');
  style.textContent = `
    .reveal {
      opacity: 0;
      transition: opacity 0.6s ease, transform 0.6s ease;
    }
    .reveal[data-from="bottom"], .reveal:not([data-from]) {
      transform: translateY(24px);
    }
    .reveal[data-from="top"]   { transform: translateY(-24px); }
    .reveal[data-from="left"]  { transform: translateX(-24px); }
    .reveal[data-from="right"] { transform: translateX(24px); }

    .reveal.is-visible {
      opacity: 1;
      transform: none;
    }
  `;
  document.head.appendChild(style);

  function init() {
    const elements = document.querySelectorAll('.reveal');

    elements.forEach(el => {
      const threshold = parseFloat(el.dataset.threshold) || DEFAULT_THRESHOLD;
      const delay     = parseInt(el.dataset.delay, 10) || 0;

      if (delay) el.style.transitionDelay = `${delay}ms`;

      const io = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible');
          io.unobserve(el);
        }
      }, { threshold, rootMargin: '0px 0px -10% 0px' });

      io.observe(el);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

// ── Verwendung ────────────────────────────────────────────────
//
// <div class="reveal">Erscheint von unten</div>
// <div class="reveal" data-from="left" data-delay="150">Erscheint von links, 150ms verzögert</div>
//
// Oder per JS manuell triggern:
//   element.classList.add('reveal');
//   element.classList.add('is-visible'); // sofort sichtbar ohne Animation
