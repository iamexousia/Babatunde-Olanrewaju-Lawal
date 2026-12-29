(() => {
const scene=document.querySelector('.hero-ring-scene');
if(!scene)return;
const ring=scene.querySelector('.hero-ring'),tilt=scene.querySelector('.hero-ring-tilt'),cards=[...scene.querySelectorAll('.hero-ring-card')],button=scene.querySelector('button'),reduced=matchMedia('(prefers-reduced-motion:reduce)');
let angle=-16,last,speed=11,hover=false,drag=false,x=0,y=0,tiltAngle=-10,paused=reduced.matches,visible=true;
function fit(){scene.style.setProperty('--hero-ring-scale',Math.min(1,(scene.clientWidth-16)/(scene.clientWidth<=760?880:1000)))}fit();new ResizeObserver(fit).observe(scene);
function label(){if(!button)return;button.textContent=paused?'Play motion':'Pause motion';button.setAttribute('aria-label',paused?'Play skill ring':'Pause skill ring')}label();if(button)button.onclick=()=>{paused=!paused;label()};reduced.addEventListener('change',()=>{paused=reduced.matches;label()});
scene.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true});scene.addEventListener('pointerleave',()=>hover=false);
scene.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;drag=true;x=e.clientX;y=e.clientY;scene.setPointerCapture(e.pointerId)});
scene.addEventListener('pointermove',e=>{if(!drag)return;angle+=(e.clientX-x)*.25;tiltAngle=Math.max(-40,Math.min(40,tiltAngle-(e.clientY-y)*.22));x=e.clientX;y=e.clientY});
scene.addEventListener('pointerup',()=>drag=false);scene.addEventListener('pointercancel',()=>drag=false);
scene.addEventListener('keydown',e=>{if(e.target!==scene)return;if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();if(e.key==='ArrowLeft')angle-=8;if(e.key==='ArrowRight')angle+=8;if(e.key==='ArrowUp')tiltAngle=Math.min(40,tiltAngle+5);if(e.key==='ArrowDown')tiltAngle=Math.max(-40,tiltAngle-5)}});
new IntersectionObserver(entries=>visible=entries[0].isIntersecting).observe(scene);
function frame(now){const dt=last?Math.min((now-last)/1000,.04):0;last=now;if(visible&&!document.hidden){const target=paused||drag?0:hover?1:11;speed+=(target-speed)*(1-Math.exp(-dt*3));if(!drag&&!paused)angle+=speed*dt;ring.style.transform=`rotateY(${angle}deg)`;const t=reduced.matches||paused?0:now/1000;tilt.style.transform=`translateY(${Math.sin(t*.45)*9}px) rotateX(${tiltAngle+Math.sin(t*.22)*2}deg) rotateZ(-2deg)`;cards.forEach((card,i)=>{const front=(Math.cos((angle+i*360/cards.length)*Math.PI/180)+1)/2;card.style.filter=`brightness(${.48+front*.52})`})}requestAnimationFrame(frame)}requestAnimationFrame(frame);
})();
