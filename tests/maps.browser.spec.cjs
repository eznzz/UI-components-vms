const {test,expect}=require("@playwright/test");
test("map selection and object summary",async({page})=>{
 const errors=[];page.on("pageerror",e=>errors.push(e.message));await page.goto("/maps/");
 await page.locator("#markers button").first().click();await expect(page.locator("#object-title")).toHaveText("Station A");
 await expect(page.locator("#summary")).toBeVisible();await page.locator("#summary [data-actions] button").first().click();
 await expect(page.locator("#action-feedback")).toContainText("history");await expect(page.locator("#history-dialog")).toBeVisible();await page.locator("#history-cancel").click();await page.locator("#summary [data-close]").click();
 await expect(page.locator("#summary")).toBeHidden();await expect(page.locator("#markers button").first()).toBeFocused();expect(errors).toEqual([]);
});
test("map interface theme and basemap independent",async({page})=>{
 await page.goto("/maps/");await page.locator("#basemap").selectOption("dark");
 const before=await page.locator("#theme").getAttribute("aria-pressed");await page.locator("#theme").click();
 await expect(page.locator("#theme")).toHaveAttribute("aria-pressed",String(before!=="true"));await expect(page.locator("#demo-map")).toHaveAttribute("data-basemap","dark");
});
// Compare pixels within the same browser/run; no platform-specific golden images.
// SVG descendants may retain geometry even when an ancestor has display:none.
async function pixelDiff(page,a,b){
 return page.evaluate(async ({a,b})=>{
  async function decode(data){const image=new Image();image.src="data:image/png;base64,"+data;await image.decode();const canvas=document.createElement("canvas");canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;const ctx=canvas.getContext("2d");ctx.drawImage(image,0,0);return {width:canvas.width,height:canvas.height,pixels:ctx.getImageData(0,0,canvas.width,canvas.height).data};}
  const x=await decode(a),y=await decode(b);if(x.width!==y.width||x.height!==y.height)throw Error("Map screenshot dimensions changed");
  let changed=0;for(let i=0;i<x.pixels.length;i+=4){if(x.pixels[i]!==y.pixels[i]||x.pixels[i+1]!==y.pixels[i+1]||x.pixels[i+2]!==y.pixels[i+2]||x.pixels[i+3]!==y.pixels[i+3])changed++;}
  return changed;
 },{a:a.toString("base64"),b:b.toString("base64")});
}
// Spatial localization for failed exact comparisons; no threshold or tolerance.
async function diffRegion(page,a,b){
 return page.evaluate(async ({a,b})=>{
  async function pixels(src){const im=new Image();im.src="data:image/png;base64,"+src;await im.decode();const c=document.createElement("canvas");c.width=im.naturalWidth;c.height=im.naturalHeight;const ctx=c.getContext("2d");ctx.drawImage(im,0,0);return {w:c.width,p:ctx.getImageData(0,0,c.width,c.height).data};}
  const x=await pixels(a),y=await pixels(b);let minX=Infinity,minY=Infinity,maxX=-1,maxY=-1,maxChannelDelta=0;const buckets={};
  for(let i=0;i<x.p.length;i+=4){let delta=0;for(let j=0;j<4;j++)delta=Math.max(delta,Math.abs(x.p[i+j]-y.p[i+j]));if(!delta)continue;const px=(i/4)%x.w,py=Math.floor(i/4/x.w);minX=Math.min(minX,px);minY=Math.min(minY,py);maxX=Math.max(maxX,px);maxY=Math.max(maxY,py);maxChannelDelta=Math.max(maxChannelDelta,delta);const k=Math.floor(px/64)+","+Math.floor(py/64);buckets[k]=(buckets[k]||0)+1;}
  return {bounds:maxX<0?null:{minX,minY,maxX,maxY},maxChannelDelta,buckets};
 },{a:a.toString("base64"),b:b.toString("base64")});
}
for(const [control,group,other] of [["tracks","route-layer","zone-layer"],["zones","zone-layer","route-layer"]]){
 test("SVG layer "+group+" hides and restores",async({page},testInfo)=>{
  await page.setViewportSize({width:1280,height:900});
  await page.goto("/maps/");
  const toggle=page.locator("#"+control),layer=page.locator("#"+group),otherLayer=page.locator("#"+other),scene=page.locator("#scene");
  // Stabilize fonts and isolate the spatial SVG from HTML marker labels and focus rings.
  // The full map UI is still captured separately by the manifest/fullscreen visual reviews.
  await page.evaluate(()=>document.fonts.ready);
  const svg=scene.locator("#base-svg");
  // Use the actual public fullscreen implementation, not forced test layout.
  await page.locator("#fullscreen").click();await expect(page.locator("#demo-map")).toHaveAttribute("data-expanded","true");
  // Keep the spatial capture mask stable throughout the whole test. Do not
  // install/remove screenshot styles or scroll the SVG on every frame.
  await page.addStyleTag({content:"html{scroll-behavior:auto!important} #markers,#demo-map .umds-map-controls,#demo-map .umds-map-attribution,#map-tooltip{visibility:hidden!important} #scene,#scene *{transition:none!important;animation:none!important}"});
  await page.evaluate(()=>{window.scrollTo(0,0);document.activeElement?.blur();});
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  const bounds=await svg.boundingBox();expect(bounds).not.toBeNull();
  const clip={x:Math.ceil(bounds.x),y:Math.ceil(bounds.y),width:Math.floor(bounds.x+bounds.width)-Math.ceil(bounds.x),height:Math.floor(bounds.y+bounds.height)-Math.ceil(bounds.y)};
  expect(clip.width).toBeGreaterThan(0);expect(clip.height).toBeGreaterThan(0);
  expect(clip.y+clip.height).toBeLessThanOrEqual(900);
  const shot={animations:"allow",caret:"initial",scale:"css",clip};
  const observations={};
  async function capture(name){
   await page.evaluate(()=>{window.scrollTo(0,0);document.activeElement?.blur();});
   observations[name]=await svg.evaluate(el=>{
    const rect=node=>{const r=node.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height};};
    const matrix=node=>{const m=node.getScreenCTM();return m?{a:m.a,b:m.b,c:m.c,d:m.d,e:m.e,f:m.f}:null;};
    return {rect:rect(el),scene:rect(el.parentElement),scrollX:window.scrollX,scrollY:window.scrollY,dpr:devicePixelRatio,transform:getComputedStyle(el.parentElement).transform,matrix:matrix(el),roots:[...el.parentElement.querySelectorAll("svg.umds-map-spatial-layer")].map(s=>({id:s.id,rect:rect(s),matrix:matrix(s)})),groups:[...el.parentElement.querySelectorAll("svg g[id]")].map(g=>({id:g.id,display:getComputedStyle(g).display,rect:rect(g),matrix:matrix(g)}))};
   });
   await page.evaluate(async()=>{await document.fonts.ready;await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));});
   let previous=await page.screenshot(shot);
   for(let attempt=0;attempt<6;attempt++){
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
    const current=await page.screenshot(shot);
    if(await pixelDiff(page,previous,current)===0){await testInfo.attach(group+"-"+name,{body:current,contentType:"image/png"});return current;}
    previous=current;
   }
   await testInfo.attach(group+"-"+name+"-unstable",{body:previous,contentType:"image/png"});
   throw Error("SVG rendering did not stabilize: "+group+" / "+name);
  }
  await expect(toggle).toBeChecked();await expect(layer).toHaveAttribute("data-visible","true");await expect(layer).toHaveCSS("display","inline");await expect(otherLayer).toHaveCSS("display","inline");
  await page.mouse.move(0,0);
  const visible=await capture("visible");
  await toggle.uncheck();await expect(toggle).not.toBeChecked();await expect(layer).toHaveAttribute("data-visible","false");await expect(layer).toHaveAttribute("display","none");await expect(layer).toHaveCSS("display","none");await expect(otherLayer).toHaveCSS("display","inline");
  await page.mouse.move(0,0);
  const hidden=await capture("hidden");
  // First exercise the real UI without test-only DOM surgery.
  await toggle.check();await expect(toggle).toBeChecked();await expect(layer).toHaveAttribute("data-visible","true");await expect(layer).toHaveAttribute("display","inline");await expect(layer).toHaveCSS("display","inline");await expect(otherLayer).toHaveCSS("display","inline");
  await page.mouse.move(0,0);
  const restoredByToggle=await capture("restored-by-toggle");
  await toggle.uncheck();await expect(toggle).not.toBeChecked();await expect(layer).toHaveAttribute("data-visible","false");await expect(layer).toHaveAttribute("display","none");await expect(layer).toHaveCSS("display","none");
  await page.mouse.move(0,0);
  const hiddenAgain=await capture("hidden-again");
  // An independent reference: remove precisely this group from the rendered scene.
  // Keep the same live DOM node and restore its original position before toggling.
  const slot=await layer.evaluateHandle(el=>{const slot=document.createComment("layer QA reference");el.replaceWith(slot);return {el,slot};});
  let removed;
  try{await expect(layer).toHaveCount(0);removed=await capture("removed-reference");}
  finally{await slot.evaluate(({el,slot})=>slot.replaceWith(el));await slot.dispose();}
  await toggle.check();await expect(toggle).toBeChecked();await expect(layer).toHaveAttribute("data-visible","true");await expect(layer).toHaveAttribute("display","inline");await expect(layer).toHaveCSS("display","inline");await expect(otherLayer).toHaveCSS("display","inline");
  await page.mouse.move(0,0);
  const restored=await capture("restored");
  for(const [name,obs] of Object.entries(observations)){expect(obs.rect,"SVG viewport geometry: "+name).toEqual(observations.visible.rect);expect(obs.matrix,"SVG viewport transform: "+name).toEqual(observations.visible.matrix);expect(obs.roots,"All independent spatial roots: "+name).toEqual(observations.visible.roots);}
  const differences={
   hide:await pixelDiff(page,visible,hidden),
   toggleRestore:await pixelDiff(page,visible,restoredByToggle),
   secondHide:await pixelDiff(page,hidden,hiddenAgain),
   removedReference:await pixelDiff(page,hidden,removed),
   reinsertRestore:await pixelDiff(page,visible,restored)
  };
  const regions={toggleRestore:await diffRegion(page,visible,restoredByToggle),secondHide:await diffRegion(page,hidden,hiddenAgain),removedReference:await diffRegion(page,hidden,removed),reinsertRestore:await diffRegion(page,visible,restored)};
  await testInfo.attach(group+"-diagnostics",{body:JSON.stringify({observations,differences,regions},null,2),contentType:"application/json"});
  if(Object.entries(differences).some(([key,value])=>key!=="hide"&&value!==0))console.log("SVG diagnostics",JSON.stringify({group,clip,observations,differences,regions}));
  expect(differences.hide,"Hiding a layer must visibly change the map").toBeGreaterThan(100);
  expect.soft(differences.toggleRestore,"Ordinary UI toggle must restore the original pixels").toBe(0);
  expect.soft(differences.secondHide,"Repeated hiding must produce the same pixels").toBe(0);
  expect.soft(differences.removedReference,"Hidden layer must render exactly as if removed").toBe(0);
  expect(differences.reinsertRestore,"Restoring a layer must restore the original pixels").toBe(0);
 });
}
test("map filtering and registry",async({page})=>{
 await page.goto("/maps/");await page.locator("#filter").selectOption("warning");await expect(page.locator("#count")).toHaveText("Объектов: 1");
 await expect(page.locator("#markers button:visible")).toHaveCount(1);await page.locator("#open-registry").click();await expect(page.locator("#registry button:visible")).toHaveCount(1);
 await page.locator("#registry button:visible").click();await expect(page.locator("#object-title")).toHaveText("Event C");
 await page.locator("#filter").selectOption("offline");await expect(page.locator("#summary")).toBeHidden();
 await page.locator("#filter").selectOption("all");await expect(page.locator("#markers button:visible")).toHaveCount(5);
});
test("map timeline and states",async({page})=>{
 await page.goto("/maps/");await page.locator("#time").fill("1");await expect(page.locator("#time-label")).toHaveText("12:15");
 for(const state of ["loading","empty","error","offline"]){await page.locator("#state").selectOption(state);await expect(page.locator("#map-state")).toBeVisible();}
 await page.locator("#state").selectOption("ready");await expect(page.locator("#map-state")).toBeHidden();
});
test("fullscreen retains object selection and layers",async({page})=>{await page.goto("/maps/");await page.locator("#markers button").first().click();await page.locator("#basemap").selectOption("gray");await page.locator("#tracks").uncheck();await page.locator("#zoom-in").click();const transform=await page.locator("#scene").getAttribute("style");await page.locator("#fullscreen").click();await expect(page.locator("#demo-map")).toHaveAttribute("data-expanded","true");await expect(page.locator("#summary")).toBeVisible();await expect(page.locator("#object-title")).toHaveText("Station A");await expect(page.locator("#basemap")).toHaveValue("gray");await expect(page.locator("#tracks")).not.toBeChecked();await expect(page.locator("#route-layer")).toHaveCSS("display","none");await expect(page.locator("#scene")).toHaveAttribute("style",transform);await page.locator("#fullscreen").click();await expect(page.locator("#demo-map")).toHaveAttribute("data-expanded","false");await expect(page.locator("#fullscreen")).toBeFocused();});
test("forced viewport fallback, escape and safe text",async({page})=>{await page.goto("/maps/");await page.evaluate(()=>{const c=document.createElement("div"),b=document.createElement("button");c.append(b);document.body.append(c);window.fallback=UMDSMap.fullscreen(c,b,{native:false});b.id="fallback-button";b.focus();window.fallback.enter();});await expect(page.locator("#fallback-button")).toBeFocused();await page.keyboard.press("Escape");expect(await page.evaluate(()=>window.fallback.expanded)).toBe(false);await expect(page.locator("#fallback-button")).toBeFocused();expect(await page.evaluate(()=>document.querySelector("main").inert)).toBe(false);await page.evaluate(()=>{const panel=document.querySelector("#summary");UMDSMap.objectSummary(panel).show({title:"<img src=x>",fields:[{label:"Test",value:"<script>"}]});});await expect(page.locator("#object-title")).toHaveText("<img src=x>");await expect(page.locator("#summary img")).toHaveCount(0);});
for(const width of [320,360,375,390,428,600,768,1024,1280,1440,1920])test("map responsive "+width,async({page})=>{await page.setViewportSize({width,height:900});await page.goto("/maps/");expect(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)).toBeLessThanOrEqual(1);await page.locator("#open-registry").click();await page.locator("#registry button").first().click();await expect(page.locator("#summary")).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)).toBeLessThanOrEqual(1);});

