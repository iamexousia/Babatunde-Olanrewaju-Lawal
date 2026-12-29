document.querySelectorAll('.project-stage video').forEach(preview => {
  const link = preview.closest('a');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function playPreview() {
    if (!reducedMotion.matches) preview.play().catch(() => {});
  }
  function pausePreview() {
    preview.pause();
  }

  link.addEventListener('pointerenter', playPreview);
  link.addEventListener('pointerleave', pausePreview);
  link.addEventListener('focus', playPreview);
  link.addEventListener('blur', pausePreview);
  reducedMotion.addEventListener('change', pausePreview);
});
