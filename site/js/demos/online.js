// Online selling demo: a product listing, and what the shop keeps after the marketplace fee.

const EXAMPLE_FEE = 0.15; // 15%. If you change it, change the note in index.html too.

function showListingPrice() {
  const price = state.listingPrice;
  const fee = price * EXAMPLE_FEE;
  byId('priceSlider').value = price;
  byId('priceValue').textContent = dollars(price);
  byId('listingPrice').textContent = dollarsCents(price);
  byId('youKeep').textContent = 'You keep ' + dollarsCents(price - fee);
  byId('marketplaceFee').textContent = 'Fee ' + dollarsCents(fee);
}

function updateListing(shop) {
  byId('listingTitle').textContent = shop.listing.title;
  byId('listingPoints').innerHTML = shop.listing.points.map((point) => `<li>${point}</li>`).join('');
  showListingPrice();
}

byId('priceSlider').addEventListener('input', (event) => {
  state.listingPrice = +event.target.value;
  showListingPrice();
});
