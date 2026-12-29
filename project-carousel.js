(() => {
  const track = document.querySelector('.project-carousel');
  const cards = [...track.children];
  const controls = document.querySelector('.project-carousel-controls');
  controls.replaceChildren();
  controls.setAttribute('role','group');
  controls.setAttribute('aria-label','Choose selected project');
  const dots=cards.map((card,i)=>{const button=document.createElement('button');button.type='button';button.dataset.slide=i;button.setAttribute('aria-label','Show '+card.querySelector('h3').textContent);controls.append(button);return button});
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let timer;
  function clone(card) {
    const copy = card.cloneNode(true);
    copy.inert = true;
    copy.setAttribute('aria-hidden', 'true');
    copy.classList.add('carousel-copy');
    return copy;
  }
  const before = clone(cards.at(-1)), after = clone(cards[0]);
  track.prepend(before);
  track.append(after);
  const all = [...track.children];
  function center(card) {
    return card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;
  }
  function focus(card) {
    all.forEach(item => item.classList.toggle('is-current', item === card));
  }
  function update() {
    dots.forEach((dot,i)=>{dot.classList.toggle('is-active',i===index);if(i===index)dot.setAttribute('aria-current','true');else dot.removeAttribute('aria-current')});
  }
  function go(step) {
    const target = index + step;
    track.scrollTo({left:center(target < 0 ? before : target >= cards.length ? after : cards[target]),behavior:motion.matches?'instant':'smooth'});
  }
  function settle() {
    const nearest = all.reduce((best,card)=>Math.abs(center(card)-track.scrollLeft)<Math.abs(center(best)-track.scrollLeft)?card:best);
    index = nearest === before ? cards.length - 1 : nearest === after ? 0 : cards.indexOf(nearest);
    if (nearest === before || nearest === after) track.scrollTo({left:center(cards[index]),behavior:'instant'});
    focus(cards[index]);
    update();
  }
  controls.addEventListener('click',event=>{
    const button = event.target.closest('[data-slide]');
    if(button)track.scrollTo({left:center(cards[Number(button.dataset.slide)]),behavior:motion.matches?'instant':'smooth'});
  });
  track.addEventListener('keydown',event=>{
    if(event.target!==track || !['ArrowLeft','ArrowRight'].includes(event.key))return;
    event.preventDefault();
    go(event.key==='ArrowRight'?1:-1);
  });
  track.addEventListener('scroll',()=>{
    clearTimeout(timer);
    const nearest = all.reduce((best,card)=>Math.abs(center(card)-track.scrollLeft)<Math.abs(center(best)-track.scrollLeft)?card:best);
    focus(nearest);
    timer=setTimeout(settle,180);
  },{passive:true});
  function align(){track.scrollTo({left:center(cards[index]),behavior:'instant'});focus(cards[index]);update();}
  new ResizeObserver(align).observe(track);
  document.fonts.ready.then(align);
  align();
})();
