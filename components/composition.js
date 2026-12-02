/* Native CSS layout, static Liquid Glass and accessible catalog menu. */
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
 const menu=document.querySelector('.umds-catalog-menu'),nav=document.querySelector('.umds-catalog-nav');
 if(menu&&nav){
  const mobile=matchMedia('(max-width:767px)');
  const expanded=()=>menu.getAttribute('aria-expanded')==='true';
  const setOpen=value=>{menu.setAttribute('aria-expanded',String(value));nav.inert=mobile.matches&&!value;};
  const current=()=>{const id=location.hash||'#foundations';for(const a of nav.querySelectorAll('a[href^="#"]')){if(a.getAttribute('href')===id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');}};
  menu.addEventListener('click',()=>setOpen(!expanded()));
  nav.addEventListener('click',e=>{if(e.target.closest('a')&&mobile.matches){setOpen(false);menu.focus({preventScroll:true});}});
  menu.addEventListener('keydown',e=>{if(e.key==='Escape')setOpen(false);});
  nav.addEventListener('keydown',e=>{if(e.key==='Escape'&&mobile.matches){setOpen(false);menu.focus();}});
  mobile.addEventListener('change',()=>setOpen(false));setOpen(false);
  window.addEventListener('hashchange',current);current();
 }
})();