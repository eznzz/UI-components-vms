/* Engine-neutral presentation helpers. No geographic calculations or data transport. */
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.UMDSMap=api;})(globalThis,function(){
"use strict";
const fullscreenOwners=new WeakMap();
const statuses=new Set(["default","success","warning","critical","unknown","offline"]);
function normalizeStatus(value){return statuses.has(value)?value:"unknown";}
function validCoordinate(lat,lon){return typeof lat==="number"&&typeof lon==="number"&&Number.isFinite(lat)&&Number.isFinite(lon)&&Math.abs(lat)<=90&&Math.abs(lon)<=180;}
function fullscreen(container,button,{labels={enter:"Full screen",exit:"Exit full screen"},onResize=()=>{},native=true}={}){
 const doc=container.ownerDocument;let expanded=false,previous=null,overflow="",siblings=[],destroyed=false,pending=false,frame=0;
 function isolate(){for(let node=container;node&&node!==doc.body;node=node.parentElement){for(const el of node.parentElement?.children||[]){if(el!==node){siblings.push([el,el.inert]);el.inert=true;}}}overflow=doc.body.style.overflow;doc.body.style.overflow="hidden";}
 function restore(){for(const [el,value] of siblings)el.inert=value;siblings=[];doc.body.style.overflow=overflow;if(fullscreenOwners.get(doc)===container)fullscreenOwners.delete(doc);}
 function sync(next){if(destroyed)return;const changed=next!==expanded;expanded=next;container.dataset.expanded=String(next);button.setAttribute("aria-pressed",String(next));const label=button.querySelector("[data-fullscreen-label]");if(label)label.textContent=next?labels.exit:labels.enter;else button.textContent=next?labels.exit:labels.enter;const icon=button.querySelector("[data-fullscreen-icon]");if(icon){icon.classList.toggle("fa-expand",!next);icon.classList.toggle("fa-compress",next);}if(changed){if(next){isolate();button.focus();}else{restore();if(previous?.isConnected)previous.focus();previous=null;}cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{if(!destroyed)onResize(next);});}}
 async function enter(){if(expanded||destroyed||pending||fullscreenOwners.has(doc))return false;fullscreenOwners.set(doc,container);pending=true;previous=doc.activeElement;if(native&&container.requestFullscreen){try{await container.requestFullscreen();}catch(_){}}pending=false;if(destroyed){if(doc.fullscreenElement===container)await doc.exitFullscreen().catch(()=>{});if(fullscreenOwners.get(doc)===container)fullscreenOwners.delete(doc);return false;}sync(true);return true;}
 async function exit(){if(doc.fullscreenElement===container){try{await doc.exitFullscreen();}catch(_){return;}}sync(false);}
 const change=()=>{if(doc.fullscreenElement===container)sync(true);else if(expanded&&nativeMode){sync(false);}nativeMode=doc.fullscreenElement===container;};let nativeMode=false;
 const key=e=>{if(e.key==="Escape"&&expanded&&!e.defaultPrevented){e.preventDefault();exit();}};
 const click=()=>expanded?exit():enter();button.addEventListener("click",click);doc.addEventListener("fullscreenchange",change);doc.addEventListener("keydown",key);
 return {enter,exit,get expanded(){return expanded;},destroy(){if(destroyed)return;if(expanded)sync(false);if(fullscreenOwners.get(doc)===container)fullscreenOwners.delete(doc);if(doc.fullscreenElement===container)doc.exitFullscreen().catch(()=>{});destroyed=true;cancelAnimationFrame(frame);button.removeEventListener("click",click);doc.removeEventListener("fullscreenchange",change);doc.removeEventListener("keydown",key);}};
}
function objectSummary(panel,{onAction=()=>{},onClose=()=>{},focusFallback=()=>null}={}){
 const doc=panel.ownerDocument,title=panel.querySelector("[data-title]"),rows=panel.querySelector("tbody"),close=panel.querySelector("[data-close]"),actions=panel.querySelector("[data-actions]");let current=null,trigger=null;
 function hide({restoreFocus=true,notify=true}={}){panel.hidden=true;current=null;if(restoreFocus){const usable=trigger?.isConnected&&!trigger.closest("[hidden],[inert]")&&trigger.getClientRects().length;(usable?trigger:focusFallback())?.focus();}trigger=null;if(notify)onClose();}
 function show(object,source){current=object;trigger=source||null;title.textContent=String(object.title??"");rows.replaceChildren();for(const field of object.fields||[]){const tr=doc.createElement("tr"),th=doc.createElement("th"),td=doc.createElement("td");th.scope="row";th.textContent=String(field.label??"");td.textContent=String(field.value??"");tr.append(th,td);rows.append(tr);}actions.replaceChildren();for(const action of object.actions||[]){const b=doc.createElement("button");b.type="button";b.className="umds-pattern-button";b.textContent=String(action.label??"");b.addEventListener("click",()=>onAction(action.id,current));actions.append(b);}panel.hidden=false;}
 close.addEventListener("click",hide);const key=e=>{if(e.key==="Escape"&&!panel.hidden){e.stopPropagation();e.preventDefault();hide();}};panel.addEventListener("keydown",key);
 return {show,hide,get current(){return current;},destroy(){close.removeEventListener("click",hide);panel.removeEventListener("keydown",key);actions.replaceChildren();panel.hidden=true;}};
}
// Rectangles in local canvas coordinates. Never return an anchored position
// which intersects the anchor exclusion or another reserved control.
function intersects(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;}
function placeOverlay({width,height,anchor,size,obstacles=[],inset=12,gap=12,anchorRadius=22,bottom=0}){
 const w=size.w,h=size.h,limit=height-bottom,clamp=(n,a,b)=>Math.max(a,Math.min(n,b));
 if(w<=0||h<=0||w>width-2*inset||h>limit-2*inset)return null;
 if(anchor.x<0||anchor.y<0||anchor.x>width||anchor.y>limit)return null;
 const x=anchor.x,y=anchor.y,d=anchorRadius+gap;
 const exclusion={x:x-anchorRadius,y:y-anchorRadius,w:2*anchorRadius,h:2*anchorRadius};
 const candidates=[{x:x+d,y:clamp(y-h/2,inset,limit-h-inset),side:"right"},{x:x-w-d,y:clamp(y-h/2,inset,limit-h-inset),side:"left"},{x:clamp(x-w/2,inset,width-w-inset),y:y+d,side:"bottom"},{x:clamp(x-w/2,inset,width-w-inset),y:y-h-d,side:"top"}];
 return candidates.find(p=>p.x>=inset&&p.y>=inset&&p.x+w<=width-inset&&p.y+h<=limit-inset&&![exclusion,...obstacles].some(o=>intersects({...p,w,h},o)))||null;
}
return {normalizeStatus,validCoordinate,fullscreen,objectSummary,placeOverlay,intersects};
});
