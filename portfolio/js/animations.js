/* ==========================================================================
   animations.js — On-scroll animation initialisation (AOS)
   ==========================================================================
   Project    : Muhammad Atif Khan — AI Engineer Portfolio
   Module     : animations
   Purpose    : Initialise AOS (Animate On Scroll) with conservative options
                and guard against prefers-reduced-motion.
   Author     : Muhammad Atif Khan
   File       : js/animations.js
   NOTE       : ES6 module. No side effects on import; AOS library is loaded
                from vendor/aos.
   ========================================================================== */

/**
 * True when the visitor prefers reduced motion (accessibility, SC-005).
 * @returns {boolean}
 */
const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Initialize AOS with conservative, subtle options. Skipped entirely when the
 * user prefers reduced motion so nothing flashes/moves.
 */
export const initAnimations = function () {
  if (prefersReducedMotion()) return;

  if (typeof window.AOS !== 'undefined' && typeof window.AOS.init === 'function') {
    window.AOS.init({
      duration: 500,          // quick, subtle
      easing: 'ease-out-cubic',
      once: true,             // animate once, don't repeat on scroll up
      offset: 60,
      disable: () => prefersReducedMotion(), // extra safety
    });
  }
};

export default initAnimations;