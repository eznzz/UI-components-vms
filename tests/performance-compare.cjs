// Opt-in benchmark. Serve exact revisions separately before running.
const fs=require("node:fs");
const path=require("node:path");
const [baseline,candidate,output="performance-report.json",baselineSha,candidateSha]=process.argv.slice(2);

const median=a=>{const s=a.slice().sort((x,y)=>x-y);return s.length?s[Math.floor((s.length-1)/2)]:null;};
const metrics=["observedFps","frameMs.median","frameMs.p95","frameMs.p99","longTasks.count","longTasks.totalMs"];
const get=(o,k)=>k.split(".").reduce((v,p)=>v?.[p],o);
async function run(){
 if(!baseline||!candidate||!validSha(baselineSha)||!validSha(candidateSha))throw new Error("Usage: node tests/performance-compare.cjs BASE_URL CANDIDATE_URL output.json BASE_SHA CANDIDATE_SHA");
 if(new URL(baseline).href===new URL(candidate).href)throw new Error("Baseline and candidate URLs must differ");
 const {chromium}=require("@playwright/test");
 const browser=await chromium.launch({headless:false});
 const samples=[];
 const appearance=process.env.UMDS_BENCHMARK_APPEARANCE||"solid",theme=process.env.UMDS_BENCHMARK_THEME||"light",wallpaper=process.env.UMDS_BENCHMARK_WALLPAPER||"midnight";
 if(!["solid","liquid"].includes(appearance)||!["light","dark"].includes(theme)||!["midnight","aurora","pietra"].includes(wallpaper))throw new Error("Invalid benchmark preferences");
 const startedAt=new Date().toISOString();
 function saveReport(complete,error=null){
  const report={complete,error,expectedSamples:80,recordedSamples:samples.length,baseline,candidate,baselineSha,candidateSha,revisionEvidence:"served revision marker; operator must verify clean worktrees",browser:browser.version(),startedAt,updatedAt:new Date().toISOString(),environment:{platform:process.platform,arch:process.arch,node:process.version},preferences:{appearance,theme,wallpaper},scope:"headed Chromium, explicit app preferences, idle and scripted scroll; not native zoom or GPU profiling",samples,comparisons:aggregate(samples)};
  writeReport(output,report);
 }
 try{
  saveReport(false);
  for(const width of [1440,2560])for(const route of ["","components/"])for(const scenario of ["idle","scroll"]){
   for(let repeat=0;repeat<5;repeat++){
    const order=repeat%2?["candidate","baseline"]:["baseline","candidate"];
    for(const revision of order){
     const context=await browser.newContext({viewport:{width,height:900},colorScheme:theme});
     await context.addInitScript(p=>{localStorage.setItem("umds-preferences:demo",JSON.stringify(p));localStorage.setItem("umds-theme",p.theme);},{theme,appearance,wallpaper,typography:"standard"});
     try{
      const page=await context.newPage();
      const base=revision==="baseline"?baseline:candidate;
      const target=new URL(route,base.replace(/\/?$/,"/")).href;
      const response=await page.goto(target);
      if(!response?.ok())throw new Error(`Navigation failed: ${target} (${response?.status() ?? "no response"})`);
      const expectedSha=revision==="baseline"?baselineSha:candidateSha;
      const marker=await context.request.get(new URL("umds-benchmark-revision.txt",base.replace(/\/?$/,"/")).href,{headers:{"Cache-Control":"no-cache"}});
      if(!marker.ok()||!revisionMatches(await marker.text(),expectedSha))throw new Error(`Revision marker mismatch: ${revision}`);
      await page.bringToFront();
      await page.locator(route==="components/"?"#foundations":"#umdsPrimaryNav").waitFor({state:"attached"});
      await page.locator(route==="components/"?".umds-catalog-shell":".app").waitFor({state:"visible"});
      await page.evaluate(()=>document.fonts.ready);
      if(!await page.evaluate(p=>document.body.dataset.umdsAppearance===p.appearance&&document.body.dataset.umdsWallpaper===p.wallpaper&&document.body.classList.contains("dark")===(p.theme==="dark"),{appearance,theme,wallpaper}))throw new Error("Requested preferences not applied");
      await page.waitForTimeout(2000);
      await page.addScriptTag({path:path.join(__dirname,"performance-probe.js")});
      const result=await page.evaluate(async scenario=>{
       const start=performance.now();
       const root=document.scrollingElement;
       let raf, minScroll=Infinity, maxScroll=-Infinity;
       if(scenario==="scroll"&&(!root||root.scrollHeight<=innerHeight))throw new Error("Page is not scrollable");
       function scroll(now){
        const max=Math.max(0,root.scrollHeight-innerHeight);
        root.scrollTop=max*(1-Math.abs(2*((now-start)%4000)/4000-1));
        minScroll=Math.min(minScroll,root.scrollTop);
        maxScroll=Math.max(maxScroll,root.scrollTop);
        raf=requestAnimationFrame(scroll);
       }
       if(scenario==="scroll")raf=requestAnimationFrame(scroll);
       try{
        const result=await globalThis.umdsPerformanceProbe(10000);
        if(scenario==="scroll"&&!(maxScroll>minScroll))return {...result,valid:false,invalidReason:"No observed scroll movement"};
        return result;
       }
       finally{cancelAnimationFrame(raf);}
      },scenario);
      samples.push({revision,width,route,scenario,repeat,result});
      saveReport(false);
     }finally{await context.close();}
    }
   }
  }
  const complete=isComplete(samples);
  saveReport(complete);
  if(!complete)throw new Error("Incomplete benchmark: expected 80 valid samples with finite frame metrics");
 }catch(error){
  saveReport(false,String(error.message||error));
  throw error;
 }finally{await browser.close();}
}
function aggregate(samples){
  const comparisons=[];
  for(const width of [1440,2560])for(const route of ["","components/"])for(const scenario of ["idle","scroll"]){
   const group=samples.filter(s=>s.width===width&&s.route===route&&s.scenario===scenario);
   const values={};
   for(const metric of metrics){
    const collect=revision=>group.filter(s=>s.revision===revision&&s.result.valid).map(s=>get(s.result,metric)).filter(Number.isFinite);
    const a=collect("baseline"),b=collect("candidate"),x=median(a),y=median(b);
    values[metric]={baseline:x,candidate:y,baselineN:a.length,candidateN:b.length,baselineRange:a.length?[Math.min(...a),Math.max(...a)]:null,candidateRange:b.length?[Math.min(...b),Math.max(...b)]:null,delta:x===null||y===null?null:y-x,deltaPercent:x===null||y===null||x===0?null:100*(y-x)/x};
   }
   comparisons.push({width,route,scenario,values});
  }
  return comparisons;
}
function isComplete(samples){
 if(samples.length!==80)return false;
 const keys=new Set();
 for(const s of samples){
  if(![1440,2560].includes(s.width)||!["","components/"].includes(s.route)||!["idle","scroll"].includes(s.scenario)||!["baseline","candidate"].includes(s.revision)||!Number.isInteger(s.repeat)||s.repeat<0||s.repeat>=5||s.result?.valid!==true)return false;
  if(!metrics.slice(0,4).every(k=>Number.isFinite(get(s.result,k))&&get(s.result,k)>0))return false;
  const key=JSON.stringify([s.width,s.route,s.scenario,s.revision,s.repeat]);
  if(keys.has(key))return false;
  keys.add(key);
 }
 return keys.size===80;
}
function writeReport(filename,report){
 const temp=`${filename}.${process.pid}.tmp`;
 try{fs.writeFileSync(temp,JSON.stringify(report,null,2));fs.renameSync(temp,filename);}
 finally{if(fs.existsSync(temp))fs.unlinkSync(temp);}
}
function validSha(value){return typeof value==="string"&&/^[a-f0-9]{40}$/i.test(value);}
function revisionMatches(marker,expected){return validSha(expected)&&typeof marker==="string"&&marker.trim().toLowerCase()===expected.toLowerCase();}
module.exports={isComplete,aggregate,writeReport,validSha,revisionMatches};
if(require.main===module)run().catch(e=>{console.error(e);process.exitCode=1;});
