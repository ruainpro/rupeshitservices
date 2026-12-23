// Till demo: tap items, take a payment and print a receipt.

const MOST_ITEMS = 7;
let startNewSale = true; // after a payment, the next tap starts again

function tillTotals() {
  const shop = currentShop();
  const items = state.tillItems.map((i) => shop.items[i]);
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const tax = Math.round(subtotal * shop.taxRate * 100) / 100;
  return { items, tax, total: subtotal + tax };
}

function showTotal() {
  byId('tillTotal').textContent = dollarsCents(tillTotals().total);
}

function updateTill(shop) {
  byId('tillKeys').innerHTML = shop.items
    .map((item, i) => `<button data-item="${i}">${item.name}<small>${dollarsCents(item.price)}</small></button>`)
    .join('');
  showTotal();
}

function printReceipt() {
  const { items, tax, total } = tillTotals();
  const lines = items.map((item) => `<div><span>${item.name}</span><span>${item.price.toFixed(2)}</span></div>`);
  byId('receipt').innerHTML = `
    <h3>${safeText(currentName())}</h3>
    ${lines.join('')}
    <div class="receipt-tax"><span>HST ${Math.round(currentShop().taxRate * 100)}%</span><span>${tax.toFixed(2)}</span></div>
    <div><b>Total</b><b>${dollarsCents(total)}</b></div>
    <p>Thank you</p>`;
}

onClick(byId('tillKeys'), '[data-item]', (button) => {
  if (startNewSale || state.tillItems.length >= MOST_ITEMS) state.tillItems = [];
  startNewSale = false;
  state.tillItems.push(+button.dataset.item);
  showTotal();
});
byId('takePayment').addEventListener('click', (event) => {
  startNewSale = true;
  replay(event.target.parentNode, 'card-tap'); // the bank card slides up first
  setTimeout(
    () => {
      printReceipt();
      replay(byId('receipt'));
    },
    reducedMotion ? 0 : 480,
  );
});
