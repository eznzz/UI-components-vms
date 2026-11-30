const {test,expect}=require("@playwright/test");
async function mapMenu(page,id,scope=page){const loc=key=>scope===page?page.locator("#"+key):scope.locator('[data-map-part="'+key+'"]');if(!await loc("map-context-menu").isVisible())await loc("map-context-trigger").click();await loc(id).click();}
async function openFilters(page,scope=page){const loc=key=>scope===page?page.locator("#"+key):scope.locator('[data-map-part="'+key+'"]');if(!await loc("map-filters").isVisible())await mapMenu(page,"map-filter-toggle",scope);}
async function closeFilters(page,scope=page){const loc=scope===page?page.locator("#map-filters"):scope.locator('[data-map-part="map-filters"]');if(await loc.isVisible())await loc.locator("[data-dismiss=map-filters]").click();}

test("map selection and object summary",async({page})=>{
 const errors=[];page.on("pageerror",e=>errors.push(e.message));await page.goto("/maps/");
 await page.locator("#markers button[data-object-id=OBJ-01]").click();await expect(page.locator("#object-title")).toHaveText("Station A");
 await expect(page.locator("#summary")).toBeVisible();await page.locator("#summary [data-actions] button").first().click();
 await expect(page.locator("#action-feedback")).toContainText("history");await expect(page.locator("#history-dialog")).toBeVisible();await page.locator("#history-cancel").click();await page.locator("#summary [data-close]").click();
 await expect(page.locator("#summary")).toBeHidden();await expect(page.locator("#markers button[data-object-id=OBJ-01]")).toBeFocused();expect(errors).toEqual([]);
});
test("map interface theme and basemap independent",async({page})=>{
 await page.goto("/maps/");await openFilters(page);await page.locator("#basemap").selectOption("dark");
 await closeFilters(page);const before=await page.locator("#theme").getAttribute("aria-pressed");await page.locator("#theme").click();
 await expect(page.locator("#theme")).toHaveAttribute("aria-pressed",String(before!=="true"));await expect(page.locator("#demo-map")).toHaveAttribute("data-basemap","dark");
});
// Exact comparison of the actual displayed viewport AND its opaque Canvas backing pixels.
async function pixelDiff(page,a,b){return page.evaluate(async({a,b})=>{async function decode(src){const im=new Image();im.src=src;await im.decode();const c=document.createElement("canvas");c.width=im.naturalWidth;c.height=im.naturalHeight;const ctx=c.getContext("2d");ctx.drawImage(im,0,0);return {w:c.width,h:c.height,p:ctx.getImageData(0,0,c.width,c.height).data};}const x=await decode(a),y=await decode(b);if(x.w!==y.w||x.h!==y.h)throw Error("Pixel geometry changed");let count=0;for(let i=0;i<x.p.length;i+=4){if(x.p[i]!==y.p[i]||x.p[i+1]!==y.p[i+1]||x.p[i+2]!==y.p[i+2]||x.p[i+3]!==y.p[i+3])count++;}return count;},{a,b});}
const dataURL=b=>"data:image/png;base64,"+b.toString("base64");
for(const [control,id,other] of [["tracks","routes","zones"],["zones","zones","routes"]])test("Spatial layer "+id+" hides and restores exactly",async({page},info)=>{
 await page.setViewportSize({width:1280,height:900});await page.goto("/maps/");await expect(page.locator("#demo-map")).toHaveAttribute("data-engine","leaflet-canvas");await page.locator("#fullscreen").click();
 await expect(page.locator("#demo-map")).toHaveAttribute("data-expanded","true");await page.evaluate(()=>document.fonts.ready);
 await page.addStyleTag({content:"#markers,#demo-map .umds-map-attribution,#demo-map .leaflet-control-container,#map-tooltip{visibility:hidden!important}"});
 await page.evaluate(async()=>{UMDSMapDemo.resize();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));document.activeElement?.blur();});
 const raster=page.locator("#map-raster"),box=await raster.boundingBox();expect(box).not.toBeNull();
 const clip={x:Math.ceil(box.x),y:Math.ceil(box.y),width:Math.floor(box.x+box.width)-Math.ceil(box.x),height:Math.floor(box.y+box.height)-Math.ceil(box.y)};
 expect(clip.width).toBeGreaterThan(0);expect(clip.height).toBeGreaterThan(0);expect(clip.y+clip.height).toBeLessThanOrEqual(900);
 const originalView=await page.evaluate(()=>UMDSMapDemo.getView()),originalBox=await raster.boundingBox(),originalOther=await page.evaluate(id=>UMDSMapDemo.getLayer(id),other);
 const toggle=page.locator("#"+control),shots={};
 // Spatial comparison excludes transient and control chrome, just as the accepted baseline; actual controls remain usable between captures.
 const mask=await page.addStyleTag({content:"/* Spatial capture mask, initially inactive. */"});
 async function setVisible(visible){await openFilters(page);await (visible?toggle.check():toggle.uncheck());await closeFilters(page);}
 async function state(visible){await expect(toggle).toHaveJSProperty("checked",visible);expect(await page.evaluate(id=>UMDSMapDemo.getLayer(id)?.visible,id)).toBe(visible);}
 async function capture(name){await page.mouse.move(0,0);await mask.evaluate(el=>el.textContent="#demo-map .umds-map-controls,#demo-map .umds-map-fullscreen{visibility:hidden!important}");try{await page.evaluate(async()=>{document.activeElement?.blur();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));});expect(await raster.boundingBox()).toEqual(originalBox);expect(await page.evaluate(()=>UMDSMapDemo.getView())).toEqual(originalView);expect(await page.evaluate(id=>UMDSMapDemo.getLayer(id),other)).toEqual(originalOther);
  const buffer=await raster.evaluate(c=>c.toDataURL("image/png")),screen=dataURL(await page.screenshot({animations:"allow",caret:"initial",scale:"css",clip}));const next=dataURL(await page.screenshot({animations:"allow",caret:"initial",scale:"css",clip}));expect(await pixelDiff(page,screen,next),"Consecutive displayed frames must match").toBe(0);
  await info.attach(id+"-"+name,{body:Buffer.from(screen.split(",")[1],"base64"),contentType:"image/png"});shots[name]={buffer,screen};}finally{await mask.evaluate(el=>el.textContent="");}}
 await setVisible(true);await state(true);await capture("visible");await setVisible(false);await state(false);await capture("hidden");await setVisible(true);await state(true);await capture("restored-by-toggle");await setVisible(false);await state(false);await capture("hidden-again");
 const removed=await page.evaluate(id=>UMDSMapDemo.removeLayer(id),id);expect(await page.evaluate(id=>UMDSMapDemo.getLayer(id),id)).toBeNull();
 try{await capture("removed-reference");}finally{await page.evaluate(({id,removed})=>UMDSMapDemo.setLayer(id,removed),{id,removed});}
 await setVisible(true);await state(true);await capture("restored");
 const differences={};for(const type of ["buffer","screen"]){const diff=(a,b)=>pixelDiff(page,shots[a][type],shots[b][type]);differences[type]={hide:await diff("visible","hidden"),toggleRestore:await diff("visible","restored-by-toggle"),secondHide:await diff("hidden","hidden-again"),removedReference:await diff("hidden","removed-reference"),reinsertRestore:await diff("visible","restored")};}
 await info.attach(id+"-diagnostics",{body:JSON.stringify({clip,originalView,differences},null,2),contentType:"application/json"});console.log("Spatial layer diagnostics",JSON.stringify({id,differences}));
 for(const [type,d] of Object.entries(differences)){expect(d.hide,type+" hide changes pixels").toBeGreaterThan(100);expect.soft(d.toggleRestore,type+" ordinary restore").toBe(0);expect.soft(d.secondHide,type+" repeated hide").toBe(0);expect.soft(d.removedReference,type+" removed reference").toBe(0);expect.soft(d.reinsertRestore,type+" reinsert restore").toBe(0);}
});
test("map filtering and registry",async({page})=>{
 await page.goto("/maps/");await openFilters(page);await page.locator("#filter").selectOption("warning");await expect(page.locator("#count")).toHaveText("Объектов: 1");
 await expect(page.locator("#markers button:visible")).toHaveCount(1);await closeFilters(page);await mapMenu(page,"open-registry");await expect(page.locator("#registry button:visible")).toHaveCount(1);
 await page.locator("#registry button:visible").click();await expect(page.locator("#object-title")).toHaveText("Event C");
 await openFilters(page);await page.locator("#filter").selectOption("offline");await expect(page.locator("#summary")).toBeHidden();
 await openFilters(page);await page.locator("#filter").selectOption("all");await expect(page.locator("#count")).toHaveText("Объектов: 16");expect(await page.evaluate(()=>UMDSMapDemo.clusterCount())).toBe(12);await closeFilters(page);
});
test("map timeline and states",async({page})=>{
 await page.goto("/maps/");await expect(page.locator("#timeline")).toBeHidden();await mapMenu(page,"history-mode");await page.locator("#history-form button[type=submit]").click();await expect(page.locator("#timeline")).toBeVisible();await page.locator("#time").fill("1");await expect(page.locator("#time-label")).toHaveText("12:15");
 for(const state of ["loading","empty","error","offline"]){await page.locator("#state").selectOption(state);await expect(page.locator("#map-state")).toBeVisible();}
 await page.locator("#state").selectOption("ready");await expect(page.locator("#map-state")).toBeHidden();
});
test("fullscreen retains object selection and layers",async({page})=>{await page.goto("/maps/");await page.locator("#markers button[data-object-id=OBJ-01]").click();await openFilters(page);await page.locator("#basemap").selectOption("gray");await openFilters(page);await page.locator("#tracks").uncheck();await closeFilters(page);await page.locator("#zoom-in").click();const view=await page.evaluate(()=>UMDSMapDemo.getView());await page.locator("#fullscreen").click();await expect(page.locator("#demo-map")).toHaveAttribute("data-expanded","true");await expect(page.locator("#summary")).toBeVisible();await expect(page.locator("#object-title")).toHaveText("Station A");await expect(page.locator("#basemap")).toHaveValue("gray");await expect(page.locator("#tracks")).not.toBeChecked();expect(await page.evaluate(()=>UMDSMapDemo.getLayer("routes").visible)).toBe(false);await expect.poll(()=>page.evaluate(()=>UMDSMapDemo.getView().zoom)).toBe(view.zoom);await expect.poll(()=>page.evaluate(v=>Math.hypot(...UMDSMapDemo.getView().center.map((x,i)=>x-v.center[i])),view)).toBeLessThan(0.0001);await page.locator("#fullscreen").click();await expect(page.locator("#demo-map")).toHaveAttribute("data-expanded","false");await expect(page.locator("#fullscreen")).toBeFocused();});
test("forced viewport fallback, escape and safe text",async({page})=>{await page.goto("/maps/");await page.evaluate(()=>{const c=document.createElement("div"),b=document.createElement("button");c.append(b);document.body.append(c);window.fallback=UMDSMap.fullscreen(c,b,{native:false});b.id="fallback-button";b.focus();window.fallback.enter();});await expect(page.locator("#fallback-button")).toBeFocused();await page.keyboard.press("Escape");expect(await page.evaluate(()=>window.fallback.expanded)).toBe(false);await expect(page.locator("#fallback-button")).toBeFocused();expect(await page.evaluate(()=>document.querySelector("main").inert)).toBe(false);await page.evaluate(()=>{const panel=document.querySelector("#summary");UMDSMap.objectSummary(panel).show({title:"<img src=x>",fields:[{label:"Test",value:"<script>"}]});});await expect(page.locator("#object-title")).toHaveText("<img src=x>");await expect(page.locator("#summary img")).toHaveCount(0);});
for(const width of [320,360,375,390,428,600,768,1024,1280,1440,1920])test("map responsive "+width,async({page})=>{await page.setViewportSize({width,height:900});await page.goto("/maps/");expect(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)).toBeLessThanOrEqual(1);await mapMenu(page,"open-registry");await page.locator("#registry button").first().click();await expect(page.locator("#summary")).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)).toBeLessThanOrEqual(1);});

