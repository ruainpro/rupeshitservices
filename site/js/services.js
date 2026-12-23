// The rolling line, the service buttons and opening one service at a time.

const priceLabel = (service) =>
  service.price ? dollars(service.price) + (service.monthly ? ' a month' : '') : 'Ask for a price';

// The heading, list, price and button beside each demo.
function serviceInfo(service) {
  const price = service.price
    ? `<div class="price display"><small>${service.monthly ? 'Each month' : 'Starting from'}</small>${dollars(service.price)}</div>`
    : '<div class="price-later">Priced in writing after we talk</div>';
  return `
    <div><h2>${service.heading}</h2><p>${service.text}</p></div>
    <ul>${service.includes.map((item) => `<li>${item}</li>`).join('')}</ul>
    <div class="buy">${price}<button class="btn" data-add-service="${service.id}"></button></div>`;
}

// Demos with a section of their own. The others share the "moreDemos" section.
const OWN_SECTION = ['website', 'till', 'online', 'security', 'video', 'care'];

// What to do each time a demo is opened.
const START_DEMO = {
  website: () => playWebsiteWipe(),
  till: () => replay(byId('receipt')),
  online: () => replay(byId('listing')),
  care: () => replay(byId('careCalendar')),
  brand: () => drawBrand(true),
  ai: () => askQuestion(0),
  reports: () => showReport(),
};

function openService(id, byVisitor) {
  const services = CONTENT.services;
  const position = services.findIndex((service) => service.id === id);
  const service = services[position];
  state.openService = id;

  const ownSection = OWN_SECTION.includes(service.demo);
  const section = byId(ownSection ? service.demo : 'moreDemos');
  findAll('#serviceDemos > section').forEach((element) => (element.hidden = element !== section));
  if (!ownSection) {
    findAll('.demo-panel').forEach((panel) =>
      panel.classList.toggle('open', panel.dataset.demo === (service.demo || 'none')),
    );
  }
  const info = section.querySelector('.service-info');
  info.innerHTML = serviceInfo(service);
  if (byVisitor) replay(info, 'arriving');

  setPressed(findAll('[data-open-service]'), (button) => button.dataset.openService === id);
  byId('nextService').textContent = 'Next: ' + services[(position + 1) % services.length].name;
  updatePlan();
  if (START_DEMO[service.demo] && (byVisitor || !ownSection)) START_DEMO[service.demo]();

  // Scrolls to the demo if it is off the screen.
  const top = byId('serviceDemos').getBoundingClientRect().top;
  if (byVisitor && (top < 60 || top > innerHeight * 0.55)) {
    requestAnimationFrame(() =>
      scrollTo({
        top: scrollY + byId('serviceDemos').getBoundingClientRect().top - 62,
        behavior: reducedMotion ? 'auto' : 'smooth',
      }),
    );
  }
}

byId('serviceMenu').innerHTML = CONTENT.services
  .map(
    (service) => `
      <button data-open-service="${service.id}">
        ${miniPicture(service.demo)}
        <b>${service.name}</b><span>${priceLabel(service)}</span>
      </button>`,
  )
  .join('');

onClick(byId('serviceMenu'), '[data-open-service]', (button) => {
  stopTour();
  openService(button.dataset.openService, true);
});
byId('nextService').addEventListener('click', () => {
  const services = CONTENT.services;
  const position = services.findIndex((service) => service.id === state.openService);
  openService(services[(position + 1) % services.length].id, true);
});

// The tour: rolls "I can ..." through every service and plays the matching small picture.
// It runs only while it is on the screen, and stops when the visitor picks a service or presses Pause.
const TOUR_SPEED = 2300; // milliseconds for each service
let tourPosition = -1;
let tourTimer;
let tourStopped = reducedMotion;

function showTourStep(position) {
  const service = CONTENT.services[position];
  const line = byId('rollingLine');
  const oldText = line.lastElementChild;
  if (oldText) {
    oldText.className = 'leaving';
    setTimeout(() => oldText.remove(), 450);
  }
  const text = document.createElement('span');
  text.className = 'coming';
  text.textContent = service.iCan || service.name.toLowerCase();
  line.append(text);
  text.style.fontSize = Math.min(1, line.clientWidth / text.scrollWidth) + 'em'; // long phrases shrink to fit
  findAll('#serviceMenu button').forEach((button, i) => button.classList.toggle('playing', i === position));
}
function nextTourStep() {
  tourPosition = (tourPosition + 1) % CONTENT.services.length;
  showTourStep(tourPosition);
}
function startTour() {
  clearInterval(tourTimer);
  nextTourStep();
  tourTimer = setInterval(nextTourStep, TOUR_SPEED);
}
function stopTour() {
  tourStopped = true;
  clearInterval(tourTimer);
  findAll('#serviceMenu .playing').forEach((button) => button.classList.remove('playing'));
  byId('tourButton').textContent = 'Play';
}

byId('tourButton').addEventListener('click', () => {
  if (!tourStopped) return stopTour();
  tourStopped = false;
  byId('tourButton').textContent = 'Pause';
  startTour();
});
whenVisible([byId('serviceMenu')], (visible) => {
  clearInterval(tourTimer);
  if (visible && !tourStopped) startTour();
});
if (reducedMotion) byId('tourButton').hidden = true;
showTourStep((tourPosition = 0));
findAll('#serviceMenu .playing').forEach((button) => button.classList.remove('playing'));

// Pointing at a button plays its picture.
findAll('#serviceMenu button').forEach((button) => {
  button.addEventListener('pointerenter', () => button.classList.add('hovered'));
  button.addEventListener('pointerleave', () => button.classList.remove('hovered'));
});
