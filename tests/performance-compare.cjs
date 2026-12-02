// Opt-in benchmark. Serve exact revisions separately before running.
const {chromium}=require("@playwright/test");
const fs=require("node:fs");
const path=require("node:path");
const [baseline,candidate,output="performance-report.json"]=process.argv.slice(2);
if(!baseline||!candidate)throw new Error("Usage: node tests/performance-compare.cjs BASE_URL CANDIDATE_URL [output.json]");
const median=a=>{const s=a.slice().sort((x,y)=>x-y);return s.length?s[Math.floor((s.length-1)/2)]:null;};
const metrics=["observedFps","frameMs.median","frameMs.p95","frameMs.p99","longTasks.count","longTasks.totalMs"];
const get=(o,k)=>k.split(".").reduce((v,p)=>v?.[p],o);
(async()=>{
 const browser=await chromium.launch({headless:false});
 const samples=[];
 try{
  for(const width of [1440,2560])for(const route of ["","components/"])for(const scenario of ["idle","scroll"]){
   for(let repeat=0;repeat<5;repeat++){
    const order=repeat%2?["candidate","baseline"]:["baseline","candidate"];
    for(const revision of order){
     const context=await browser.newContext({viewport:{width,height:900},colorScheme:"light"});
     try{
      const page=await context.newPage();
      const base=revision==="baseline"?baseline:candidate;
      await page.goto(new URL(route,base.replace(/\/?$/,"/")).href);
      await page.evaluate(()=>document.fonts.ready);
      await page.waitForTimeout(2000);
      await page.addScriptTag({path:path.join(__dirname,"performance-probe.js")});
      const result=await page.evaluate(async scenario=>{
       const start=performance.now();
       const root=document.scrollingElement;
       let raf;
       function scroll(now){
        const max=Math.max(0,root.scrollHeight-innerHeight);
        root.scrollTop=max*(1-Math.abs(2*((now-start)%4000)/4000-1));
        raf=requestAnimationFrame(scroll);
       }
       if(scenario==="scroll")raf=requestAnimationFrame(scroll);
       try{return await globalThis.umdsPerformanceProbe(10000);}
       finally{cancelAnimationFrame(raf);}
      },scenario);
      samples.push({revision,width,route,scenario,repeat,result});
     }finally{await context.close();}
    }
   }
  }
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
  fs.writeFileSync(output,JSON.stringify({baseline,candidate,browser:browser.version(),scope:"headed Chromium, default app preferences, light OS preference, idle and scripted scroll; not native zoom or GPU profiling",samples,comparisons},null,2));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
