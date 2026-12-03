/* CI diagnostic: exact-revision localhost comparison, not a physical-device acceptance test. */
const fs=require("node:fs");
const path=require("node:path");
const {chromium}=require("@playwright/test");
const [baseline,candidate,baselineSha,candidateSha,output="performance-smoke.json"]=process.argv.slice(2);
const probe=path.join(__dirname,"performance-probe.js");
const samples=[];
const median=a=>{const s=a.filter(Number.isFinite).sort((a,b)=>a-b);return s.length?s[Math.floor((s.length-1)/2)]:null};
const repeats=Number(process.env.UMDS_PERF_REPEATS||2);
if(!Number.isInteger(repeats)||repeats<2||repeats>8)throw Error('UMDS_PERF_REPEATS must be an integer between 2 and 8');
const profile=process.env.UMDS_PERF_PROFILE||"local";
if(!["local","mobile-4g"].includes(profile))throw Error("Unknown performance profile");
const widths=profile==="mobile-4g"?[390]:[390,1440];
const expected=widths.length*16*repeats;
function report(complete,browser,error=null){
 const groups=[];
 for(const width of widths)for(const route of ["","components/"])for(const theme of ["light","dark"])for(const appearance of ["solid","liquid"]){
  const values={};
  for(const metric of ["cold.fcp","cold.lcp","cold.clsSession","cold.dcl","cold.load","cold.localTransfer","cold.localDecoded","cold.resourceCount","cold.externalCount","warm.externalCount","cold.observableTransfer","cold.externalUnobservable","warm.fcp","warm.lcp","scroll.frameMs.p95","scroll.observedFps","scroll.longTasks.count"]){
   const collect=revision=>samples.filter(s=>s.valid&&s.width===width&&s.route===route&&s.theme===theme&&s.appearance===appearance&&s.revision===revision).map(s=>metric.split(".").reduce((v,k)=>v?.[k],s)).filter(Number.isFinite);
   const a=collect("baseline"),b=collect("candidate"),x=median(a),y=median(b);values[metric]={baseline:x,candidate:y,baselineN:a.length,candidateN:b.length,baselineRange:a.length?[Math.min(...a),Math.max(...a)]:null,candidateRange:b.length?[Math.min(...b),Math.max(...b)]:null,delta:x===null||y===null?null:y-x,deltaPercent:x&&y!==null?100*(y-x)/x:null};
  }
  groups.push({width,route,theme,appearance,values});
 }
 const result={complete,error,expected,recorded:samples.length,valid:samples.filter(s=>s.valid).length,baselineSha,candidateSha,browser,environment:{platform:process.platform,arch:process.arch,node:process.version},repeats,profile,network:profile==="mobile-4g"?{latencyMs:150,downloadKbps:1600,uploadKbps:750,cpuSlowdown:4}:null,scope:"headless Chromium on shared CI runner; localhost or synthetic CDP network/CPU profile; external resources reported separately; cold context and repeat navigation; scroll rAF intervals are not GPU frame presentation; LCP/CLS diagnostic, not field Core Web Vitals",samples,groups};
 fs.writeFileSync(output,JSON.stringify(result,null,2));
 return result;
}
async function load(page,url,prefs){
 const res=await page.goto(url,{waitUntil:"load",timeout:25000});if(!res?.ok())throw Error("Navigation failed "+url);
 await page.locator(".umds-shell-compact[data-umds-shell-ready=true]").waitFor({timeout:5000});
 await page.locator("#chart-area svg").waitFor({state:"attached",timeout:5000});
 await page.evaluate(()=>document.fonts.ready);
 await page.waitForTimeout(300);
 return page.evaluate(p=>{
  const n=performance.getEntriesByType("navigation")[0],r=performance.getEntriesByType("resource"),local=r.filter(e=>new URL(e.name).origin===location.origin);
  const a=window.__umdsPerf;
  if(document.body.dataset.umdsAppearance!==p.appearance||document.body.dataset.umdsWallpaper!==p.wallpaper||document.body.classList.contains("dark")!==(p.theme==="dark"))throw Error("Preference mismatch");
  return {fcp:performance.getEntriesByName("first-contentful-paint")[0]?.startTime??null,lcp:a.lcp,clsSession:a.cls,dcl:n.domContentLoadedEventEnd,load:n.loadEventEnd,localTransfer:local.reduce((s,e)=>s+e.transferSize,0)+n.transferSize,localDecoded:local.reduce((s,e)=>s+e.decodedBodySize,0)+n.decodedBodySize,resourceCount:r.length,externalCount:r.length-local.length,observableTransfer:r.reduce((s,e)=>s+e.transferSize,0)+n.transferSize,externalUnobservable:r.filter(e=>new URL(e.name).origin!==location.origin&&e.transferSize===0&&e.decodedBodySize===0).length,domElements:document.querySelectorAll("*").length,external:r.filter(e=>new URL(e.name).origin!==location.origin).map(e=>({url:e.name,duration:e.duration,transferSize:e.transferSize}))};
 },prefs);
}
(async()=>{
 if(![baselineSha,candidateSha].every(s=>/^[a-f0-9]{40}$/i.test(s||"")))throw Error("Exact revision SHAs required");
 const browser=await chromium.launch({headless:true});
 try{
 for(const width of widths)for(const route of ["","components/"])for(const theme of ["light","dark"])for(const appearance of ["solid","liquid"])for(let repeat=0;repeat<repeats;repeat++)for(const revision of (repeat%2?["candidate","baseline"]:["baseline","candidate"])){
  const sample={width,route,theme,appearance,repeat,revision,valid:false,errors:[]};
  const prefs={theme,appearance,wallpaper:"pietra",typography:"standard"};
  const context=await browser.newContext({viewport:{width,height:900},colorScheme:theme});
  try{
   await context.addInitScript(p=>{
    try{localStorage.setItem("umds-preferences:demo",JSON.stringify(p));localStorage.setItem("umds-theme",p.theme);}catch(_){}
    let session=0,first=0,last=0;
    window.__umdsPerf={lcp:null,cls:0};
    try{new PerformanceObserver(l=>{for(const e of l.getEntries())window.__umdsPerf.lcp=e.startTime;}).observe({type:"largest-contentful-paint",buffered:true});}catch(_){}
    try{new PerformanceObserver(l=>{for(const e of l.getEntries()){if(e.hadRecentInput)continue;if(!first||e.startTime-last>1000||e.startTime-first>5000){first=e.startTime;session=0;}last=e.startTime;session+=e.value;window.__umdsPerf.cls=Math.max(window.__umdsPerf.cls,session);}}).observe({type:"layout-shift",buffered:true});}catch(_){}
   },prefs);
   const page=await context.newPage(),base=revision==="baseline"?baseline:candidate;
   if(profile==="mobile-4g"){
    const cdp=await context.newCDPSession(page);await cdp.send("Network.enable");await cdp.send("Network.emulateNetworkConditions",{offline:false,latency:150,downloadThroughput:1600*1000/8,uploadThroughput:750*1000/8,connectionType:"cellular4g"});await cdp.send("Emulation.setCPUThrottlingRate",{rate:4});
   }
   const url=new URL(route,base).href;
   const marker=await context.request.get(new URL(".umds-revision",base).href);if(!marker.ok()||(await marker.text()).trim()!==(revision==="baseline"?baselineSha:candidateSha))throw Error("Revision marker mismatch: "+revision);
   page.on("pageerror",e=>sample.errors.push("page: "+e.message));
   page.on("requestfailed",r=>sample.errors.push("request: "+r.url()+" "+r.failure()?.errorText));
   page.on("response",r=>{if(r.status()>=400)sample.errors.push("HTTP "+r.status()+" "+r.url());});
   sample.cold=await load(page,url,prefs);
   sample.warm=await load(page,url,prefs);
   await page.addScriptTag({path:probe});
   sample.scroll=await page.evaluate(async()=>{
    const root=document.scrollingElement,max=root.scrollHeight-innerHeight;if(max<=0)throw Error("Not scrollable");
    let raf,min=Infinity,highest=-Infinity;const start=performance.now();
    function move(now){root.scrollTop=max*(1-Math.abs(2*((now-start)%1200)/1200-1));min=Math.min(min,root.scrollTop);highest=Math.max(highest,root.scrollTop);raf=requestAnimationFrame(move);}
    raf=requestAnimationFrame(move);
    try{const r=await globalThis.umdsPerformanceProbe(1500);return {...r,valid:r.valid&&highest>min};}finally{cancelAnimationFrame(raf);}
   });
   sample.valid=sample.errors.length===0&&sample.scroll.valid&&Number.isFinite(sample.cold.fcp)&&Number.isFinite(sample.cold.lcp)&&Number.isFinite(sample.warm.fcp)&&Number.isFinite(sample.warm.lcp);
  }catch(e){sample.errors.push(String(e.message||e));}
  finally{await context.close();samples.push(sample);report(false,browser.version());console.log(JSON.stringify({revision,width,route,theme,appearance,repeat,valid:sample.valid,cold:sample.cold?.fcp,lcp:sample.cold?.lcp,frameP95:sample.scroll?.frameMs?.p95,errors:sample.errors}));}
 }
 const complete=samples.length===expected&&samples.every(s=>s.valid);
 const r=report(complete,browser.version());console.log("UMDS_PERFORMANCE_SUMMARY "+JSON.stringify({complete:r.complete,valid:r.valid,expected:r.expected,groups:r.groups}));
 if(!complete)process.exitCode=1;
 }catch(e){report(false,browser.version(),String(e.message||e));throw e;}
 finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
