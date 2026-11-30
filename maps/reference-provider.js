/* Deterministic reference provider. Local fictional snapshots only. */
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.UMDSMapReferenceProvider=api;})(globalThis,function(){
"use strict";
function create({fixture,steps=[],delayMs=0}={}){
 if(!fixture||!Array.isArray(fixture.objects)||!Array.isArray(steps)||!Number.isFinite(delayMs)||delayMs<0)throw new TypeError("Invalid reference provider options");
 const fallback={objects:structuredClone(fixture.objects),observedAt:"2026-11-30T12:45:00Z",completeness:"complete",stale:false};
 const queue=structuredClone(steps);let index=0;
 return Object.freeze({load({signal}={}){
  const step=queue[index++]??{snapshot:fallback},delay=step.delayMs??delayMs;
  if(!Number.isFinite(delay)||delay<0)return Promise.reject(new TypeError("Invalid mock delay"));
  return new Promise((resolve,reject)=>{
   let timer=null;
   function cleanup(){if(timer!==null)clearTimeout(timer);signal?.removeEventListener("abort",abort);}
   function abort(){cleanup();reject(Object.assign(new Error("Aborted"),{name:"AbortError"}));}
   if(signal?.aborted){abort();return;}
   signal?.addEventListener("abort",abort,{once:true});
   timer=setTimeout(()=>{cleanup();if(step.error){reject(Object.assign(new Error("Reference provider failure"),{code:step.error}));}else resolve(structuredClone(step.snapshot??fallback));},delay);
  });
 }});
}
return Object.freeze({create});
});
