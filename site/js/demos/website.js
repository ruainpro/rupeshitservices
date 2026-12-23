// Website demo: slide between an old site and a new one, or see it on a phone.

let wipePlaying = false;

function moveSlider(percent) {
  byId('compare').style.setProperty('--split', percent + '%');
}

function updateWebsiteDemo(shop) {
  findAll('[data-site="menu"]').forEach((element) => (element.textContent = shop.website.menu));
  findAll('[data-site="tagline"]').forEach((element) => (element.textContent = shop.website.tagline));
  findAll('[data-site="button"]').forEach((element) => (element.textContent = shop.website.button));
}

// Makes the name as large as it can be in the demo.
function fitWebsiteName(name) {
  const small = innerWidth <= 600;
  const longestLine = Math.max(...name.split(/\s+/).map((word) => word.length), name.length / 2.2);
  const size = Math.min(small ? 13 : 7.4, (small ? 88 : 48) / (longestLine * 0.74));
  document.querySelector('.new-site .site-name').style.fontSize = size + 'cqw';
}

// Slides from the old site to the new one by itself.
function playWebsiteWipe() {
  if (reducedMotion) return;
  wipePlaying = true;
  const start = performance.now();
  const step = (now) => {
    if (!wipePlaying) return;
    const progress = Math.max(0, Math.min(1, (now - start) / 1900));
    const percent = 4 + (innerWidth <= 600 ? 62 : 60) * (1 - (1 - progress) ** 3);
    moveSlider(percent);
    byId('compareSlider').value = percent;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

byId('compareSlider').addEventListener('input', (event) => {
  wipePlaying = false;
  moveSlider(event.target.value);
});
onClick(byId('website'), '[data-screen]', (button) => {
  wipePlaying = false;
  setPressed(findAll('[data-screen]'), (other) => other === button);
  byId('compare').classList.toggle('phone-view', button.dataset.screen === 'phone');
});
onFirstView([byId('compare')], playWebsiteWipe, { threshold: 0.35 });
