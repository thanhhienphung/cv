/**
 * cv.js
 * Shared behaviour for every language version of the CV.
 *
 * 1. Intro menu: the avatar contact menu is shown for a few seconds
 *    after the page loads, then hides. Hover / keyboard focus still
 *    opens it afterwards (handled in CSS).
 * 2. Download PDF: opens the print dialog with a file name that matches
 *    the language version being viewed (set via <html data-pdf-name>).
 */
(function () {
    var INTRO_DURATION_MS = 3000;

    function startIntroMenu() {
        var wrap = document.querySelector('.avatar-wrap');
        if (!wrap) return;
        wrap.classList.add('is-intro');
        window.setTimeout(function () {
            wrap.classList.remove('is-intro');
        }, INTRO_DURATION_MS);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', startIntroMenu);
    } else {
        startIntroMenu();
    }
})();

function downloadPDF() {
    var originalTitle = document.title;
    var pdfName = document.documentElement.getAttribute('data-pdf-name') || 'CV-HienPhung-ITBusinessAnalyst';
    var restore = function () {
        document.title = originalTitle;
        window.removeEventListener('afterprint', restore);
    };
    document.title = pdfName;
    window.addEventListener('afterprint', restore);
    window.print();
    restore();
}
