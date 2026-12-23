// Monthly care demo: a month of work on a calendar.

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function drawCalendar() {
  let taskNumber = 0;
  const cells = Array.from({ length: 28 }, (_, i) => {
    const task = CONTENT.careMonth.find((item) => item.day === i + 1);
    if (!task) return '<div></div>';
    return `<button data-day="${task.day}" style="--n:${taskNumber++}">${task.title}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 13 5 6L20 6"/></svg></button>`;
  });
  byId('careCalendar').innerHTML = DAYS.map((day) => `<span>${day}</span>`).join('') + cells.join('');
}

function showDay(day) {
  setPressed(findAll('[data-day]'), (button) => +button.dataset.day === day);
  byId('careNote').textContent = CONTENT.careMonth.find((item) => item.day === day).text;
}

drawCalendar();
onClick(byId('careCalendar'), '[data-day]', (button) => showDay(+button.dataset.day));