for(const dark of [false,true])test("map manifest roles "+(dark?"dark":"light"),async({page},info)=>{await page.addInitScript(d=>localStorage.setItem("umds-theme",d?"dark":"light"),dark);for(const width of [390,1280]){await page.setViewportSize({width,height:900});await page.goto("/maps/");await expect(page.locator(".site-header")).toBeVisible();await expect(page.locator(".layout .toc")).toBeVisible();await expect(page.locator("link[href*='family=Inter']")).toHaveCount(1);await expect(page.locator("link[href*='font-awesome/6.5.2']")).toHaveCount(1);await expect(page.locator("#fullscreen .fa-expand")).toHaveCount(1);await openFilters(page);await expect(page.locator("#basemap")).toHaveCSS("min-height","40px");await expect(page.locator("#basemap")).toHaveCSS("font-size","14px");await closeFilters(page);await expect(page.locator("#demo-map")).toHaveCSS("font-weight","400");await mapMenu(page,"open-registry");await page.locator("#registry button").first().click();await expect(page.locator("#summary .data-table")).toBeVisible();await expect(page.locator("#object-title")).toHaveCSS("font-size","17px");await expect(page.locator("#object-title")).toHaveCSS("font-weight","600");await expect(page.locator("#object-title")).toHaveCSS("line-height","24px");expect(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)).toBeLessThanOrEqual(1);await info.attach((dark?"dark":"light")+"-"+width,{body:await page.screenshot({fullPage:true,animations:"disabled"}),contentType:"image/png"});}});

