(() => {
  const bar = document.querySelector('.marketplace-nav');
  const logo = bar?.querySelector('.syp-navbar-projection');
  if (!bar || !logo) return;
  const ns = 'http://www.w3.org/2000/svg';
  const outline = document.createElementNS(ns, 'svg');
  outline.classList.add('syp-label-outlines');
  outline.setAttribute('aria-hidden', 'true');
  bar.appendChild(outline);
  const update = () => {
    const frame = bar.getBoundingClientRect();
    const mark = logo.getBoundingClientRect();
    if (!frame.width || !frame.height) return;
    const center = mark.left - frame.left + mark.width / 2;
    bar.style.setProperty('--syp-center', center + 'px');
    bar.style.setProperty('--syp-wave-left', -Math.max(0, center - 12) + 'px');
    bar.style.setProperty('--syp-wave-right', Math.max(0, frame.width - center - 12) + 'px');
    const labels = bar.querySelectorAll('.brand, .peru-intro-trigger, .mobile-peru-intro-trigger, .top-actions > *, .marketplace-menu-toggle');
    outline.setAttribute('viewBox', '0 0 ' + frame.width + ' ' + frame.height);
    outline.replaceChildren();
    const frames = bar.querySelectorAll('.syp-navbar-projection, .peru-intro-trigger, .launch-welcome-trigger');
    frames.forEach(label => {
      const r = label.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const x = Math.max(1, r.left - frame.left);
      const y = Math.max(1, r.top - frame.top);
      const width = Math.min(r.width, frame.width - x - 1);
      const height = Math.min(r.height, frame.height - y - 1);
      if (width < 4 || height < 4) return;
      ['syp-outline-base', 'syp-outline-trace'].forEach(name => {
        const rect = document.createElementNS(ns, 'rect');
        Object.entries({x, y, width, height, rx: Math.min(12, height / 2), pathLength: 100}).forEach(([key, value]) => rect.setAttribute(key, value));
        rect.setAttribute('class', name);
        outline.appendChild(rect);
      });
    });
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