(() => {
const track=document.querySelector('.testimonial-track');if(!track)return;
const group=track.querySelector('.testimonial-group'),copy=group.cloneNode(true);copy.setAttribute('aria-hidden','true');copy.inert=true;track.append(copy);
const region=track.parentElement;region.addEventListener('touchstart',()=>track.style.animationPlayState='paused',{passive:true});region.addEventListener('touchend',()=>track.style.animationPlayState='',{passive:true});region.addEventListener('touchcancel',()=>track.style.animationPlayState='',{passive:true});
})();
