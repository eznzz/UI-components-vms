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
   await info.attach("dashboard-"+theme+"-"+width,{body:await page.screenshot({fullPage:true,animations:"disabled"}),contentType:"image/png"});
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
   await info.attach("catalog-"+theme+"-"+width,{body:await page.screenshot({fullPage:true,animations:"disabled"}),contentType:"image/png"});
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
  await info.attach("liquid-workspace-"+theme,{body:await page.screenshot({fullPage:true,animations:"disabled"}),contentType:"image/png"});

  await openPage(page,"/components/?layout=unified");
  await expect(page.locator("body")).toHaveAttribute("data-umds-appearance","liquid");
  const catalogSheet=page.locator(".page > .umds-liquid-sheet");
  await expect(catalogSheet).toHaveCount(1);
  if(support)await expect(catalogSheet).toBeVisible();
  else await expect(catalogSheet).toBeHidden();
  await info.attach("liquid-catalog-"+theme,{body:await page.screenshot({fullPage:true,animations:"disabled"}),contentType:"image/png"});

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
 await info.attach("pages-picker-open",{body:await page.screenshot({fullPage:true,animations:"disabled"}),contentType:"image/png"});
 await page.locator("#adv-combo-input").press("Escape");

 const accordion=page.locator("#struct-accordion details").nth(1);
 await accordion.locator("summary").click();
 await expect(accordion).toHaveAttribute("open","");
 await info.attach("pages-accordion-open",{body:await page.screenshot({fullPage:true,animations:"disabled"}),contentType:"image/png"});

 const notification=page.locator(".umds-notification-trigger").first();
 await expect(notification).toBeVisible();
 await notification.click();
 await info.attach("pages-notifications-open",{body:await page.screenshot({fullPage:true,animations:"disabled"}),contentType:"image/png"});
 await page.keyboard.press("Escape");

 const context=page.locator("#context-trigger");
 await expect(context).toBeVisible();
 await context.click();
 await info.attach("pages-context-menu-open",{body:await page.screenshot({fullPage:true,animations:"disabled"}),contentType:"image/png"});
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
    await info.attach("responsive-"+name+"-"+width,{
     body:await page.screenshot({fullPage:true,animations:"disabled"}),
     contentType:"image/png"
    });
   }
  }

  assertNoRuntimeErrors(page);
 });
}
