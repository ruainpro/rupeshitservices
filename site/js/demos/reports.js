// Sales report demo. The numbers are made up.

const REPORT_NAMES = ['By day', 'By hour', 'By product'];

function reportData() {
  const items = currentShop().items;
  const last = items[items.length - 1].name.toLowerCase();
  return [
    {
      bars: { Mon: 42, Tue: 38, Wed: 45, Thu: 51, Fri: 78, Sat: 96, Sun: 64 },
      advice: 'Saturday is your best day. Tuesday is the quietest, so try an offer then.',
    },
    {
      bars: { '8 am': 30, '10 am': 44, '12 pm': 88, '2 pm': 41, '4 pm': 61, '6 pm': 94 },
      advice: 'Noon and 6 pm are busiest. Put your second person on then, not at 2.',
    },
    {
      bars: Object.fromEntries(items.map((item, i) => [item.name, [92, 67, 48, 31][i] || 20])),
      advice: `${items[0].name} sells three times as much as ${last}. Keep it at the front.`,
    },
  ];
}

function showReport() {
  const { bars, advice } = reportData()[state.report];
  const best = Math.max(...Object.values(bars));
  byId('reportBars').innerHTML = Object.entries(bars)
    .map(
      ([label, value], i) =>
        `<div class="${value === best ? 'best' : ''}" style="--height:${value};--n:${i}">${value}<i></i><span>${label}</span></div>`,
    )
    .join('');
  replay(byId('reportBars'));
  byId('reportAdvice').textContent = advice;
  choiceButtons(
    byId('reportTabs'),
    REPORT_NAMES,
    (i) => i === state.report,
    (i) => {
      state.report = i;
      showReport();
    },
  );
}
