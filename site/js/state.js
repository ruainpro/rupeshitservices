// Everything the visitor has chosen or typed so far.

let state = {
  shopType: 'cafe', // a key from CONTENT.shops
  shopName: '',
  openService: CONTENT.services[0].id,

  plan: [], // ids of main services
  extras: [], // names from the full list
  customerName: '',
  customerProblem: '',
  bestTime: '',

  tillItems: [0, 3],
  listingPrice: CONTENT.shops.cafe.listing.price,
  showRawVideo: false,
  googleFixes: [],
  logoShape: 0,
  logoColour: 0,
  report: 0,

  profitPerSale: 15,
  extraSales: 6,
  checkupAnswers: {}, // question number: 1 for yes, 0 for no
  fullListOpen: false,
};

let exampleName = ''; // the name being typed by the opening animation

const currentShop = () => CONTENT.shops[state.shopType];
const currentName = () => state.shopName.trim() || exampleName || 'Your Shop';
const serviceById = (id) => CONTENT.services.find((service) => service.id === id);
