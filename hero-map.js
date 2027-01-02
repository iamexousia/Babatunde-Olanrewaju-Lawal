(() => {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'hero-map'; canvas.setAttribute('aria-hidden', 'true');
  hero.prepend(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) { canvas.remove(); return; }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let points = [], width = 0, height = 0, frame = 0, visible = false, elapsed = 0, previous = 0;
  let dark = document.documentElement.dataset.theme === 'dark';
  const image = new Image();
  image.src = 'assets/hero-world-map.png';
  image.onload = () => {
    // Read the supplied dot pattern once, retaining its geographic silhouette.
    const sample = document.createElement('canvas');
    sample.width = image.naturalWidth; sample.height = image.naturalHeight;
    const sc = sample.getContext('2d', { willReadFrequently: true });
    if (!sc) return;
    sc.drawImage(image, 0, 0);
    const w = sample.width, h = sample.height;
    const pixels = sc.getImageData(0, 0, w, h).data;
    const seen = new Uint8Array(w * h), queue = new Int32Array(w * h);
    const white = p => pixels[p * 4] > 160 && pixels[p * 4 + 3] > 80;
    for (let p = 0; p < w * h; p++) {
      if (seen[p] || !white(p)) continue;
      let head = 0, tail = 1, sx = 0, sy = 0;
      queue[0] = p; seen[p] = 1;
      while (head < tail) {
        const q = queue[head++], x = q % w, y = Math.floor(q / w);
        sx += x; sy += y;
        for (const next of [x > 0 ? q - 1 : -1, x < w - 1 ? q + 1 : -1, q - w, q + w]) {
          if (next < 0 || next >= w * h || seen[next] || !white(next)) continue;
          seen[next] = 1; queue[tail++] = next;
        }
      }
      if (tail > 2 && tail < 180) points.push({x:sx / tail, y:sy / tail, r:Math.min(3, Math.sqrt(tail / Math.PI))});
    }
    // Follow neighboring dots so the highlight travels smoothly across the map.
    const remaining = points.slice();
    points = [];
    let current = remaining.shift();
    while (current) {
      points.push(current);
      let nearest = -1, distance = Infinity;
      for (let i = 0; i < remaining.length; i++) {
        const candidate = remaining[i];
        const d = (candidate.x - current.x) ** 2 + (candidate.y - current.y) ** 2;
        if (d < distance) { nearest = i; distance = d; }
      }
      current = nearest < 0 ? null : remaining.splice(nearest, 1)[0];
    }
    sync();
  };
  function draw(t) {
    ctx.clearRect(0, 0, width, height);
    if (!points.length || !image.naturalWidth) return;
    const mobile = width <= 760;
    const dotScale = mobile
      ? Math.min(width * 2.25 / image.naturalWidth, height * .68 / image.naturalHeight)
      : Math.min(width / image.naturalWidth, height * .85 / image.naturalHeight) * .98;
    const left = (width - image.naturalWidth * dotScale) / 2;
    const top = mobile
      ? height - image.naturalHeight * dotScale - 24
      : (height - image.naturalHeight * dotScale) / 2 + height * .08;
    const visiblePoints = mobile ? points.filter(p => {
      const x = left + p.x * dotScale;
      return x >= 3 && x <= width - 3;
    }) : points;
    const step = t / .11;
    const active = reduced.matches ? -1 : Math.floor(step) % visiblePoints.length;
    const pulse = Math.sin((step % 1) * Math.PI);
    for (let i = 0; i < visiblePoints.length; i++) {
      const p = visiblePoints[i], highlighted = i === active;
      ctx.fillStyle = highlighted ? '#5294ff' : '#ffffff';
      ctx.globalAlpha = highlighted ? .4 + pulse * .6 : (mobile ? .085 : .12);
      ctx.beginPath();
      ctx.arc(left + p.x * dotScale, top + p.y * dotScale, Math.max(mobile ? .35 : .6, p.r * dotScale), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  function tick(now) {
    if (previous) elapsed += Math.min((now - previous) / 1000, .05);
    previous = now; draw(elapsed); frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame); frame = 0; previous = 0;
    if (dark && visible && !document.hidden && !reduced.matches && points.length) frame = requestAnimationFrame(tick);
    else draw(elapsed);
  }
  new ResizeObserver(() => {
    const bounds = hero.getBoundingClientRect(); width = bounds.width; height = bounds.height;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0); draw(elapsed);
  }).observe(hero);
  new IntersectionObserver(entries => {visible = entries[0].isIntersecting; sync();}).observe(hero);
  new MutationObserver(() => {dark = document.documentElement.dataset.theme === 'dark'; sync();}).observe(document.documentElement, {attributes:true, attributeFilter:['data-theme']});
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
})();
