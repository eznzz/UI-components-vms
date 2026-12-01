/* Source-ordered, measured row packing; no DOM rearrangement or dense placement. */
(()=>{'use strict';
 const body=document.body;if(new URLSearchParams(location.search).get('layout')==='unified')body.dataset.umdsLayout='unified';
 const reducedTransparency=matchMedia('(prefers-reduced-transparency: reduce)');
 const capability=()=>{body.dataset.liquidCapable=String((CSS.supports('backdrop-filter','blur(1px)')||CSS.supports('-webkit-backdrop-filter','blur(1px)'))&&CSS.supports('background-color','color-mix(in srgb,white 70%,transparent)')&&!reducedTransparency.matches);};
 capability();if(typeof reducedTransparency.addEventListener==='function')reducedTransparency.addEventListener('change',capability);else reducedTransparency.addListener(capability);
 const grids=[...document.querySelectorAll('.umds-shell-compact .content,.layout>.page')];
 // A real, aria-hidden decorative layer avoids engine-dependent ::before backdrop sampling.
 // Insert only in unified view; never participates in layout, focus or interaction.
 if(body.dataset.umdsLayout==='unified')for(const grid of grids){const sheet=document.createElement('div');sheet.className='umds-liquid-sheet';sheet.setAttribute('aria-hidden','true');grid.prepend(sheet);}
 if(typeof ResizeObserver==='function'){
  const observed=new Set(),states=new WeakMap();let frame=0;const schedule=()=>{if(!frame)frame=requestAnimationFrame(pack)};
  const observer=new ResizeObserver(schedule);
  const props=['grid-row-end','grid-row-start','grid-column-start','grid-column-end'];
  function clear(items){for(const el of items)for(const prop of props)el.style.removeProperty(prop);}
  function pack(){frame=0;for(const grid of grids){
   const active=innerWidth>=(grid.classList.contains('page')?1440:768)&&getComputedStyle(grid).display==='grid';
   const items=[...grid.children].filter(el=>!el.classList.contains('umds-liquid-sheet')).flatMap(el=>el.classList.contains('umds-dashboard-chart-grid')?[...el.children]:[el]);
   if(!active){if(states.has(grid)){clear(items);grid.removeAttribute('data-umds-packed');states.delete(grid);}continue;}
   grid.dataset.umdsPacked='true';const css=getComputedStyle(grid),tracks=css.gridTemplateColumns.trim().split(/\s+/).length,step=parseFloat(css.gridAutoRows)||4,gap=parseFloat(css.columnGap)||16;
   const signature=tracks+'|'+items.map(el=>el.dataset.chartLayout||'').join('|');
   let state=states.get(grid);
   if(!state||state.signature!==signature){
    clear(items);
    const spans=items.map(el=>{const s=getComputedStyle(el),a=s.gridColumnStart,b=s.gridColumnEnd;return {width:a==='1'&&b==='-1'?tracks:Math.min(tracks,Number((a+' '+b).match(/span (\d+)/)?.[1]||1)),auto:a==='auto'};});
    state={signature,spans};states.set(grid,state);
   }
   const skyline=Array(tracks).fill(1);let cursor=1,lastColumn=0;
   for(let i=0;i<items.length;i++){
    const el=items[i],{width,auto}=state.spans[i];let best=null;
    for(let c=0;c<=tracks-width;c++){let row=Math.max(cursor,...skyline.slice(c,c+width));if(row===cursor&&c<lastColumn)row++;if(!best||row<best.row)best={row,c};}
    // Definite end line gives an auto-start single-track card its intended column.
    const start=auto&&width===1?'auto':String(best.c+1),finish=auto&&width===1?String(best.c+2):'span '+width;
    if(el.style.gridColumnStart!==start)el.style.gridColumnStart=start;
    if(el.style.gridColumnEnd!==finish)el.style.gridColumnEnd=finish;
    if(el.style.gridRowStart!==String(best.row))el.style.gridRowStart=String(best.row);
    const s=getComputedStyle(el),h=el.getBoundingClientRect().height+parseFloat(s.marginTop||0)+parseFloat(s.marginBottom||0);
    const span=Math.max(1,Math.ceil((h+gap)/step)),rowEnd='span '+span;
    if(el.style.gridRowEnd!==rowEnd)el.style.gridRowEnd=rowEnd;
    for(let c=best.c;c<best.c+width;c++)skyline[c]=best.row+span;cursor=best.row;lastColumn=best.c;
    if(!observed.has(el)){observed.add(el);observer.observe(el);}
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
