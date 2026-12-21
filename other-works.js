(() => {
const fine=matchMedia('(hover:hover) and (pointer:fine)'),reduced=matchMedia('(prefers-reduced-motion:reduce)');
document.querySelectorAll('.other-works .website-card-preview').forEach(preview=>{
preview.addEventListener('pointermove',event=>{
if(!fine.matches)return;
const rect=preview.getBoundingClientRect(),x=event.clientX-rect.left,y=event.clientY-rect.top;
preview.style.setProperty('--preview-x',Math.min(x,rect.width-125)+'px');
preview.style.setProperty('--preview-y',Math.min(y,rect.height-44)+'px');
if(reduced.matches)return;
preview.style.setProperty('--preview-rx',((.5-y/rect.height)*2)+'deg');
preview.style.setProperty('--preview-ry',((x/rect.width-.5)*2.5)+'deg');
});
preview.addEventListener('pointerleave',()=>{preview.style.setProperty('--preview-rx','0deg');preview.style.setProperty('--preview-ry','0deg')});
});
})();
(() => {
const track=document.querySelector('.other-works .website-grid');if(!track)return;
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const originals=[...track.children];originals.forEach(card=>{const copy=card.cloneNode(true);copy.inert=true;copy.setAttribute('aria-hidden','true');copy.classList.add('website-copy');track.append(copy)});
let hover=false,touch=false,last,holdUntil=0;
let dragStart=0,scrollStart=0,dragged=false,mouseDown=false;
track.addEventListener('dragstart',e=>e.preventDefault());
track.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;mouseDown=true;dragged=false;dragStart=e.clientX;scrollStart=track.scrollLeft});
window.addEventListener('pointermove',e=>{if(!mouseDown)return;const dx=e.clientX-dragStart;if(Math.abs(dx)>5){dragged=true;track.classList.add('is-dragging')}if(dragged){track.scrollLeft=scrollStart-dx;holdUntil=performance.now()+3000}});
window.addEventListener('pointerup',()=>{mouseDown=false;track.classList.remove('is-dragging')});
track.addEventListener('click',e=>{if(dragged){e.preventDefault();e.stopPropagation();dragged=false}},true);
const controls=document.createElement('div');controls.className='website-carousel-controls';
controls.setAttribute('role','group');controls.setAttribute('aria-label','Choose website slide');
const dots=originals.map((card,index)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Show '+card.querySelector('h3').textContent);b.onclick=()=>{holdUntil=performance.now()+5000;const cycle=track.querySelector('.website-copy').offsetLeft-originals[0].offsetLeft;if(track.scrollLeft>=cycle)track.scrollLeft-=cycle;track.scrollTo({left:card.offsetLeft-originals[0].offsetLeft,behavior:reduced.matches?'instant':'smooth'})};controls.append(b);return b});
function updateDots(){const step=originals[0].offsetWidth+24;const index=Math.round(track.scrollLeft/step)%originals.length;dots.forEach((dot,i)=>{dot.classList.toggle('is-active',i===index);if(i===index)dot.setAttribute('aria-current','true');else dot.removeAttribute('aria-current')})}track.addEventListener('scroll',updateDots,{passive:true});updateDots();
track.after(controls);
track.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true});track.addEventListener('pointerleave',()=>hover=false);
track.addEventListener('pointerdown',()=>touch=true);window.addEventListener('pointerup',()=>{if(touch){touch=false;holdUntil=performance.now()+2500}});track.addEventListener('pointercancel',()=>touch=false);
track.addEventListener('wheel',()=>holdUntil=performance.now()+2500,{passive:true});
track.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();holdUntil=performance.now()+3000;track.scrollBy({left:(e.key==='ArrowRight'?1:-1)*(originals[0].offsetWidth+24),behavior:reduced.matches?'instant':'smooth'})}});
function frame(now){const dt=last?Math.min((now-last)/1000,.05):0;last=now;const cycle=track.querySelector('.website-copy').offsetLeft-originals[0].offsetLeft;if(!reduced.matches&&!document.hidden&&!hover&&!touch&&!track.matches(':focus-within')&&now>holdUntil){track.scrollLeft+=34*dt;if(cycle>0&&track.scrollLeft>=cycle)track.scrollLeft-=cycle}requestAnimationFrame(frame)}requestAnimationFrame(frame);
})();
