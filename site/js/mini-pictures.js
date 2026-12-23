// The small animated pictures on the service buttons. Each is drawn in a 160 x 90 box.
// The movement is in css/mini-pictures.css and runs only while the button has "playing" or "hovered".

const TICK = 'M-4 0 l3 3 6-7'; // a small tick, drawn around the middle

const MINI_PICTURES = {
  website: {
    colour: '#fccf2b',
    drawing: `
      <rect x="28" y="14" width="104" height="66" rx="5" fill="#fff"/>
      <path d="M28 26h104" stroke="#14161a" stroke-width="2"/><circle cx="35" cy="20" r="2"/><circle cx="42" cy="20" r="2"/>
      <rect x="36" y="34" width="40" height="8" rx="2"/><rect x="36" y="47" width="32" height="4" rx="2" fill="#9aa1ab"/>
      <rect x="36" y="60" width="24" height="10" rx="3" fill="#d8283c"/><circle cx="105" cy="53" r="17" fill="#237a71"/>
      <g class="old"><path d="M28 27h104v48a5 5 0 0 1-5 5H33a5 5 0 0 1-5-5Z" fill="#c9c5b5"/><path d="M44 38h72M50 46h60M44 54h72M58 62h44" stroke="#5a5f8c" stroke-width="3"/></g>`,
  },
  till: {
    colour: '#2c66da',
    drawing: `
      <g class="receipt"><path d="M54 18h52v56l-6.500-5-6.500 5-6.500-5-6.500 5-6.500-5-6.500 5-6.500-5-6.500 5Z" fill="#fff"/>
      <path d="M62 30h22M62 39h26M62 48h18M94 30h5M94 39h5M94 48h5" stroke="#9aa1ab" stroke-width="3"/><path d="M62 59h36" stroke="#14161a" stroke-width="5"/></g>
      <rect x="0" y="0" width="160" height="14" fill="#2c66da"/><rect x="42" y="12" width="76" height="9" rx="4"/>`,
  },
  online: {
    colour: '#fba6b7',
    drawing: `
      <g class="order one"><rect x="26" y="13" width="108" height="28" rx="6" fill="#fff"/><rect x="33" y="19" width="16" height="16" rx="3" fill="#d8283c"/><path d="M56 24h34M56 31h22" stroke="#14161a" stroke-width="3"/><path d="M112 27h14" stroke="#237a71" stroke-width="6"/></g>
      <g class="order two"><rect x="26" y="49" width="108" height="28" rx="6" fill="#fff"/><rect x="33" y="55" width="16" height="16" rx="3" fill="#2c66da"/><path d="M56 60h28M56 67h34" stroke="#14161a" stroke-width="3"/><path d="M108 63h18" stroke="#237a71" stroke-width="6"/></g>`,
  },
  security: {
    colour: '#d8283c',
    drawing: `
      <circle class="alarm" cx="80" cy="50" r="30" fill="none" stroke="#fff" stroke-width="4"/>
      <path class="shackle" d="M67 42V31a13 13 0 0 1 26 0v11" fill="none" stroke="#fff" stroke-width="7"/>
      <rect x="57" y="40" width="46" height="36" rx="6"/><circle cx="80" cy="55" r="5" fill="#fff"/><path d="M80 57v9" stroke="#fff" stroke-width="4"/>`,
  },
  video: {
    colour: '#237a71',
    drawing: `
      <rect x="57" y="8" width="46" height="74" rx="7"/><g class="scene"><circle cx="80" cy="50" r="15" fill="#fba6b7"/><path d="m75 42 13 8-13 8Z"/></g>
      <rect class="caption" x="62" y="17" width="36" height="9" rx="2" fill="#fccf2b"/><path d="M62 75h36" stroke="#59606a" stroke-width="3"/><path class="progress" d="M62 75h36" stroke="#fff" stroke-width="3"/>`,
  },
  care: {
    colour: '#fccf2b',
    drawing:
      '<rect x="34" y="10" width="92" height="70" rx="6" fill="#fff"/><path d="M34 16a6 6 0 0 1 6-6h80a6 6 0 0 1 6 6v7H34Z"/>' +
      [0, 1, 2, 3, 4, 5, 6, 7]
        .map((i) => {
          const x = 48 + (i % 4) * 21;
          const y = 38 + (i >> 2) * 24;
          return `<rect x="${x - 8}" y="${y - 8}" width="16" height="16" rx="3" fill="#e4e7eb"/><path class="tick" style="--n:${i}" transform="translate(${x} ${y})" d="${TICK}" fill="none" stroke="#237a71" stroke-width="3.5"/>`;
        })
        .join(''),
  },
  google: {
    colour: '#2c66da',
    drawing: `
      <g class="rival" style="--from:-24px"><rect x="30" y="35" width="100" height="19" rx="5" fill="#a9c1f1"/></g><g class="rival" style="--from:-24px"><rect x="30" y="59" width="100" height="19" rx="5" fill="#a9c1f1"/></g>
      <g class="you"><rect x="24" y="10" width="112" height="21" rx="5" fill="#fff"/><path d="M32 21h46" stroke="#14161a" stroke-width="5"/><path d="m122 15 2 4.200 4.600.6-3.300 3.200.8 4.600-4.100-2.200-4.100 2.200.8-4.600-3.300-3.200 4.600-.6Z" fill="#d8283c"/></g>`,
  },
  brand: {
    colour: '#fba6b7',
    drawing: `
      <g class="logo-shape one"><circle cx="80" cy="45" r="30"/><circle cx="80" cy="45" r="24" fill="none" stroke="#fccf2b" stroke-width="2.500"/><path d="M80 28 94 58H66Z" fill="#fccf2b"/></g>
      <g class="logo-shape two"><path d="M50 75V45a30 30 0 0 1 60 0v30Z" fill="#c3283b"/><path d="M80 28 94 58H66Z" fill="#fff"/></g>
      <g class="logo-shape three"><path d="M46 25h68v40H46ZM46 15h68v5H46ZM46 70h68v5H46Z" fill="#1f3fa8"/><path d="M80 30 91 60H69Z" fill="#fff4df"/></g>`,
  },
  ai: {
    colour: '#237a71',
    drawing: `
      <g class="bubble one"><path d="M28 14h66a7 7 0 0 1 7 7v10a7 7 0 0 1-7 7H28Z" fill="#fff"/><path d="M38 23h50M38 30h30" stroke="#9aa1ab" stroke-width="3"/></g>
      <g class="bubble two"><path d="M132 48H66a7 7 0 0 0-7 7v14a7 7 0 0 0 7 7h66Z"/><path class="writing" d="M70 58h52" stroke="#fccf2b" stroke-width="3.500"/><path class="writing later" d="M70 67h36" stroke="#fccf2b" stroke-width="3.500"/></g>`,
  },
  reports: {
    colour: '#fccf2b',
    drawing:
      [28, 22, 34, 40, 50, 62]
        .map(
          (h, i) =>
            `<rect class="bar" style="--n:${i}" x="${31 + i * 17}" y="${76 - h}" width="12" height="${h}" rx="2" fill="${i === 5 ? '#d8283c' : '#14161a'}"/>`,
        )
        .join('') + '<path d="M24 78h112" stroke="#14161a" stroke-width="3"/>',
  },
  // Used for a service that has no demo.
  other: {
    colour: '#c9d0d8',
    drawing:
      '<circle cx="80" cy="45" r="26"/><path class="tick" style="--n:0" d="m69 46 8 8 15-18" fill="none" stroke="#fff" stroke-width="6"/>',
  },
};

function miniPicture(demo) {
  const name = MINI_PICTURES[demo] ? demo : 'other';
  const { colour, drawing } = MINI_PICTURES[name];
  return `<svg class="mini mini-${name}" viewBox="0 0 160 90" aria-hidden="true" fill="#14161a" style="background:${colour}">${drawing}</svg>`;
}
