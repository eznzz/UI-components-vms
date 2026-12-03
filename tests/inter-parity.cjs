/* Isolated Inter A/B: same engine, same source revision, different text asset.
   No screenshot threshold relaxation: fixture pixels must match exactly.
   Actual application geometry is checked independently; UI screenshots retained. */
const fs=require("node:fs"),path=require("node:path"),{chromium,firefox,webkit}=require("@playwright/test"),{PNG}=require("pngjs");
const [baseline,candidate,manifestPath,out]=process.argv.slice(2);
if(!baseline||!candidate||!manifestPath||!out)throw Error("Usage: node tests/inter-parity.cjs BASE_URL VARIANT_URL MANIFEST OUT");
const manifest=JSON.parse(fs.readFileSync(manifestPath,"utf8"));
fs.mkdirSync(out,{recursive:true});
const results=[];
const full="/assets/fonts/InterVariable.woff2",subset="/assets/fonts/UMDS-Text-Candidate.woff2";
const near=(a,b)=>Math.abs(a-b)<=0.25;
function pixelDiff(a,b){
 const x=PNG.sync.read(a),y=PNG.sync.read(b);
 if(x.width!==y.width||x.height!==y.height)return {dimensions:false,different:null};
 let different=0;
 for(let i=0;i<x.data.length;i+=4)if(x.data[i]!==y.data[i]||x.data[i+1]!==y.data[i+1]||x.data[i+2]!==y.data[i+2]||x.data[i+3]!==y.data[i+3])different++;
 return {dimensions:true,different,total:x.width*x.height};
}
async function open(browser,base,route,options={}){
 const {width=1440,theme="light",appearance="solid",typography="standard"}=options;
 const context=await browser.newContext({viewport:{width,height:900},colorScheme:theme,reducedMotion:"reduce",deviceScaleFactor:1});
 try{
  await context.addInitScript(p=>{try{localStorage.setItem("umds-preferences:demo",JSON.stringify(p));localStorage.setItem("umds-theme",p.theme);}catch(_){}},{theme,appearance,wallpaper:"pietra",typography});
  const requests=[],errors=[];
  const page=await context.newPage();
  page.on("request",r=>requests.push(r.url()));
  page.on("pageerror",e=>errors.push(e.message));
  page.on("requestfailed",r=>errors.push(r.url()+" "+r.failure()?.errorText));
  page.on("response",r=>{if(r.status()>=400)errors.push(r.status()+" "+r.url());});
  await page.route("**/*",route=>{const url=new URL(route.request().url());if(["http:","https:"].includes(url.protocol)&&url.origin!==new URL(base).origin){errors.push("External "+url.href);return route.abort();}return route.continue();});
  const response=await page.goto(new URL(route,base).href,{waitUntil:"load"});
  if(!response?.ok())throw Error("Navigation failed "+route);
  if(route!=="font-probe.html"){
   await page.locator(".umds-shell-compact[data-umds-shell-ready=true]").waitFor();
   await page.locator("#chart-area svg").waitFor({state:"attached"});
  }
  await page.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));});
  return {context,page,requests,errors};
 }catch(e){await context.close();throw e;}
}
function loaded(a,resource){return a.requests.some(u=>new URL(u).pathname.endsWith(resource));}
async function fixture(a,withFallback){
 const strings=["UMDS — Monitoring Dashboard. AV To WA fi ffi fl, 0123456789","Система мониторинга — Объекты, уведомления, настройки. Ёё Йй Ъъ","Überprüfung: Straße, Größe, Änderung, Éléments, français.","A\u0301 И\u0306 е\u0308, −12,5 % · ₽ € $ £ → ↗ ≥ ≤ ± ∑","2026-12-03 14:25:08 — 1 234 567,89"];
 if(withFallback)strings.push("Fallback: "+manifest.fallback_probe_text+" AV То 123");
 await a.page.evaluate(strings=>{
  document.body.style.cssText="margin:0;background:#fff;color:#182233";
  const root=document.querySelector("#fixture");root.replaceChildren();root.style.cssText="width:1180px;padding:12px;box-sizing:border-box;font-family:Inter,Arial";
  for(const size of [12,16,24,32])for(const weight of [400,500,600,700]){
   const row=document.createElement("div");row.style.cssText="font-size:"+size+"px;font-weight:"+weight+";font-optical-sizing:auto;line-height:1.35;white-space:nowrap";
   for(const [i,t] of strings.entries()){const s=document.createElement("div");s.textContent=t;if(i===4)s.style.fontVariantNumeric="tabular-nums lining-nums";row.append(s);}
   root.append(row);
  }
 },strings);
 await a.page.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));});
 return a.page.locator("#fixture").screenshot({animations:"disabled",caret:"hide"});
}
async function geometry(a){
 return a.page.evaluate(()=>{
  const nodes=[...document.querySelectorAll("#sidebar,#sidebar .sidebar__nav a,#main-content,#main-content h1,#main-content h2,#main-content h3,#main-content .umds-overview-card,#main-content .umds-chart,#main-content input,#main-content select,#main-content button,.umds-compact-footer")];
  const values=nodes.filter(e=>e.getClientRects().length&&getComputedStyle(e).visibility!=="hidden").map(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return {tag:e.tagName,id:e.id,text:e.textContent.trim().slice(0,100),rect:[r.x,r.y,r.width,r.height],scroll:[e.scrollWidth,e.scrollHeight],type:[s.fontFamily,s.fontSize,s.fontWeight,s.lineHeight]};});
  const b=document.body;
  return {theme:b.classList.contains("dark")?"dark":"light",appearance:b.dataset.umdsAppearance,typography:b.dataset.umdsTypography,document:[document.documentElement.scrollWidth,document.documentElement.scrollHeight],values};
 });
}
function compareGeometry(a,b){
 const issues=[];
 if(a.values.length!==b.values.length)issues.push("visible specimen count");
 if(a.document.some((n,i)=>!near(n,b.document[i])))issues.push("document geometry");
 for(let i=0;i<Math.min(a.values.length,b.values.length);i++){
  const x=a.values[i],y=b.values[i];
  if(x.tag!==y.tag||x.id!==y.id||x.text!==y.text||x.type.some((n,j)=>n!==y.type[j])||x.rect.some((n,j)=>!near(n,y.rect[j]))||x.scroll.some((n,j)=>!near(n,y.scroll[j])))issues.push({index:i,original:x,variant:y});
 }
 return issues;
}
async function pair(browser,route,options,fn){
 let a,b;
 try{a=await open(browser,baseline,route,options);b=await open(browser,candidate,route,options);return await fn(a,b);}
 finally{if(a)await a.context.close();if(b)await b.context.close();}
}
(async()=>{
 for(const [engine,type] of Object.entries({chromium,firefox,webkit})){
  const browser=await type.launch();
  try{
   const record=async(name,fn)=>{try{const result=await fn();results.push({engine,name,...result});console.log(JSON.stringify({engine,name,pass:result.pass,issues:result.issues?.length||0,pixels:result.pixels?.different,originalFallback:result.originalFallback}));}catch(e){results.push({engine,name,pass:false,error:String(e.stack||e)});console.error(engine,name,e.message);}finally{fs.writeFileSync(path.join(out,"inter-parity.json"),JSON.stringify({manifest,results},null,2));}};
   for(const withFallback of [false,true])await record("fixture-"+(withFallback?"fallback":"normal"),()=>pair(browser,"font-probe.html",{},async(a,b)=>{
    const x=await fixture(a,withFallback),y=await fixture(b,withFallback),pixels=pixelDiff(x,y);
    fs.writeFileSync(path.join(out,engine+"-fixture-"+withFallback+"-original.png"),x);fs.writeFileSync(path.join(out,engine+"-fixture-"+withFallback+"-subset.png"),y);
    const originalFallback=loaded(b,full),issues=[...a.errors,...b.errors];
    return {pass:pixels.dimensions&&pixels.different===0&&loaded(a,full)&&loaded(b,subset)&&originalFallback===withFallback&&issues.length===0,pixels,originalFallback,issues};
   }));
   // All three public entry points, mobile/desktop, both themes/materials.
   for(const route of ["","compact.html","components/"])for(const width of [390,1440])for(const theme of ["light","dark"])for(const appearance of ["solid","liquid"]){
    const name=[route||"dashboard",width,theme,appearance].join("-").replace(/[^a-z0-9.-]/gi,"_");
    await record(name,()=>pair(browser,route,{width,theme,appearance},async(a,b)=>{
     const x=await geometry(a),y=await geometry(b),issues=compareGeometry(x,y);
     if(x.theme!==theme||y.theme!==theme||x.appearance!==appearance||y.appearance!==appearance)issues.push("Preference mismatch");
     issues.push(...a.errors,...b.errors);
     const originalFallback=loaded(b,full);
     if(!loaded(a,full)||!loaded(b,subset)||originalFallback)issues.push("Unexpected font resource requests");
     const p=await a.page.screenshot({animations:"disabled",caret:"hide"}),q=await b.page.screenshot({animations:"disabled",caret:"hide"}),pixels=pixelDiff(p,q);
     // Keep viewport evidence for review. Geometry/fixture equality are the
     // deterministic gates; viewport pixel differences must be investigated.
     if(!pixels.dimensions||pixels.different!==0){fs.writeFileSync(path.join(out,engine+"-"+name+"-original.png"),p);fs.writeFileSync(path.join(out,engine+"-"+name+"-subset.png"),q);}
     return {pass:issues.length===0&&pixels.dimensions&&pixels.different===0,issues,pixels,originalFallback};
    }));
   }
  }finally{await browser.close();}
 }
 const expected=3*(2+3*2*2*2),passed=results.filter(r=>r.pass).length;
 const summary={source_sha:manifest.source_sha,expected,recorded:results.length,passed,failed:results.length-passed,complete:results.length===expected};
 fs.writeFileSync(path.join(out,"inter-parity.json"),JSON.stringify({manifest,summary,results},null,2));
 console.log("UMDS_INTER_PARITY "+JSON.stringify(summary));
 if(!summary.complete||passed!==expected)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});
