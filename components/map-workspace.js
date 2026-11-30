/* Root-scoped reference workspace composition. Engine/data injected; no catalog or global theme ownership. */
(function(global){"use strict";
const mounted=new WeakMap();let serial=0;
function mount(root,{fixture,engineFactory=global.UMDSMapReference?.create,legacyIds=false,provider=null,initialSnapshot=null,now=Date.now,staleAfterMs=null,historyProvider=null,onObjectAction=null,canObjectAction=()=>true}={}){
 if(!root?.ownerDocument||!root.classList.contains("umds-map"))throw new TypeError("UMDS map root required");
 if(mounted.has(root))throw new Error("Map already mounted");
 if(!fixture||typeof engineFactory!=="function")throw new TypeError("Fixture and engine factory required");
 const doc=root.ownerDocument,win=doc.defaultView,api=global.UMDSMap,abort=new AbortController();
 const data=provider?global.UMDSMapDataState.create({provider,initialSnapshot,now,staleAfterMs}):null;
 const historyRequests=global.UMDSMapHistory.create(historyProvider||global.UMDSMapHistory.reference({fixture}));
 function displayObject(o,observedAt=null){const text=(v,fallback)=>typeof v==="string"?v:fallback;return {...o,title:text(o.title,o.id),category:text(o.category,"—"),status:api.normalizeStatus(o.status),kind:["point","directional","event","area"].includes(o.kind)?o.kind:"point",symbol:text(o.symbol,""),clustered:o.clustered===true,observedAt};}
 let objects=(data?(data.getState().snapshot?.objects??[]):fixture.objects).map(o=>displayObject(o,data?.getState().snapshot?.observedAt??null));
 let appliedRevision=null,unsubscribeData=null;
 const engineFixture={...fixture,objects};
 const originalIds=[root,...root.querySelectorAll("[id]")],parts=new Map();
 root.dataset.mapPart=root.dataset.mapPart||"demo-map";
 let prefix;do{prefix="umds-map-"+(++serial)+"-";}while([...originalIds.map(el=>el.dataset.mapPart||el.id),"map-raster","markers"].some(id=>doc.getElementById(prefix+id)));
 const partId=id=>legacyIds?id:prefix+id;
 const rewritten=new Map();
 const names=originalIds.map(el=>el.dataset.mapPart||el.id).filter(Boolean);if(new Set(names).size!==names.length)throw new Error("Duplicate workspace part");
 const required=["action-feedback","basemap","cancel-zone","canvas","coordinates","count","edit-panel","edit-zone","export-view","filter","fit-all","fit-selection","follow-map","fullscreen","history-cancel","history-dialog","history-error","history-feedback","history-form","history-from","history-mode","history-target","history-to","layer-opacity","live-mode","map-context-menu","map-context-trigger","map-filter-toggle","map-filters","map-state","map-tools","map-tooltip","measure-a","measure-a-lat","measure-b","measure-b-lat","measure-clear","measure-map","measure-panel","measure-pick","measure-result","next-time","object-registry","object-search","open-registry","open-tools","play-time","previous-time","refresh-map","registry","reset","save-zone","scene","selection-feedback","sheet-expand","summary","time","time-label","timeline","tool-feedback","tracks","waypoint-details","zone-width","zones","zoom-in","zoom-out"];for(const name of required)if(!names.includes(name))throw new Error("Missing workspace part: "+name);
 if(legacyIds)for(const name of [...names,"map-raster","markers"])if([...doc.querySelectorAll("[id]")].some(el=>el.id===name&&!root.contains(el)&&el!==root))throw new Error("Legacy ID already in use: "+name);
 for(const el of originalIds){const name=el.dataset.mapPart||el.id;if(!name)continue;el.dataset.mapPart=name;parts.set(name,el);const next=partId(name);if(el.id)rewritten.set(el.id,next);el.id=next;}
 for(const el of [root,...root.querySelectorAll("*")])for(const attr of ["for","aria-controls","aria-labelledby","aria-describedby","aria-owns","aria-activedescendant"]){if(el.hasAttribute(attr))el.setAttribute(attr,el.getAttribute(attr).split(/\s+/).map(id=>rewritten.get(id)||id).join(" "));}
 const original=root.cloneNode(true);
 const $=id=>parts.get(id),on=(el,event,handler,options={})=>el.addEventListener(event,handler,{...options,signal:abort.signal});
 let destroyed=false,layoutObserver=null,tipOwner=null;
 function restoreMarkup(){for(const a of [...root.attributes])root.removeAttribute(a.name);for(const a of original.attributes)root.setAttribute(a.name,a.value);root.replaceChildren(...original.childNodes);}

const markers=new Map(),rows=new Map(),markerLifetimes=new Map(),labels={success:"Норма",warning:"Внимание",offline:"Offline",default:"Объект",critical:"Критический",unknown:"Неизвестно"};
let engine=null,selection=null,following=false,mode="live",historyInvoker=null,timer=null,history=global.UMDSMapTrack.normalizeActual(fixture.history),historyTarget="OBJ-02",requestedHistoryTarget="OBJ-02",liveView=null,picking=false,picked=[],savedZone=fixture.zone.map(p=>p.slice()),savedZoneWidth=100;
const tip=$("map-tooltip"),summary=$("summary");
function feedback(s){$("tool-feedback").textContent=s;}
function stopFollow(){following=false;$("follow-map").setAttribute("aria-pressed","false");}
function clearSelection(){selection=null;stopFollow();if(!summary.hidden)panel.hide({restoreFocus:false,notify:false});sync();}
const panel=api.objectSummary(summary,{focusFallback:()=>$("map-context-trigger"),onClose:()=>{selection=null;stopFollow();sync();},onAction:(id,o)=>{const object=objects.find(item=>item.id===selection);if(!object||!canObjectAction(id,object))return;if(id==="history"){$("action-feedback").textContent="history · "+o.title;openHistory();}else if(id==="details"&&typeof onObjectAction==="function"){onObjectAction({action:id,object:structuredClone(object),root});}}});
function matches(o){if(!o)return false;const category=$("map-category-filter")?.value||"",query=$("object-search").value.trim().toLowerCase();return ($("filter").value==="all"||$("filter").value===o.status)&&(!category||category===o.category)&&(!query||[o.title,o.id,o.category].join(" ").toLowerCase().includes(query));}
function syncCategories(){const el=$("map-category-filter");if(!el)return;const value=el.value,categories=[...new Set(objects.map(o=>o.category))].sort((a,b)=>a.localeCompare(b));if(value&&!categories.includes(value))categories.push(value);const signature=JSON.stringify(categories);if(el.dataset.categories===signature)return;el.dataset.categories=signature;el.replaceChildren();const all=doc.createElement("option");all.value="";all.textContent="Все категории";el.append(all);for(const category of categories){const option=doc.createElement("option");option.value=category;option.textContent=category;el.append(option);}el.value=value;}
function syncLegend(visible){const route=$("map-route-legend"),zone=$("map-zone-legend"),objectLegend=$("map-object-legend"),summaryLegend=$("map-layer-legend-summary");const routeVisible=$("tracks").checked,zoneVisible=$("zones").checked;if(route){route.textContent=routeVisible?"Маршруты: сплошная — факт, пунктир — план":"Маршруты скрыты";route.dataset.inactive=String(!routeVisible);}if(zone){zone.textContent=zoneVisible?"Зоны: штриховой контур":"Зоны скрыты";zone.dataset.inactive=String(!zoneVisible);}if(summaryLegend){summaryLegend.dataset.routes=String(routeVisible);summaryLegend.dataset.zones=String(zoneVisible);summaryLegend.title=(routeVisible?"Маршруты видимы":"Маршруты скрыты")+" · "+(zoneVisible?"Зоны видимы":"Зоны скрыты");summaryLegend.setAttribute("aria-label",summaryLegend.title);}if(objectLegend){const counts=new Map();for(const o of visible)counts.set(o.status,(counts.get(o.status)||0)+1);objectLegend.textContent=counts.size?"Статусы объектов: "+[...counts].map(([key,count])=>(labels[key]||key)+": "+count).join(" · "):"Нет подходящих объектов";}}
function getObjectCounts(){const matching=objects.filter(matches).length;return {total:objects.length,matching,rendered:engine?.getVisibleIds?.().length??matching};}
function syncRegistryMeta(visible){const counts=getObjectCounts(),count=$("registry-count"),empty=$("registry-empty");if(count)count.value="Всего: "+counts.total+" · По фильтру: "+counts.matching+" · На карте: "+counts.rendered;if(empty){empty.hidden=visible.length!==0;empty.textContent=counts.total?"Нет объектов по заданным фильтрам":"Нет доступных объектов";}syncLegend(visible);}
function sync(){syncCategories();const visible=objects.filter(matches),ids=new Set(visible.map(o=>o.id));for(const o of objects){const b=markers.get(o.id),row=rows.get(o.id);b.setAttribute("aria-pressed",String(selection===o.id));row.hidden=!ids.has(o.id);if(selection===o.id)row.setAttribute("aria-current","true");else row.removeAttribute("aria-current");row.querySelector("button").setAttribute("aria-pressed",String(selection===o.id));}engine?.setObjects([...ids]);syncRegistryMeta(visible);$("count").textContent="Объектов: "+visible.length;$("selection-feedback").textContent=selection?"Выбрано: "+selection:"Выберите объект на карте или в реестре.";labelsLayout();}
function localRect(el){const a=$("canvas").getBoundingClientRect(),b=el.getBoundingClientRect();return {x:b.left-a.left,y:b.top-a.top,w:b.width,h:b.height};}
function obstacles(){return [...$("canvas").querySelectorAll(".umds-map-controls,.umds-map-fullscreen,.umds-map-timeline,.umds-map-layer-panel,.umds-map-state,.umds-map-attribution,.leaflet-control-scale")].filter(e=>e.getClientRects().length).map(localRect);}
function place(el,point,{anchorRadius=22,gap=12}={}){const c=$("canvas");return api.placeOverlay({width:c.clientWidth,height:c.clientHeight,anchor:point,size:{w:el.offsetWidth,h:el.offsetHeight},obstacles:obstacles(),anchorRadius,gap,bottom:0});}
function hideTip(){tip.hidden=true;if(tipOwner)tipOwner.removeAttribute("aria-describedby");tipOwner=null;}
function positionSummary(){if(!engine||summary.hidden)return;summary.style.left="";summary.style.top="";summary.style.right="";summary.dataset.anchored="false";summary.dataset.placement=root.dataset.narrow==="true"?"sheet":"inspector";if(root.dataset.narrow==="true"||!selection)return;const p=engine.project(engine.getObjectPosition(selection));const result=place(summary,p);if(result){summary.dataset.anchored="true";summary.dataset.placement=result.side;summary.style.left=result.x+"px";summary.style.top=result.y+"px";}}
function labelsLayout(){if(!engine)return;const c=$("canvas"),occupied=obstacles();if(!summary.hidden)occupied.push(localRect(summary));const list=[...markers.values()].filter(b=>b.isConnected&&b.getClientRects().length).sort((a,b)=>Number(b.getAttribute("aria-pressed")==="true")-Number(a.getAttribute("aria-pressed")==="true"));for(const b of list){const label=b.querySelector(".umds-map-marker-label"),selected=b.getAttribute("aria-pressed")==="true";label.dataset.occluded="false";const rect=localRect(label);const fits=rect.w>0&&rect.x>=0&&rect.y>=0&&rect.x+rect.w<=c.clientWidth&&rect.y+rect.h<=c.clientHeight;const blocked=occupied.some(o=>api.intersects(rect,o));label.dataset.occluded=String(!selected&&(!fits||blocked||root.dataset.narrow==="true"));if(label.dataset.occluded==="false")occupied.push(rect);}}
function layout(){if(destroyed)return;const narrow=root.clientWidth<=600,short=root.clientHeight<=520,compact=narrow||short;root.dataset.narrow=String(narrow);root.dataset.short=String(short);root.dataset.compact=String(compact);positionSummary();labelsLayout();if($("history-dialog").open)placeHistoryDialog();}

function summaryData(o){const p=engine.getObjectPosition(o.id);return {title:o.title,fields:[{label:"ID",value:o.id},{label:"Статус",value:labels[o.status]},{label:"Категория",value:o.category},{label:"Координаты",value:p?p.map(v=>v.toFixed(5)).join(", "):"—"},{label:"Обновлено",value:o.observedAt?o.observedAt.replace("T"," ").replace(/\.\d{3}Z$/," UTC"):"—"}],actions:[{id:"history",label:"История"},{id:"details",label:"Подробнее"}].filter(a=>canObjectAction(a.id,o)&&(a.id!=="details"||typeof onObjectAction==="function"))};}
function select(o,source){if(!o)return;if($("object-registry").contains(source))source=$("map-context-trigger");closeOverlay("object-registry",false);closeOverlay("map-tools",false);closeOverlay("map-filters",false);hideTip();if(selection!==o.id)stopFollow();selection=o.id;if(o.clustered)engine.focusObject(o.id);panel.show(summaryData(o),source);$("action-feedback").textContent="";sync();positionSummary();labelsLayout();summary.querySelector("[data-close]").focus({preventScroll:true});}
function makeMarker(o,specimen=false){const b=doc.createElement("button");b.type="button";b.className="umds-map-marker";b.dataset.kind=o.kind;b.dataset.status=o.status;b.setAttribute("aria-label",o.title+" · "+(labels[o.status]||o.status));b.setAttribute("aria-pressed","false");if(Number.isFinite(o.heading)&&o.heading>=0&&o.heading<360){b.dataset.heading=String(o.heading);b.style.setProperty("--umds-demo-heading",o.heading+"deg");}const shape=doc.createElement("span");shape.className="umds-map-marker-shape";shape.setAttribute("aria-hidden","true");shape.textContent=o.symbol||"";const label=doc.createElement("span");label.className="umds-map-marker-label";label.textContent=o.title;b.append(shape,label);if(specimen){b.disabled=true;return b;}markers.set(o.id,b);const life=new AbortController();markerLifetimes.set(o.id,life);const listen=(event,fn)=>b.addEventListener(event,fn,{signal:life.signal});b.onclick=()=>select(o,b);const show=e=>{if(e.pointerType==="touch"||!engine||!summary.hidden||!$("object-registry").hidden||!$("map-tools").hidden||!$("map-filters").hidden)return;hideTip();const p=engine.project(engine.getObjectPosition(o.id));tip.textContent=o.title+" · "+labels[o.status]+" · "+o.category;tip.hidden=false;const result=place(tip,p,{gap:8});if(!result){hideTip();return;}tip.style.left=result.x+"px";tip.style.top=result.y+"px";tipOwner=b;b.setAttribute("aria-describedby",tip.id);};const hide=()=>{if(tipOwner===b)hideTip();};listen("pointerenter",e=>{if(e.pointerType==="mouse"||e.pointerType==="pen")b.dataset.pointerHover="true";show(e);});listen("pointerleave",()=>{delete b.dataset.pointerHover;hide();});listen("focus",show);listen("blur",hide);listen("click",hide);listen("keydown",e=>{if(e.key==="Escape"&&!tip.hidden){hide();e.preventDefault();e.stopPropagation();}});return b;}
function addRow(o){const tr=doc.createElement("tr");tr.dataset.objectId=o.id;for(const v of [o.title,labels[o.status]]){const td=doc.createElement("td");td.textContent=v;tr.append(td);}const td=doc.createElement("td"),b=doc.createElement("button");b.type="button";b.className="umds-pattern-button";b.textContent="Выбрать";b.setAttribute("aria-label","Выбрать "+o.title);b.onclick=()=>select(o,b);td.append(b);tr.append(td);$("registry").append(tr);rows.set(o.id,tr);}
for(const o of objects)addRow(o);
function viewport(){if(!engine||destroyed)return;hideTip();const v=engine.getView();$("coordinates").textContent=v.center.map(x=>x.toFixed(4)).join(", ");$("zoom-in").disabled=v.zoom>=engine.map.getMaxZoom();$("zoom-out").disabled=v.zoom<=engine.map.getMinZoom();layout();}
function showWaypoint(point,index){if(!point)return;const route=engine.getLayer("routes"),points=mode==="history"?history:(route?.points??[]),role=global.UMDSMapTrack.roleAt(index,points.length),roles={"start":"Начало","end":"Конец","start-end":"Начало и конец","waypoint":"Путевая точка"};const missing=v=>v===null||v===undefined?"—":v;closeOverlay("object-registry",false);closeOverlay("map-tools",false);closeOverlay("map-filters",false);selection=null;stopFollow();panel.show({title:"Точка "+(index+1),fields:[{label:"Роль",value:roles[role]||"Путевая точка"},{label:"UTC",value:missing(point.time)},{label:"Широта",value:point.lat},{label:"Долгота",value:point.lng},{label:"Скорость",value:point.speed==null?"—":point.speed+" kn"},{label:"Курс",value:point.course==null?"—":point.course+"°"},{label:"Качество",value:missing(point.quality)}],actions:[]},$("waypoint-details").hidden||$("timeline").hidden?$("map-context-trigger"):$("waypoint-details"));positionSummary();sync();}
try{engine=engineFactory({partId,container:$("scene"),root,fixture:engineFixture,makeMarker,onViewport:viewport,onManual:stopFollow,onClick:point=>{if(!picking)return false;picked.push([point.lat,point.lng]);if(picked.length===2){const [a,b]=picked;$("measure-a-lat").value=a[0];$("measure-a").value=a[1];$("measure-b-lat").value=b[0];$("measure-b").value=b[1];picking=false;$("measure-pick").setAttribute("aria-pressed","false");measure();openOverlay("map-tools",true);$("measure-panel").hidden=false;}else{engine.setLayer("measurement",{visible:true,points:picked});feedback("Выберите вторую точку");}return true;},onWaypoint:(point,index)=>{if(mode==="history"){stopPlayback();setTime(index);}showWaypoint(point,index);}});}catch(error){data?.destroy();for(const life of markerLifetimes.values())life.abort();abort.abort();panel.destroy();restoreMarkup();throw error;}
if(data&&typeof engine.replaceObjects!=="function"){data.destroy();for(const life of markerLifetimes.values())life.abort();abort.abort();panel.destroy();engine.destroy();restoreMarkup();throw new TypeError("Provider workspace requires replaceObjects adapter");}
root.dataset.engine="leaflet-canvas";viewport();
const overlayTriggers={"object-registry":$("open-registry"),"map-tools":$("open-tools"),"map-filters":$("map-filter-toggle")};
function closeOverlay(id,focus=true){const el=$(id);if(!el||el.hidden)return false;el.hidden=true;overlayTriggers[id].setAttribute("aria-expanded","false");if(focus)$("map-context-trigger").focus();positionSummary();labelsLayout();return true;}
function openOverlay(id,force=false){const el=$(id);if(!el.hidden){if(!force)closeOverlay(id);return;}for(const key of Object.keys(overlayTriggers))if(key!==id)closeOverlay(key,false);if(id!=="map-filters"&&!summary.hidden)panel.hide({restoreFocus:false,notify:false});hideTip();el.hidden=false;overlayTriggers[id].setAttribute("aria-expanded","true");el.querySelector("input,button")?.focus();positionSummary();labelsLayout();}
for(const [id,trigger] of Object.entries(overlayTriggers)){trigger.setAttribute("aria-controls",$(id).id);trigger.setAttribute("aria-expanded","false");}
root.querySelectorAll("[data-dismiss]").forEach(b=>b.onclick=()=>closeOverlay(b.dataset.dismiss));
on(root,"keydown",e=>{if(e.key==="Escape"&&!e.defaultPrevented){if($("history-dialog").open){cancelHistory();$("history-dialog").close();e.preventDefault();e.stopPropagation();return;}if(picking){picking=false;picked=[];$("measure-pick").setAttribute("aria-pressed","false");engine.setLayer("measurement",{visible:false,points:[]});e.preventDefault();e.stopPropagation();return;}for(const id of Object.keys(overlayTriggers))if(closeOverlay(id)){e.preventDefault();e.stopPropagation();return;}if(!summary.hidden){panel.hide();e.preventDefault();e.stopPropagation();}}});
function filtersChanged(){if(selection&&!matches(objects.find(o=>o.id===selection)))clearSelection();else sync();}
$("object-search").oninput=$("filter").onchange=filtersChanged;if($("map-category-filter"))$("map-category-filter").onchange=filtersChanged;
function resetObjectFilters(){$("object-search").value="";$("filter").value="all";if($("map-category-filter"))$("map-category-filter").value="";filtersChanged();}
for(const button of root.querySelectorAll("[data-reset-object-filters]"))on(button,"click",resetObjectFilters);
$("sheet-expand").onclick=()=>{const b=$("sheet-expand"),next=b.getAttribute("aria-expanded")!=="true";b.setAttribute("aria-expanded",String(next));summary.dataset.sheetExpanded=String(next);positionSummary();};
const full=api.fullscreen(root,$("fullscreen"),{native:false,onResize:()=>{layout();engine.resize();},labels:{enter:"Полный экран",exit:"Выйти из полного экрана"}});

$("basemap").onchange=e=>{root.dataset.basemap=e.target.value;engine.paint();};
for(const [id,layer] of [["tracks","routes"],["zones","zones"]]){$(id).onchange=()=>{engine.setLayerVisible(layer,$(id).checked);if(layer==="routes")updateTimeline();syncLegend(objects.filter(matches));};}
function fitAll(){stopFollow();engine.fitAll();} $("zoom-in").onclick=()=>{stopFollow();engine.zoomBy(1);};$("zoom-out").onclick=()=>{stopFollow();engine.zoomBy(-1);};$("reset").onclick=fitAll;$("fit-all").onclick=()=>{fitAll();feedback("Все объекты");};$("fit-selection").onclick=()=>{if(!selection){feedback("Выберите объект");return;}engine.focusObject(selection);feedback("Фокус: "+objects.find(o=>o.id===selection).title);};
const contextList=$("map-context-menu"),contextTrigger=$("map-context-trigger"),contextTarget=$("scene");
const context=UMDSAdvanced.menu(contextTrigger,contextList,{onAction:id=>{if(id==="fit")fitAll();if(id==="registry")openOverlay("object-registry",true);if(id==="tools")openOverlay("map-tools",true);if(id==="filters")openOverlay("map-filters",true);if(id==="history")openHistory();if(id==="live")setMode("live");}});
function placeContext(x,y){contextList.style.maxHeight="";const c=$("canvas").getBoundingClientRect(),w=contextList.offsetWidth,h=contextList.offsetHeight;contextList.style.left=Math.max(8,Math.min(x-c.left,c.width-w-8))+"px";contextList.style.top=Math.max(8,Math.min(y-c.top,c.height-h-8))+"px";}
function placeCornerMenu(){const c=$("canvas").getBoundingClientRect(),group=contextTrigger.parentElement.getBoundingClientRect(),top=group.bottom-c.top+8;contextList.style.maxHeight=Math.max(0,c.height-top-8)+"px";contextList.style.left=Math.max(8,group.right-c.left-contextList.offsetWidth)+"px";contextList.style.top=top+"px";}
function openContextAt(x,y){context.show();placeContext(x,y);}
const contextRight=e=>{e.preventDefault();openContextAt(e.clientX,e.clientY);},contextKey=e=>{if(e.key==="ContextMenu"||(e.shiftKey&&e.key==="F10")){e.preventDefault();context.show();placeCornerMenu();}else if(e.target===contextTarget&&["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","+","-"].includes(e.key))stopFollow();},contextPlace=()=>{if(!contextList.hidden){placeCornerMenu();}};
on(contextTarget,"contextmenu",contextRight);on(contextTarget,"keydown",contextKey);on(contextTrigger,"click",contextPlace);on(contextTrigger,"keydown",contextPlace);
function stopPlayback(){if(timer!==null)clearInterval(timer);timer=null;$("play-time").setAttribute("aria-pressed","false");}
function syncWaypointList(){const list=$("map-waypoint-list"),select=$("map-waypoint-select");if(!list||!select)return;const route=engine.getLayer("routes"),points=mode==="history"?history:(route?.points??[]),available=!!route?.visible&&points.length>0;list.hidden=!available;const role={"start":"Начало","end":"Конец","start-end":"Начало и конец","waypoint":"Точка"};const signature=JSON.stringify(points.map(p=>[p.id,p.time,p.lat,p.lng]));if(select.dataset.points!==signature){select.dataset.points=signature;select.replaceChildren();points.forEach((p,i)=>{const option=doc.createElement("option");option.value=String(i);option.textContent=(i+1)+" · "+role[global.UMDSMapTrack.roleAt(i,points.length)]+" · "+(p.time??"—");select.append(option);});}if(mode==="history")select.value=$("time").value;}
function updateTimeline(){syncWaypointList();const visible=mode==="history"&&history.length>1&&$("tracks").checked;$("timeline").hidden=!visible;if(!visible)stopPlayback();positionSummary();labelsLayout();}
function renderTime(){const n=Number($("time").value),p=history[n];$("time-label").value=p?p.time.slice(11,16):"—";$("waypoint-details").disabled=!p;if(mode==="history"){const old=engine.getLayer("routes");engine.setLayer("routes",{...old,points:global.UMDSMapTrack.prefix(history,n),planned:[]});if(p){engine.setPosition(historyTarget,p);if(following&&selection===historyTarget)engine.setView({center:[p.lat,p.lng],zoom:engine.getView().zoom});}}syncWaypointList();}
function setTime(n){$("time").value=String(Math.max(0,Math.min(history.length-1,n)));renderTime();}
function setMode(next){if(next==="history"&&mode==="live")liveView=engine.getView();mode=next;root.dataset.mode=next;$("history-mode").setAttribute("aria-pressed",String(next==="history"));$("live-mode").setAttribute("aria-pressed",String(next==="live"));if(next==="live"){cancelHistory();if($("history-dialog").open)$("history-dialog").close();stopPlayback();history=global.UMDSMapTrack.normalizeActual(fixture.history);$("time").max=String(history.length-1);$("time").disabled=false;$("time").value=String(history.length-1);const old=engine.getLayer("routes");engine.setLayer("routes",{...old,points:fixture.history,planned:fixture.planned});for(const o of objects)engine.setPosition(o.id,o);historyTarget="OBJ-02";if(liveView)engine.setView(liveView);liveView=null;$("history-feedback").textContent="";}renderTime();updateTimeline();}
function placeHistoryDialog(){const dialog=$("history-dialog"),r=$("canvas").getBoundingClientRect(),left=Math.max(0,r.left),right=Math.min(win.innerWidth,r.right),top=Math.max(0,r.top),bottom=Math.min(win.innerHeight,r.bottom);if(right<=left||bottom<=top)return;dialog.style.left=(left+right)/2+"px";dialog.style.top=(top+bottom)/2+"px";dialog.style.maxWidth=Math.max(0,right-left-16)+"px";dialog.style.maxHeight=Math.max(0,bottom-top-16)+"px";}
on(win,"scroll",()=>{if($("history-dialog").open)placeHistoryDialog();},{capture:true});on(win,"resize",()=>{if($("history-dialog").open)placeHistoryDialog();});
let historyUiRevision=0;
function historyBusy(busy){const form=$("history-form"),submit=$("history-submit")||form.querySelector('[type=submit]');form.setAttribute("aria-busy",String(busy));submit.disabled=busy;$("history-from").disabled=busy;$("history-to").disabled=busy;const status=$("history-request-status");if(status)status.textContent=busy?"Загрузка истории…":"";}
function cancelHistory(){++historyUiRevision;historyRequests.cancel();historyBusy(false);}
function openHistory(){if($("history-dialog").open)return;const target=objects.find(o=>o.id===(selection||(mode==="history"?historyTarget:"OBJ-02")));if(!target||!canObjectAction("history",target)){feedback("Выберите доступный объект");return;}historyInvoker=doc.activeElement;requestedHistoryTarget=target.id;$("history-target").textContent=target.title+" · UTC";$("history-error").textContent="";historyBusy(false);placeHistoryDialog();$("history-dialog").showModal();}
$("history-cancel").onclick=()=>{cancelHistory();$("history-dialog").close();};on($("history-dialog"),"cancel",cancelHistory);on($("history-dialog"),"close",()=>{if(!destroyed&&!$("history-dialog").open){cancelHistory();(historyInvoker?.isConnected&&historyInvoker.getClientRects().length?historyInvoker:$("map-context-trigger")).focus({preventScroll:true});}});
$("history-form").onsubmit=async e=>{
 e.preventDefault();if(historyRequests.pending)return;const from=$("history-from").value,to=$("history-to").value,target=requestedHistoryTarget,object=objects.find(o=>o.id===target);let params;
 try{params=global.UMDSMapHistory.query({objectId:target,from:global.UMDSMapHistory.utcFormValue(from),to:global.UMDSMapHistory.utcFormValue(to)});}catch(_){$("history-error").textContent="Начало должно быть раньше окончания";$("history-from").focus();return;}
 if(!object||!canObjectAction("history",object)){$("history-error").textContent="Объект недоступен";return;}
 const revision=++historyUiRevision;$("history-error").textContent="";historyBusy(true);
 const result=await historyRequests.request(params);
 if(destroyed||revision!==historyUiRevision||!$("history-dialog").open)return;
 historyBusy(false);
 if(result.outcome!=="success"){$("history-error").textContent=result.outcome==="offline"?"Нет связи. Повторите запрос.":"Не удалось получить историю. Повторите запрос.";$("history-submit")?.focus();return;}
 const current=objects.find(o=>o.id===target);if(!current||!canObjectAction("history",current)){$("history-error").textContent="Объект недоступен";return;}
 stopPlayback();if(historyTarget!==target){const previous=objects.find(o=>o.id===historyTarget);if(previous)engine.setPosition(previous.id,previous);}
 historyTarget=target;history=result.points;const previousSelection=selection;if(selection&&selection!==target)clearSelection();
 $("time").max=String(Math.max(0,history.length-1));$("time").disabled=!history.length;$("time").value=String(Math.max(0,history.length-1));
 setMode("history");$("history-feedback").textContent=history.length?"История: "+history.length+" точек":"Нет точек за выбранный период";if(history.length)engine.fitPoints(history);$("history-dialog").close();
};
$("time").oninput=()=>{if(mode!=="history"||$("timeline").hidden)return;renderTime();};$("previous-time").onclick=()=>{if(mode!=="history"||$("timeline").hidden)return;setTime(Number($("time").value)-1);};$("next-time").onclick=()=>{if(mode!=="history"||$("timeline").hidden)return;setTime(Number($("time").value)+1);};$("play-time").onclick=()=>{if(timer!==null){stopPlayback();return;}if(!history.length||mode!=="history"||$("timeline").hidden)return;if(Number($("time").value)>=history.length-1)setTime(0);$("play-time").setAttribute("aria-pressed","true");timer=setInterval(()=>{setTime(Number($("time").value)+1);if(Number($("time").value)>=history.length-1)stopPlayback();},1000);};$("waypoint-details").onclick=()=>showWaypoint(history[Number($("time").value)],Number($("time").value));
if($("map-waypoint-select"))$("map-waypoint-select").onchange=()=>{if(mode==="history"){stopPlayback();setTime(Number($("map-waypoint-select").value));}};
if($("map-waypoint-open"))$("map-waypoint-open").onclick=()=>{const index=Number($("map-waypoint-select").value),points=mode==="history"?history:engine.getLayer("routes")?.points??[];showWaypoint(points[index],index);};
const stateText={idle:"Нет полученных данных",loading:"Загрузка данных",empty:"Нет объектов",error:"Не удалось обновить данные",offline:"Нет связи",stale:"Данные устарели",partial:"Данные неполные"};
function showState(status,{retained=false,retry=false,extra=""}={}){
 const el=$("map-state"),message=$("map-state-message"),button=$("map-retry");
 el.hidden=status==="ready";el.dataset.state=status;el.dataset.retained=String(retained);
 const text=(stateText[status]||"")+(retained&&status!=="ready"?" · Показаны доступные данные":"")+(extra?" · "+extra:"");
 if(message)message.textContent=text;else el.textContent=text;
 if(button)button.hidden=!retry;
 positionSummary();labelsLayout();
}
function setState(s){showState(s,{retained:false});} // legacy catalog specimen only; not a provider transition.
function visualKey(o){return JSON.stringify([o.title,o.category,o.status,o.kind,o.symbol,o.heading,o.clustered,o.lat,o.lng]);}
function applySnapshot(snapshot){
 const previous=new Map(objects.map(o=>[o.id,o])),incoming=new Map();
 for(const raw of snapshot.objects){const next=displayObject(raw,snapshot.observedAt),old=previous.get(next.id);
  if(old&&visualKey(old)===visualKey(next)){Object.assign(old,next);incoming.set(next.id,old);}else incoming.set(next.id,next);
 }
 // Partial is not authoritative removal; missing objects keep their own last observation timestamp.
 if(snapshot.completeness==="partial")for(const [id,o] of previous)if(!incoming.has(id))incoming.set(id,o);
 const next=[...incoming.values()],active=doc.activeElement,activeMarker=[...markers].find(([,el])=>el===active)?.[0],activeRow=[...rows].find(([,el])=>el.contains(active))?.[0];
 const selectedBefore=selection,summaryWasOpen=!summary.hidden&&!!selection;
 hideTip();
 for(const [id,o] of previous)if(incoming.get(id)!==o){markerLifetimes.get(id)?.abort();markerLifetimes.delete(id);markers.delete(id);rows.get(id)?.remove();rows.delete(id);}
 objects=next;
 if($("history-dialog").open&&!incoming.has(requestedHistoryTarget)){cancelHistory();$("history-error").textContent="Объект недоступен";}
 engine.replaceObjects(objects);
 for(const o of objects)if(!rows.has(o.id))addRow(o);
 for(const o of objects)$("registry").append(rows.get(o.id));
 if(selection&&(!incoming.has(selection)||!matches(incoming.get(selection)))){selection=null;stopFollow();if(!summary.hidden)panel.hide({restoreFocus:false,notify:false});}
 if(mode==="history"&&incoming.has(historyTarget)){const p=history[Number($("time").value)];if(p)engine.setPosition(historyTarget,p);}
 sync();
 if(summaryWasOpen&&selection&&selection===selectedBefore){const source=markers.get(selection),focusedClose=active===summary.querySelector("[data-close]"),actionIndex=[...summary.querySelectorAll("[data-actions] button")].indexOf(active);panel.show(summaryData(incoming.get(selection)),source);if(focusedClose)summary.querySelector("[data-close]").focus({preventScroll:true});else if(actionIndex>=0)summary.querySelectorAll("[data-actions] button")[actionIndex]?.focus({preventScroll:true});}
 if(activeMarker&&!active.isConnected)(markers.get(activeMarker)||$("map-context-trigger")).focus({preventScroll:true});
 if(activeRow&&!active.isConnected)(rows.get(activeRow)?.querySelector("button")||$("map-context-trigger")).focus({preventScroll:true});
 if(summaryWasOpen&&!selection&&summary.contains(active))$("map-context-trigger").focus({preventScroll:true});
 positionSummary();labelsLayout();
}
function renderData(s){
 if(destroyed)return;
 if(s.snapshot&&s.revision>0&&s.revision!==appliedRevision){appliedRevision=s.revision;applySnapshot(s.snapshot);}
 const retained=objects.length>0,extras=[];
 if(s.freshness==="stale"&&s.status!=="stale")extras.push("Данные устарели");
 if(s.completeness==="partial"&&s.status!=="partial")extras.push("Данные неполные");
 showState(s.status,{retained,retry:["error","offline"].includes(s.status),extra:extras.join(" · ")});
 $("refresh-map").disabled=s.phase==="loading";$("refresh-map").setAttribute("aria-busy",String(s.phase==="loading"));
 const freshness=$("map-freshness");if(freshness)freshness.textContent=s.snapshot?"Данные (UTC): "+s.snapshot.observedAt+" · Получено (UTC): "+(s.lastSuccessAt??"—"):"Данные ещё не получены";
}
function refresh(options){return data?data.refresh(options):Promise.resolve({outcome:"unavailable"});}
$("layer-opacity").oninput=()=>engine.setLayer("zones",{...engine.getLayer("zones"),opacity:Number($("layer-opacity").value)/100});
$("refresh-map").onclick=()=>refresh();if($("map-retry"))$("map-retry").onclick=()=>data?.retry();if(!data)$("refresh-map").disabled=true;
$("follow-map").onclick=()=>{if(!selection){feedback("Выберите объект");return;}following=!following;$("follow-map").setAttribute("aria-pressed",String(following));if(following){const p=engine.getObjectPosition(selection);engine.setView({center:p,zoom:engine.getView().zoom});}feedback(following?"Слежение за выбранным объектом":"Слежение выключено");};
function measure(){const read=id=>$(id).value.trim()===""?NaN:Number($(id).value);const a=[read("measure-a-lat"),read("measure-a")],b=[read("measure-b-lat"),read("measure-b")];if(!api.validCoordinate(...a)||!api.validCoordinate(...b)){$("measure-result").value="Укажите допустимые координаты";engine.setLayer("measurement",{visible:false,points:[]});return;}const m=engine.distance(a,b);$("measure-result").value=m>=1000?(m/1000).toFixed(2)+" km":Math.round(m)+" m";engine.setLayer("measurement",{visible:true,points:[a,b]});}
$("measure-map").onclick=()=>{$("measure-panel").hidden=!$("measure-panel").hidden;if(!$("measure-panel").hidden)measure();};for(const id of ["measure-a-lat","measure-a","measure-b-lat","measure-b"])$(id).oninput=measure;
$("measure-pick").onclick=()=>{picking=true;picked=[];$("measure-pick").setAttribute("aria-pressed","true");closeOverlay("map-tools",false);closeOverlay("map-filters",false);$("scene").focus();};
$("measure-clear").onclick=()=>{picking=false;picked=[];$("measure-pick").setAttribute("aria-pressed","false");engine.setLayer("measurement",{visible:false,points:[]});$("measure-result").value="—";};
$("edit-zone").onclick=()=>{$("edit-panel").hidden=!$("edit-panel").hidden;};$("zone-width").oninput=()=>{const ratio=Number($("zone-width").value)/100,center=fixture.zone.reduce((a,p)=>a+p[1],0)/fixture.zone.length;engine.setLayer("zones",{...engine.getLayer("zones"),points:fixture.zone.map(p=>[p[0],center+(p[1]-center)*ratio])});};
$("save-zone").onclick=()=>{savedZone=engine.getLayer("zones").points;savedZoneWidth=Number($("zone-width").value);$("edit-panel").hidden=true;};$("cancel-zone").onclick=()=>{engine.setLayer("zones",{...engine.getLayer("zones"),points:savedZone});$("zone-width").value=String(savedZoneWidth);$("edit-panel").hidden=true;};
$("export-view").onclick=()=>{const blob=new Blob([JSON.stringify({demo:true,basemap:root.dataset.basemap,mode,view:engine.getView(),selection,layers:{routes:$("tracks").checked,zones:$("zones").checked}},null,2)],{type:"application/json"});const url=URL.createObjectURL(blob),a=doc.createElement("a");a.href=url;a.download="umds-map-demo.json";a.click();const task=setTimeout(()=>{URL.revokeObjectURL(url);exportsPending.delete(url);},1000);exportsPending.set(url,task);};
const exportsPending=new Map();
function destroy(){if(destroyed)return;destroyed=true;historyRequests.destroy();unsubscribeData?.();data?.destroy();for(const life of markerLifetimes.values())life.abort();markerLifetimes.clear();stopPlayback();hideTip();layoutObserver?.disconnect();abort.abort();for(const [url,t] of exportsPending){clearTimeout(t);URL.revokeObjectURL(url);}exportsPending.clear();if($("history-dialog").open)$("history-dialog").close();context.destroy();full.destroy();panel.destroy();engine.destroy();mounted.delete(root);restoreMarkup();}
// Size describes the outer workspace, not the geographic canvas alone.
function setSize(size={}){
 if(destroyed)return false;
 const changes=[];
 for(const axis of ["width","height"]){
  if(!Object.prototype.hasOwnProperty.call(size,axis))continue;
  const value=size[axis];let css=null;
  if(value!==null){
   if(typeof value==="number"){if(!Number.isFinite(value)||value<=0)throw new RangeError(axis+" must be positive");css=value+"px";}
   else if(typeof value==="string"&&value.trim()&&win.CSS.supports(axis,value.trim()))css=value.trim();
   else throw new TypeError("Invalid map "+axis);
  }
  changes.push(["--umds-map-embedded-"+axis,css]);
 }
 for(const [name,value] of changes){if(value===null)root.style.removeProperty(name);else root.style.setProperty(name,value);}
 layout();engine.resize();return true;
}
const instance={root,engine,setSize,refresh,getObjectCounts,resetObjectFilters,retry:options=>data?data.retry(options):Promise.resolve({outcome:"unavailable"}),getDataState:()=>data?.getState()??null,recheckFreshness:()=>data?.recheckFreshness(),part:id=>destroyed?null:$(id),setState:s=>{if(!destroyed)setState(s);},makeSpecimen:o=>makeMarker(o,true),getSelection:()=>selection,get destroyed(){return destroyed;},destroy,resize(){if(!destroyed){layout();engine.resize();}},pause:stopPlayback};
layoutObserver=new ResizeObserver(()=>{layout();});layoutObserver.observe(root);layoutObserver.observe($("canvas"));
setMode("live");sync();layout();mounted.set(root,instance);if(data){unsubscribeData=data.subscribe(renderData);renderData(data.getState());if(initialSnapshot===null)data.load();}return instance;
}
global.UMDSMapWorkspace={mount,get:root=>mounted.get(root)||null};
})(globalThis);
