/* Async history contract. The host owns transport, authorization and actual data. */
(function(root,factory){const api=factory(typeof module==="object"&&module.exports?require("./track-contract.js"):root.UMDSMapTrack);if(typeof module==="object"&&module.exports)module.exports=api;else root.UMDSMapHistory=api;})(globalThis,function(track){
"use strict";
function utcFormValue(value){
 if(typeof value!=="string"||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?$/.test(value))throw new TypeError("Invalid UTC form value");
 return value+(value.length===16?":00":"")+"Z";
}
function query(input){
 if(!input||typeof input.objectId!=="string"||!input.objectId.trim())throw new TypeError("History object ID required");
 const normalize=time=>track.normalizeActual([{lat:0,lng:0,time}])[0].time;
 const from=normalize(input.from),to=normalize(input.to);if(Date.parse(from)>=Date.parse(to))throw new RangeError("Invalid history range");return {objectId:input.objectId,from,to};
}
function create(provider){
 if(typeof provider?.load!=="function")throw new TypeError("History provider.load required");
 let active=null,serial=0,destroyed=false;
 function cancel(){if(active){const job=active;active=null;job.controller.abort();}}
 function request(input){
  if(destroyed)return Promise.resolve({outcome:"destroyed"});
  const params=query(input),key=JSON.stringify(params);if(active?.key===key)return active.promise;
  cancel();const controller=new AbortController(),job={controller,key,id:++serial};active=job;
  let abortListener;const aborted=new Promise(resolve=>{abortListener=()=>resolve({cancelled:true});controller.signal.addEventListener("abort",abortListener,{once:true});});
  const result=Promise.resolve().then(()=>controller.signal.aborted?{cancelled:true}:Promise.resolve(provider.load({...params,signal:controller.signal,requestId:job.id})).then(value=>({value}))).catch(error=>({error}));
  job.promise=Promise.race([result,aborted]).then(out=>{
   if(destroyed||active!==job||controller.signal.aborted||out.cancelled)return {outcome:"cancelled"};
   active=null;
   if(Object.prototype.hasOwnProperty.call(out,"error"))return {outcome:out.error?.code==="offline"?"offline":"error"};
   try{const points=track.normalizeActual(out.value);if(points.some(p=>Date.parse(p.time)<Date.parse(params.from)||Date.parse(p.time)>Date.parse(params.to)))throw new RangeError("Waypoint outside requested range");return {outcome:"success",query:params,points};}catch(_){return {outcome:"error"};}
  }).finally(()=>controller.signal.removeEventListener("abort",abortListener));
  return job.promise;
 }
 return Object.freeze({request,cancel,destroy(){destroyed=true;cancel();},get pending(){return !!active;}});
}
function reference({fixture,delayMs=0}={}){
 if(typeof fixture?.period!=="function"||!Number.isFinite(delayMs)||delayMs<0)throw new TypeError("Invalid history fixture");
 return {load({objectId,from,to,signal}){return new Promise((resolve,reject)=>{
  let timer;function cleanup(){clearTimeout(timer);signal?.removeEventListener("abort",abort);}
  function abort(){cleanup();reject(Object.assign(new Error("Aborted"),{name:"AbortError"}));}
  if(signal?.aborted){abort();return;}signal?.addEventListener("abort",abort,{once:true});timer=setTimeout(()=>{cleanup();try{resolve(structuredClone(fixture.period(from,to,objectId)));}catch(e){reject(e);}},delayMs);
 });}};
}
return Object.freeze({create,query,reference,utcFormValue});
});
