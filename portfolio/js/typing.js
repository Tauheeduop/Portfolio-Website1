/* ==========================================================================
   typing.js — Hero typing effect
   ==========================================================================
   Project    : Muhammad Atif Khan — AI Engineer Portfolio
   Module     : typing
   Purpose    : Animated typed role line in the Hero (rotation of professional
                titles), respecting prefers-reduced-motion.
   Author     : Muhammad Atif Khan
   File       : js/typing.js
   NOTE       : ES6 module. May use vendored Typed.js (vendor/typed) or a
                native implementation.
   ========================================================================== */

/**
 * True when the visitor prefers reduced motion (accessibility, SC-005).
 * @returns {boolean}
 */
const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Rotating professional titles for the Hero typed line (approved roles).
 */
const ROLES = [
  'AI Engineer',
  'Machine Learning Engineer',
  'Python Developer',
  'Generative AI Engineer',
];

/**
 * Show a static fallback role when the typing animation cannot run (Typed.js
 * unavailable, reduced motion, or an init error). Guarantees readable text.
 * @param {HTMLElement} element
 */
const showStaticFallback = (element) => {
  if (!element) return;
  const text = ROLES.length ? ROLES[0] : '';
  // Preserve any existing meaningful text if present (e.g. from HTML).
  if (!element.textContent.trim() && text) {
    element.textContent = text;
  }
};

/**
 * Initialize the Hero typing effect using vendored Typed.js, applied to the
 * professional-title span only. Falls back to static text without throwing or
 * logging console errors when Typed.js is unavailable.
 */
export const initTyping = function () {
  const element = document.querySelector('#typed-role');
  if (!element) return;

  if (prefersReducedMotion() || typeof window.Typed === 'undefined') {
    showStaticFallback(element);
    return;
  }

  try {
    new window.Typed(element, {
      strings: ROLES,
      typeSpeed: 60,
      backSpeed: 35,
      backDelay: 1400,
      loop: true,
      smartBackspace: true,
      showCursor: true,
      cursorChar: '|',
    });
  } catch {
    // Never let a third-party init failure break the page or spam the console.
    showStaticFallback(element);
  }
};

export default initTyping;