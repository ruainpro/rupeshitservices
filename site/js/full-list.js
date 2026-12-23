// The full list of services, and the search that turns a problem into fixes.

const COMMON_WORDS =
  'my is the and to it on in of for not too much need want have keeps keep got think help with me'.split(' ');
const simplify = (text) => text.toLowerCase().replace(/-/g, ''); // so "wifi" finds "Wi-Fi"
const totalServices = CONTENT.fullList.reduce((sum, group) => sum + group.services.length, 0);

byId('fullList').innerHTML = CONTENT.fullList
  .map(
    (group) => `
      <div><h3>${group.group}</h3><ul>${group.services
        .map(
          (service) =>
            `<li><button data-extra="${service.name}" data-words="${simplify(service.name + ' ' + service.searchWords)}">${service.name}</button></li>`,
        )
        .join('')}</ul></div>`,
  )
  .join('');
byId('problemButtons').innerHTML = CONTENT.problems
  .map((problem) => `<button data-problem="${problem.search}">${problem.label}</button>`)
  .join('');

function searchServices(text) {
  const words = simplify(text)
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 1 && !COMMON_WORDS.includes(word));
  const matches = (word, target) =>
    target.startsWith(word) || (word.length > 4 && target.length > 3 && word.startsWith(target));

  let found = 0;
  findAll('[data-extra]').forEach((button) => {
    const targets = button.dataset.words.split(' ');
    const hit = words.some((word) => targets.some((target) => matches(word, target)));
    button.classList.toggle('found', hit);
    if (hit) found++;
  });

  byId('fullList').classList.toggle('searching', found > 0);
  byId('fullList').classList.toggle('closed', !found && !state.fullListOpen);
  byId('fullListToggle').style.display = found ? 'none' : '';
  byId('fullListToggle').textContent = state.fullListOpen ? 'Close the list' : `See all ${totalServices} services`;
  setPressed(findAll('[data-problem]'), (button) => button.dataset.problem === text);

  let result = "Not on my list, but ask me anyway. If I can't do it, I'll say so.";
  if (found) result = `${found} ${found > 1 ? 'things' : 'thing'} I can do about that. Tap to add.`;
  else if (!words.length && state.fullListOpen) result = 'Tap anything to add it to your plan.';
  else if (!words.length) result = "Type a problem, or pick one, and I'll show you what fixes it.";
  byId('searchResult').textContent = result;
}

byId('problemSearch').addEventListener('input', (event) => searchServices(event.target.value));
onClick(byId('problemButtons'), '[data-problem]', (button) => {
  const alreadyChosen = button.getAttribute('aria-pressed') === 'true';
  byId('problemSearch').value = '';
  searchServices(alreadyChosen ? '' : button.dataset.problem);
});
onClick(byId('fullList'), '[data-extra]', (button) => {
  state.extras = toggleInList(state.extras, button.dataset.extra);
  updatePlan();
});
byId('fullListToggle').addEventListener('click', () => {
  state.fullListOpen = !state.fullListOpen;
  searchServices(byId('problemSearch').value);
});