for(const dark of [false,true])test("map fullscreen visual review "+(dark?"dark":"light"),async({page},info)=>{await page.addInitScript(d=>localStorage.setItem("umds-theme",d?"dark":"light"),dark);for(const width of [390,1280]){await page.setViewportSize({width,height:900});await page.goto("/maps/");await page.evaluate(()=>document.fonts.ready);await expect(page.locator("#demo-map")).toHaveCSS("box-shadow","none");await info.attach("map-"+width,{body:await page.locator("#demo-map").screenshot({animations:"disabled"}),contentType:"image/png"});await mapMenu(page,"open-registry");await page.locator("#registry button").first().click();await page.locator("#fullscreen").click();await expect(page.locator("#demo-map")).toHaveAttribute("data-expanded","true");await expect(page.locator("#summary")).toBeVisible();await info.attach("fullscreen-"+width,{body:await page.screenshot({animations:"disabled"}),contentType:"image/png"});await page.locator("#fullscreen").click();}});

test("fullscreen overlays never resize canvas and history stays inside map",async({page},info)=>{
 await page.setViewportSize({width:1280,height:900});await page.goto("/maps/");await page.locator("#fullscreen").click();await expect(page.locator("#demo-map")).toHaveAttribute("data-expanded","true");
 const before=await page.locator("#canvas").boundingBox();await mapMenu(page,"open-registry");await expect(page.locator("#object-registry")).toBeVisible();expect(await page.locator("#canvas").boundingBox()).toEqual(before);
 await page.locator("#object-search").fill("Station");await expect(page.locator("#registry button:visible")).toHaveCount(13);await page.locator("#object-search").fill("OBJ-01");await expect(page.locator("#registry button:visible")).toHaveCount(1);await page.locator("#registry button:visible").click();await expect(page.locator("#summary")).toBeVisible();expect(await page.locator("#canvas").boundingBox()).toEqual(before);
 await mapMenu(page,"history-mode");await expect(page.locator("#history-dialog")).toBeVisible();await page.locator("#history-from").fill("2026-11-30T13:00");await page.locator("#history-form button[type=submit]").click();await expect(page.locator("#history-error")).not.toBeEmpty();await page.locator("#history-from").fill("2026-11-30T12:00");await page.locator("#history-form button[type=submit]").click();await expect(page.locator("#demo-map")).toHaveAttribute("data-mode","history");
 await mapMenu(page,"open-tools");await expect(page.locator("#map-tools")).toBeVisible();await page.locator("#layer-opacity").fill("50");expect(await page.evaluate(()=>UMDSMapDemo.getLayer("zones").opacity)).toBe(0.5);await page.locator("#measure-map").click();await expect(page.locator("#measure-result")).toHaveText("1.11 km");await info.attach("fullscreen-tools",{body:await page.screenshot({animations:"disabled"}),contentType:"image/png"});
 await page.keyboard.press("Escape");await expect(page.locator("#map-tools")).toBeHidden();await expect(page.locator("#demo-map")).toHaveAttribute("data-expanded","true");await page.locator("#fullscreen").click();
});

