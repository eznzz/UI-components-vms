const {test}=require("node:test");
const assert=require("node:assert/strict");
const {isComplete,aggregate,writeReport,validSha,revisionMatches}=require("./performance-compare.cjs");
function matrix(){
 const samples=[];
 for(const width of [1440,2560])for(const route of ["","components/"])for(const scenario of ["idle","scroll"])for(const revision of ["baseline","candidate"])for(let repeat=0;repeat<5;repeat++)
  samples.push({width,route,scenario,revision,repeat,result:{valid:true,observedFps:60,frameMs:{median:16,p95:17,p99:20},longTasks:null}});
 return samples;
}
test("complete unique matrix accepts unavailable long tasks",()=>assert.equal(isComplete(matrix()),true));
test("missing sample is rejected",()=>assert.equal(isComplete(matrix().slice(1)),false));
test("duplicate sample is rejected even with 80 rows",()=>{const s=matrix();s[0]=s[1];assert.equal(isComplete(s),false);});
test("invalid sample is rejected",()=>{const s=matrix();s[0].result.valid=false;assert.equal(isComplete(s),false);});
test("nonfinite or missing frame metrics are rejected",()=>{for(const value of [NaN,Infinity,null,0,-1]){const s=matrix();s[0].result.frameMs.p95=value;assert.equal(isComplete(s),false);}});
test("unexpected matrix coordinates are rejected",()=>{for(const [key,value] of [["width",800],["route","unknown"],["scenario","unknown"],["revision","unknown"],["repeat",5]]){const s=matrix();s[0][key]=value;assert.equal(isComplete(s),false);}});

test("aggregation reports median, range and deltas",()=>{
 const s=matrix();
 for(const x of s)x.result.observedFps=(x.revision==="baseline"?50:60)+x.repeat;
 const groups=aggregate(s);
 assert.equal(groups.length,8);
 for(const g of groups)assert.deepEqual(g.values.observedFps,{baseline:52,candidate:62,baselineN:5,candidateN:5,baselineRange:[50,54],candidateRange:[60,64],delta:10,deltaPercent:1000/52});
});
test("aggregation excludes invalid samples and preserves unavailable metrics",()=>{
 const s=matrix();s[0].result.valid=false;s[0].result.observedFps=999;
 const g=aggregate(s)[0].values;
 assert.equal(g.observedFps.baselineN,4);
 assert.equal(g.observedFps.baseline,60);
 assert.deepEqual(g["longTasks.count"],{baseline:null,candidate:null,baselineN:0,candidateN:0,baselineRange:null,candidateRange:null,delta:null,deltaPercent:null});
});
test("zero baseline preserves absolute delta without division by zero",()=>{
 const s=matrix();
 for(const x of s)x.result.longTasks={count:x.revision==="baseline"?0:2,totalMs:0};
 const m=aggregate(s)[0].values["longTasks.count"];
 assert.equal(m.delta,2);assert.equal(m.deltaPercent,null);
});
test("empty groups retain null metrics and zero counts",()=>{
 const g=aggregate([]);assert.equal(g.length,8);
 for(const x of g)for(const m of Object.values(x.values)){assert.equal(m.baseline,null);assert.equal(m.candidate,null);assert.equal(m.baselineN,0);assert.equal(m.candidateN,0);}
});
test("checkpoint replaces report and leaves no temporary file",()=>{
 const fs=require("node:fs"),os=require("node:os"),path=require("node:path");
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),"umds-performance-"));
 try{const file=path.join(dir,"report.json");writeReport(file,{complete:false,recordedSamples:1});writeReport(file,{complete:true,recordedSamples:80});assert.deepEqual(JSON.parse(fs.readFileSync(file,"utf8")),{complete:true,recordedSamples:80});assert.deepEqual(fs.readdirSync(dir),["report.json"]);}
 finally{fs.rmSync(dir,{recursive:true,force:true});}
});

test("revision SHA must be a full hexadecimal Git SHA",()=>{
 const sha="7c627398d8738e28b700c721c14a1919f442f7a1";
 assert.equal(validSha(sha),true);
 for(const x of [undefined,null,"7c62739","g".repeat(40),sha+"0"])assert.equal(validSha(x),false);
});
test("served revision marker must match expected SHA",()=>{
 const sha="7c627398d8738e28b700c721c14a1919f442f7a1";
 assert.equal(revisionMatches(sha+"\n",sha),true);
 assert.equal(revisionMatches(sha.toUpperCase(),sha),true);
 for(const x of ["","0".repeat(40),null,sha+" extra"])assert.equal(revisionMatches(x,sha),false);
 assert.equal(revisionMatches("7c62739","7c62739"),false);
});
