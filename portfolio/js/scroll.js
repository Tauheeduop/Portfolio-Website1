/* ==========================================================================
   scroll.js — Smooth scrolling & back-to-top
   ==========================================================================
   Project    : Muhammad Atif Khan — AI Engineer Portfolio
   Module     : scroll
   Purpose    : Smooth scroll for anchor links, back-to-top visibility and
                scrolling behaviour across the one-page sections.
   Author     : Muhammad Atif Khan
   File       : js/scroll.js
   NOTE       : ES6 module. No side effects on import.
   ========================================================================== */

/**
 * True when the visitor prefers reduced motion (accessibility, SC-005).
 * @returns {boolean}
 */
const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Scroll distance (px) after which the Back-to-Top control becomes visible.
 */
const BACK_TO_TOP_THRESHOLD = 400;

/**
 * Scroll to an in-page target. Uses scrollIntoView (which honors the
 * `scroll-margin-top` on section[id]) and animates only when motion is not
 * reduced — otherwise it jumps instantly.
 * @param {HTMLElement} target
 */
const scrollToTarget = (target) => {
  if (!target) return;

  target.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  });
};

/**
 * Wire smooth scrolling for every in-page anchor link (`href="#…"`).
 */
const initSmoothScroll = () => {
  // Back-to-top is handled separately in initBackToTop — exclude it here.
  const anchors = document.querySelectorAll('a[href^="#"]');
  anchors.forEach((link) => {
    if (link.classList.contains('back-to-top')) return;

    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      scrollToTarget(target);

      // Keep the URL hash in sync without a hard jump.
      try {
        history.pushState(null, '', href);
      } catch {
        // Ignore pushState failures (e.g. certain file:// contexts).
      }
    });
  });
};

/**
 * Back-to-top control: hidden initially, appears after scrolling, scrolls
 * smoothly back to the top, keyboard-friendly (tabindex toggled with state).
 */
const initBackToTop = () => {
  const button = document.querySelector('.back-to-top');
  if (!button) return;

  button.classList.add('back-to-top--hidden');
  button.setAttribute('aria-hidden', 'true');
  button.setAttribute('tabindex', '-1');

  const updateState = () => {
    const visible = window.pageYOffset > BACK_TO_TOP_THRESHOLD;
    button.classList.toggle('back-to-top--hidden', !visible);
    button.setAttribute('aria-hidden', visible ? 'false' : 'true');
    button.setAttribute('tabindex', visible ? '0' : '-1');
  };

  window.addEventListener('scroll', updateState, { passive: true });
  window.addEventListener('resize', updateState, { passive: true });
  updateState();

  button.addEventListener('click', (event) => {
    event.preventDefault();
    if (prefersReducedMotion()) {
      window.scrollTo({ top: 0 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
};

/**
 * Initialize smooth-scroll and back-to-top behaviour.
 */
export const initScroll = function () {
  initSmoothScroll();
  initBackToTop();
};

export default initScroll;
