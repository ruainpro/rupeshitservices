// Short video demo: compare the raw clip with the finished edit. The movement is in css/demos.css.

function updateVideoDemo(shop) {
  byId('videoCaption1').textContent = shop.videoCaptions[0];
  byId('videoCaption2').textContent = shop.videoCaptions[1];
}

function showRawVideo(raw) {
  state.showRawVideo = raw;
  byId('videoDemo').classList.toggle('raw', raw);
  setPressed(findAll('[data-video]'), (button) => (button.dataset.video === 'raw') === raw);
}

onClick(byId('videoDemo'), '[data-video]', (button) => showRawVideo(button.dataset.video === 'raw'));
byId('videoPause').addEventListener('click', (event) => {
  const paused = byId('videoDemo').classList.toggle('paused');
  event.target.textContent = paused ? 'Play' : 'Pause';
});
