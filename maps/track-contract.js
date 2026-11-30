/* Engine-neutral route and waypoint contracts. No routing, interpolation or geodesic calculations. */
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.UMDSMapTrack=api;})(globalThis,function(){
"use strict";
const coord=p=>Array.isArray(p)?p:[p?.lat,p?.lng];
function position(p){
 const [lat,lng]=coord(p);if(!Number.isFinite(lat)||Math.abs(lat)>90||!Number.isFinite(lng)||Math.abs(lng)>180)throw new TypeError("Invalid track coordinate");
 return {lat,lng};
}
function instant(t){
 if(typeof t!=="string"||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(t)||!Number.isFinite(Date.parse(t)))throw new TypeError("Waypoint requires timezone-aware timestamp");
 return new Date(t).toISOString();
}
function optionalNumber(v,name,valid){if(v===null||v===undefined)return null;if(!Number.isFinite(v)||!valid(v))throw new TypeError("Invalid "+name);return v;}
function normalizeActual(points){
 if(!Array.isArray(points))throw new TypeError("Actual points must be an array");
 const ids=new Set();let previous=-Infinity;
 return points.map((p,i)=>{
  if(!p||Array.isArray(p)||typeof p!=="object")throw new TypeError("Actual waypoint object required");
  const pos=position(p),time=instant(p.time),epoch=Date.parse(time);
  if(epoch<previous)throw new RangeError("Actual points must be chronological");previous=epoch;
  const id=p.id===undefined?"waypoint-"+(i+1):p.id;if(typeof id!=="string"||!id.trim()||ids.has(id))throw new TypeError("Unique waypoint IDs required");ids.add(id);
  if(p.breakBefore!==undefined&&typeof p.breakBefore!=="boolean")throw new TypeError("Invalid break flag");
  return {id,...pos,time,speed:optionalNumber(p.speed,"speed",v=>v>=0),course:optionalNumber(p.course,"course",v=>v>=0&&v<360),breakBefore:p.breakBefore===true,quality:typeof p.quality==="string"?p.quality:null};
 });
}
function normalizePlanned(points){
 if(!Array.isArray(points))throw new TypeError("Planned points must be an array");
 return points.map(p=>{if(p?.breakBefore!==undefined&&typeof p.breakBefore!=="boolean")throw new TypeError("Invalid break flag");return {...position(p),breakBefore:p?.breakBefore===true};});
}
function segments(points,{maxLatitude=90}={}){
 if(!Number.isFinite(maxLatitude)||maxLatitude<=0||maxLatitude>90)throw new RangeError("Invalid projection limit");
 const result=[];let current=[],last=null;
 for(const p of points){
  const {lat,lng}=position(p);
  if(Math.abs(lat)>maxLatitude){current=[];last=null;continue;}
  if(!last||p.breakBefore===true||Math.abs(lng-last.lng)>180){current=[];result.push(current);}
  current.push(p);last={lat,lng};
 }
 return result;
}
function roleAt(index,length){if(!Number.isInteger(index)||index<0||index>=length)return null;return length===1?"start-end":index===0?"start":index===length-1?"end":"waypoint";}
function nearest(hits,x,y,radius=10){
 let best=null,dist=radius;
 for(const hit of hits){const d=Math.hypot(hit.x-x,hit.y-y);if(d<=radius&&(!best||d<dist)){best=hit;dist=d;}}
 return best;
}
function prefix(points,index){if(!Number.isInteger(index))throw new TypeError("Integer waypoint index required");return points.slice(0,Math.max(0,Math.min(points.length,index+1)));}
return Object.freeze({normalizeActual,normalizePlanned,segments,roleAt,nearest,prefix});
});
