/* ==========================================================================
   contact.js — Contact interactions
   ==========================================================================
   Project    : Muhammad Atif Khan — AI Engineer Portfolio
   Module     : contact
   Purpose    : Wires the Contact "Email Me" action to a mailto: link and any
                contact/social affordances. No backend.
   Author     : Muhammad Atif Khan
   File       : js/contact.js
   NOTE       : ES6 module. No side effects on import.
   ========================================================================== */

/**
 * Gracefully handle the "Download Resume" action when the PDF is not yet
 * available (e.g. placeholder before the real file is added). Checks the
 * file, and on failure prevents the download and shows a polite status.
 */
const initResumeDownload = function () {
  const link = document.querySelector('[data-resume-download]');
  if (!link) return;

  link.addEventListener('click', (event) => {
    const href = link.getAttribute('href');
    if (!href) return;

    // Prevent the default navigation until we confirm the file exists.
    event.preventDefault();

    fetch(href, { method: 'HEAD' })
      .then((response) => {
        if (response.ok) {
          // File present: trigger a real download via a temporary anchor so the
          // `download` attribute applies (window.location.href would open it).
          const temp = document.createElement('a');
          temp.href = href;
          temp.download = link.getAttribute('download') || 'resume.pdf';
          document.body.appendChild(temp);
          temp.click();
          temp.remove();
        } else {
          // File absent (404/placeholder): inform the visitor gracefully.
          const message = 'The resume is temporarily unavailable. Please try again later.';
          announceResumeStatus(link, message);
        }
      })
      .catch(() => {
        announceResumeStatus(link, 'The resume is temporarily unavailable. Please try again later.');
      });
  });
};

/**
 * Announce a polite, accessible status message near the resume button.
 * @param {HTMLElement} anchor The resume download link.
 * @param {string} message Text to show.
 */
const announceResumeStatus = function (anchor, message) {
  let status = document.querySelector('[data-resume-status]');
  if (!status) {
    status = document.createElement('span');
    status.setAttribute('data-resume-status', '');
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    anchor.parentElement.appendChild(status);
  }
  status.textContent = message;
};

/**
 * Initialize contact interactions. Reserved placeholder.
 */
export const initContact = function () {
  initResumeDownload();
};

export default initContact;