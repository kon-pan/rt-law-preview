// languages you support
const SUPPORTED_LANGS = ['en', 'gr', 'fr'];

// get current language from URL
function getCurrentLang() {
  const path = window.location.pathname.split('/');
  const first = path[1];

  return SUPPORTED_LANGS.includes(first) ? first : 'en';
}

// rewrite internal links automatically
function rewriteInternalLinks() {
  const currentLang = getCurrentLang();

  document.querySelectorAll("a[href^='/']").forEach((link) => {
    const href = link.getAttribute('href');

    // skip if already has language prefix
    if (SUPPORTED_LANGS.some((lang) => href.startsWith(`/${lang}/`))) return;

    // apply prefix
    link.setAttribute('href', `/${currentLang}${href}`);
  });
}

// LANG SWITCHER handling
export default function initLangSwitcher() {
  document.querySelectorAll('.lang-switch a').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();

      const newLang = a.getAttribute('href').replace(/\//g, '');

      const pathParts = window.location.pathname.split('/');
      pathParts[1] = newLang; // replace lang segment

      const newPath = pathParts.join('/');
      window.location.href = newPath;
    });
  });
}

rewriteInternalLinks();