test("selected object survives internal tools and fit controls",async({page})=>{
 await page.setViewportSize({width:1280,height:900});await page.goto("/maps/");await page.locator("#fullscreen").click();
 const canvas=await page.locator("#canvas").boundingBox();const marker=page.locator("#markers button[data-object-id=OBJ-01]");
 await marker.click();await expect(marker).toHaveAttribute("aria-pressed","true");await mapMenu(page,"open-tools");
 await expect(page.locator("#summary")).toBeHidden();await expect(marker).toHaveAttribute("aria-pressed","true");
 await page.locator("#fit-selection").click();await expect(page.locator("#tool-feedback")).toContainText("Station A");expect(await page.evaluate(()=>UMDSMapDemo.getView().zoom)).toBeGreaterThanOrEqual(15);
 await page.locator("#fit-all").click();expect(await page.evaluate(()=>UMDSMapDemo.getView().zoom)).toBeLessThanOrEqual(14);expect(await page.locator("#canvas").boundingBox()).toEqual(canvas);
 await page.locator("#follow-map").click();await expect(page.locator("#follow-map")).toHaveAttribute("aria-pressed","true");await openFilters(page);await page.locator("#filter").selectOption("offline");
 await expect(marker).toHaveCount(0);await expect(page.locator("#selection-feedback")).toContainText("Выберите");await expect(page.locator("#follow-map")).toHaveAttribute("aria-pressed","false");await closeFilters(page);await mapMenu(page,"open-tools");
 await page.keyboard.press("Escape");await expect(page.locator("#map-tools")).toBeHidden();await expect(page.locator("#demo-map")).toHaveAttribute("data-expanded","true");
});

test("local Leaflet engine, real projection, clustering and pan",async({page})=>{
 const errors=[];page.on("pageerror",e=>errors.push(e.message));const spatialRequests=[];page.on("request",r=>{if(/tile|leaflet.*https?:/i.test(r.url())&&!r.url().startsWith("http://127.0.0.1:8080"))spatialRequests.push(r.url());});
 await page.goto("/maps/");await expect(page.locator("#demo-map")).toHaveAttribute("data-engine","leaflet-canvas");expect(await page.evaluate(()=>L.version)).toBe("1.9.4");expect(await page.evaluate(()=>UMDSMapDemo.clusterCount())).toBe(12);
 await expect(page.locator("#markers .umds-leaflet-cluster")).toHaveCount(1);await expect(page.locator("#markers .umds-leaflet-cluster")).toHaveAttribute("aria-label","12 объектов, раскрыть группу");
 const before=await page.evaluate(()=>({v:UMDSMapDemo.getView(),p:UMDSMapDemo.project([0,0])}));await page.evaluate(()=>UMDSMapDemo.panBy([80,0]));const after=await page.evaluate(()=>({v:UMDSMapDemo.getView(),p:UMDSMapDemo.project([0,0])}));expect(after.v.center).not.toEqual(before.v.center);expect(Math.abs(after.p.x-before.p.x)).toBeGreaterThan(50);
 await page.locator("#reset").click();expect(await page.evaluate(()=>UMDSMapDemo.distance([0,0],[0,0]))).toBe(0);expect(spatialRequests).toEqual([]);expect(errors).toEqual([]);
});
test("history changes spatial route and preserves zero values",async({page})=>{
 await page.goto("/maps/");await mapMenu(page,"history-mode");await page.locator("#history-form button[type=submit]").click();await expect(page.locator("#demo-map")).toHaveAttribute("data-mode","history");await page.locator("#time").fill("0");expect(await page.evaluate(()=>UMDSMapDemo.getLayer("routes").points.length)).toBe(1);await page.locator("#waypoint-details").click();await expect(page.locator("#summary")).toContainText("0 kn");await expect(page.locator("#summary")).toContainText("0°");await page.locator("#summary [data-close]").click();await mapMenu(page,"live-mode");await expect(page.locator("#timeline")).toBeHidden();expect(await page.evaluate(()=>UMDSMapDemo.getLayer("routes").points.length)).toBe(4);
});
test("map context menu and zone cancel restore",async({page})=>{
 await page.goto("/maps/");await page.locator("#fullscreen").click();await page.locator("#map-context-trigger").click();await expect(page.locator("#map-context-menu")).toBeVisible();await page.locator("#map-context-menu [data-action=tools]").click();await expect(page.locator("#map-tools")).toBeVisible();const before=await page.evaluate(()=>UMDSMapDemo.getLayer("zones").points);await page.locator("#edit-zone").click();await page.locator("#zone-width").fill("50");expect(await page.evaluate(()=>UMDSMapDemo.getLayer("zones").points)).not.toEqual(before);await page.locator("#cancel-zone").click();expect(await page.evaluate(()=>UMDSMapDemo.getLayer("zones").points)).toEqual(before);
});

