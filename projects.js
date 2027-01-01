(()=>{
 const $=id=>document.getElementById(id);
 const scenarios=[[[1, 1, 1, 1], [1, 1, 1, 1]], [[1, 2, 3], [1, 1]], [[6], [1, 1]]];
 const captures={"order": [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, -1, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 0, -2, -2, -2, -2, -2, -2, -2, -2, -2, -2, -2, -2, -2, -2, -2, -2, -2, -2, -2, -3], "images": ["media/frontier/frames/00.png", "media/frontier/frames/01.png", "media/frontier/frames/02.png", "media/frontier/frames/03.png", "media/frontier/frames/04.png", "media/frontier/frames/05.png", "media/frontier/frames/06.png", "media/frontier/frames/07.png", "media/frontier/frames/08.png", "media/frontier/frames/09.png", "media/frontier/frames/10.png", "media/frontier/frames/11.png", "media/frontier/frames/12.png", "media/frontier/frames/13.png", "media/frontier/frames/14.png", "media/frontier/frames/15.png", "media/frontier/frames/16.png", "media/frontier/frames/17.png", "media/frontier/frames/18.png", "media/frontier/frames/19.png", "media/frontier/frames/20.png", "media/frontier/frames/21.png", "media/frontier/frames/22.png", "media/frontier/frames/23.png", "media/frontier/frames/24.png", "media/frontier/frames/25.png", "media/frontier/frames/26.png", "media/frontier/frames/27.png", "media/frontier/frames/28.png", "media/frontier/frames/29.png", "media/frontier/frames/30.png", "media/frontier/frames/31.png", "media/frontier/frames/32.png", "media/frontier/frames/33.png", "media/frontier/frames/34.png", "media/frontier/frames/35.png", "media/frontier/frames/36.png", "media/frontier/frames/37.png", "media/frontier/frames/38.png"]};
 const choose=(buttons,selected)=>buttons.forEach(btn=>btn.setAttribute("aria-pressed",String(btn===selected)));
 for(const dlg of document.querySelectorAll('.lab')){
  const pages=[...dlg.querySelectorAll('[data-chapter]')];
  for(let button of pages)button.onclick=()=>{
   choose(pages,button);
   for(const tab of pages)$(tab.dataset.chapter).hidden=tab!==button;
   dlg.scrollTop=0;
  }
  dlg.querySelector('.exit').onclick=()=>dlg.close();
  dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
  dlg.addEventListener('close',()=>document.body.classList.remove('in-lab'));
 }
 for(const btn of document.querySelectorAll('[data-open]')){
  btn.onclick=()=>{
   const dlg=$(btn.dataset.open);
   if(dlg.id==='frontier-lab')scrub(25);
   dlg.showModal();dlg.scrollTop=0;
   document.body.classList.add('in-lab');
  }
 }
 const jumpers=document.querySelectorAll('[data-jump]');
 const frontImages=[...document.querySelectorAll('.portfolio-shots')[1].querySelectorAll('img')];
 function scrub(i){
  const index=captures.order[i];
  $('sample').src=index<0?frontImages[-index-1].src:captures.images[index];
  $('sample').alt='Frontier startup, sample '+(i+1)+' of 69';
  $('scrub').value=String(i);$('count').textContent=String(i+1)+' / 69';
  choose(jumpers,[...jumpers].find(b=>Number(b.dataset.jump)===i));
 }
 $('scrub').oninput=e=>scrub(Number(e.target.value));
 jumpers.forEach(btn=>btn.onclick=()=>scrub(Number(btn.dataset.jump)));
 const caseButtons=document.querySelectorAll('[data-scenario]');
 const explanations=[
  'Four tasks finish in each frame. The first batch reaches 4 ms exactly, so the remaining four tasks wait for the next frame.',
  'The first two tasks take 3 ms together. The next task starts before the budget expires and runs for another 3 ms. The batch finishes at 6 ms.',
  'A 6 ms task runs to completion before the scheduler checks the clock. The next two tasks run in the following frame. Splitting the long task could reduce this delay.'
 ];
 function workload(index){
  choose(caseButtons,caseButtons[index]);
  $('schedule').replaceChildren();
  scenarios[index].forEach((jobs,i)=>{
   const total=jobs.reduce((x,y)=>x+y,0);
   const row=document.createElement('div');
   const heading=document.createElement('div');
   heading.className='datatitle';
   heading.innerHTML='<span>Frame '+(i+1)+'</span><b class="'+(total>4?'overrun':'')+'">'+total+' ms</b>';
   row.append(heading);
   const line=document.createElement('div');line.className='timebar';
   jobs.forEach((ms,idx)=>{
    const job=document.createElement('i');
    job.style.width=ms/8*100+'%';
    job.textContent=String(ms);
    line.append(job);
   });
   row.append(line);$('schedule').append(row);
  });
  $('trace').textContent=explanations[index]
 }
 caseButtons.forEach(btn=>btn.onclick=()=>workload(Number(btn.dataset.scenario)));
 workload(0);
})();

