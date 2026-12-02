const {test}=require("node:test");
const assert=require("node:assert/strict");
const {isComplete}=require("./performance-compare.cjs");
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
