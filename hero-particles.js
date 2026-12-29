(() => {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'hero-particles';
  canvas.setAttribute('aria-hidden', 'true');
  hero.prepend(canvas);
  const context = canvas.getContext('2d');
  if (!context) { canvas.remove(); return; }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0, height = 0, particles = [], frame = 0, visible = false;
  let elapsed = 0, previous = 0;
  let dark = document.documentElement.dataset.theme === 'dark';
  // Seeded distribution keeps the field stable when the viewport changes.
  const sample = index => {
    const value = Math.sin(index * 127.1 + 311.7) * 43758.5453;
    return value - Math.floor(value);
  };
  function draw(time) {
    context.clearRect(0, 0, width, height);
    for (const p of particles) {
      const phase = time * p.speed + p.phase;
      const x = ((p.x * width + Math.sin(phase) * 23 + time * p.drift) % (width + 40) + width + 40) % (width + 40) - 20;
      const y = p.y * height + Math.cos(phase * .75) * 22;
      const depth = .6 + .4 * Math.sin(phase * .55 + p.phase);
      // Quieter near the opening copy; more visible around the glass ring.
      const opacity = p.opacity * (.5 + .5 * depth) * (y < height * .3 ? .55 : 1);
      context.globalAlpha = opacity;
      context.fillStyle = p.bright ? (dark ? '#ffffff' : '#111111') : (dark ? '#d9d9d9' : '#555555');
      context.beginPath();
      context.arc(x, y, p.radius * (.75 + depth * .25), 0, Math.PI * 2);
      context.fill();
    }
    context.globalAlpha = 1;
  }
  function resize() {
    const bounds = hero.getBoundingClientRect();
    width = bounds.width; height = bounds.height;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.min(500, Math.max(150, Math.round(width * height / 1900)));
    particles = Array.from({ length: count }, (_, i) => ({
      x: sample(i * 8 + 1), y: sample(i * 8 + 2),
      radius: .65 + sample(i * 8 + 3) * 1.65,
      speed: .12 + sample(i * 8 + 4) * .18,
      phase: sample(i * 8 + 5) * Math.PI * 2,
      opacity: .18 + sample(i * 8 + 6) * .28,
      drift: (sample(i * 8 + 7) - .5) * 2.5,
      bright: sample(i * 8 + 8) > .58
    }));
    draw(elapsed);
  }
  function tick(now) {
    if (previous) elapsed += Math.min((now - previous) / 1000, .05);
    previous = now;
    draw(elapsed);
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame); frame = 0; previous = 0;
    if (dark && visible && !document.hidden && !reduced.matches) frame = requestAnimationFrame(tick);
    else draw(elapsed);
  }
  new ResizeObserver(resize).observe(hero);
  new IntersectionObserver(entries => { visible = entries[0].isIntersecting; sync(); }).observe(hero);
  new MutationObserver(() => {
    dark = document.documentElement.dataset.theme === 'dark';
    sync();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  resize();
})();
