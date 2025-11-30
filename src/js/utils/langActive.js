export default function setActiveLang(selector = '.lang-switch a') {
  const current = window.location.pathname;

  document.querySelectorAll(selector).forEach((link) => {
    const href = link.getAttribute('href');

    // Match the beginning of the path (e.g. /en/, /gr/, /fr/)
    if (current.startsWith(href)) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}
