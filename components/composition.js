/* Source-ordered, measured row packing; no DOM rearrangement or dense placement. */
(()=>{'use strict';
 const body=document.body;if(new URLSearchParams(location.search).get('layout')==='unified')body.dataset.umdsLayout='unified';
 const grids=[...document.querySelectorAll('.umds-shell-compact .content,.layout>.page')];
 if(typeof ResizeObserver==='function'){
  const observed=new Set();let frame=0;const schedule=()=>{if(!frame)frame=requestAnimationFrame(pack)};
  const observer=new ResizeObserver(schedule);
  function pack(){frame=0;for(const grid of grids){
   const active=innerWidth>=(grid.classList.contains('page')?1440:768)&&getComputedStyle(grid).display==='grid';
   const items=[...grid.children].flatMap(el=>el.classList.contains('umds-dashboard-chart-grid')?[...el.children]:[el]);
   if(!active){grid.removeAttribute('data-umds-packed');for(const el of items)el.style.removeProperty('grid-row-end');continue;}
   grid.dataset.umdsPacked='true';const step=parseFloat(getComputedStyle(grid).gridAutoRows)||4,gap=parseFloat(getComputedStyle(grid).columnGap)||16;
   for(const el of items){
    if(!observed.has(el)){observed.add(el);observer.observe(el);}
    const s=getComputedStyle(el),h=el.getBoundingClientRect().height+parseFloat(s.marginTop||0)+parseFloat(s.marginBottom||0);
    if(!h)continue;const span='span '+Math.max(1,Math.ceil((h+gap)/step));if(el.style.gridRowEnd!==span)el.style.gridRowEnd=span;
   }
  }}
  for(const g of grids)observer.observe(g);window.addEventListener('resize',schedule);document.fonts?.ready.then(schedule);schedule();
 }
 const menu=document.querySelector('.umds-catalog-menu'),nav=document.querySelector('.umds-catalog-nav');
 if(menu&&nav){
  const current=()=>{const id=location.hash||'#foundations';for(const a of nav.querySelectorAll('a[href^="#"]')){if(a.getAttribute('href')===id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');}};
  menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(menu.getAttribute('aria-expanded')!=='true')));
  nav.addEventListener('click',e=>{if(e.target.closest('a')){menu.setAttribute('aria-expanded','false');if(matchMedia('(max-width:767px)').matches)menu.focus({preventScroll:true});}});
  menu.addEventListener('keydown',e=>{if(e.key==='Escape')menu.setAttribute('aria-expanded','false');});
  nav.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.setAttribute('aria-expanded','false');menu.focus();}});
  window.addEventListener('hashchange',current);current();
 }
})();
