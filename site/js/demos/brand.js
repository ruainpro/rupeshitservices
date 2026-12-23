// Logo demo: pick a shape and colours, and see them on a card and a bag.

const LOGO_SHAPES = ['Badge', 'Arch', 'Stripe'];
const LOGO_COLOURS = [
  ['#14161a', '#ffcf3a'],
  ['#0d4f49', '#ffe9dc'],
  ['#c3283b', '#ffffff'],
  ['#fff4df', '#1f3fa8'],
];
const PALE_COLOURS = 3; // this pair is swapped on the bag, so the logo stays visible

function logo(letter, back, front) {
  const shapes = [
    `<circle cx="50" cy="50" r="46" fill="${back}"/><circle cx="50" cy="50" r="38" fill="none" stroke="${front}" stroke-width="3"/>`,
    `<path d="M8 96V50a42 42 0 0 1 84 0v46Z" fill="${back}"/>`,
    `<path d="M4 18h92v64H4Z" fill="${back}"/><path d="M4 6h92v7H4zM4 87h92v7H4z" fill="${back}"/>`,
  ];
  const arch = state.logoShape === 1;
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${shapes[state.logoShape]}<text x="50" y="${arch ? 78 : 70}" text-anchor="middle" font-size="${arch ? 62 : 54}" font-weight="800" fill="${front}" style="font-family:var(--display-font)">${letter}</text></svg>`;
}

function drawBrand(animate) {
  const [back, front] = LOGO_COLOURS[state.logoColour];
  const letter = safeText([...currentName()][0].toUpperCase());
  const preview = byId('brandPreview');
  preview.style.cssText = `--card:${back};--card-text:${front}`;
  preview.innerHTML = `
    <div class="business-card">${logo(letter, front, back)}<b>${safeText(currentName())}<span>Open every day</span></b></div>
    <div class="paper-bag">${state.logoColour === PALE_COLOURS ? logo(letter, front, back) : logo(letter, back, front)}</div>`;
  if (animate) replay(preview);

  choiceButtons(
    byId('logoShapes'),
    LOGO_SHAPES,
    (i) => i === state.logoShape,
    (i) => {
      state.logoShape = i;
      drawBrand(true);
    },
  );
  choiceButtons(
    byId('logoColours'),
    LOGO_COLOURS.map(() => ''),
    (i) => i === state.logoColour,
    (i) => {
      state.logoColour = i;
      drawBrand(true);
    },
  );
  findAll('#logoColours button').forEach((button, i) => {
    button.setAttribute('aria-label', `Colours ${i + 1}`);
    button.style.cssText = `--first:${LOGO_COLOURS[i][0]};--second:${LOGO_COLOURS[i][1]}`;
  });
}