test("two mounted workspaces isolate IDs, controls, state and destroy/remount",async({page})=>{
 const errors=[];page.on("pageerror",e=>errors.push(e.message));await page.setViewportSize({width:1440,height:1000});await page.goto("/maps/");
 await page.evaluate(()=>{const h=document.createElement("section");h.id="second-host";h.style.width="520px";document.querySelector("main").append(h);window.second=UMDSMapCatalog.create(h);});
 const second=page.locator("#second-host .umds-map"),part=id=>second.locator('[data-map-part="'+id+'"]');
 await expect(second).toHaveAttribute("data-narrow","true");await expect(page.locator("#demo-map")).toHaveAttribute("data-narrow","false");
 expect(await page.evaluate(()=>{const ids=[...document.querySelectorAll("[id]")].map(e=>e.id);return ids.length===new Set(ids).size;})).toBe(true);
 expect(await page.evaluate(()=>{const root=second.root;return [...root.querySelectorAll("[for],[aria-controls],[aria-labelledby]")].every(e=>["for","aria-controls","aria-labelledby"].every(a=>!e.hasAttribute(a)||e.getAttribute(a).split(/\s+/).every(id=>root.contains(document.getElementById(id)))));})).toBe(true);
 await openFilters(page,second);await part("basemap").selectOption("dark");await part("tracks").uncheck();await part("filter").selectOption("warning");
 await expect(part("count")).toHaveText("Объектов: 1");await expect(page.locator("#count")).toHaveText("Объектов: 16");await expect(page.locator("#demo-map")).toHaveAttribute("data-basemap","light");
 expect(await page.evaluate(()=>[UMDSMapDemo.getLayer("routes").visible,second.engine.getLayer("routes").visible])).toEqual([true,false]);
 await closeFilters(page,second);await mapMenu(page,"open-registry",second);await part("registry").locator("button:visible").click();await expect(part("summary")).toHaveAttribute("data-placement","sheet");await expect(part("summary")).toContainText("Event C");await expect(page.locator("#summary")).toBeHidden();
 await page.evaluate(()=>{window.firstFrame=UMDSMapDemo.canvas.dataset.frame;second.destroy();second.destroy();});
 await expect(part("map-raster")).toHaveCount(0);expect(await page.evaluate(()=>UMDSMapWorkspace.get(document.querySelector("#second-host .umds-map")))).toBeNull();
 expect(await page.evaluate(()=>{const ids=[...document.querySelectorAll("[id]")].map(e=>e.id);return ids.length===new Set(ids).size;})).toBe(true);
 await page.evaluate(()=>{window.second=UMDSMapWorkspace.mount(document.querySelector("#second-host .umds-map"),{fixture:UMDSMapFixture});});
 await expect(part("count")).toHaveText("Объектов: 16");expect(await page.evaluate(()=>second.engine.getLayer("routes").visible)).toBe(true);expect(errors).toEqual([]);
});
test("fullscreen ownership and destruction restore document isolation",async({page})=>{
 await page.goto("/maps/");await page.evaluate(()=>{const h=document.createElement("section");h.id="other-map-host";document.querySelector("main").append(h);window.otherMap=UMDSMapCatalog.create(h);});
 await page.locator("#fullscreen").click();await expect(page.locator("#demo-map")).toHaveAttribute("data-expanded","true");
 expect(await page.evaluate(()=>document.querySelector("#other-map-host").inert)).toBe(true);
 await page.evaluate(()=>otherMap.part("fullscreen").click());expect(await page.evaluate(()=>otherMap.root.dataset.expanded==="true")).toBe(false);
 await page.keyboard.press("Escape");await expect(page.locator("#demo-map")).toHaveAttribute("data-expanded","false");
 expect(await page.evaluate(()=>document.querySelector("#other-map-host").inert)).toBe(false);
 await page.locator("#other-map-host [data-map-part=fullscreen]").click();await expect(page.locator("#other-map-host .umds-map")).toHaveAttribute("data-expanded","true");
 await page.evaluate(()=>otherMap.destroy());expect(await page.evaluate(()=>({overflow:document.body.style.overflow,primary:document.querySelector("#workspace").inert}))).toEqual({overflow:"",primary:false});
 await page.locator("#fullscreen").click();await expect(page.locator("#demo-map")).toHaveAttribute("data-expanded","true");await page.keyboard.press("Escape");
});
for(const size of [{width:320,height:480},{width:667,height:320}])test("compact fullscreen keeps map and essential controls reachable "+size.width,async({page},info)=>{
 await page.setViewportSize(size);await page.goto("/maps/");await page.locator("#fullscreen").click();await expect(page.locator("#demo-map")).toHaveAttribute("data-expanded","true");await expect(page.locator("#demo-map")).toHaveAttribute("data-compact","true");
 const canvas=await page.locator("#canvas").boundingBox();expect(canvas.height).toBeGreaterThan(100);expect(canvas.y+canvas.height).toBeLessThanOrEqual(size.height+1);
 for(const id of ["fullscreen","map-context-trigger","reset"])await expect(page.locator("#"+id)).toBeInViewport();await page.locator("#map-context-trigger").click();for(const id of ["open-registry","open-tools","map-filter-toggle"])await expect(page.locator("#"+id)).toBeVisible();
 await openFilters(page);await expect(page.locator("#basemap")).toBeVisible();await closeFilters(page);
 await mapMenu(page,"open-registry");await expect(page.locator("#object-registry")).toBeVisible();expect(await page.locator("#canvas").boundingBox()).toEqual(canvas);
 await page.locator("#registry button").first().click();await expect(page.locator("#summary")).toBeVisible();await expect(page.locator("#summary [data-close]")).toBeInViewport();
 if(size.width===320)await expect(page.locator("#summary")).toHaveAttribute("data-placement","sheet");
 await info.attach("compact-fullscreen",{body:await page.screenshot(),contentType:"image/png"});
 await page.keyboard.press("Escape");await expect(page.locator("#summary")).toBeHidden();await page.keyboard.press("Escape");await expect(page.locator("#demo-map")).toHaveAttribute("data-expanded","false");
});
test("popup placement avoids controls and keyboard focus returns",async({page})=>{
 await page.setViewportSize({width:1280,height:900});await page.goto("/maps/");await page.locator("#fullscreen").click();const marker=page.locator("#markers button[data-object-id=OBJ-01]");await marker.focus();await page.keyboard.press("Enter");
 await expect(page.locator("#summary [data-close]")).toBeFocused();
 const result=await page.evaluate(()=>{const panel=document.querySelector("#summary"),b=panel.getBoundingClientRect(),m=document.querySelector("#markers button[data-object-id=OBJ-01]").getBoundingClientRect(),r=x=>({x:x.left,y:x.top,w:x.width,h:x.height});return {placement:panel.dataset.placement,overlap:UMDSMap.intersects(r(b),r(m)),visible:document.querySelector("#markers button[data-object-id=OBJ-01] .umds-map-marker-label").dataset.occluded};});
 if(result.placement!=="inspector")expect(result.overlap).toBe(false);expect(result.visible).toBe("false");
 await page.keyboard.press("Escape");await expect(marker).toBeFocused();
});

