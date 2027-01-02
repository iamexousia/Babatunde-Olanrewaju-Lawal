(() => {
  const pass = document.querySelector('.contact-pass');
  if (!pass) return;
  const flipper = pass.querySelector('.contact-pass-flipper');
  const motion = pass.closest('.contact-badge-motion');
  const sheen = pass.querySelector('.contact-pass-back');
  let inView = false;
  function sync() {
    const state = inView && !document.hidden ? 'running' : 'paused';
    flipper.style.animationPlayState = state;
    motion.style.animationPlayState = state;
    sheen.style.setProperty('--pass-play', state);
  }
  pass.addEventListener('click', () => {
    const flipped = pass.classList.contains('is-manual')
      ? pass.getAttribute('aria-pressed') !== 'true'
      : new DOMMatrixReadOnly(getComputedStyle(flipper).transform).m11 >= 0;
    pass.classList.add('is-manual');
    pass.style.setProperty('--pass-turn', flipped ? '180deg' : '0deg');
    pass.setAttribute('aria-pressed', String(flipped));
  });
  pass.addEventListener('focus', () => { flipper.style.animationPlayState = 'paused'; });
  pass.addEventListener('blur', sync);
  pass.addEventListener('pointerenter', () => { flipper.style.animationPlayState = 'paused'; });
  pass.addEventListener('pointerleave', sync);
  new IntersectionObserver(entries => { inView = entries[0].isIntersecting; sync(); }).observe(pass);
  document.addEventListener('visibilitychange', sync);
})();