for(const dark of [false,true])test("map manifest roles "+(dark?"dark":"light"),async({page},info)=>{await page.addInitScript(d=>localStorage.setItem("umds-theme",d?"dark":"light"),dark);for(const width of [390,1280]){await page.setViewportSize({width,height:900});await page.goto("/maps/");await expect(page.locator(".site-header")).toBeVisible();await expect(page.locator(".layout .toc")).toBeVisible();await expect(page.locator("link[href*='family=Inter']")).toHaveCount(1);await expect(page.locator("link[href*='font-awesome/6.5.2']")).toHaveCount(1);await expect(page.locator("#fullscreen .fa-expand")).toHaveCount(1);await expect(page.locator("#basemap")).toHaveCSS("min-height","40px");await expect(page.locator("#basemap")).toHaveCSS("font-size","14px");await expect(page.locator("#demo-map")).toHaveCSS("font-weight","400");await page.locator("#open-registry").click();await page.locator("#registry button").first().click();await expect(page.locator("#summary .data-table")).toBeVisible();await expect(page.locator("#object-title")).toHaveCSS("font-size","17px");await expect(page.locator("#object-title")).toHaveCSS("font-weight","600");await expect(page.locator("#object-title")).toHaveCSS("line-height","24px");expect(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)).toBeLessThanOrEqual(1);await info.attach((dark?"dark":"light")+"-"+width,{body:await page.screenshot({fullPage:true,animations:"disabled"}),contentType:"image/png"});}});