(()=>{
 const get=id=>document.getElementById(id);
 const captures=document.querySelectorAll('[aria-label="Fingerprint World captures"] .zoom img');
 const sides=document.querySelectorAll('[data-side]');
 const slider=get('compare-range');
 const show=v=>{
   get('splitscene').style.setProperty('--split',v+'%');
   slider.setAttribute('aria-valuetext',v+'% '+get('quiet').dataset.label+', '+(100-v)+'% pulse')
 };
 function left(btn){
   for(const b of sides)b.setAttribute('aria-pressed',String(b===btn));
   const i=Number(btn.dataset.side);
   const img=get('quiet');img.src=captures[i].src;img.alt=captures[i].alt;
   img.dataset.label=btn.textContent;show(slider.value);
 }
 get('lit').src=captures[0].src;
 sides.forEach(btn=>btn.onclick=()=>left(btn));
 left(sides[1]);
 slider.oninput=()=>show(slider.value);
})();

(()=>{
 const dlg=document.getElementById('finger-lab'),v=document.getElementById('flight');
 const film=dlg.querySelector('[data-chapter="film"]');
 v.poster=document.querySelector('[aria-label="Fingerprint World captures"] .zoom img').src;
 function play(){ v.play().catch(()=>{}); }
 for(const btn of dlg.querySelectorAll('[data-chapter]')){
   btn.addEventListener('click',()=>{if(btn===film)play();else v.pause()});
 }
 document.querySelector('[data-open="finger-lab"]').addEventListener('click',()=>{
   if(v.ended)v.currentTime=0;
   film.click();
 });
 document.getElementById('compare-cta').onclick=()=>{
   dlg.showModal();document.body.classList.add('in-lab');
   dlg.querySelector('[data-chapter="comparison"]').click();
 };
 dlg.addEventListener('close',()=>v.pause());
 for(const btn of dlg.querySelectorAll('[data-seek]')){
  btn.onclick=()=>{v.currentTime=Number(btn.dataset.seek);play()};
 }
})();

(() => {
 const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
 for (const demo of document.querySelectorAll('#muertes-lab .event-demo')) {
  const frames = [...demo.querySelectorAll('.event-screen img')];
  const controls = [...demo.querySelectorAll('.marks button')];
  const isWidget = !!demo.closest('#widgets');
  controls.forEach((button, index) => {
   button.addEventListener('click', () => {
    if (!frames[index].hidden) return;
    for (const [n, frame] of frames.entries()) {
     frame.hidden = n !== index;
     controls[n].setAttribute('aria-pressed', String(n === index));
    }
    if (isWidget && !reduceMotion.matches && frames[index].animate) {
     // The same cubic ease-out as the catalog's ContentTransition.
     frames[index].animate(
      [{transform:'translateY(6px)', opacity:0.2}, {transform:'translateY(0)', opacity:1}],
      {duration:180, easing:'cubic-bezier(.333333,1,.666667,1)'}
     );
    }
   });
  });
 }
})();

(() => {
 const dialog = document.getElementById('muertes-lab');
 const button = document.querySelector('[data-open="muertes-lab"]');
 function openEventLink() {
  if (location.hash === '#muertes' && !dialog.open) button.click();
 }
 window.addEventListener('hashchange', openEventLink);
 dialog.addEventListener('close', () => {
  if (location.hash === '#muertes') history.replaceState(null, '', '#work');
 });
 openEventLink();
})();
