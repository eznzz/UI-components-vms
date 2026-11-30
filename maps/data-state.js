/* Engine-neutral, host-owned data lifecycle. No DOM, engine, transport or business rules. */
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.UMDSMapDataState=api;})(globalThis,function(){
"use strict";
const clone=value=>structuredClone(value);
function timestamp(value){
 if(typeof value!=="string"||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(value)||!Number.isFinite(Date.parse(value)))throw new TypeError("Snapshot requires an ISO timestamp with timezone");
 return new Date(value).toISOString();
}
function normalizeSnapshot(value){
 if(!value||!Array.isArray(value.objects))throw new TypeError("Snapshot objects must be an array");
 if(!["complete","partial"].includes(value.completeness))throw new TypeError("Snapshot completeness required");
 if(value.stale!==undefined&&typeof value.stale!=="boolean")throw new TypeError("Invalid snapshot stale flag");
 const ids=new Set();
 const objects=value.objects.map(o=>{
  if(!o||typeof o.id!=="string"||!o.id.trim()||ids.has(o.id))throw new TypeError("Unique nonempty object IDs required");
  if(!Number.isFinite(o.lat)||Math.abs(o.lat)>90||!Number.isFinite(o.lng)||Math.abs(o.lng)>180)throw new TypeError("Invalid geographic coordinates");
  ids.add(o.id);return clone(o);
 });
 return {objects,observedAt:timestamp(value.observedAt),completeness:value.completeness,stale:value.stale===true};
}
function create({provider,initialSnapshot=null,now=Date.now,staleAfterMs=null,onObserverError=error=>console.error(error)}={}){
 if(typeof provider?.load!=="function")throw new TypeError("Provider.load required");
 if(typeof now!=="function"||typeof onObserverError!=="function")throw new TypeError("Invalid clock or observer error callback");
 if(staleAfterMs!==null&&(!Number.isFinite(staleAfterMs)||staleAfterMs<0))throw new RangeError("Invalid freshness threshold");
 const clock=()=>{const value=now();if(!Number.isFinite(value))throw new TypeError("Clock must return finite epoch milliseconds");return new Date(value).getTime();};
 const time=()=>new Date(clock()).toISOString();
 let snapshot=initialSnapshot===null?null:normalizeSnapshot(initialSnapshot),lastComplete=snapshot?.completeness==="complete"?snapshot:null;
 let phase=snapshot?"settled":"idle",lastAttemptAt=null,lastSuccessAt=null,error=null,pending=null,destroyed=false,serial=0,revision=0;
 const listeners=new Set();
 function getState(){
  const availability=!snapshot?"unknown":snapshot.objects.length?"present":snapshot.completeness==="complete"?"empty":"unknown";
  const completeness=snapshot?.completeness??"unknown";
  const freshness=!snapshot?"unknown":snapshot.stale|| (staleAfterMs!==null&&clock()-Date.parse(snapshot.observedAt)>=staleAfterMs)?"stale":"fresh";
  const status=destroyed?"destroyed":phase==="loading"?"loading":phase==="error"?"error":phase==="offline"?"offline":!snapshot?"idle":completeness==="partial"?"partial":freshness==="stale"?"stale":availability==="empty"?"empty":"ready";
  return clone({status,phase,availability,completeness,freshness,snapshot,lastComplete,lastAttemptAt,lastSuccessAt,error,revision,requestId:pending?.id??null});
 }
 function notify(){
  const current=getState();for(const listener of [...listeners]){if(!listeners.has(listener))continue;try{listener(clone(current));}catch(e){try{onObserverError(e);}catch(_){/* observer diagnostics must not corrupt state */}}}
 }
 function subscribe(listener){
  if(typeof listener!=="function")throw new TypeError("Listener required");
  if(destroyed)return ()=>{};
  listeners.add(listener);return ()=>listeners.delete(listener);
 }
 function request({reason="refresh",supersede=false}={}){
  if(!["initial","refresh","retry"].includes(reason))throw new TypeError("Invalid request reason");
  if(destroyed)return Promise.resolve({outcome:"destroyed"});
  if(pending&&!supersede)return pending.promise;
  const previous=pending,startedAt=time(),controller=new AbortController(),id=++serial;
  const job={id,controller,promise:null};let abortListener;
  const aborted=new Promise(resolve=>{abortListener=()=>resolve({aborted:true});controller.signal.addEventListener("abort",abortListener,{once:true});});
  const result=Promise.resolve().then(()=>{if(controller.signal.aborted)return {aborted:true};return Promise.resolve(provider.load({signal:controller.signal,requestId:id,reason})).then(value=>({value}));}).catch(failure=>({failure}));
  job.promise=Promise.race([result,aborted]).then(out=>{
   if(destroyed||pending!==job||controller.signal.aborted||out.aborted)return {outcome:"cancelled"};
   pending=null;
   try{
    if(Object.prototype.hasOwnProperty.call(out,"failure"))throw out.failure;
    const next=normalizeSnapshot(out.value),receivedAt=time();
    snapshot=next;if(next.completeness==="complete")lastComplete=next;
    phase="settled";error=null;lastSuccessAt=receivedAt;revision=id;
   }catch(e){phase=e?.code==="offline"?"offline":"error";error={code:phase};}
   notify();return {outcome:phase==="settled"?"success":phase};
  }).finally(()=>controller.signal.removeEventListener("abort",abortListener));
  pending=job;phase="loading";error=null;lastAttemptAt=startedAt;
  previous?.controller.abort();notify();return job.promise;
 }
 function cancel(){
  if(!pending)return false;
  const job=pending;pending=null;phase=snapshot?"settled":"idle";error=null;job.controller.abort();notify();return true;
 }
 function destroy(){
  if(destroyed)return;destroyed=true;const job=pending;pending=null;phase="destroyed";listeners.clear();job?.controller.abort();
 }
 return Object.freeze({getState,subscribe,request,load:()=>request({reason:"initial"}),refresh:options=>request({...options,reason:"refresh"}),retry:options=>request({...options,reason:"retry"}),cancel,destroy,recheckFreshness(){if(!destroyed)notify();return getState();}});
}
return Object.freeze({create,normalizeSnapshot});
});