test("embedded size controls and fullscreen restore preserve view and layers",async({page},info)=>{
 await page.setViewportSize({width:1440,height:1000});await page.goto("/maps/");
 const initial=await page.locator("#demo-map").boundingBox();
 await openFilters(page);await page.locator("#tracks").uncheck();await closeFilters(page);await page.locator("#zoom-in").click();
 const view=await page.evaluate(()=>UMDSMapDemo.getView());
 await page.locator("#map-size-width").fill("60");await page.locator("#map-size-height").fill("400");await page.locator("#map-size-form button[type=submit]").click();
 await expect(page.locator("#demo-map")).toHaveCSS("height","400px");await expect(page.locator("#demo-map")).toHaveAttribute("data-short","true");
 const small=await page.locator("#demo-map").boundingBox();expect(Math.abs(small.width-initial.width*.6)).toBeLessThan(2);expect(small.height).toBe(400);
 await expect.poll(()=>page.evaluate(()=>{const s=UMDSMapDemo.map.getSize(),c=UMDSMapDemo.canvas;return s.x===c.clientWidth&&s.y===c.clientHeight&&c.width===Math.round(s.x*devicePixelRatio)&&c.height===Math.round(s.y*devicePixelRatio);})).toBe(true);
 expect((await page.locator("#canvas").boundingBox()).height).toBeGreaterThan(100);
 expect(await page.evaluate(()=>UMDSMapDemo.getLayer("routes").visible)).toBe(false);expect(await page.evaluate(()=>UMDSMapDemo.getView().zoom)).toBe(view.zoom);
 await expect.poll(()=>page.evaluate(v=>Math.hypot(...UMDSMapDemo.getView().center.map((x,i)=>x-v.center[i])),view)).toBeLessThan(.001);
 await mapMenu(page,"open-registry");await expect(page.locator("#object-registry")).toBeVisible();const open=await page.locator("#demo-map").boundingBox();expect([open.width,open.height]).toEqual([small.width,small.height]);await page.keyboard.press("Escape");
 await page.locator("#fullscreen").click();await expect(page.locator("#demo-map")).toHaveAttribute("data-expanded","true");await expect(page.locator("#demo-map")).toHaveCSS("height","1000px");await page.keyboard.press("Escape");
 await expect(page.locator("#demo-map")).toHaveCSS("height","400px");const restored=await page.locator("#demo-map").boundingBox();expect([restored.width,restored.height]).toEqual([small.width,small.height]);
 expect(await page.evaluate(()=>UMDSMapDemo.getLayer("routes").visible)).toBe(false);await info.attach("embedded-custom-size",{body:await page.locator("#demo-map").screenshot(),contentType:"image/png"});
 await page.locator("#map-size-reset").click();await expect.poll(async()=>{const b=await page.locator("#demo-map").boundingBox();return Math.abs(b.width-initial.width)<2&&b.height>400;}).toBe(true);
});
test("parent-sized embedded maps respond independently without explicit resize",async({page})=>{
 await page.setViewportSize({width:1440,height:1000});await page.goto("/maps/");
 await page.evaluate(()=>{const h=document.createElement("section");h.id="sizing-host";h.style.width="520px";h.style.height="420px";document.querySelector("main").append(h);window.sized=UMDSMapCatalog.create(h);sized.setSize({width:"100%",height:"100%"});});
 const second=page.locator("#sizing-host .umds-map"),primary=await page.locator("#demo-map").boundingBox();
 await expect(second).toHaveCSS("width","520px");await expect(second).toHaveCSS("height","420px");
 await page.evaluate(()=>{const h=document.querySelector("#sizing-host");h.style.width="360px";h.style.height="300px";});
 await expect(second).toHaveCSS("width","360px");await expect(second).toHaveCSS("height","300px");await expect(second).toHaveAttribute("data-narrow","true");
 await expect.poll(()=>page.evaluate(()=>{const s=sized.engine.map.getSize(),c=sized.engine.canvas;return s.x===c.clientWidth&&s.y===c.clientHeight&&c.width===Math.round(s.x*devicePixelRatio)&&c.height===Math.round(s.y*devicePixelRatio);})).toBe(true);
 const b=await page.locator("#demo-map").boundingBox();expect([b.width,b.height]).toEqual([primary.width,primary.height]);
 expect(await page.evaluate(()=>{const before=sized.root.style.getPropertyValue("--umds-map-embedded-width");try{sized.setSize({width:300,height:-2});return false;}catch(e){return before===sized.root.style.getPropertyValue("--umds-map-embedded-width");}})).toBe(true);
 await page.evaluate(()=>sized.destroy());
});

