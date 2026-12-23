// The one-minute video and its script. The start times are in index.html (data-start, in seconds).

const video = byId('presenterVideo');
const scriptLines = findAll('[data-start]');

function playPresenter(startTime) {
  if (startTime !== undefined) video.currentTime = startTime;
  byId('presenter').classList.add('playing');
  video.controls = true;
  video.play().catch(() => {}); // some browsers block playing; the controls are there instead
}

video.addEventListener('timeupdate', () => {
  const current = scriptLines.filter((line) => video.currentTime >= +line.dataset.start).pop();
  scriptLines.forEach((line) => line.classList.toggle('speaking', line === current && !video.ended));
});
video.addEventListener('play', () => byId('presenter').classList.add('playing'));
video.addEventListener('ended', () => {
  video.controls = false;
  byId('presenter').classList.remove('playing');
  scriptLines.forEach((line) => line.classList.remove('speaking'));
});

byId('presenterPlay').addEventListener('click', () => playPresenter());
onClick(byId('transcript'), '[data-start]', (line) => playPresenter(+line.dataset.start));
byId('watchButton').addEventListener('click', () => {
  byId('explain').scrollIntoView();
  playPresenter();
});

// Pauses when scrolled away.
whenVisible([byId('presenter')], (visible) => {
  presenterOnScreen = visible;
  updatePlanBar();
  if (!visible && !video.paused && document.fullscreenElement !== video) video.pause();
});
