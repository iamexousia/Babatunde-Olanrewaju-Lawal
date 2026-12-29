(() => {
  const name = document.querySelector('.about-name');
  if (!name) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const letters = [...name.querySelectorAll('.about-name-letter')];
  let frame = 0, pointerX = 0, inView = true;
  function reset() {
    cancelAnimationFrame(frame); frame = 0;
    name.classList.remove('is-engaged');
    letters.forEach(letter => {
      const glyph = letter.firstElementChild;
      ['--name-lift','--name-turn','--name-stretch'].forEach(property => glyph.style.removeProperty(property));
    });
  }
  function draw() {
    frame = 0;
    letters.forEach(letter => {
      const bounds = letter.getBoundingClientRect();
      const distance = pointerX - (bounds.left + bounds.width / 2);
      const strength = Math.max(0, 1 - Math.abs(distance) / 105);
      const glyph = letter.firstElementChild;
      glyph.style.setProperty('--name-lift', (-5 * strength) + 'px');
      glyph.style.setProperty('--name-turn', (distance / 105 * strength * 7) + 'deg');
      glyph.style.setProperty('--name-stretch', String(1 + strength * .045));
    });
  }
  name.addEventListener('pointermove', event => {
    if (motion.matches || event.pointerType === 'touch') return;
    pointerX = event.clientX;
    name.classList.add('is-engaged');
    if (!frame) frame = requestAnimationFrame(draw);
  });
  name.addEventListener('pointerleave', reset);
  name.addEventListener('pointercancel', reset);
  motion.addEventListener('change', reset);
  function syncPlayback() {
    name.style.setProperty('--name-play-state', inView && !document.hidden ? 'running' : 'paused');
  }
  const visibility = new IntersectionObserver(entries => {
    inView = entries[0].isIntersecting;
    syncPlayback();
  });
  visibility.observe(name);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) reset();
    syncPlayback();
  });
})();