/* UMDS v0.6.5 — standalone SVG charts, no external dependency. */
(()=>{'use strict';
const NS='http://www.w3.org/2000/svg', months=['Май','Июн','Июл','Авг','Сен','Окт'];
const $=(id)=>document.getElementById(id);
function el(name,attrs={},txt){const n=document.createElementNS(NS,name);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,String(v)));if(txt!==undefined)n.textContent=txt;return n;}
const dashboard=!!document.querySelector('.umds-shell-compact');
const vals={line:[42,51,47,63,59,72],area:dashboard?[42,51,47,63,59,72]:[28,33,30,45,49,56]};
/* Layout belongs to actual data, not viewport aspect ratio.
   Explicit data-chart-width="full" is available for a deliberate wide trend.
   Never change the width of the enclosing Data Grid to fit a plot. */
function layoutPlot(parent,count,kind){
 const card=parent.closest('.content__card,.panel'),limit=Number(getComputedStyle(document.body).getPropertyValue('--umds-chart-compact-limit').trim())||6;
 const requested=parent.dataset.chartWidth||'auto';
 const mode=kind==='spark'?'spark':kind==='donut'?'compact':requested==='full'?'full':requested==='compact'||count<=limit?'compact':'full';
 parent.dataset.chartLayout=mode;parent.dataset.chartKind=kind;parent.dataset.chartCount=String(count);
 parent.style.setProperty('--chart-category-count',String(Math.max(1,count)));
 if(card&&kind!=='spark')card.dataset.chartLayout=mode;
}
function drawLine(id,data,fill=false,spark=false){
const parent=$(id);if(!parent)return;layoutPlot(parent,data.length,spark?'spark':fill?'area':'line');parent.replaceChildren();if(!data.length)return;
const W=Math.max(1,parent.clientWidth),H=parent.clientHeight||224,L=spark?8:34,R=spark?8:24,T=spark?8:12,B=spark?8:32,min=0,max=80;
const theme=getComputedStyle(document.body),primary=theme.getPropertyValue('--umds-color-primary').trim()||'#30476D',muted=theme.getPropertyValue('--umds-color-muted').trim()||'#596373',line=theme.getPropertyValue('--umds-color-border').trim()||'#D1D5DC';
const svg=el('svg',{viewBox:`0 0 ${W} ${H}`,'aria-hidden':'true'});
const x=i=>data.length===1?(L+W-R)/2:L+i*Math.max(0,W-L-R)/(data.length-1),y=v=>T+(max-v)*(H-T-B)/max;
if(!spark){[0,20,40,60,80].forEach(n=>{svg.append(el('line',{x1:L,x2:W-R,y1:y(n),y2:y(n),stroke:line,'stroke-width':1}));svg.append(el('text',{x:4,y:y(n)+4,fill:muted},String(n)));});const stride=Math.max(1,Math.ceil(data.length/Math.max(1,Math.floor((W-L-R)/56))));data.forEach((_,i)=>{if(i%stride===0||i===data.length-1&&data.length<=2)svg.append(el('text',{x:x(i),y:H-12,'text-anchor':'middle',fill:muted},months[i]||String(i+1)));});}
const coords=data.map((n,i)=>`${x(i)},${y(n)}`).join(' ');
if(fill){const area=`M ${x(0)} ${y(0)} L ${coords.replace(/ /g,' L ')} L ${x(data.length-1)} ${y(0)} Z`;svg.append(el('path',{d:area,fill:primary,'fill-opacity':'.13'}));}
svg.append(el('polyline',{points:coords,fill:'none',stroke:primary,'stroke-width':spark?3:3,'stroke-linecap':'round','stroke-linejoin':'round'}));
if(!spark)data.forEach((n,i)=>{const dot=el('circle',{cx:x(i),cy:y(n),r:4,fill:primary,stroke:'var(--umds-color-surface)','stroke-width':2});dot.append(el('title',{},(months[i]||String(i+1))+': '+n));svg.append(dot)});
parent.append(svg);
}
function bar(){
const p=$('chart-bar');if(!p)return;p.replaceChildren();const theme=getComputedStyle(document.body),primary=theme.getPropertyValue('--umds-color-primary').trim()||'#30476D',muted=theme.getPropertyValue('--umds-color-muted').trim()||'#596373',border=theme.getPropertyValue('--umds-color-border').trim()||'#D1D5DC',data=[24,38,19],labels=['Площадка A','Площадка B','Площадка C'];
layoutPlot(p,data.length,'bar');const W=Math.max(1,p.clientWidth),H=p.clientHeight||224,base=H-40,unit=(base-16)/40,slot=Math.max(0,W-42)/data.length,bw=Math.min(64,slot*.62);const svg=el('svg',{viewBox:`0 0 ${W} ${H}`,'aria-hidden':'true'});
[0,10,20,30,40].forEach(v=>{const y=base-v*unit;svg.append(el('line',{x1:30,x2:W-12,y1:y,y2:y,stroke:border}));svg.append(el('text',{x:4,y:y+4,fill:muted},String(v)));});
data.forEach((v,i)=>{const cx=30+slot*(i+.5),x=cx-bw/2,y=base-v*unit;const r=el('rect',{x,y,width:bw,height:v*unit,rx:4,fill:primary});r.append(el('title',{},labels[i]+': '+v));svg.append(r);svg.append(el('text',{x:cx,y:H-16,'text-anchor':'middle',fill:muted},W<360?labels[i].replace('Площадка ',''):labels[i]));svg.append(el('text',{x:cx,y:y-7,'text-anchor':'middle',fill:primary},String(v)));});p.append(svg);}
function donut(){
const p=$('chart-donut');if(!p)return;p.replaceChildren();const theme=getComputedStyle(document.body);const colors=['--umds-status-in-transit','--umds-status-in-port','--umds-status-maintenance'].map(v=>theme.getPropertyValue(v).trim());const data=dashboard?[112,10,6]:[52,28,20],total=data.reduce((a,b)=>a+b,0),names=['Активен','Ожидание','Обслуживание'];layoutPlot(p,data.length,'donut');const W=Math.max(1,p.clientWidth),H=p.clientHeight||224,cx=W/2,cy=H/2,radius=Math.max(0,Math.min(75,(W-40)/2,(H-40)/2)),circ=2*Math.PI*radius,svg=el('svg',{viewBox:`0 0 ${W} ${H}`,'aria-hidden':'true'});let offset=0;
data.forEach((v,i)=>{const c=el('circle',{cx,cy,r:radius,fill:'none',stroke:colors[i],'stroke-width':32,'stroke-dasharray':`${v/total*circ} ${circ-v/total*circ}`,'stroke-dashoffset':-offset/total*circ,transform:`rotate(-90 ${cx} ${cy})`});c.append(el('title',{},names[i]+': '+v));svg.append(c);offset+=v;});
svg.append(el('text',{x:cx,y:cy-4,'text-anchor':'middle',class:'umds-chart-total',fill:theme.getPropertyValue('--umds-color-text').trim()},String(total)));
svg.append(el('text',{x:cx,y:cy+18,'text-anchor':'middle',fill:theme.getPropertyValue('--umds-color-muted').trim()},'всего'));p.append(svg);}
function render(){drawLine('chart-line',vals.line);drawLine('chart-area',vals.area,true);drawLine('chart-sparkline',vals.line,false,true);bar();donut();}
render();
if(dashboard){
 // Preserve the existing Dashboard rendering path.
 if(typeof ResizeObserver==='function'){const sizes=new WeakMap();const observer=new ResizeObserver(entries=>{let changed=false;for(const e of entries){const size=e.target.clientWidth+'x'+e.target.clientHeight;if(sizes.get(e.target)!==size){sizes.set(e.target,size);changed=true;}}if(changed)render();});document.querySelectorAll('.umds-chart').forEach(el=>observer.observe(el));}
new MutationObserver(m=>{if(m.some(x=>x.attributeName==='class'))render();}).observe(document.body,{attributes:true,attributeFilter:['class']});
}else{
 // Catalog only: coalesce resize notifications and redraw changed plots, not the entire catalog.
 const draws=new Map([
  ['chart-line',()=>drawLine('chart-line',vals.line)],
  ['chart-area',()=>drawLine('chart-area',vals.area,true)],
  ['chart-sparkline',()=>drawLine('chart-sparkline',vals.line,false,true)],
  ['chart-bar',bar],['chart-donut',donut]
 ]);
 const plots=[...document.querySelectorAll('.umds-chart')].filter(p=>draws.has(p.id));
 const sizes=new WeakMap(),pending=new Set();
 const size=p=>p.clientWidth+'x'+p.clientHeight;
 let frame=0,dark=document.body.classList.contains('dark'),themeChanged=false;
 for(const p of plots)sizes.set(p,size(p));
 function schedule(){
  if(frame)return;
  frame=requestAnimationFrame(()=>{
   frame=0;
   const targets=themeChanged?plots:[...pending];
   const force=themeChanged;themeChanged=false;pending.clear();
   for(const p of targets){
    if(!force&&sizes.get(p)===size(p))continue;
    draws.get(p.id)();sizes.set(p,size(p));
   }
  });
 }
 if(typeof ResizeObserver==='function'){
  const observer=new ResizeObserver(entries=>{
   for(const {target} of entries)if(sizes.get(target)!==size(target))pending.add(target);
   if(pending.size)schedule();
  });
  plots.forEach(p=>observer.observe(p));
 }
 new MutationObserver(()=>{
  const next=document.body.classList.contains('dark');
  if(next!==dark){dark=next;themeChanged=true;schedule();}
 }).observe(document.body,{attributes:true,attributeFilter:['class']});
}
})();