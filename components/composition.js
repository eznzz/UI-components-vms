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
 if(typeof ResizeObserver==='function'&&window.UMDSAdaptiveGrid){
  const {plan,trackCount}=window.UMDSAdaptiveGrid;
  const observed=new WeakSet(),states=new WeakMap();
  const props=['grid-row-end','grid-row-start','grid-column-start','grid-column-end'];
  const catalogFull=new Set(['foundations','typography','data-table','essentials','charts','patterns','guidelines']);
  const catalogFlexible=new Set(['buttons','inputs','file-preview','error-page']);
  const dashboardWide=new Set(['objects','notifications','files']);
  let frame=0;
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(pack);};
  const observer=new ResizeObserver(schedule);
  const clear=items=>{for(const el of items)for(const prop of props)el.style.removeProperty(prop);};
  const set=(el,prop,value)=>{if(el.style[prop]!==value)el.style[prop]=value;};
  const measure=el=>{const s=getComputedStyle(el),r=el.getBoundingClientRect();return Math.max(0,r.height+(parseFloat(s.marginTop)||0)+(parseFloat(s.marginBottom)||0));};
  function widths(el,catalog,n){
   const full=catalog?(el.classList.contains('hero')||catalogFull.has(el.id)||el.getAttribute('aria-label')?.startsWith('Data Grid')):
    el.matches('.umds-compact-title,.umds-compact-description,.umds-page-heading,#overview,#reports,[data-chart-layout=full]')&&el.dataset.chartLayout!=='compact';
   if(full)return [n];
   if(n===1)return [1];
   if(catalog&&catalogFlexible.has(el.id)||!catalog&&el.id==='tasks')return [2,1];
   if(!catalog&&dashboardWide.has(el.id))return [2];
   return [1];
  }
  function signature(grid,items,n,width,gap,root){
   return JSON.stringify([n,width,gap,root,body.dataset.umdsTypography,items.map(el=>{
    const r=el.getBoundingClientRect();return [el.dataset.chartLayout||'',Math.round(r.width*10),Math.round(measure(el)*10),getComputedStyle(el).display];
   })]);
  }
  function apply(items,specs,placements){
   for(let i=0;i<items.length;i++){
    const el=items[i],p=placements[i];
    const compact=specs[i].widths.length===1&&p.width===1&&el.dataset.chartLayout==='compact';
    set(el,'gridColumnStart',compact?'auto':String(p.column+1));
    set(el,'gridColumnEnd',compact?String(p.column+2):'span '+p.width);
    set(el,'gridRowStart',String(p.row));
    set(el,'gridRowEnd','span '+p.height);
   }
  }
  function pack(){
   frame=0;
   for(const grid of grids){
    const catalog=grid.classList.contains('page');
    const candidates=[...grid.children].filter(el=>!el.classList.contains('umds-liquid-sheet')).flatMap(el=>el.classList.contains('umds-dashboard-chart-grid')?[...el.children]:[el]);
    for(const el of candidates)if(!observed.has(el)){observed.add(el);observer.observe(el);}
    const active=matchMedia('(min-width:768px)').matches&&getComputedStyle(grid).display==='grid';
    if(!active){
     if(states.has(grid)||grid.hasAttribute('data-umds-packed')){clear(candidates);grid.removeAttribute('data-umds-packed');grid.style.removeProperty('--_umds-adaptive-tracks');states.delete(grid);}
     continue;
    }
    const root=parseFloat(getComputedStyle(document.documentElement).fontSize)||16;
    const css=getComputedStyle(grid),width=grid.clientWidth-(parseFloat(css.paddingLeft)||0)-(parseFloat(css.paddingRight)||0);
    const gap=parseFloat(css.columnGap)||root,step=root/4,n=trackCount(width,gap,24*root);
    const previous=states.get(grid);
    const before=signature(grid,candidates,n,width,gap,root);
    if(previous&&previous.signature===before&&previous.items.length===candidates.length&&previous.items.every((el,i)=>el===candidates[i]))continue;
    grid.style.setProperty('--_umds-adaptive-tracks',String(n));
    grid.dataset.umdsPacked='true';
    const items=candidates.filter(el=>getComputedStyle(el).display!=='none');
    for(const el of candidates)if(!items.includes(el))clear([el]);
    const specs=items.map(el=>{const allowed=widths(el,catalog,n);return {widths:allowed,preferred:allowed[0],heights:{}};});
    // Batch writes then reads at each permitted width; no per-tile read/write loop.
    for(let pass=0;pass<2;pass++){
     const batch=items.map((el,i)=>({el,spec:specs[i],w:specs[i].widths[pass]})).filter(x=>x.w!==undefined);
     for(const {el,w} of batch){
      set(el,'gridColumnStart','1');set(el,'gridColumnEnd','span '+w);
      set(el,'gridRowStart','1');set(el,'gridRowEnd','span 1');
     }
     for(const {el,spec,w} of batch)spec.heights[w]=Math.max(1,Math.ceil((measure(el)+gap)/step));
    }
    let placements=plan(n,specs);
    apply(items,specs,placements);
    // Fractional tracks may wrap at different columns. Correct final measured heights
    // with fixed selected widths in a bounded second placement, never a feedback loop.
    const actual=items.map((el,i)=>{const w=placements[i].width;return {widths:[w],preferred:w,heights:{[w]:Math.max(1,Math.ceil((measure(el)+gap)/step))}};});
    if(actual.some((spec,i)=>spec.heights[placements[i].width]!==placements[i].height)){
     placements=plan(n,actual);apply(items,specs,placements);
    }
    states.set(grid,{items:candidates,signature:signature(grid,candidates,n,width,gap,root)});
   }
  }
  for(const grid of grids)observer.observe(grid);
  window.addEventListener('resize',schedule,{passive:true});
  window.visualViewport?.addEventListener('resize',schedule,{passive:true});
  new MutationObserver(schedule).observe(body,{attributes:true,attributeFilter:['data-umds-typography','data-umds-appearance','class']});
  document.fonts?.ready.then(schedule);
  document.fonts?.addEventListener('loadingdone',schedule);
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