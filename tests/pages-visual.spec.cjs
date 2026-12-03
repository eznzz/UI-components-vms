const {test,expect}=require("@playwright/test");

const BASE=new URL(process.env.UMDS_PAGES_BASE_URL||"https://eznzz.github.io/UMDS-kit/");
const ORIGIN=BASE.origin;
const PREFIX=BASE.pathname.replace(/\/$/,"");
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

// Keep ordinary full-page images; for oversized documents capture actual
// visible viewports. No off-screen clip coordinates or viewport resizing.
async function capturePage(page,info,name){
 const dimensions=await page.evaluate(()=>{
  const root=document.documentElement,body=document.body,grid=document.querySelector(".page,#main-content");
  const rect=el=>{const r=el.getBoundingClientRect();return {top:r.top+scrollY,bottom:r.bottom+scrollY,height:r.height,width:r.width};};
  const items=grid?[...grid.children].filter(el=>!el.classList.contains("umds-liquid-sheet")).flatMap(el=>el.classList.contains("umds-dashboard-chart-grid")?[...el.children]:[el]):[];
  return {url:location.href,width:root.scrollWidth,height:root.scrollHeight,viewportWidth:root.clientWidth,viewportHeight:root.clientHeight,dpr:devicePixelRatio,x:scrollX,y:scrollY,grid:grid?{...rect(grid),rows:getComputedStyle(grid).gridTemplateRows.split(/\\s+/).length,items:items.map(el=>({id:el.id||el.className,...rect(el),rowStart:getComputedStyle(el).gridRowStart,rowEnd:getComputedStyle(el).gridRowEnd}))}:null};
 });
 await info.attach(name+"-capture-geometry",{body:Buffer.from(JSON.stringify(dimensions,null,2)),contentType:"application/json"});
 const limit=30000/Math.max(1,dimensions.dpr);
 if(dimensions.width<=limit&&dimensions.height<=limit){
  await info.attach(name,{body:await page.screenshot({fullPage:true,animations:"disabled",scale:"css"}),contentType:"image/png"});
  return;
 }
 const original=await page.evaluate(()=>{
  const root=document.documentElement;
  const previous={value:root.style.getPropertyValue("scroll-behavior"),priority:root.style.getPropertyPriority("scroll-behavior"),x:scrollX,y:scrollY};
  root.style.setProperty("scroll-behavior","auto","important");
  return previous;
 });
 const segments=[];
 const stepY=Math.max(1,dimensions.viewportHeight-160);
 const stepX=Math.max(1,dimensions.viewportWidth-32);
 const offsets=(extent,viewport,step)=>{
  const last=Math.max(0,extent-viewport),out=[0];
  for(let n=step;n<last;n+=step)out.push(n);
  if(last>0)out.push(last);
  return out;
 };
 const ys=offsets(dimensions.height,dimensions.viewportHeight,stepY);
 const xs=offsets(dimensions.width,dimensions.viewportWidth,stepX);
 try{
  for(const y of ys){
   for(const x of xs){
    const actual=await page.evaluate(async({x,y})=>{
     window.scrollTo({left:x,top:y,behavior:"instant"});
     await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
     const root=document.documentElement;
     return {x:scrollX,y:scrollY,width:root.clientWidth,height:root.clientHeight,documentWidth:root.scrollWidth,documentHeight:root.scrollHeight};
    },{x,y});
    expect(Math.abs(actual.x-x),name+" horizontal scroll").toBeLessThanOrEqual(1);
    expect(Math.abs(actual.y-y),name+" vertical scroll").toBeLessThanOrEqual(1);
    expect(actual.documentHeight,name+" stable document height").toBe(dimensions.height);
    expect(actual.documentWidth,name+" stable document width").toBe(dimensions.width);
    const part=String(segments.length+1).padStart(3,"0");
    const attachment=name+"-part-"+part+"-x"+actual.x+"-y"+actual.y;
    await info.attach(attachment,{body:await page.screenshot({animations:"disabled",scale:"css"}),contentType:"image/png"});
    segments.push({...actual,attachment});
   }
  }
  // Verify contiguous horizontal and vertical coverage including the last pixel.
  for(const y of ys){
   const row=segments.filter(s=>Math.abs(s.y-y)<=1).sort((a,b)=>a.x-b.x);
   let right=0;
   for(const s of row){expect(s.x,name+" horizontal coverage").toBeLessThanOrEqual(right+1);right=Math.max(right,s.x+s.width);}
   expect(right,name+" right edge").toBeGreaterThanOrEqual(dimensions.width-1);
  }
  let bottom=0;
  for(const y of ys){const s=segments.find(v=>Math.abs(v.y-y)<=1);expect(s.y,name+" vertical coverage").toBeLessThanOrEqual(bottom+1);bottom=Math.max(bottom,s.y+s.height);}
  expect(bottom,name+" bottom edge").toBeGreaterThanOrEqual(dimensions.height-1);
 }finally{
  await info.attach(name+"-segments",{body:Buffer.from(JSON.stringify(segments,null,2)),contentType:"application/json"});
  await page.evaluate(previous=>{
   const root=document.documentElement;
   window.scrollTo({left:previous.x,top:previous.y,behavior:"instant"});
   if(previous.value)root.style.setProperty("scroll-behavior",previous.value,previous.priority);
   else root.style.removeProperty("scroll-behavior");
  },original);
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
  if(url.origin===ORIGIN&&response.status()>=400){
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
   await expect(page.locator("#adv-auto-input")).toBeVisible();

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

 const auto=page.locator("#adv-auto-input");
 await auto.fill("Aur");
 await expect(auto).toHaveAttribute("aria-expanded","true");
 await capturePage(page,info,"pages-picker-open");
 await page.locator("#adv-auto-input").press("Escape");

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
  // Oversized documents may need dozens of viewport captures.
  test.setTimeout(240000);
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

if(process.env.UMDS_CANDIDATE_VISUAL==="1"){
 for(const theme of ["light","dark"]){
  for(const width of [390,1440]){
   test("Candidate Pietra and Side Sheet "+theme+" "+width,async({page},info)=>{
    await page.setViewportSize({width,height:900});
    await page.addInitScript(theme=>{
     localStorage.setItem("umds-theme",theme);
     localStorage.setItem("umds-preferences:demo",JSON.stringify({theme,typography:"standard",appearance:"liquid",wallpaper:"pietra"}));
    },theme);
    await openPage(page,"/");
    await expect(page.locator("body")).toHaveAttribute("data-umds-wallpaper","pietra");
    await expect(page.locator("body")).toHaveAttribute("data-umds-appearance","liquid");
    await capturePage(page,info,"candidate-pietra-dashboard-"+theme+"-"+width);
    if(width<768){
     if(await page.locator("body").getAttribute("data-liquid-capable")==="true"){
      const burger=page.locator("#umdsMobileBurger"),bell=page.locator(".umds-mobile-notifications");
      const material=el=>{const s=getComputedStyle(el);return {background:s.backgroundColor,image:s.backgroundImage,rim:s.boxShadow,radius:s.borderTopLeftRadius};};
      expect(await bell.evaluate(material)).toEqual(await burger.evaluate(material));
      await expect(page.locator(".umds-mobile-header,.umds-mobile-brand")).toHaveCount(0);
      await expect(bell).toHaveCSS("border-top-width","0px");await expect(burger).toHaveCSS("border-top-width","0px");
      await expect(bell.locator("[data-umds-count]")).toBeVisible();
     }
     await page.locator("#umdsMobileBurger").click();
     await info.attach("candidate-mobile-menu-"+theme,{body:await page.screenshot({animations:"disabled"}),contentType:"image/png"});
     await page.keyboard.press("Escape");
    }
    await openPage(page,"/components/?layout=unified");
    await page.locator("#side-sheet-demo-open").click();
    const sheet=page.locator("#side-sheet-demo");
    await expect(sheet).toBeVisible();
    await sheet.evaluate(async el=>{await Promise.all(el.getAnimations().map(a=>a.finished.catch(()=>{})));});const bounds=await sheet.boundingBox();
    expect(Math.abs(bounds.x+bounds.width-width)).toBeLessThanOrEqual(2);
    if(width<600)expect(Math.abs(bounds.width-width)).toBeLessThanOrEqual(2);
    await info.attach("candidate-side-sheet-"+theme+"-"+width,{body:await page.screenshot({animations:"disabled"}),contentType:"image/png"});
    await page.keyboard.press("Escape");
    await expect(sheet).toBeHidden();
    assertNoRuntimeErrors(page);
   });
  }
 }
}
