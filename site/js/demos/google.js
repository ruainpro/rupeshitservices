// Google demo: each fix moves the shop up the results.
// It stops at second place on purpose: nobody can promise first place.

const RIVALS = [
  { name: 'The big chain', hours: 'Open until 10 pm' },
  { name: 'A shop at the mall', hours: 'Open until 9 pm' },
  { name: 'The one down the road', hours: 'Open until 6 pm' },
  { name: 'Another shop nearby', hours: 'Open until 5 pm' },
];
const FIXES = ['Correct hours', 'Add photos', 'Link the website'];
const [HOURS, PHOTOS, WEBSITE] = [0, 1, 2];

byId('googleResults').innerHTML =
  RIVALS.map(
    (rival, i) =>
      `<div class="result" style="--place:${i}"><div><b>${rival.name}</b><small>${rival.hours}</small></div><i></i></div>`,
  ).join('') +
  `<div class="result your-shop" style="--place:${RIVALS.length}"><div><b data-shop-name></b><small></small></div><i></i></div>`;

function showGoogleResults() {
  const has = (fix) => state.googleFixes.includes(fix);
  const yourPlace = RIVALS.length - state.googleFixes.length;
  findAll('#googleResults .result').forEach((result, i) => {
    const yours = i === RIVALS.length;
    result.style.setProperty('--place', yours ? yourPlace : i < yourPlace ? i : i + 1);
    if (!yours) return;
    result.querySelector('small').textContent =
      (has(HOURS) ? 'Open until 9 pm' : 'Hours missing') + ', ' + (has(WEBSITE) ? 'Website' : 'No website');
    result.querySelector('i').className = has(PHOTOS) ? 'photo' : '';
  });
  choiceButtons(byId('googleFixes'), FIXES, has, (fix) => {
    state.googleFixes = has(fix) ? state.googleFixes.filter((other) => other !== fix) : [...state.googleFixes, fix];
    showGoogleResults();
  });
}

function updateGoogle(shop) {
  byId('googleSearch').textContent = shop.googleSearch;
  showGoogleResults();
}
