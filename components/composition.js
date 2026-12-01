/* Source-ordered, measured row packing; no DOM rearrangement or dense placement. */
(()=>{'use strict';
 const body=document.body;if(new URLSearchParams(location.search).get('layout')==='unified')body.dataset.umdsLayout='unified';
 const reducedTransparency=matchMedia('(prefers-reduced-transparency: reduce)');
 // Resolve the canonical tokens before applying a concrete filter function list.
 // WebKit can accept blur() in CSS.supports yet reject a var()-based compound filter.
 const root=getComputedStyle(document.documentElement);
 const blur=root.getPropertyValue('--umds-liquid-blur').trim(),overlayBlur=root.getPropertyValue('--umds-liquid-overlay-blur').trim(),saturation=root.getPropertyValue('--umds-liquid-saturation').trim();
 const ratio=Number.parseFloat(saturation)/100;
 const values={navigation:'blur('+blur+') saturate('+ratio+')',overlay:'blur('+overlayBlur+') saturate('+ratio+')'};
 const properties=['backdrop-filter','-webkit-backdrop-filter'];
 const valid=/^\d+(?:\.\d+)?px$/.test(blur)&&/^\d+(?:\.\d+)?px$/.test(overlayBlur)&&/^\d+(?:\.\d+)?%$/.test(saturation)&&Number.isFinite(ratio);
 const candidates=valid?properties.filter(prop=>Object.values(values).every(value=>CSS.supports(prop,value))):[];
 // Test actual computed values on a real element; select one spelling rather than
 // setting competing aliases. Prefer the standard property when it computes correctly.
 const probe=document.createElement('div');probe.setAttribute('aria-hidden','true');probe.style.cssText='position:absolute;width:1px;height:1px;pointer-events:none;left:-10000px;top:0';body.append(probe);
 const read=el=>{const s=getComputedStyle(el);return [...properties.map(prop=>s.getPropertyValue(prop)),s.backdropFilter||'',s.webkitBackdropFilter||''];};
 const attempts=candidates.map(prop=>{const results={};for(const [role,value] of Object.entries(values)){for(const p of properties)probe.style.removeProperty(p);probe.style.setProperty(prop,value);results[role]={specified:probe.style.getPropertyValue(prop),computed:read(probe)};}return {property:prop,results};});
 probe.remove();
 const usable=attempts.find(a=>Object.entries(a.results).every(([role,result])=>result.computed.some(v=>v.includes('blur('+ (role==='navigation'?blur:overlayBlur)+')')&&/saturate\(/.test(v))));
 const property=usable?.property||candidates[0];
 let installed=0;
 if(property){for(const sheet of document.styleSheets){if(!sheet.href||!new URL(sheet.href).pathname.endsWith('/liquid-motion.css'))continue;for(const rule of sheet.cssRules){const role=rule.style?.getPropertyValue('--liquid-filter-role').trim();if(role&&values[role]){rule.style.setProperty(property,values[role]);installed++;}}}}
 // Expose diagnostics without UA branching or relaxing supported-browser tests.
 body.dataset.liquidFilterProperty=property||'none';
 body.dataset.liquidFilterDiagnostics=JSON.stringify({blur,overlayBlur,saturation,values,attempts,installed});
 const capability=()=>{body.dataset.liquidCapable=String(Boolean(property&&installed===4)&&CSS.supports('background-color','color-mix(in srgb,white 70%,transparent)')&&!reducedTransparency.matches);};
 capability();if(typeof reducedTransparency.addEventListener==='function')reducedTransparency.addEventListener('change',capability);else if(typeof reducedTransparency.addListener==='function')reducedTransparency.addListener(capability);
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
