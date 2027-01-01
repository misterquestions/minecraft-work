(()=>{
const modal=document.getElementById('lightbox');
const full=document.getElementById('full'),caption=document.getElementById('image-caption');
let active;
const openFrame=(viewer)=>{
  active=viewer;
  const shot=viewer.querySelector('img:not([hidden])');
  full.src=shot.src;full.alt=shot.alt;
  caption.textContent=shot.alt;
  let index=Number(viewer.dataset.index)+1;
  document.getElementById('position').textContent=index+' / '+viewer.querySelectorAll('img').length;
  if(!modal.open)modal.showModal();
}
const choose=(viewer,current)=>{
  const slides=[...viewer.querySelectorAll('.zoom img')];
  current=(current+slides.length)%slides.length;
  viewer.dataset.index=String(current);
  slides.forEach((img,n)=>{img.hidden=n!==current});
  viewer.querySelectorAll('.controls button').forEach((btn,n)=>btn.setAttribute('aria-pressed',String(n===current)));
  viewer.querySelector('.zoom').setAttribute('aria-label','Enlarge image. '+slides[current].alt);
  if(modal.open && active===viewer)openFrame(viewer);
}
document.querySelectorAll('.portfolio-shots').forEach(viewer=>{
  viewer.querySelectorAll('.controls button').forEach((button,index)=>button.onclick=()=>choose(viewer,index));
  viewer.querySelector('.zoom').onclick=()=>openFrame(viewer);
  viewer.addEventListener('keydown',e=>{
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();
    choose(viewer,Number(viewer.dataset.index)+(e.key==='ArrowLeft'?-1:1));
    if(e.target.closest('.controls'))viewer.querySelector('[aria-pressed="true"]').focus();
   }
  });
  choose(viewer,0);
});
document.getElementById('close').onclick=()=>modal.close();
const advance=step=>choose(active,Number(active.dataset.index)+step);
document.getElementById('prior').onclick=()=>advance(-1);
document.getElementById('next').onclick=()=>advance(1);
modal.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();advance(e.key==='ArrowLeft'?-1:1)}
});
modal.onclick=e=>{if(e.target===modal)modal.close()};
document.querySelectorAll('a[href^="https"]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'});
})();
