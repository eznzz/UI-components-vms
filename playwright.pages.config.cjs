const {defineConfig}=require("@playwright/test");

const baseURL=process.env.UMDS_PAGES_BASE_URL||"https://eznzz.github.io/UMDS-kit/";

module.exports=defineConfig({
 testDir:"./tests",
 testMatch:["pages-visual.spec.cjs"],
 timeout:60000,
 expect:{timeout:12000},
 fullyParallel:true,
 reporter:[["line"],["html",{outputFolder:"playwright-report",open:"never"}]],
 use:{
  baseURL,
  trace:"retain-on-failure",
  screenshot:"only-on-failure"
 },
 projects:[
  {name:"chromium",use:{browserName:"chromium"}},
  {name:"firefox",use:{browserName:"firefox"}},
  {name:"webkit",use:{browserName:"webkit"}}
 ]
});
