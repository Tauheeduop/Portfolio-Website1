/* ==========================================================================
   main.js — Application entry point
   ==========================================================================
   Project    : Muhammad Atif Khan — AI Engineer Portfolio
   Module     : main
   Purpose    : Bootstraps and initialises the UI modules after DOM load.
   Author     : Muhammad Atif Khan
   File       : js/main.js
   NOTE       : ES6 module. Loaded with type="module" at end of body.
   ========================================================================== */

import initNavigation from './navigation.js';
import initScroll from './scroll.js';
import initTyping from './typing.js';
import initAnimations from './animations.js';
import initContact from './contact.js';

/**
 * Initialize the whole application once the DOM is ready.
 * Each module's init is wired progressively as its phase lands. Navigation
 * is available first so the sticky nav and active-state work immediately.
 */
export const initApp = function () {
  initNavigation();
  initScroll();
  initContact();
  initAnimations();
  initTyping();
};

// Begin once the DOM is fully parsed. Loaded as type="module" (deferred).
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

export default initApp;