for(const dark of [false,true])test("map fullscreen visual review "+(dark?"dark":"light"),async({page},info)=>{await page.addInitScript(d=>localStorage.setItem("umds-theme",d?"dark":"light"),dark);for(const width of [390,1280]){await page.setViewportSize({width,height:900});await page.goto("/maps/");await page.evaluate(()=>document.fonts.ready);await expect(page.locator("#demo-map")).toHaveCSS("box-shadow","none");await info.attach("map-"+width,{body:await page.locator("#demo-map").screenshot({animations:"disabled"}),contentType:"image/png"});await page.locator("#open-registry").click();await page.locator("#registry button").first().click();await page.locator("#fullscreen").click();await expect(page.locator("#demo-map")).toHaveAttribute("data-expanded","true");await expect(page.locator("#summary")).toBeVisible();await info.attach("fullscreen-"+width,{body:await page.screenshot({animations:"disabled"}),contentType:"image/png"});await page.locator("#fullscreen").click();}});

test("fullscreen overlays never resize canvas and history stays inside map",async({page},info)=>{
 await page.setViewportSize({width:1280,height:900});await page.goto("/maps/");await page.locator("#fullscreen").click();await expect(page.locator("#demo-map")).toHaveAttribute("data-expanded","true");
 const before=await page.locator("#canvas").boundingBox();await page.locator("#open-registry").click();await expect(page.locator("#object-registry")).toBeVisible();expect(await page.locator("#canvas").boundingBox()).toEqual(before);
 await page.locator("#object-search").fill("Station");await expect(page.locator("#registry button:visible")).toHaveCount(1);await page.locator("#registry button:visible").click();await expect(page.locator("#summary")).toBeVisible();expect(await page.locator("#canvas").boundingBox()).toEqual(before);
 await page.locator("#history-mode").click();await expect(page.locator("#history-dialog")).toBeVisible();await page.locator("#history-from").fill("2026-11-30T13:00");await page.locator("#history-form button[type=submit]").click();await expect(page.locator("#history-error")).not.toBeEmpty();await page.locator("#history-from").fill("2026-11-30T12:00");await page.locator("#history-form button[type=submit]").click();await expect(page.locator("#demo-map")).toHaveAttribute("data-mode","history");
 await page.locator("#open-tools").click();await expect(page.locator("#map-tools")).toBeVisible();await page.locator("#layer-opacity").fill("50");await expect(page.locator("#zone-layer")).toHaveCSS("opacity","0.5");await page.locator("#measure-map").click();await expect(page.locator("#measure-result")).toHaveText("50 усл. ед.");await info.attach("fullscreen-tools",{body:await page.screenshot({animations:"disabled"}),contentType:"image/png"});
 await page.keyboard.press("Escape");await expect(page.locator("#map-tools")).toBeHidden();await expect(page.locator("#demo-map")).toHaveAttribute("data-expanded","true");await page.locator("#fullscreen").click();
});

