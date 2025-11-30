import { $, on } from '../utils/dom.js';
import { lockScroll, unlockScroll } from '../utils/scrollLock.js';

export default function initMenu() {
  const hamburger = $('.hamburger');
  const sideMenu = $('#side-menu');
  const closeBtn = $('#close-menu');
  const overlay = $('#menu-overlay');

  if (!hamburger || !sideMenu || !closeBtn || !overlay) return;

  function openMenu() {
    sideMenu.classList.add('open');

    const isDesktop = window.innerWidth >= 768;

    if (isDesktop) {
      overlay.classList.add('visible');
    }

    lockScroll(); // <-- always lock scroll

    sideMenu.setAttribute('aria-hidden', 'false');
    hamburger.setAttribute('aria-expanded', 'true');

    document.addEventListener('keydown', escHandler);
  }

  function closeMenu() {
    sideMenu.classList.remove('open');
    overlay.classList.remove('visible');

    unlockScroll(); // <-- correctly restore page

    sideMenu.setAttribute('aria-hidden', 'true');
    hamburger.setAttribute('aria-expanded', 'false');

    document.removeEventListener('keydown', escHandler);
  }

  function escHandler(e) {
    if (e.key === 'Escape') closeMenu();
  }

  on(hamburger, 'click', openMenu);
  on(closeBtn, 'click', closeMenu);

  // Close when clicking overlay
  on(overlay, 'click', closeMenu);

  // Desktop only: clicking outside the panel closes it
  on(sideMenu, 'click', (e) => {
    if (e.target === sideMenu && window.innerWidth >= 768) {
      closeMenu();
    }
  });
}
