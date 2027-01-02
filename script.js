(() => {'use strict';
const clock = document.getElementById('clock');
const clockFormat = new Intl.DateTimeFormat('en-GB', {hour: '2-digit', minute: '2-digit', hour12: true});
function updateClock() {
  const now = new Date();
  clock.textContent = clockFormat.format(now);
  clock.dateTime = now.toISOString();
}
updateClock();
setInterval(updateClock, 1000);
const menu=document.querySelector('.menu'),nav=document.getElementById('navigation');
function closeMenu(){menu.setAttribute('aria-expanded','false');nav.classList.remove('open');menu.setAttribute('aria-label','Open menu');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');nav.classList.toggle('open',open);if(open)nav.querySelector('a').focus();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}});
document.addEventListener('click',e=>{if(!e.target.closest('header'))closeMenu();});nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
const roles=['Framer Developer','Frontend Developer','Webflow Developer','Web Developer'];
const current=document.querySelector('.current'),incoming=document.querySelector('.incoming'),motion=matchMedia('(prefers-reduced-motion: reduce)');
let index=0,timer,animations=[];
const roleWindow=document.querySelector('.window');if(!roleWindow||!current||!incoming)return;const measure=document.createElement('span');measure.className='role-measure';measure.setAttribute('aria-hidden','true');roleWindow.append(measure);
function sizeRole(text){measure.textContent=text;roleWindow.style.width=Math.ceil(measure.getBoundingClientRect().width)+2+'px';}
sizeRole(roles[index]);document.fonts.ready.then(()=>sizeRole(roles[index]));window.addEventListener('resize',()=>sizeRole(roles[index]));
function reset(){clearTimeout(timer);animations.forEach(a=>a.cancel());animations=[];current.textContent=roles[index];sizeRole(roles[index]);}
async function roll(){if(motion.matches||document.hidden)return;const next=(index+1)%roles.length;incoming.textContent=roles[next];sizeRole(roles[next]);const options={duration:600,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'};animations=[current.animate([{transform:'translateY(0) rotateX(0deg)',opacity:1},{transform:'translateY(-100%) rotateX(70deg)',opacity:0}],options),incoming.animate([{transform:'translateY(100%) rotateX(-70deg)',opacity:0},{transform:'translateY(0) rotateX(0deg)',opacity:1}],options)];try{await Promise.all(animations.map(a=>a.finished));}catch{return;}index=next;current.textContent=roles[index];animations.forEach(a=>a.cancel());animations=[];timer=setTimeout(roll,2500);}
function resume(){reset();if(!motion.matches&&!document.hidden&&current.animate)timer=setTimeout(roll,2500);}
motion.addEventListener('change',resume);document.addEventListener('visibilitychange',resume);resume();
})();

(() => {
  const heroName = document.querySelector('.name-marquee');
  if (!heroName) return;
  const track = heroName.querySelector('.name-track');
  const name = heroName.querySelector('.name-group');
  const lens = heroName.querySelector('.name-lens');
  const copy = heroName.querySelector('.lens-copy');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');

  function fitName() {
    heroName.style.fontSize = '100px';
    const measured = name.getBoundingClientRect().width;
    if (measured && track.clientWidth) {
      heroName.style.fontSize = (100 * track.clientWidth / measured * .985) + 'px';
    }
    lens.classList.remove('active');
  }
  new ResizeObserver(fitName).observe(track);
  document.fonts.ready.then(fitName);
  fitName();

  heroName.addEventListener('pointermove', event => {
    if (!fine.matches || reduced.matches) return;
    const rect = heroName.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const radius = 95;
    const zoom = 1.65;
    const textLeft = name.getBoundingClientRect().left - rect.left;
    lens.style.transform = 'translate(' + (x - radius) + 'px,' + (y - radius) + 'px)';
    copy.style.transform = 'translate(' + (radius - zoom * (x - textLeft)) + 'px,' + (radius - zoom * y) + 'px) scale(' + zoom + ')';
    lens.classList.add('active');
  });
  heroName.addEventListener('pointerleave', () => lens.classList.remove('active'));
  reduced.addEventListener('change', () => lens.classList.remove('active'));
})();




(() => {
  const menuButton = document.querySelector('.menu');
  const header = menuButton.closest('header');
  const mobile = matchMedia('(max-width:850px)');
  document.addEventListener('keydown', event => {
    if (event.key !== 'Tab' || !mobile.matches || menuButton.getAttribute('aria-expanded') !== 'true') return;
    const controls = [...header.querySelectorAll('a,button')].filter(item => item.getClientRects().length);
    const first = controls[0], last = controls.at(-1);
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  mobile.addEventListener('change', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
    document.getElementById('navigation').classList.remove('open');
  });
})();