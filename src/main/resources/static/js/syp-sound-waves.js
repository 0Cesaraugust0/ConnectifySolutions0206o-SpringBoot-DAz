(() => {
  const bar = document.querySelector('.marketplace-nav');
  const logo = bar?.querySelector('.syp-navbar-projection');
  if (!bar || !logo) return;
  const update = () => {
    const frame = bar.getBoundingClientRect();
    const mark = logo.getBoundingClientRect();
    if (!frame.width || !frame.height) return;
    const center = mark.left - frame.left + mark.width / 2;
    bar.style.setProperty('--syp-center', center + 'px');
    bar.style.setProperty('--syp-wave-left', -Math.max(0, center - 12) + 'px');
    bar.style.setProperty('--syp-wave-right', Math.max(0, frame.width - center - 12) + 'px');
    const labels = bar.querySelectorAll('.brand, .peru-intro-trigger, .mobile-peru-intro-trigger, .top-actions > *, .marketplace-menu-toggle');
    const cutouts = Array.from(labels, label => {
      const r = label.getBoundingClientRect();
      if (!r.width || !r.height) return '';
      return '<rect x="' + (r.left - frame.left - 5) + '" y="' + (r.top - frame.top - 3) +
        '" width="' + (r.width + 10) + '" height="' + (r.height + 6) + '" rx="6" fill="black"/>';
    }).join('');
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + frame.width + '" height="' + frame.height +
      '"><defs><mask id="labels" mask-type="luminance"><rect width="100%" height="100%" fill="white"/>' +
      cutouts + '</mask></defs><rect width="100%" height="100%" fill="white" mask="url(#labels)"/></svg>';
    bar.style.setProperty('--syp-label-mask', 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")');
  };
  update();
  const observer = new ResizeObserver(update);
  observer.observe(bar);
  observer.observe(logo);
  window.addEventListener('resize', update, { passive: true });
  document.fonts?.ready.then(update);
})();