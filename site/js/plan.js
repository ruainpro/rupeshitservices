// The visitor's plan: adding services, the bar at the bottom, starter plans and the payback sums.

let contactOnScreen = false;
let presenterOnScreen = false;

const plannedServices = () => CONTENT.services.filter((service) => state.plan.includes(service.id));
const plannedNames = () => [...plannedServices().map((service) => service.name), ...state.extras];
const sameItems = (a, b) => a.length === b.length && a.every((item) => b.includes(item));

function costOf(services) {
  const add = (list) => list.reduce((sum, service) => sum + service.price, 0);
  return {
    setup: add(services.filter((service) => !service.monthly)),
    monthly: add(services.filter((service) => service.monthly)),
    unpriced: services.filter((service) => !service.price),
  };
}

function updatePlan() {
  findAll('[data-add-service]').forEach((button) => {
    const added = state.plan.includes(button.dataset.addService);
    button.classList.toggle('outline', added);
    button.textContent = added ? 'Remove' : 'Add to my plan';
  });
  setPressed(findAll('[data-extra]'), (button) => state.extras.includes(button.dataset.extra));
  setPressed(findAll('[data-starter]'), (button) =>
    sameItems(CONTENT.starterPlans[button.dataset.starter].services, state.plan),
  );

  const names = plannedNames();
  const { setup, monthly, unpriced } = costOf(plannedServices());
  const later = unpriced.length || state.extras.length;
  byId('planNames').textContent = names.length > 2 ? names.length + ' services chosen' : names.join(', ');
  byId('planPrice').textContent = [
    setup && `from ${dollars(setup)} to set up`,
    monthly && `${dollars(monthly)} a month`,
    later && (setup || monthly ? 'the rest priced after we talk' : 'priced after we talk'),
  ]
    .filter(Boolean)
    .join(' + ');

  updatePlanBar();
  updateMessage();
  updatePayback();
}

// Hides the bar while the video or the contact section is on screen.
function updatePlanBar() {
  const show = plannedNames().length > 0 && !contactOnScreen && !presenterOnScreen;
  byId('planBar').classList.toggle('showing', show);
  byId('whatsappButton').classList.toggle('raised', show);
  byId('whatsappButton').classList.toggle('hidden', contactOnScreen || scrollY < 500);
}

function changePlan(change) {
  change();
  updatePlan();
  replay(byId('planBar'), 'bounce');
}

const toggleInList = (list, item) => (list.includes(item) ? list.filter((other) => other !== item) : [...list, item]);

onClick(byId('services'), '[data-add-service]', (button) =>
  changePlan(() => (state.plan = toggleInList(state.plan, button.dataset.addService))),
);

// Starter plans
byId('starterPlans').innerHTML = CONTENT.starterPlans
  .map((plan, i) => {
    const services = plan.services.map(serviceById);
    const { setup, monthly, unpriced } = costOf(services);
    return `
      <button data-starter="${i}" style="background:${plan.background};color:${plan.textColour}">
        <b class="display">${plan.title}</b>
        <ul>${services.map((service) => `<li>${service.name}</li>`).join('')}</ul>
        <em>From ${dollars(setup)}${monthly ? `, then ${dollars(monthly)} a month` : ''}${
          unpriced.length ? `<br>${unpriced.map((service) => service.name).join(', ')} priced after we talk` : ''
        }</em>
      </button>`;
  })
  .join('');
onClick(byId('starterPlans'), '[data-starter]', (button) => {
  const { services } = CONTENT.starterPlans[button.dataset.starter];
  changePlan(() => (state.plan = sameItems(services, state.plan) ? [] : [...services]));
});

// "When would it pay for itself?" (in the questions)
byId('paybackGrid').innerHTML = Array.from({ length: 52 }, (_, i) => `<i style="--n:${i}"></i>`).join('');

function updatePayback() {
  const { setup, monthly } = costOf(plannedServices());
  const example = CONTENT.services[0]; // used while nothing with a price is chosen
  const nothingChosen = !setup && !monthly;
  const cost = nothingChosen ? example.price : setup;
  const extraPerWeek = state.profitPerSale * state.extraSales;
  const leftPerWeek = extraPerWeek - (monthly * 12) / 52;
  const weeks = leftPerWeek > 0 ? Math.max(1, Math.ceil(cost / leftPerWeek)) : 0;
  const what = nothingChosen
    ? `a ${dollars(example.price)} ${example.name.toLowerCase()}`
    : [setup && dollars(setup) + ' of setup', monthly && dollars(monthly) + ' a month'].filter(Boolean).join(' plus ') +
      ' from your plan';

  byId('profitSlider').value = state.profitPerSale;
  byId('salesSlider').value = state.extraSales;
  byId('profitValue').textContent = dollars(state.profitPerSale);
  byId('salesValue').textContent = state.extraSales;
  byId('paybackWeeks').textContent = !weeks
    ? 'Not yet'
    : weeks > 104
      ? 'Over 2 years'
      : weeks + (weeks > 1 ? ' weeks' : ' week');
  byId('paybackNote').textContent = weeks
    ? `${dollars(extraPerWeek)} extra a week covers ${what}. This is only math on your own numbers, not a promise.`
    : `${dollars(extraPerWeek)} extra a week doesn't cover ${what}. Start smaller, or try more sales.`;
  findAll('i', byId('paybackGrid')).forEach((square, i) => square.classList.toggle('filled', i < weeks));
}
byId('profitSlider').addEventListener('input', (event) => {
  state.profitPerSale = +event.target.value;
  updatePayback();
});
byId('salesSlider').addEventListener('input', (event) => {
  state.extraSales = +event.target.value;
  updatePayback();
});
