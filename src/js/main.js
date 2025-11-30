import initMenu from './modules/menu.js';
import initHeader from './modules/header.js';
import setActiveLang from './utils/langActive.js';
import initLangSwitcher from './utils/langSwitch.js';
import initHeaderOffset from './utils/headerOffset.js';
import initAccordion from './modules/accordion.js';

document.addEventListener('DOMContentLoaded', () => {
  initMenu();
  initHeader();
  setActiveLang();
  initLangSwitcher();
  initHeaderOffset();
  initAccordion();
});
