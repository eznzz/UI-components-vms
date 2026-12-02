/* Source-ordered, measured row packing; static Liquid Glass and no live backdrop filters. */
(()=>{'use strict';
 const body=document.body;
 body.dataset.umdsLayout='unified';
 if(!body.dataset.umdsAppearance)body.dataset.umdsAppearance='solid';
 const reducedTransparency=matchMedia('(prefers-reduced-transparency: reduce)');
 const supportsStaticGlass=CSS.supports('background-color','color-mix(in srgb,white 70%,transparent)');
 const capability=()=>{body.dataset.liquidCapable=String(Boolean(supportsStaticGlass&&!reducedTransparency.matches));};
 capability();
 if(typeof reducedTransparency.addEventListener==='function')reducedTransparency.addEventListener('change',capability);
 else if(typeof reducedTransparency.addListener==='function')reducedTransparency.addListener(capability);

 const grids=[...document.querySelectorAll('.umds-shell-compact .content,.layout>.page')];
 for(const grid of grids){
  if(grid.querySelector(':scope > .umds-liquid-sheet'))continue;
  const sheet=document.createElement('div');
  sheet.className='umds-liquid-sheet';
  sheet.setAttribute('aria-hidden','true');
  grid.prepend(sheet);
 }
 if(typeof ResizeObserver==='function'){
  const observed=new WeakSet(),states=new WeakMap();
  let frame=0;
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(pack);};
  const observer=new ResizeObserver(schedule);
  const props=['grid-row-end','grid-row-start','grid-column-start','grid-column-end'];
  const clear=items=>{for(const el of items)for(const prop of props)el.style.removeProperty(prop);};
  function pack(){
   frame=0;
   for(const grid of grids){
    const css=getComputedStyle(grid);
    const active=innerWidth>=(grid.classList.contains('page')?1440:768)&&css.display==='grid';
    const candidates=[...grid.children].filter(el=>!el.classList.contains('umds-liquid-sheet')).flatMap(el=>el.classList.contains('umds-dashboard-chart-grid')?[...el.children]:[el]);
    if(!active){clear(candidates);grid.removeAttribute('data-umds-packed');states.delete(grid);continue;}
    grid.dataset.umdsPacked='true';
    const packedCss=getComputedStyle(grid);
    
    const step=parseFloat(packedCss.gridAutoRows)||4;
    const rawGap=parseFloat(packedCss.columnGap);
    const packingGap=Number.isFinite(rawGap)?rawGap:12;
    const previous=states.get(grid);
    const signature=[innerWidth,grid.getBoundingClientRect().width,step,packingGap,devicePixelRatio,getComputedStyle(document.documentElement).fontSize,body.dataset.umdsTypography].join('|')+'|'+candidates.map(el=>el.dataset.chartLayout||'').join('|');
    let state=previous;
    if(!state||state.signature!==signature||state.items.length!==candidates.length||state.items.some((el,i)=>el!==candidates[i])){
     clear(candidates);
     // Read responsive tracks only after removing stale placements and implicit tracks.
     const tracks=getComputedStyle(grid).gridTemplateColumns.trim().split(/\s+/).length;
     const widths=candidates.map(el=>{
      const s=getComputedStyle(el),a=s.gridColumnStart,b=s.gridColumnEnd;
      return {width:a==='1'&&b==='-1'?tracks:Math.min(tracks,Number((a+' '+b).match(/span (\d+)/)?.[1]||1)),auto:a==='auto'};
     });
     state={signature,items:candidates,widths,tracks};states.set(grid,state);
    }
    const tracks=state.tracks;
    const items=[],spans=[];
    for(let i=0;i<candidates.length;i++){
     const el=candidates[i];
     if(!observed.has(el)){observed.add(el);observer.observe(el);}
     if(getComputedStyle(el).display==='none'){clear([el]);continue;}
     items.push(el);spans.push(state.widths[i]);
    }
    const skyline=Array(tracks).fill(1);
    let cursor=1,lastColumn=0;
    for(let i=0;i<items.length;i++){
     const el=items[i],item=spans[i];
     let best=null;
     for(let c=0;c<=tracks-item.width;c++){
      let row=Math.max(cursor,...skyline.slice(c,c+item.width));
      if(row===cursor&&c<lastColumn)row++;
      if(!best||row<best.row)best={row,c};
     }
     const start=item.auto&&item.width===1?'auto':String(best.c+1);
     const finish=item.auto&&item.width===1?String(best.c+2):'span '+item.width;
     if(el.style.gridColumnStart!==start)el.style.gridColumnStart=start;
     if(el.style.gridColumnEnd!==finish)el.style.gridColumnEnd=finish;
     if(el.style.gridRowStart!==String(best.row))el.style.gridRowStart=String(best.row);
     const s=getComputedStyle(el);
     const height=el.getBoundingClientRect().height+(parseFloat(s.marginTop)||0)+(parseFloat(s.marginBottom)||0);
     const span=Math.max(1,Math.ceil((height+packingGap)/step)),rowEnd='span '+span;
     if(el.style.gridRowEnd!==rowEnd)el.style.gridRowEnd=rowEnd;
     for(let c=best.c;c<best.c+item.width;c++)skyline[c]=best.row+span;
     cursor=best.row;
     lastColumn=best.c;
     if(!observed.has(el)){observed.add(el);observer.observe(el);}
    }
   }
  }
  for(const grid of grids)observer.observe(grid);
  window.addEventListener('resize',schedule,{passive:true});
  window.visualViewport?.addEventListener('resize',schedule,{passive:true});
  new MutationObserver(schedule).observe(body,{attributes:true,attributeFilter:['data-umds-typography','data-umds-appearance','class']});
  document.fonts?.ready.then(schedule);
  schedule();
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