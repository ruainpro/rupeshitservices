// Runs last: builds the menu, starts the scroll animations and shows everything for the first time.

// The black menu bar underlines the section you are reading.
byId('menu').innerHTML = CONTENT.menu.map((item) => `<a href="#${item.section}">${item.label}</a>`).join('');
whenVisible(
  CONTENT.menu.map((item) => byId(item.section)).filter(Boolean),
  (visible, section) => {
    const menu = byId('menu');
    const link = menu.querySelector(`[href="#${section.id}"]`);
    link.classList.toggle('current', visible);
    if (visible && menu.scrollWidth > menu.clientWidth)
      menu.scrollTo({ left: link.offsetLeft - 60, behavior: reducedMotion ? 'auto' : 'smooth' });
  },
  { rootMargin: '-45% 0px -50% 0px' },
);

// Things that move once, when they first appear.
onFirstView(findAll('.stage'), (stage) => stage.classList.add('rising'));
onFirstView([byId('workHistory')], (list) => replay(list), { threshold: 0.35 });
onFirstView(findAll('.service-info'), (info) => info.classList.add('arriving'), { threshold: 0.3 });
addEventListener('scroll', updatePlanBar, { passive: true });

updateShopType();
showRawVideo(state.showRawVideo);
showDay(CONTENT.careMonth[0].day);
openService(state.openService);
searchServices('');
updateBestTime();
updateCheckup();
playIntro();