test("map corner menu, horizontal labels, hover and full-row popup actions",async({page},info)=>{
 await page.setViewportSize({width:1280,height:900});await page.goto("/maps/");await page.locator("#fullscreen").click();
 await page.mouse.move(0,0);const canvas=await page.locator("#canvas").boundingBox(),full=await page.locator("#fullscreen").boundingBox(),reset=await page.locator("#reset").boundingBox(),burger=await page.locator("#map-context-trigger").boundingBox();
 expect(full.x+full.width).toBeGreaterThan(canvas.x+canvas.width-20);expect(full.y).toBeLessThan(canvas.y+20);expect(Math.abs(burger.y-full.y)).toBeLessThan(2);expect(Math.abs(burger.height-full.height)).toBeLessThan(2);expect(burger.x+burger.width).toBeLessThanOrEqual(full.x+1);expect(full.x-(burger.x+burger.width)).toBeLessThanOrEqual(8);expect(reset.x).toBeLessThan(canvas.x+20);await expect(page.locator("#map-context-trigger .fa-bars")).toHaveCount(1);await page.locator("#map-context-trigger").click();const menu=await page.locator("#map-context-menu").boundingBox();expect(menu.y).toBeGreaterThanOrEqual(full.y+full.height);expect(menu.x+menu.width).toBeLessThanOrEqual(canvas.x+canvas.width);await page.keyboard.press("Escape");await expect(page.locator("#map-context-trigger")).toBeFocused();
 await expect(page.locator("#timeline")).toBeHidden();await expect(page.locator("#map-filters")).toBeHidden();await openFilters(page);await expect(page.locator("#basemap")).toBeVisible();await closeFilters(page);expect(await page.locator("#canvas").boundingBox()).toEqual(canvas);
 const marker=page.locator("#markers button[data-object-id=OBJ-01]"),shape=marker.locator(".umds-map-marker-shape"),label=marker.locator(".umds-map-marker-label");await expect(label).toHaveCSS("white-space","nowrap");await expect(label).toHaveCSS("writing-mode","horizontal-tb");await marker.hover();await expect(shape).toHaveCSS("scale","1.12");await page.mouse.move(0,0);await expect(shape).toHaveCSS("scale","none");
 await marker.click();const actions=page.locator("#summary [data-actions]"),buttons=actions.locator("button");await expect(buttons).toHaveCount(2);const area=await actions.boundingBox(),a=await buttons.nth(0).boundingBox(),b=await buttons.nth(1).boundingBox();expect(Math.abs(a.width-b.width)).toBeLessThan(2);expect(Math.abs(b.x+b.width-area.x-area.width)).toBeLessThan(2);await info.attach("corner-controls-popup",{body:await page.locator("#demo-map").screenshot(),contentType:"image/png"});
});
test("timeline only for a selected visible multi-point history route",async({page})=>{
 await page.goto("/maps/");await expect(page.locator("#timeline")).toBeHidden();await mapMenu(page,"history-mode");await expect(page.locator("#timeline")).toBeHidden();await page.locator("#history-cancel").click();await expect(page.locator("#timeline")).toBeHidden();await mapMenu(page,"history-mode");await page.locator("#history-form button[type=submit]").click();await expect(page.locator("#timeline")).toBeVisible();await openFilters(page);await page.locator("#tracks").uncheck();await expect(page.locator("#timeline")).toBeHidden();await page.locator("#tracks").check();await closeFilters(page);await expect(page.locator("#timeline")).toBeVisible();await mapMenu(page,"live-mode");await expect(page.locator("#timeline")).toBeHidden();
});

test("provider refresh retry and partial data retain map view and selected object",async({page})=>{
 await page.goto("/maps/");await page.evaluate(()=>{const h=document.createElement("section");h.id="provider-host";h.style.width="900px";document.querySelector("main").append(h);const objects=UMDSMapFixture.objects,base={observedAt:"2026-11-30T12:46:00Z",completeness:"complete"};window.providerMap=UMDSMapCatalog.create(h,{provider:UMDSMapReferenceProvider.create({fixture:UMDSMapFixture,delayMs:120,steps:[{error:"offline"},{snapshot:{...base,completeness:"partial",objects:[{...objects[0],title:"Station updated",lat:0,lng:0}]}},{snapshot:{...base,objects:[]}}]})});});
 const root=page.locator("#provider-host .umds-map"),part=id=>root.locator('[data-map-part="'+id+'"]');
 await mapMenu(page,"open-tools",root);await part("refresh-map").click();await expect(part("map-state")).toHaveAttribute("data-state","offline");await expect(part("count")).toHaveText("Объектов: 16");await page.keyboard.press("Escape");
 await page.evaluate(()=>{providerMap.engine.panBy([30,0]);window.savedView=providerMap.engine.getView();});
 await part("markers").locator("button[data-object-id=OBJ-01]").click();await expect(part("summary")).toContainText("Station A");await part("map-retry").click();await expect(part("map-state")).toHaveAttribute("data-state","partial");await expect(part("count")).toHaveText("Объектов: 16");await expect(part("summary")).toContainText("Station updated");expect(await page.evaluate(()=>providerMap.engine.getView())).toEqual(await page.evaluate(()=>savedView));
 await page.evaluate(()=>providerMap.refresh());await expect(part("map-state")).toHaveAttribute("data-state","empty");await expect(part("count")).toHaveText("Объектов: 0");await expect(part("summary")).toBeHidden();expect(await page.evaluate(()=>providerMap.engine.getVisibleIds())).toEqual([]);await expect(page.locator("#count")).toHaveText("Объектов: 16");await page.evaluate(()=>providerMap.destroy());
});
test("provider mount without seed, supersede and destroy isolate pending requests",async({page})=>{
 await page.goto("/maps/");await page.evaluate(()=>{const h=document.createElement("section");h.id="pending-host";document.querySelector("main").append(h);window.pendingLoads=[];window.pendingMap=UMDSMapCatalog.create(h,{initialSnapshot:null,provider:{load(args){return new Promise(resolve=>pendingLoads.push({...args,resolve}));}}});});
 const root=page.locator("#pending-host .umds-map");await expect(root.locator('[data-map-part=map-state]')).toHaveAttribute("data-state","loading");await expect.poll(()=>page.evaluate(()=>pendingLoads.length)).toBe(1);
 await page.evaluate(()=>{pendingMap.refresh({supersede:true});});await expect.poll(()=>page.evaluate(()=>pendingLoads.length)).toBe(2);expect(await page.evaluate(()=>pendingLoads[0].signal.aborted)).toBe(true);
 await page.evaluate(()=>{pendingLoads[1].resolve({objects:[{id:"new",lat:0,lng:0,title:"New"}],observedAt:"2026-11-30T12:50:00Z",completeness:"complete"});});await expect(root.locator('[data-map-part=count]')).toHaveText("Объектов: 1");
 await page.evaluate(()=>{pendingLoads[0].resolve({objects:UMDSMapFixture.objects,observedAt:"2026-11-30T12:45:00Z",completeness:"complete"});pendingMap.refresh();});await expect.poll(()=>page.evaluate(()=>pendingLoads.length)).toBe(3);await page.evaluate(()=>pendingMap.destroy());expect(await page.evaluate(()=>pendingLoads[2].signal.aborted)).toBe(true);await expect(root.locator('[data-map-part=map-raster]')).toHaveCount(0);
});

