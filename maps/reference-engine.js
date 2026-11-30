/* Local reference renderer: Leaflet owns projection and interaction, one opaque Canvas owns deterministic full-frame spatial paint. */
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.UMDSMapReference=api;})(globalThis,function(){
"use strict";
const clone=x=>JSON.parse(JSON.stringify(x));
const track=typeof module==="object"&&module.exports?require("./track-contract.js"):globalThis.UMDSMapTrack;
const MAX_MERCATOR_LAT=85.0511287798;
const coord=p=>Array.isArray(p)?p:[p.lat,p.lng];
function layerStore(initial){
 const data=new Map(Object.entries(initial).map(([id,v])=>[id,clone(v)]));
 return {get:id=>data.has(id)?clone(data.get(id)):null,has:id=>data.has(id),set(id,value){if(!value||typeof value.visible!=="boolean")throw new TypeError("Layer visibility required");data.set(id,clone(value));},remove(id){const old=this.get(id);data.delete(id);return old;},visible(id,value){const old=this.get(id);if(!old)throw new Error("Unknown spatial layer "+id);old.visible=!!value;this.set(id,old);}};
}
function create({container,root=container,fixture,makeMarker,onViewport=()=>{},onManual=()=>{},onClick=()=>{},onWaypoint=()=>{},partId=()=>null}){
 const L=globalThis.L;if(!L?.map||!L.markerClusterGroup)throw new Error("Pinned Leaflet and MarkerCluster required");
 const map=L.map(container,{zoomControl:false,attributionControl:false,preferCanvas:true,zoomAnimation:false,fadeAnimation:false,markerZoomAnimation:false,inertia:false,trackResize:false,zoomSnap:.5,zoomDelta:1,minZoom:8,maxZoom:18,worldCopyJump:false});
 const canvas=container.ownerDocument.createElement("canvas");canvas.dataset.mapPart="map-raster";const rasterId=partId("map-raster");if(rasterId)canvas.id=rasterId;canvas.className="umds-map-raster";canvas.setAttribute("aria-hidden","true");container.prepend(canvas);
 const pane=map.createPane("umdsObjects");pane.dataset.mapPart="markers";const markerId=partId("markers");if(markerId)pane.id=markerId;pane.style.zIndex="600";
 const cluster=L.markerClusterGroup({clusterPane:"umdsObjects",animate:false,animateAddingMarkers:false,showCoverageOnHover:false,removeOutsideVisibleBounds:false,maxClusterRadius:45,iconCreateFunction(c){const count=c.getChildCount(),span=container.ownerDocument.createElement("span");span.textContent=String(count);span.setAttribute("aria-hidden","true");return L.divIcon({html:span,className:"umds-leaflet-cluster",iconSize:[40,40],iconAnchor:[20,20]});}});
 const points=L.layerGroup().addTo(map);cluster.addTo(map);
 const entries=new Map(),shown=new Set();
 function addObject(o){const button=makeMarker(o);button.dataset.objectId=o.id;L.DomEvent.disableClickPropagation(button);L.DomEvent.disableScrollPropagation(button);
 const icon=L.divIcon({html:button,className:"umds-leaflet-object",iconSize:[44,44],iconAnchor:[22,22]});
 const marker=L.marker([o.lat,o.lng],{icon,pane:"umdsObjects",keyboard:false,interactive:false,autoPanOnFocus:false});entries.set(o.id,{object:o,marker,button});}
 for(const o of fixture.objects)addObject(o);
 const layers=layerStore({routes:{visible:true,points:fixture.history,planned:fixture.planned},zones:{visible:true,points:fixture.zone,opacity:1},measurement:{visible:false,points:[]}});
 let destroyed=false,frame=0,waypoints=[];
 const bounds=L.latLngBounds([[-.042,-.064],[.044,.065]]);
 function fitAll(){map.fitBounds(bounds,{padding:[28,28],animate:false,maxZoom:14});}
 function style(){const s=getComputedStyle(root);return {color:n=>s.getPropertyValue("--umds-map-"+n).trim(),number:n=>Number.parseFloat(s.getPropertyValue("--umds-map-"+n))};}
 function paint(){
  if(destroyed||!map.getSize().x||!map.getSize().y)return;
  const size=map.getSize(),dpr=Math.max(1,window.devicePixelRatio||1);
  canvas.width=Math.max(1,Math.round(size.x*dpr));canvas.height=Math.max(1,Math.round(size.y*dpr));
  const ctx=canvas.getContext("2d",{alpha:false,willReadFrequently:true,colorSpace:"srgb"});ctx.setTransform(canvas.width/size.x,0,0,canvas.height/size.y,0,0);
  const s=style(),project=p=>map.latLngToContainerPoint(coord(p));
  function path(list,closed=false){if(!list?.length)return false;ctx.beginPath();list.forEach((p,i)=>{const q=project(p);if(i===0)ctx.moveTo(q.x,q.y);else ctx.lineTo(q.x,q.y);});if(closed)ctx.closePath();return true;}
  function line(list,color,width,dash=[]){if(!path(list))return;ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineJoin="round";ctx.lineCap="round";ctx.setLineDash(dash);ctx.stroke();ctx.setLineDash([]);}
  function dot(p,r,fill,outline){const q=project(p);ctx.beginPath();ctx.arc(q.x,q.y,r,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();ctx.lineWidth=2;ctx.strokeStyle=outline;ctx.stroke();}
  ctx.fillStyle=s.color("basemap");ctx.fillRect(0,0,size.x,size.y);
  for(const polygon of fixture.land){if(path(polygon,true)){ctx.fillStyle=s.color("land");ctx.fill();ctx.strokeStyle=s.color("outline");ctx.lineWidth=1;ctx.stroke();}}
  for(const road of fixture.roads)line(road,s.color("road"),4);
  const z=layers.get("zones");if(z?.visible&&path(z.points,true)){ctx.save();ctx.fillStyle=s.color("warning");ctx.globalAlpha=s.number("zone-opacity")*z.opacity;ctx.fill();ctx.globalAlpha=z.opacity;ctx.strokeStyle=s.color("warning");ctx.lineWidth=2;ctx.setLineDash([6,4]);ctx.stroke();ctx.restore();}
  const t=layers.get("routes");waypoints=[];if(t?.visible){
   const p=t.points??[],actual=track.segments(p,{maxLatitude:MAX_MERCATOR_LAT}),planned=track.segments(t.planned??[],{maxLatitude:MAX_MERCATOR_LAT});
   for(const segment of actual)line(segment,s.color("casing"),s.number("route-casing-width"));
   for(const segment of actual)line(segment,s.color("route"),s.number("route-width"));
   for(const segment of planned)line(segment,s.color("route"),s.number("route-width"),[7,5]);
   p.forEach((pt,i)=>{if(Math.abs(coord(pt)[0])>MAX_MERCATOR_LAT)return;const q=project(pt);waypoints.push({index:i,point:pt,x:q.x,y:q.y});const role=track.roleAt(i,p.length);if(role==="start"||role==="start-end")dot(pt,7,s.color("success"),s.color("casing"));else if(role==="end"){ctx.fillStyle=s.color("route");ctx.fillRect(q.x-6,q.y-6,12,12);ctx.lineWidth=2;ctx.strokeStyle=s.color("casing");ctx.strokeRect(q.x-6,q.y-6,12,12);}else dot(pt,s.number("waypoint-radius"),s.color("route"),s.color("casing"));});
  }
  const m=layers.get("measurement");if(m?.visible&&m.points.length){line(m.points,s.color("default"),2,[5,4]);for(const p of m.points)dot(p,4,s.color("default"),s.color("casing"));}
  canvas.dataset.frame=String(++frame);
 }
 function labelClusters(){for(const el of pane.querySelectorAll(".umds-leaflet-cluster")){el.setAttribute("aria-label",el.textContent.trim()+" объектов, раскрыть группу");el.setAttribute("role","button");}}
 function update(){paint();labelClusters();onViewport();}
 map.on("move zoom resize",update);map.on("moveend zoomend",labelClusters);cluster.on("animationend spiderfied unspiderfied",labelClusters);
 map.on("dragstart",onManual);container.addEventListener("wheel",onManual,{passive:true});
 map.on("click",e=>{const q=e.containerPoint;const hit=track.nearest(waypoints,q.x,q.y,10);if(onClick(e.latlng)===true)return;if(hit)onWaypoint(hit.point,hit.index);});
 fitAll();
 function setObjects(ids){const next=new Set(ids);for(const [id,e] of entries){const group=e.object.clustered?cluster:points;if(next.has(id)&&!shown.has(id)){group.addLayer(e.marker);shown.add(id);}else if(!next.has(id)&&shown.has(id)){group.removeLayer(e.marker);shown.delete(id);}}labelClusters();}
 setObjects(fixture.objects.map(o=>o.id));
 function replaceObjects(next){
  const wanted=new Map(next.map(o=>[o.id,o]));
  for(const [id,entry] of entries){const incoming=wanted.get(id);if(incoming===entry.object)continue;
   if(shown.has(id)){(entry.object.clustered?cluster:points).removeLayer(entry.marker);shown.delete(id);}entries.delete(id);
  }
  for(const o of next)if(!entries.has(o.id))addObject(o);
  labelClusters();
 }
 const resize=()=>{if(destroyed)return;const before=map.getSize();if(before.x!==container.clientWidth||before.y!==container.clientHeight){const center=map.getCenter(),zoom=map.getZoom();map.invalidateSize({pan:true,animate:false});map.setView(center,zoom,{animate:false,reset:true});}update();};
 const observer=new ResizeObserver(resize);observer.observe(container);
 L.control.scale({imperial:false,position:"bottomleft",maxWidth:100}).addTo(map);
 function setLayer(id,data){if(id==="routes"){track.segments(data.points??[]);track.segments(data.planned??[]);}layers.set(id,data);paint();}
 function setLayerVisible(id,visible){layers.visible(id,visible);paint();}
 function getView(){const c=map.getCenter();return {center:[c.lat,c.lng],zoom:map.getZoom()};}
 function setView(v){map.setView(v.center,v.zoom,{animate:false});}
 function focusObject(id){const e=entries.get(id);if(!e)return false;const p=e.marker.getLatLng();map.setView(p,Math.max(15,map.getZoom()),{animate:false});if(e.object.clustered&&shown.has(id))cluster.zoomToShowLayer(e.marker,()=>labelClusters());return true;}
 function setPosition(id,position){const e=entries.get(id);if(e)e.marker.setLatLng(coord(position));}
 const api={map,canvas,getView,setView,fitAll,fitPoints(points){if(points.length===1)map.setView(coord(points[0]),15,{animate:false});else if(points.length>1)map.fitBounds(L.latLngBounds(points.map(coord)),{padding:[36,36],maxZoom:15,animate:false});},resize,paint,setObjects,replaceObjects,focusObject,setPosition,project:p=>map.latLngToContainerPoint(coord(p)),unproject:p=>map.containerPointToLatLng(p),distance:(a,b)=>map.distance(coord(a),coord(b)),getLayer:id=>layers.get(id),setLayer,setLayerVisible,removeLayer(id){const old=layers.remove(id);paint();return old;},getObjectPosition(id){const e=entries.get(id);return e?[e.marker.getLatLng().lat,e.marker.getLatLng().lng]:null;},getVisibleIds:()=>[...shown],clusterCount:()=>cluster.getLayers().length,zoomBy(delta){map.setZoom(Math.max(map.getMinZoom(),Math.min(map.getMaxZoom(),map.getZoom()+delta)),{animate:false});},panBy(v){map.panBy(v,{animate:false});},destroy(){if(destroyed)return;destroyed=true;observer.disconnect();container.removeEventListener("wheel",onManual);map.remove();canvas.remove();}};
 update();return api;
}
return {create,layerStore};
});