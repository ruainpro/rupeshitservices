// The top of the page: the shop's name, the shop type buttons and the big picture.

// The name printed on the product in each picture. The numbers are positions inside a 1600 x 900 picture.
const nameSize = (name, width, largest) => Math.min(largest, width / (name.length * 0.72));
const NAME_ON_PICTURE = {
  cafe: (name, size) =>
    `<text x="1106" y="585" text-anchor="middle" font-size="${size(275, 54)}" fill="#1c5f58" style="mix-blend-mode:multiply">${name}</text>`,
  salon: (name, size) =>
    `<text x="1040" y="572" text-anchor="middle" font-size="${size(132, 30)}" fill="#7c0f2c" style="mix-blend-mode:multiply">${name}</text>
     <path d="M1000 596h80" stroke="#7c0f2c" stroke-width="3"/>`,
  grocery: (name, size) =>
    `<g transform="translate(962 612) rotate(-10)"><ellipse rx="70" ry="46" fill="#fff"/><ellipse rx="63" ry="39" fill="#157a3c"/>
     <text y="8" text-anchor="middle" font-size="${size(112, 25)}" fill="#fff">${name}</text></g>`,
  garage: (name, size) =>
    `<path id="tirePath" d="M1012 476A150 199 0 0 1 1312 476" fill="none"/>
     <text font-size="${size(400, 40)}" fill="#f4f4f4" letter-spacing="3"><textPath href="#tirePath" startOffset="50%" text-anchor="middle">${name}</textPath></text>`,
};

// Steam and bubbles.
const PICTURE_EFFECTS = {
  cafe: '<path d="M1050 460c-34-50 34-80 0-140"/><path d="M1115 450c36-54-36-90 0-160"/><path d="M1175 460c-30-50 30-80 0-130"/>',
  salon:
    '<circle cx="930" cy="290" r="14"/><circle cx="960" cy="300" r="25"/><circle cx="905" cy="320" r="9"/><circle cx="945" cy="280" r="18"/>',
};

function printNameOnPicture(picture) {
  const draw = NAME_ON_PICTURE[picture.dataset.shop];
  const name = currentName();
  if (draw) picture.lastChild.innerHTML = draw(safeText(name), (width, largest) => nameSize(name, width, largest));
}

// Shows the picture for the current shop type. With a button, the new picture opens out from that button.
function showPicture(fromButton) {
  const holder = byId('heroPictures');
  const picture = document.createElement('div');
  picture.className = 'hero-picture';
  picture.dataset.shop = state.shopType;
  picture.innerHTML =
    `<img src="${currentShop().picture}" alt="">` +
    `<svg class="effects" viewBox="0 0 1600 900" aria-hidden="true">${PICTURE_EFFECTS[state.shopType] || ''}</svg>` +
    `<svg viewBox="0 0 1600 900" aria-hidden="true"></svg>`;
  printNameOnPicture(picture);

  if (!fromButton || reducedMotion) {
    holder.replaceChildren(picture);
    return;
  }

  const button = fromButton.getBoundingClientRect();
  const reveal = () => {
    holder.append(picture);
    const box = picture.getBoundingClientRect();
    picture.style.setProperty('--from-x', button.left + button.width / 2 - box.left + 'px');
    picture.style.setProperty('--from-y', button.top + button.height / 2 - box.top + 'px');
    picture.classList.add('opening');
    setTimeout(() => {
      while (holder.contains(picture) && holder.firstChild !== picture) holder.firstChild.remove();
    }, 950);
  };
  picture.firstChild.decode().then(reveal, reveal);
}

// Puts the shop's name everywhere it appears.
function updateName() {
  const name = currentName();
  findAll('[data-shop-name]').forEach((element) => (element.textContent = name));
  findAll('.hero-picture').forEach(printNameOnPicture);

  // Long names get smaller letters so they stay on one line.
  const input = byId('shopName');
  const headingSize = parseFloat(getComputedStyle(input.parentNode).fontSize);
  input.style.fontSize = Math.min(1, input.clientWidth / (name.length * 0.72 * headingSize)) + 'em';

  fitWebsiteName(name);
  updateOwnerEmail(name);
  printReceipt();
  drawBrand();
  updateMessage();
}

// Changes the whole page to the current shop type.
function updateShopType(fromButton) {
  const shop = currentShop();
  document.body.dataset.shop = state.shopType;
  setPressed(findAll('[data-shop-type]'), (button) => button.dataset.shopType === state.shopType);
  showPicture(fromButton);
  updateWebsiteDemo(shop);
  updateTill(shop);
  updateListing(shop);
  updateVideoDemo(shop);
  updateGoogle(shop);
  updateName();
  if (state.openService === 'ai') askQuestion(0);
  if (state.openService === 'reports') showReport();
}

function chooseShopType(type, fromButton) {
  state.shopType = type;
  state.tillItems = [0, 3];
  state.listingPrice = currentShop().listing.price;
  updateShopType(fromButton);
}

byId('shopTypes').innerHTML = Object.entries(CONTENT.shops)
  .map(([type, shop]) => `<button data-shop-type="${type}">${shop.label}</button>`)
  .join('');
onClick(byId('shopTypes'), '[data-shop-type]', (button) => {
  if (button.dataset.shopType !== state.shopType) chooseShopType(button.dataset.shopType, button);
});

byId('shopName').addEventListener('input', (event) => {
  state.shopName = event.target.value;
  updateName();
});
byId('shopName').addEventListener('keydown', (event) => {
  if (event.key !== 'Enter') return;
  event.target.blur();
  byId('services').scrollIntoView();
});
addEventListener('resize', updateName);

// The picture leans a little toward the mouse.
const hero = document.querySelector('.hero');
if (!reducedMotion) {
  hero.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    hero.style.setProperty('--lean-x', (0.5 - event.clientX / innerWidth) * 20 + 'px');
    hero.style.setProperty('--lean-y', (0.5 - event.clientY / innerHeight) * 12 + 'px');
  });
}

// The opening: types an example name for each kind of shop, once.
// It stops as soon as the visitor taps, types or scrolls.
let introRunning = true;
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function stopIntro() {
  if (!introRunning) return;
  introRunning = false;
  exampleName = '';
  byId('shopName').placeholder = 'Your Shop';
  updateName();
}

async function playIntro() {
  if (reducedMotion || state.shopName) return stopIntro();
  const first = state.shopType;
  await wait(1100);
  for (const type of Object.keys(CONTENT.shops)) {
    if (!introRunning) return;
    if (type !== state.shopType) {
      exampleName = '';
      chooseShopType(type, document.querySelector(`[data-shop-type="${type}"]`));
      await wait(750);
    }
    const name = CONTENT.shops[type].exampleName;
    for (let i = 1; i <= name.length; i++) {
      if (!introRunning) return;
      exampleName = name.slice(0, i);
      byId('shopName').placeholder = exampleName;
      updateName();
      await wait(75);
    }
    await wait(1500);
  }
  if (!introRunning) return;
  exampleName = '';
  chooseShopType(first, document.querySelector(`[data-shop-type="${first}"]`));
  stopIntro();
}

['pointerdown', 'keydown', 'input', 'click', 'wheel', 'touchstart'].forEach((type) =>
  addEventListener(type, stopIntro, { passive: true, capture: true }),
);
addEventListener('scroll', () => scrollY > 200 && stopIntro(), { passive: true });
