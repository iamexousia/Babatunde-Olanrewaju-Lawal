(() => {
const cards=[...document.querySelectorAll('.playground-card')],dialog=document.querySelector('.playground-dialog');if(!dialog)return;
const image=dialog.querySelector('.playground-full-image'),title=dialog.querySelector('h2'),count=dialog.querySelector('.playground-image-count');let index=0,opener;
function show(next){index=(next+cards.length)%cards.length;const card=cards[index];image.src=card.dataset.image;image.alt=card.querySelector('img').alt;title.textContent=card.dataset.title;count.textContent=(index+1)+' / '+cards.length}
cards.forEach((card,i)=>card.addEventListener('click',()=>{opener=card;show(i);dialog.showModal()}));
dialog.querySelector('[data-gallery-close]').onclick=()=>dialog.close();dialog.querySelector('[data-gallery-prev]').onclick=()=>show(index-1);dialog.querySelector('[data-gallery-next]').onclick=()=>show(index+1);
dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close()});
dialog.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'){event.preventDefault();show(index-1)}if(event.key==='ArrowRight'){event.preventDefault();show(index+1)}});
dialog.addEventListener('close',()=>{image.removeAttribute('src');opener?.focus()});
})();
