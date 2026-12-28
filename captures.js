'use strict';
(() => {
 const viewer=document.querySelector('#capture-viewer');
 if(!viewer)return;
 const image=viewer.querySelector('img');
 const caption=document.querySelector('#capture-viewer-caption');
 let trigger;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 document.querySelectorAll('.project-gallery').forEach(gallery=>{
  const slides=[...gallery.querySelectorAll('[data-capture]')];
  const pause=gallery.querySelector('[data-capture-pause]');
  let current=0,paused=reduced.matches,hovered=false,focused=false;
  function render(){
   slides.forEach((slide,index)=>{slide.hidden=index!==current;});
   gallery.querySelector('[data-capture-count]').textContent=`${current+1} / ${slides.length}`;
   pause.textContent=paused?'Reproducir':'Pausar';
   pause.setAttribute('aria-label',paused?'Reproducir cambio automático':'Pausar cambio automático');
  }
  function move(step){current=(current+step+slides.length)%slides.length;render();}
  gallery.querySelector('[data-capture-prev]').addEventListener('click',()=>move(-1));
  gallery.querySelector('[data-capture-next]').addEventListener('click',()=>move(1));
  pause.addEventListener('click',()=>{paused=!paused;render();});
  gallery.addEventListener('mouseenter',()=>hovered=true);
  gallery.addEventListener('mouseleave',()=>hovered=false);
  gallery.addEventListener('focusin',()=>focused=true);
  gallery.addEventListener('focusout',event=>{focused=gallery.contains(event.relatedTarget);});
  reduced.addEventListener('change',event=>{paused=event.matches;render();});
  setInterval(()=>{if(!paused&&!hovered&&!focused&&!viewer.open&&!document.hidden&&!gallery.closest('[hidden]'))move(1);},2000);
  render();
 });
 document.querySelectorAll('[data-capture]').forEach(button=>button.addEventListener('click',()=>{
  trigger=button;image.src=button.dataset.capture;image.alt=button.dataset.caption;
  caption.textContent=button.dataset.caption;viewer.showModal();
 }));
 document.querySelector('#capture-close').addEventListener('click',()=>viewer.close());
 viewer.addEventListener('click',event=>{if(event.target===viewer){const r=viewer.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)viewer.close();}});
 viewer.addEventListener('close',()=>{image.removeAttribute('src');if(trigger)trigger.focus();});
})();
