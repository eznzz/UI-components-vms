const {test}=require("node:test");
const assert=require("node:assert/strict");
const vm=require("node:vm");
const fs=require("node:fs");
const source=fs.readFileSync(require("node:path").join(__dirname,"performance-probe.js"),"utf8");
function fixture({intervals=[10,20,30,40],hide=false,supported=true,initial="visible"}={}){
 let now=0,frame,timer,listener,removed=false,cancelled=false,disconnected=false;
 const document={visibilityState:initial,addEventListener:(n,f)=>{listener=f;},removeEventListener:(n,f)=>{removed=f===listener;}};
 class Observer{
  static supportedEntryTypes=supported?["longtask"]:[];
  observe(){}
  takeRecords(){return [{startTime:100,duration:60},{startTime:-10,duration:80}];}
  disconnect(){disconnected=true;}
 }
 const ctx=vm.createContext({document,performance:{now:()=>now},PerformanceObserver:Observer,
 requestAnimationFrame:f=>{frame=f;return 1;},cancelAnimationFrame:()=>{cancelled=true;},
 setTimeout:f=>{timer=f;return 1;},clearTimeout:()=>{},location:{href:"http://localhost/"},navigator:{userAgent:"fixture"},innerWidth:1440,innerHeight:900,devicePixelRatio:1});
 vm.runInContext(source,ctx);
 return {probe:ctx.umdsPerformanceProbe,finish(){
  frame(now);
  for(const ms of intervals){now+=ms;frame(now);}
  if(hide){document.visibilityState="hidden";listener();document.visibilityState="visible";listener();}
  now=1000;timer();
 },cleanup:()=>({removed,cancelled,disconnected})};
}
test("probe reports known frame intervals and in-window long tasks",async()=>{
 const f=fixture(),p=f.probe(1000);f.finish();const r=await p;
 assert.equal(r.valid,true);assert.equal(r.frameCount,4);assert.equal(r.observedFps,40);
 assert.equal(r.frameMs.median,20);assert.equal(r.frameMs.p95,40);assert.equal(r.frameMs.p99,40);
 assert.equal(r.longTasks.count,1);assert.equal(r.longTasks.totalMs,60);
 assert.deepEqual(f.cleanup(),{removed:true,cancelled:true,disconnected:true});
});
test("hidden interval invalidates sample even after visibility returns",async()=>{
 const f=fixture({hide:true}),p=f.probe(1000);f.finish();assert.equal((await p).valid,false);
});
test("unsupported long-task API is unavailable, not zero",async()=>{
 const f=fixture({supported:false}),p=f.probe(1000);f.finish();assert.equal((await p).longTasks,null);
});
test("empty frame sample is invalid",async()=>{
 const f=fixture({intervals:[]}),p=f.probe(1000);f.finish();const r=await p;
 assert.equal(r.valid,false);assert.equal(r.observedFps,null);assert.equal(r.frameMs.p95,null);
});
test("invalid duration and initially hidden tab reject",async()=>{
 await assert.rejects(fixture().probe(999),{name:"RangeError"});
 await assert.rejects(fixture({initial:"hidden"}).probe(1000),/visible/);
});
