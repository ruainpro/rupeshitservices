// Small tools used by all the other files.

const byId = (id) => document.getElementById(id);
const findAll = (selector, parent = document) => [...parent.querySelectorAll(selector)];

const dollars = (amount) => '$' + amount.toLocaleString('en-CA'); // $1,200
const dollarsCents = (amount) => '$' + amount.toFixed(2); // $5.25

// Makes typed text safe to place inside HTML.
const safeText = (text) => text.replace(/[&<>"]/g, (c) => '&#' + c.charCodeAt() + ';');

// True when the visitor's device asks for less movement.
const reducedMotion = matchMedia('(prefers-reduced-motion:reduce)').matches;

// Removes a class and adds it back, so its CSS animation starts again.
function replay(element, className = 'play') {
  element.classList.remove(className);
  void element.offsetWidth;
  element.classList.add(className);
}

// Runs handler(button) when a button matching the selector is clicked, even if it was added later.
function onClick(parent, selector, handler) {
  parent.addEventListener('click', (event) => {
    const button = event.target.closest(selector);
    if (button && parent.contains(button)) handler(button);
  });
}

// Marks which buttons in a group are pressed.
function setPressed(buttons, isPressed) {
  buttons.forEach((button) => button.setAttribute('aria-pressed', isPressed(button)));
}

// Fills an element with a row of choice buttons. The chosen one stays focused after a click.
function choiceButtons(element, labels, isPressed, onChoose) {
  element.innerHTML = labels
    .map((label, i) => `<button data-choice="${i}" aria-pressed="${isPressed(i)}">${label}</button>`)
    .join('');
  element.onclick = (event) => {
    const button = event.target.closest('[data-choice]');
    if (!button) return;
    const i = +button.dataset.choice;
    onChoose(i);
    element.children[i].focus();
  };
}

// Calls callback(isVisible, element) when elements enter or leave the screen.
function whenVisible(elements, callback, options) {
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((entry) => callback(entry.isIntersecting, entry.target)),
    options,
  );
  elements.forEach((element) => observer.observe(element));
}

// The same, but only the first time each element appears.
function onFirstView(elements, callback, options) {
  const seen = new Set();
  whenVisible(
    elements,
    (visible, element) => {
      if (!visible || seen.has(element)) return;
      seen.add(element);
      callback(element);
    },
    options,
  );
}