test("registry category status query counts and reset share a single collection",async({page})=>{
 await page.goto("/maps/");await openFilters(page);await expect(page.locator("#map-category-filter option")).toHaveCount(5);await page.locator("#map-category-filter").selectOption("Station");await expect(page.locator("#count")).toHaveText("Объектов: 13");await page.locator("#filter").selectOption("warning");await expect(page.locator("#count")).toHaveText("Объектов: 0");await closeFilters(page);await mapMenu(page,"open-registry");await expect(page.locator("#registry-empty")).toHaveText("Нет объектов по заданным фильтрам");await expect(page.locator("#registry-count")).toHaveText("Всего: 16 · По фильтру: 0 · На карте: 0");await page.locator("#object-registry [data-reset-object-filters]").click();await expect(page.locator("#registry-empty")).toBeHidden();await expect(page.locator("#registry button:visible")).toHaveCount(16);await page.locator("#object-search").fill("OBJ-01");await expect(page.locator("#registry button:visible")).toHaveCount(1);await page.locator("#registry button:visible").click();await expect(page.locator("#registry tr[aria-current=true]")).toHaveAttribute("data-object-id","OBJ-01");expect(await page.evaluate(()=>UMDSMapCatalog.primary.getObjectCounts())).toEqual({total:16,matching:1,rendered:1});
});
test("layer legend follows real route and zone controls without changing object filters",async({page})=>{
 await page.goto("/maps/");await openFilters(page);await expect(page.locator("#map-object-legend")).toContainText("Норма: 2");await page.locator("#tracks").uncheck();await expect(page.locator("#map-route-legend")).toHaveText("Маршруты скрыты");expect(await page.evaluate(()=>UMDSMapDemo.getLayer("routes").visible)).toBe(false);await page.locator("#zones").uncheck();await expect(page.locator("#map-zone-legend")).toHaveText("Зоны скрыты");await page.locator("#map-filters [data-reset-object-filters]").click();await expect(page.locator("#tracks")).not.toBeChecked();await expect(page.locator("#zones")).not.toBeChecked();await page.locator("#tracks").check();await expect(page.locator("#map-route-legend")).toContainText("сплошная");await closeFilters(page);await expect(page.locator("#count")).toHaveText("Объектов: 16");
});

test("planned-only route and explicit gap render independently without implicit viewport change",async({page})=>{
 await page.goto("/maps/");const result=await page.evaluate(()=>{const e=UMDSMapDemo,old=e.getLayer("routes"),view=e.getView(),capture=()=>e.canvas.toDataURL();e.setLayer("routes",{visible:true,points:[],planned:old.planned});const planned=capture();e.setLayerVisible("routes",false);const hidden=capture();e.setLayerVisible("routes",true);const restored=capture();const points=old.points.map(p=>({...p}));e.setLayer("routes",{visible:true,points,planned:[]});const joined=capture();points[2].breakBefore=true;e.setLayer("routes",{visible:true,points,planned:[]});const split=capture();e.setLayer("routes",old);return {plannedDifferent:planned!==hidden,restored:planned===restored,gapDifferent:joined!==split,viewUnchanged:JSON.stringify(view)===JSON.stringify(e.getView())};});expect(result).toEqual({plannedDifferent:true,restored:true,gapDifferent:true,viewUnchanged:true});
});
test("chronological waypoint selector synchronizes timeline and handles single endpoint",async({page})=>{
 await page.goto("/maps/");await mapMenu(page,"history-mode");await page.locator("#history-form button[type=submit]").click();await openFilters(page);await expect(page.locator("#map-waypoint-select option")).toHaveCount(4);await page.locator("#map-waypoint-select").selectOption("0");await expect(page.locator("#time")).toHaveJSProperty("value","0");await page.locator("#map-waypoint-open").click();await expect(page.locator("#summary")).toContainText("Начало");await expect(page.locator("#summary")).toContainText("0 kn");await page.locator("#summary [data-close]").click();await mapMenu(page,"live-mode");await mapMenu(page,"open-registry");await page.locator("#object-search").fill("OBJ-01");await page.locator("#registry button:visible").click();await mapMenu(page,"history-mode");await page.locator("#history-form button[type=submit]").click();await expect(page.locator("#timeline")).toBeHidden();await openFilters(page);await expect(page.locator("#map-waypoint-select option")).toHaveCount(1);await page.locator("#map-waypoint-open").click();await expect(page.locator("#summary")).toContainText("Начало и конец");
});
