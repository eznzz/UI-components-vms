const {test,expect}=require("@playwright/test");

const ORIGIN="https://eznzz.github.io";
const PREFIX="/UMDS-kit";
const SITE=ORIGIN+PREFIX;

async function openPage(page,path){
 const suffix=path.startsWith("/")?path:"/"+path;
 const requested=new URL(SITE+suffix);
 const expected=new URL(requested);
 // workspace.html is a client-side compatibility redirect, not the final document.
 if(requested.pathname===PREFIX+"/workspace.html")expected.pathname=PREFIX+"/index.html";
 await page.goto(requested.href,{waitUntil:"domcontentloaded"});
 await expect(page).toHaveURL(expected.href);
 await page.waitForLoadState("domcontentloaded");
 const catalog=expected.pathname.startsWith(PREFIX+"/components/");
 await expect(page.locator(catalog?".page":"#main-content")).toBeVisible();
 await expect(page.locator("body")).toHaveAttribute("data-umds-layout","unified");
 await expect(page.locator((catalog?".page":"#main-content")+" > .umds-liquid-sheet")).toHaveCount(1);
 await page.evaluate(async()=>{await document.fonts.ready;});
 await expect(page).toHaveURL(expected.href);
}

// Keep full visual evidence while respecting browser bitmap dimension limits.
// Scroll each viewport-sized slice into view; record its document offset and extent.
async function capturePage(page,info,name){
 const dimensions=await page.evaluate(()=>({
  width:Math.max(document.documentElement.scrollWidth,document.documentElement.clientWidth),
  height:Math.max(document.documentElement.scrollHeight,document.body.scrollHeight),
  viewport:innerHeight,dpr:devicePixelRatio,x:scrollX,y:scrollY
 }));
 await info.attach(name+"-capture-geometry",{body:Buffer.from(JSON.stringify(dimensions,null,2)),contentType:"application/json"});
 const limit=30000/Math.max(1,dimensions.dpr);
 if(dimensions.width<=limit&&dimensions.height<=limit){
  await info.attach(name,{body:await page.screenshot({fullPage:true,animations:"disabled",scale:"css"}),contentType:"image/png"});
  return;
 }
 // Clip document coordinates, rather than requesting a full-height bitmap.
 const tileHeight=Math.min(8000,Math.floor(limit));
 const tileWidth=Math.min(8000,Math.floor(limit));
 let part=0;
 for(let y=0;y<dimensions.height;y+=tileHeight){
  for(let x=0;x<dimensions.width;x+=tileWidth){
   const clip={x,y,width:Math.min(tileWidth,dimensions.width-x),height:Math.min(tileHeight,dimensions.height-y)};
   await info.attach(name+"-part-"+String(++part).padStart(3,"0")+"-x"+x+"-y"+y,{
    body:await page.screenshot({clip,animations:"disabled",scale:"css"}),contentType:"image/png"
   });
  }
 }
}

async function auditViewport(page){
 return page.evaluate(()=>{
  const root=document.documentElement;
  const missingImages=[...document.images]
   .filter(img=>img.complete&&img.naturalWidth===0)
   .map(img=>img.currentSrc||img.src);
  const fonts=[...document.fonts].map(font=>({
   family:font.family,
   status:font.status,
   weight:font.weight,
   style:font.style
  }));
  const fontResources=performance.getEntriesByType("resource")
   .filter(item=>/\.(woff2?|ttf|otf)(\?|$)/i.test(item.name))
   .map(item=>({name:item.name,transferSize:item.transferSize||0}));
  return {
   title:document.title,
   viewport:root.clientWidth,
   scrollWidth:root.scrollWidth,
   scrollHeight:root.scrollHeight,
   gridRows:getComputedStyle(document.querySelector('.page,#main-content')).gridTemplateRows.split(/\s+/).length,
   bodyTheme:document.body.classList.contains("dark")?"dark":"light",
   appearance:document.body.dataset.umdsAppearance||"unset",
   layout:document.body.dataset.umdsLayout||"unset",
   bodyFont:getComputedStyle(document.body).fontFamily,
   fonts,
   fontResources,
   missingImages
  };
 });
}

function assertNoRuntimeErrors(page){
 expect(page.__pagesDiagnostics.pageErrors).toEqual([]);
 expect(page.__pagesDiagnostics.badResponses).toEqual([]);
}

test.beforeEach(async({page})=>{
 page.__pagesDiagnostics={pageErrors:[],badResponses:[]};

 page.on("pageerror",error=>page.__pagesDiagnostics.pageErrors.push(error.message));
 page.on("response",response=>{
  const url=new URL(response.url());
  if(url.hostname==="eznzz.github.io"&&response.status()>=400){
   page.__pagesDiagnostics.badResponses.push({
    status:response.status(),
    url:response.url()
   });
  }
 });
});

