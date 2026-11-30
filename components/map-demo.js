/* Catalog bootstrap. The workspace itself is reusable and owns no page globals. */
(()=>{"use strict";
const root=document.getElementById("demo-map"),template=root.cloneNode(true),themeButton=document.getElementById("theme"),fixture=UMDSMapFixture;
const seed=()=>({objects:fixture.objects,observedAt:"2026-11-30T12:45:00Z",completeness:"complete"});
const defaults=()=>({fixture,provider:UMDSMapReferenceProvider.create({fixture,delayMs:180}),initialSnapshot:seed(),historyProvider:UMDSMapHistory.reference({fixture,delayMs:100}),onObjectAction:({object,root})=>{root.querySelector('[data-map-part="action-feedback"]').textContent="Подробнее · "+object.id+" · "+object.title;}});
const instance=UMDSMapWorkspace.mount(root,{...defaults(),legacyIds:true});
window.UMDSMapDemo=instance.engine;
window.UMDSMapCatalog={primary:instance,create(host,options={}){const el=template.cloneNode(true);el.removeAttribute("id");el.dataset.mapPart="demo-map";host.append(el);try{return UMDSMapWorkspace.mount(el,{...defaults(),...options});}catch(error){el.remove();throw error;}}};
function theme(d){document.body.classList.toggle("dark",d);themeButton.setAttribute("aria-pressed",String(d));themeButton.querySelector("[data-theme-label]").textContent=d?"Светлая тема":"Тёмная тема";const icon=themeButton.querySelector("i");icon.classList.toggle("fa-moon",!d);icon.classList.toggle("fa-sun",d);document.querySelectorAll("[data-engine=leaflet-canvas]").forEach(el=>UMDSMapWorkspace.get(el)?.engine.paint());}
let stored;try{stored=localStorage.getItem("umds-theme")||localStorage.getItem("vms-theme");}catch(_){}theme(stored==="dark"||(!stored&&matchMedia("(prefers-color-scheme: dark)").matches));try{localStorage.setItem("umds-theme",document.body.classList.contains("dark")?"dark":"light");}catch(_){}
window.addEventListener("storage",e=>{if(e.key==="umds-theme"||e.key==="vms-theme")theme(e.newValue==="dark");});
themeButton.onclick=()=>{const d=!document.body.classList.contains("dark");theme(d);try{localStorage.setItem("umds-theme",d?"dark":"light");localStorage.setItem("vms-theme",d?"dark":"light");}catch(_){}};
document.getElementById("state").onchange=e=>instance.setState(e.target.value);
const sizeForm=document.getElementById("map-size-form"),sizeWidth=document.getElementById("map-size-width"),sizeHeight=document.getElementById("map-size-height"),sizeResult=document.getElementById("map-size-result");
function reportSize(){const b=root.getBoundingClientRect();sizeResult.textContent="Размер блока: "+Math.round(b.width)+" × "+Math.round(b.height)+" px";}
sizeForm.onsubmit=e=>{e.preventDefault();if(!sizeForm.reportValidity())return;instance.setSize({width:sizeWidth.value+"%",height:sizeHeight.value===""?null:Number(sizeHeight.value)});reportSize();};
document.getElementById("map-size-reset").onclick=()=>{sizeForm.reset();instance.setSize({width:null,height:null});reportSize();};
const sizeObserver=new ResizeObserver(reportSize);sizeObserver.observe(root);reportSize();
for(const o of [...fixture.objects.slice(0,4),{title:"Cluster",status:"default",kind:"cluster",symbol:"12"},{title:"Critical",status:"critical",kind:"event",symbol:"×"},{title:"Unknown",status:"unknown",kind:"point",symbol:"?"}]){const a=document.createElement("article");a.className="umds-map";const b=instance.makeSpecimen(o),p=document.createElement("p");p.textContent=o.title;a.append(b,p);document.getElementById("marker-specimens").append(a);}
window.addEventListener("pagehide",e=>{if(!e.persisted)sizeObserver.disconnect();document.querySelectorAll("[data-engine=leaflet-canvas]").forEach(el=>{const m=UMDSMapWorkspace.get(el);if(e.persisted)m?.pause();else m?.destroy();});});
})();