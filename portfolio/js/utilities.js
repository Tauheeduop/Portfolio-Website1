/* ==========================================================================
   utilities.js — Shared DOM & helper utilities
   ==========================================================================
   Project    : Muhammad Atif Khan — AI Engineer Portfolio
   Module     : utilities
   Purpose    : Small, reusable helpers used across the other modules:
                element selection, throttle, scroll helpers, formatting.
   Author     : Muhammad Atif Khan
   File       : js/utilities.js
   NOTE       : ES6 module. No side effects on import.
   ========================================================================== */

/**
 * Reserved placeholder helpers — implement in a later phase.
 * Each returns nothing / undefined until wired.
 */

export const $ = function (selector) {
  // TODO: implement querySelector shorthand
};

export const $$ = function (selector) {
  // TODO: implement querySelectorAll shorthand
};

export const throttle = function (fn, limit) {
  // TODO: implement throttle wrapper
};

export const formatText = function (text) {
  // TODO: implement
};

export default { $, $$, throttle, formatText };