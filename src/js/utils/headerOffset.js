function updateHeaderOffset() {
  const header = document.querySelector('header');
  if (!header) return;

  const height = header.offsetHeight;
  document.documentElement.style.setProperty('--header-offset', height + 'px');
}

export default function initHeaderOffset() {
  updateHeaderOffset();
  window.addEventListener('resize', updateHeaderOffset);
  window.addEventListener('load', updateHeaderOffset);
}