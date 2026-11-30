/* Catalog-only local visual controls; no map engine or geographic behavior. */
(()=>{"use strict";const by=id=>document.getElementById(id),root=by("demo-map"),theme=by("theme");
function setTheme(dark){document.body.classList.toggle("dark",dark);theme.setAttribute("aria-pressed",String(dark));theme.textContent=dark?"Светлая тема":"Тёмная тема";}
let stored;try{stored=localStorage.getItem("umds-theme")||localStorage.getItem("vms-theme");}catch(_){}setTheme(stored==="dark"||(!stored&&matchMedia("(prefers-color-scheme: dark)").matches));theme.onclick=()=>{const dark=!document.body.classList.contains("dark");setTheme(dark);try{localStorage.setItem("umds-theme",dark?"dark":"light");localStorage.setItem("vms-theme",dark?"dark":"light");}catch(_){}};
by("preview-basemap").onchange=e=>root.dataset.basemap=e.target.value;
for(const [id,axis,unit] of [["preview-width","width","%"],["preview-height","height","px"]])by(id).oninput=e=>{const el=e.target;if(el.value&&el.validity.valid)root.style.setProperty("--umds-map-embedded-"+axis,el.valueAsNumber+unit);};
})();
