const {test,expect}=require("@playwright/test");
test("map selection and object summary",async({page})=>{
 const errors=[];page.on("pageerror",e=>errors.push(e.message));await page.goto("/maps/");
 await page.locator("#markers button").first().click();await expect(page.locator("#object-title")).toHaveText("Station A");
 await expect(page.locator("#summary")).toBeVisible();await page.locator("#summary [data-actions] button").first().click();
 await expect(page.locator("#action-feedback")).toContainText("history");await page.locator("#summary [data-close]").click();
 await expect(page.locator("#summary")).toBeHidden();await expect(page.locator("#markers button").first()).toBeFocused();expect(errors).toEqual([]);
});
test("map interface theme and basemap independent",async({page})=>{
 await page.goto("/maps/");await page.locator("#basemap").selectOption("dark");
 const before=await page.locator("#theme").getAttribute("aria-pressed");await page.locator("#theme").click();
 await expect(page.locator("#theme")).toHaveAttribute("aria-pressed",String(before!=="true"));await expect(page.locator("#demo-map")).toHaveAttribute("data-basemap","dark");
});
for(const [control,group,shape] of [["tracks","route-layer","path"],["zones","zone-layer","polygon"]]){
 test("SVG layer "+group+" hides and restores",async({page})=>{
  await page.goto("/maps/");const toggle=page.locator("#"+control),layer=page.locator("#"+group),child=layer.locator(shape).first();
  await expect(toggle).toBeChecked();await expect(layer).toHaveCSS("display","inline");await expect(child).toBeVisible();
  await toggle.uncheck();await expect(toggle).not.toBeChecked();await expect(layer).toHaveAttribute("data-visible","false");await expect(layer).toHaveAttribute("display","none");await expect(layer).toHaveCSS("display","none");await expect(child).toBeHidden();
  await toggle.check();await expect(layer).toHaveAttribute("data-visible","true");await expect(layer).toHaveCSS("display","inline");await expect(child).toBeVisible();
 });
}
test("map filtering and registry",async({page})=>{
 await page.goto("/maps/");await page.locator("#filter").selectOption("warning");await expect(page.locator("#count")).toHaveText("Объектов: 1");
 await expect(page.locator("#markers button:visible")).toHaveCount(1);await expect(page.locator("#registry button:visible")).toHaveCount(1);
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
for(const width of [320,360,375,390,428,600,768,1024,1280,1440,1920])test("map responsive "+width,async({page})=>{await page.setViewportSize({width,height:900});await page.goto("/maps/");expect(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)).toBeLessThanOrEqual(1);await page.locator("#registry button").first().click();await expect(page.locator("#summary")).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)).toBeLessThanOrEqual(1);});
