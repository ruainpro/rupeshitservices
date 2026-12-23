// "Check your shop in one minute": yes or no questions, a score and a list of fixes.

const questions = CONTENT.checkup;
const suggestedFixes = () => questions.filter((_, i) => state.checkupAnswers[i] === 0).map((item) => item.fix);

byId('checkQuestions').innerHTML = questions
  .map(
    (item, i) => `
      <li>
        <span id="question${i}">${item.question}</span>
        <span class="yes-no" role="group" aria-labelledby="question${i}">
          <button data-question="${i}" data-answer="1">Yes</button><button data-question="${i}" data-answer="0">No</button>
        </span>
      </li>`,
  )
  .join('');

function updateCheckup() {
  const answers = state.checkupAnswers;
  const answered = Object.keys(answers).length;
  const good = Object.values(answers).filter(Boolean).length;
  const left = questions.length - answered;
  const fixes = suggestedFixes();

  setPressed(findAll('[data-question]'), (button) => answers[button.dataset.question] === +button.dataset.answer);
  byId('scoreRing').style.setProperty('--score', good / questions.length);
  byId('scoreText').textContent = `${good} of ${questions.length}`;

  let note = 'There are some easy wins here.';
  if (!answered) note = 'Answer the first question to begin.';
  else if (left) note = `${left} ${left > 1 ? 'questions' : 'question'} to go`;
  else if (good === questions.length) note = 'Nothing to fix. Nice work.';
  else if (good >= questions.length * 0.6) note = 'Good shape, with a few gaps.';
  byId('scoreNote').textContent = note;

  byId('scoreFixes').innerHTML = fixes
    .map((fix) => `<li>${fix.service ? serviceById(fix.service).name : fix.fullList}</li>`)
    .join('');
  byId('addFixes').style.display = fixes.length ? '' : 'none';
  byId('addFixes').textContent = fixes.length > 1 ? 'Add these fixes to my plan' : 'Add this fix to my plan';
}

onClick(byId('checkQuestions'), '[data-question]', (button) => {
  const { question, answer } = button.dataset;
  if (state.checkupAnswers[question] === +answer) delete state.checkupAnswers[question];
  else state.checkupAnswers[question] = +answer;
  updateCheckup();
});
byId('addFixes').addEventListener('click', () =>
  changePlan(() => {
    suggestedFixes().forEach((fix) => {
      const list = fix.service ? state.plan : state.extras;
      const item = fix.service || fix.fullList;
      if (!list.includes(item)) list.push(item);
    });
  }),
);
