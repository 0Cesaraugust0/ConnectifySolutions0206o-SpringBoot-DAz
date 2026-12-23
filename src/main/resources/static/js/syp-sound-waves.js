(() => {
  const bar = document.querySelector('.marketplace-nav');
  const logo = bar?.querySelector('.syp-navbar-projection');
  if (!bar || !logo) return;
  const update = () => {
    const frame = bar.getBoundingClientRect();
    const mark = logo.getBoundingClientRect();
    const center = mark.left - frame.left + mark.width / 2;
    bar.style.setProperty('--syp-center', `${center}px`);
    bar.style.setProperty('--syp-wave-left', `${-Math.max(0, center - 12)}px`);
    bar.style.setProperty('--syp-wave-right', `${Math.max(0, frame.width - center - 12)}px`);
  };
  update();
  new ResizeObserver(update).observe(bar);
  window.addEventListener('resize', update, { passive: true });
})();