for(const theme of ["light","dark"]){
 for(const width of [390,1280]){
  test("Pages Dashboard "+theme+" "+width+"px",async({page},info)=>{
   await page.setViewportSize({width,height:900});
   await page.addInitScript(value=>localStorage.setItem("umds-theme",value),theme);
   await openPage(page,"/");
   await expect(page.locator("#main-content")).toBeVisible();
   await expect(page.locator("#main-content > .umds-liquid-sheet")).toHaveCount(1);
   if(width<768)await expect(page.locator("#umdsMobileBurger")).toBeVisible();
   else await expect(page.locator("#umdsPrimaryNav")).toBeVisible();

   const metrics=await auditViewport(page);
   expect(metrics.bodyTheme).toBe(theme);
   expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.viewport+1);
   expect(metrics.missingImages).toEqual([]);
   await capturePage(page,info,"dashboard-"+theme+"-"+width);
   await info.attach("dashboard-diagnostics-"+theme+"-"+width,{
    body:Buffer.from(JSON.stringify(metrics,null,2)),
    contentType:"application/json"
   });
   assertNoRuntimeErrors(page);
  });

  test("Pages component catalog "+theme+" "+width+"px",async({page},info)=>{
   await page.setViewportSize({width,height:900});
   await page.addInitScript(value=>localStorage.setItem("umds-theme",value),theme);
   await openPage(page,"/components/?layout=unified");
   await expect(page.locator(".page")).toBeVisible();
   await expect(page.locator(".page > .umds-liquid-sheet")).toHaveCount(1);
   await expect(page.locator("#foundations")).toBeVisible();
   await expect(page.locator("#adv-combo-input")).toBeVisible();

   const metrics=await auditViewport(page);
   expect(metrics.bodyTheme).toBe(theme);
   expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.viewport+1);
   expect(metrics.missingImages).toEqual([]);
   await capturePage(page,info,"catalog-"+theme+"-"+width);
   await info.attach("catalog-diagnostics-"+theme+"-"+width,{
    body:Buffer.from(JSON.stringify(metrics,null,2)),
    contentType:"application/json"
   });
   assertNoRuntimeErrors(page);
  });
 }
}

for(const theme of ["light","dark"]){
 test("Pages Liquid workspace and catalog "+theme,async({page},info)=>{
  await page.setViewportSize({width:1280,height:900});
  await page.addInitScript(value=>localStorage.setItem("umds-theme",value),theme);
  await openPage(page,"/");
  await page.locator("#userTrigger").click();
  await page.locator("#umdsThemeOpen").click();
  await page.locator("#umdsGlass").locator("..").click();
  await expect(page.locator("body")).toHaveAttribute("data-umds-appearance","liquid");

  await openPage(page,"/workspace.html");
  await expect(page.locator("body")).toHaveAttribute("data-umds-layout","unified");
  await expect(page.locator("body")).toHaveAttribute("data-umds-appearance","liquid");
  const support=await page.evaluate(()=>
   (CSS.supports("backdrop-filter","blur(1px)")||
    CSS.supports("-webkit-backdrop-filter","blur(1px)"))&&
    CSS.supports("background-color","color-mix(in srgb,white 70%,transparent)")&&
    !matchMedia("(prefers-reduced-transparency: reduce)").matches
  );
  await expect(page.locator("body")).toHaveAttribute("data-liquid-capable",String(support));
  const workspaceSheet=page.locator("#main-content > .umds-liquid-sheet");
  await expect(workspaceSheet).toHaveCount(1);
  if(support)await expect(workspaceSheet).toBeVisible();
  else await expect(workspaceSheet).toBeHidden();
  await capturePage(page,info,"liquid-workspace-"+theme);

  await openPage(page,"/components/?layout=unified");
  await expect(page.locator("body")).toHaveAttribute("data-umds-appearance","liquid");
  const catalogSheet=page.locator(".page > .umds-liquid-sheet");
  await expect(catalogSheet).toHaveCount(1);
  if(support)await expect(catalogSheet).toBeVisible();
  else await expect(catalogSheet).toBeHidden();
  await capturePage(page,info,"liquid-catalog-"+theme);

  const metrics=await auditViewport(page);
  expect(metrics.bodyTheme).toBe(theme);
  expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.viewport+1);
  expect(metrics.missingImages).toEqual([]);
  assertNoRuntimeErrors(page);
 });
}

test("Pages component overlays and interaction specimens",async({page},info)=>{
 await page.setViewportSize({width:1280,height:900});
 await openPage(page,"/components/?layout=unified");

 const combo=page.locator("#adv-combo .umds-picker-toggle");
 await combo.click();
 await expect(combo).toHaveAttribute("aria-expanded","true");
 await capturePage(page,info,"pages-picker-open");
 await page.locator("#adv-combo-input").press("Escape");

 const accordion=page.locator("#struct-accordion details").nth(1);
 await accordion.locator("summary").click();
 await expect(accordion).toHaveAttribute("open","");
 await capturePage(page,info,"pages-accordion-open");

 const notification=page.locator(".umds-notification-trigger").first();
 await expect(notification).toBeVisible();
 await notification.click();
 await capturePage(page,info,"pages-notifications-open");
 await page.keyboard.press("Escape");

 const context=page.locator("#context-trigger");
 await expect(context).toBeVisible();
 await context.click();
 await capturePage(page,info,"pages-context-menu-open");
 await page.keyboard.press("Escape");

 assertNoRuntimeErrors(page);
});

for(const width of [320,360,390,428,600,768,1024,1280,1440,1920,3840]){
 test("Pages responsive matrix "+width+"px",async({page},info)=>{
  await page.setViewportSize({width,height:900});

  for(const [name,path] of [
   ["dashboard","/"],
   ["workspace","/workspace.html"],
   ["catalog","/components/?layout=unified"]
  ]){
   await openPage(page,path);
   const metrics=await auditViewport(page);
   expect(metrics.scrollWidth,name+" "+JSON.stringify(metrics)).toBeLessThanOrEqual(metrics.viewport+1);
   expect(metrics.missingImages,name).toEqual([]);
   if([320,390,1280,1920].includes(width)){
    await capturePage(page,info,"responsive-"+name+"-"+width);
   }
  }

  assertNoRuntimeErrors(page);
 });
}
