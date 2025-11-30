export const $ = (selector, parent = document) =>
  parent.querySelector(selector);
export const $$ = (selector, parent = document) =>
  parent.querySelectorAll(selector);

export const on = (element, event, handler) => {
  if (element) element.addEventListener(event, handler);
};
