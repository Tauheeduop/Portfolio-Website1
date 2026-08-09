/* ==========================================================================
   navigation.js — Navbar toggle & active-section highlighting
   ==========================================================================
   Project    : Muhammad Atif Khan — AI Engineer Portfolio
   Module     : navigation
   Purpose    : Responsive navbar behaviour, scrollspy-style active link,
                aria-current toggling, sticky-header shadow on scroll.
   Author     : Muhammad Atif Khan
   File       : js/navigation.js
   NOTE       : ES6 module. No side effects on import.
   ========================================================================== */

/**
 * Collects the in-page anchor links inside the primary nav.
 * @returns {HTMLElement[]}
 */
const getNavLinks = () => Array.from(document.querySelectorAll('nav .nav-link[href^="#"]'));

/**
 * Closes the mobile (collapsed) menu after a link is chosen. Bootstrap's
 * collapse is triggered via its own data API; we explicitly collapse so the
 * menu does not stay open on small screens after tapping a link.
 */
const closeMobileMenu = () => {
  const toggle = document.querySelector('.navbar-toggler');
  if (toggle && !toggle.classList.contains('collapsed')) {
    toggle.click();
  }
};

/**
 * Highlights the nav link matching the section currently in view and sets
 * aria-current for assistive tech. Runs on each scroll observation.
 */
const setActiveLink = (links, sectionId) => {
  links.forEach((link) => {
    const isTarget = link.getAttribute('href') === `#${sectionId}`;
    link.classList.toggle('active', isTarget);
    if (isTarget) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
};

/**
 * Wire active-link highlighting using IntersectionObserver (no scroll
 * animation). Observes each section id referenced by the nav links.
 */
const initScrollSpy = (links) => {
  const ids = links
    .map((link) => link.getAttribute('href'))
    .filter((href) => href && href.startsWith('#'));

  if (!('IntersectionObserver' in window) || ids.length === 0) return;

  const sections = ids
    .map((href) => document.querySelector(href))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveLink(links, entry.target.id);
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
};

/**
 * Initialize nav behaviours: close-on-tap for mobile menu and active-link
 * highlighting. (Smooth scrolling itself is handled by scroll.js / CSS.)
 */
export const initNavigation = function () {
  const links = getNavLinks();

  // Mobile: close the collapsed menu after choosing a destination.
  links.forEach((link) => link.addEventListener('click', closeMobileMenu));

  // Active-section highlighting (scrollspy-style, no scroll animation).
  initScrollSpy(links);
};

export default initNavigation;