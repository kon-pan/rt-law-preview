export default function initAccordion(selector = '.accordion-item') {
  const items = document.querySelectorAll(selector);

  items.forEach((item) => {
    const header = item.querySelector('.accordion-header');
    const content = item.querySelector('.accordion-content');

    header.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      if (isOpen) {
        item.classList.remove('open');
        header.classList.remove('active');
        content.style.maxHeight = null;
      } else {
        item.classList.add('open');
        header.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });
}