test("selected object survives internal tools and fit controls",async({page})=>{
 await page.setViewportSize({width:1280,height:900});await page.goto("/maps/");await page.locator("#fullscreen").click();
 const canvas=await page.locator("#canvas").boundingBox();const marker=page.locator("#markers button").first();
 await marker.click();await expect(marker).toHaveAttribute("aria-pressed","true");await page.locator("#open-tools").click();
 await expect(page.locator("#summary")).toBeHidden();await expect(marker).toHaveAttribute("aria-pressed","true");
 await page.locator("#fit-selection").click();await expect(page.locator("#tool-feedback")).toContainText("Station A");await expect(page.locator("#scene")).toHaveCSS("transform","matrix(1.5, 0, 0, 1.5, 0, 0)");
 await page.locator("#fit-all").click();await expect(page.locator("#scene")).toHaveCSS("transform","none");expect(await page.locator("#canvas").boundingBox()).toEqual(canvas);
 await page.locator("#follow-map").click();await expect(page.locator("#follow-map")).toHaveAttribute("aria-pressed","true");await page.locator("#filter").selectOption("offline");
 await expect(marker).toHaveAttribute("aria-pressed","false");await expect(page.locator("#follow-map")).toHaveAttribute("aria-pressed","false");
 await page.keyboard.press("Escape");await expect(page.locator("#map-tools")).toBeHidden();await expect(page.locator("#demo-map")).toHaveAttribute("data-expanded","true");
});
