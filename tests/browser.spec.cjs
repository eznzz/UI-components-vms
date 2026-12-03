const {test,expect}=require("@playwright/test");
// CDP reports the binary's internal family/PostScript name, not the CSS alias.
// Overview numerals belong to the subset; the full Inter fallback or Arial is
// not an acceptable substitute here. Report actual names/glyph counts on error.
function assertOverviewSubsetFont(fonts){
 const active=fonts.filter(f=>f.glyphCount>0);
 const isSubset=f=>f.isCustomFont&&(f.familyName==="UMDS Text Candidate"||f.postScriptName==="UMDSTextCandidate");
 expect(active.length,JSON.stringify(fonts)).toBeGreaterThan(0);
 expect(active.every(isSubset),JSON.stringify(fonts)).toBe(true);
}

test("catalog interactions and keyboard",async({page})=>{
 const errors=[];page.on("pageerror",e=>errors.push(e.message));await page.goto("/components/");
 const row=page.locator("#table-body input").first();await row.focus();await row.press("Space");await expect(row).toBeFocused();await expect(row).toBeChecked();
 await page.locator("#table-pagination button[aria-label='Страница 2']").click();
 await expect(page.locator("#table-pagination [aria-current=page]")).toHaveText("2");
 await page.locator("#table-search").fill("not-present");await expect(page.locator("#table-body")).toContainText("ничего не найдено");
 await page.locator("#basic-comment").fill("test");await expect(page.locator("#basic-comment-count")).toHaveText("4 / 500");
 await page.locator("#adv-auto-input").fill("Aur");await page.locator("#adv-auto-input").press("Enter");await expect(page.locator("#adv-auto-input")).toHaveValue("Aurora");
 await page.locator("#adv-menu-button").click();await page.keyboard.press("Escape");await expect(page.locator("#adv-menu-button")).toBeFocused();
 await page.locator("#pattern-delete").click();await expect(page.locator("#pattern-confirm [data-cancel]")).toBeFocused();await page.keyboard.press("Escape");await expect(page.locator("#pattern-delete")).toBeFocused();await expect(page.locator("#pattern-result")).toHaveText("Отменено");
 await setCatalogTheme(page,"dark");await page.reload();await expect(page.locator('input[name="umds-theme-choice"][value="dark"]')).toBeChecked();
 expect(errors).toEqual([]);
});
for(const width of [320,360,375,390,428,600,768,1024,1280,1440,1920])test("responsive "+width,async({page})=>{
 await page.setViewportSize({width,height:900});await page.goto("/components/");await expect(page.locator("html")).toBeVisible();
 await page.evaluate(()=>document.fonts.ready);
 const report=await page.evaluate(()=>{
  const viewport=document.documentElement.clientWidth,scrollWidth=document.documentElement.scrollWidth;
  const offenders=[...document.querySelectorAll("body *")].filter(el=>{
   const r=el.getBoundingClientRect();if(!r.width||!r.height||r.right<=viewport+1)return false;
   for(let p=el.parentElement;p&&p!==document.body;p=p.parentElement){const s=getComputedStyle(p);if(["auto","scroll","hidden","clip"].includes(s.overflowX)&&p.getBoundingClientRect().right<=viewport+1)return false;}
   return true;
  }).slice(0,25).map(el=>({tag:el.tagName,id:el.id,classes:el.getAttribute("class"),right:Math.round(el.getBoundingClientRect().right),width:Math.round(el.getBoundingClientRect().width)}));
  return {viewport,scrollWidth,offenders};
 });
 expect(report.scrollWidth,JSON.stringify(report,null,2)).toBeLessThanOrEqual(report.viewport+1);
});
test("classic mobile shell",async({page})=>{await page.setViewportSize({width:390,height:844});await page.goto("/classic.html");await expect(page.locator("#sidebar")).toHaveJSProperty("inert",true);await page.locator("#umdsMobileBurger").click();await expect(page.locator("#sidebar")).toHaveJSProperty("inert",false);await page.keyboard.press("Escape");await expect(page.locator("#umdsMobileBurger")).toBeFocused();});

test("UMDS-only namespace and one-time retired theme migration",async({page})=>{
 await page.addInitScript(()=>{if(!localStorage.getItem("umds-theme"))localStorage.setItem("vms-theme","dark");});await page.goto("/components/");await expect(page.locator("body")).toHaveClass(/dark/);expect(await page.evaluate(()=>[localStorage.getItem("umds-theme"),localStorage.getItem("vms-theme")])).toEqual(["dark",null]);
 expect(await page.evaluate(()=>["Basic","Advanced","Structural","Files","Interaction","Patterns"].every(n=>window["UMDS"+n]&&typeof window["VMS"+n]==="undefined"))).toBe(true);
 expect(await page.evaluate(()=>getComputedStyle(document.body).getPropertyValue("--vms-color-primary").trim())).toBe("");
 expect((await page.request.get("/tokens/legacy-vms.css")).status()).toBe(404);
 await setCatalogTheme(page,"light");expect(await page.evaluate(()=>[localStorage.getItem("umds-theme"),localStorage.getItem("vms-theme")])).toEqual(["light",null]);
 await page.reload();await expect(page.locator("body")).not.toHaveClass(/dark/);
});

test("picker semantics, multi-open accordion and free icons",async({page})=>{await page.goto("/components/");const auto=page.locator("#adv-auto-input");await auto.fill("Custom station");await auto.press("Tab");await expect(auto).toHaveValue("Custom station");await expect(page.locator("#adv-auto-status")).toContainText("Custom station");await auto.fill("Aur");await auto.press("Enter");await expect(auto).toHaveValue("Aurora");const items=page.locator("#struct-accordion details");await items.nth(1).locator("summary").click();await items.nth(2).locator("summary").click();await expect(page.locator("#struct-accordion details[open]")).toHaveCount(3);await expect(page.locator("#notification-demo .fa-bell")).toHaveCount(1);await expect(page.locator("#context-trigger .fa-ellipsis-vertical")).toHaveCount(1);await expect(page.locator("#pattern-editable")).toHaveCount(0);});

test("retired picker and flat radius specimens",async({page})=>{await page.goto("/components/");await expect(page.locator("#combobox")).toHaveCount(0);const specimens=page.locator("#foundations .foundation-sample[style*='border-radius']");await expect(specimens).toHaveCount(4);for(const el of await specimens.all())await expect(el).toHaveCSS("box-shadow","none");});

for(const dark of [false,true])test("flat UI visual review "+(dark?"dark":"light"),async({page},info)=>{await page.addInitScript(d=>localStorage.setItem("umds-theme",d?"dark":"light"),dark);for(const width of [390,1280]){await page.setViewportSize({width,height:900});await page.goto("/classic.html");await page.evaluate(()=>document.fonts.ready);await expect(page.locator(".topbar")).toHaveCount(0);await expect(page.locator("#main-content > .umds-liquid-sheet")).toHaveCount(1);await info.attach("dashboard-"+width,{body:await page.screenshot({animations:"disabled",fullPage:true}),contentType:"image/png"});await page.goto("/components/");await page.evaluate(()=>document.fonts.ready);await expect(page.locator(".page > .umds-liquid-sheet")).toHaveCount(1);await info.attach("foundations-"+width,{body:await page.locator("#foundations").screenshot({animations:"disabled"}),contentType:"image/png"});await page.locator("#adv-auto-input").fill("Aur");await info.attach("autocomplete-"+width,{body:await page.locator("#autocomplete").screenshot({animations:"disabled"}),contentType:"image/png"});await page.locator("#adv-auto-input").press("Escape");await page.locator("#struct-accordion details").nth(1).locator("summary").click();await info.attach("accordion-"+width,{body:await page.locator("#accordion").screenshot({animations:"disabled"}),contentType:"image/png"});await page.locator(".umds-notification-trigger").click();await info.attach("notifications-"+width,{body:await page.screenshot({animations:"disabled"}),contentType:"image/png"});await page.keyboard.press("Escape");await page.locator("#context-trigger").click();await info.attach("context-"+width,{body:await page.screenshot({animations:"disabled"}),contentType:"image/png"});await page.keyboard.press("Escape");}});


for(const dark of [false,true])test("responsive compact shell "+(dark?"dark":"light"),async({page},info)=>{
 // This scenario exercises 13 viewport sizes and captures 13 full-page screenshots.
 test.setTimeout(120000);
 await page.addInitScript(d=>{if(localStorage.getItem("umds-theme")===null)localStorage.setItem("umds-theme",d?"dark":"light");},dark);
 for(const width of [320,360,375,390,428,480,600,767,768,1024,1280,1440,1920]){
  await page.setViewportSize({width,height:680});await page.goto("/");
  const mobile=width<768,rail=page.locator("#sidebar"),burger=page.locator("#umdsMobileBurger");
  if(mobile){await expect(rail).toBeHidden();await expect(rail).toHaveJSProperty("inert",true);await expect(burger).toBeVisible();await expect(page.locator(".umds-rail-toggle")).toBeHidden();await burger.click();}
  else{await expect(burger).toBeHidden();await expect.poll(async()=>{const w=(await rail.boundingBox()).width,viewport=page.viewportSize().width;return w>=(viewport<1200?96:112)&&w<=(viewport<1200?112:160)}).toBe(true);}
  await expect(rail).toBeVisible();await expect(rail).toHaveJSProperty("inert",false);
  for(const glyph of await page.locator(".sidebar__nav .icon").all())await expect(glyph).toHaveCSS("font-size","16px");
  if(await page.locator("body").getAttribute("data-umds-appearance")==="liquid"&&await page.locator("body").getAttribute("data-liquid-capable")==="true")await expect(rail).toHaveCSS("box-shadow",/inset/);else await expect(rail).toHaveCSS("box-shadow","none");
  for(const surface of await page.locator(".sidebar,.sidebar__footer,.content__card,.umds-overview-grid>div,.umds-compact-footer").all()){await expect(surface).toHaveCSS("border-top-width","0px");await expect(surface).toHaveCSS("border-right-width","0px");await expect(surface).toHaveCSS("border-bottom-width",await surface.evaluate(el=>el.matches(".content > .umds-container:not(:last-child)")?"1px":"0px"));await expect(surface).toHaveCSS("border-left-width","0px");expect(await surface.evaluate(el=>getComputedStyle(el).boxShadow.split(/,(?![^()]*\))/).every(v=>v.trim()==="none"||v.includes("inset")))).toBe(true);}
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  const trigger=page.locator("#userTrigger");await trigger.click();await expect(trigger).toHaveAttribute("aria-expanded","true");
  const bounds=await page.locator("#userDropdown").boundingBox();expect(bounds.x).toBeGreaterThanOrEqual(0);expect(bounds.x+bounds.width).toBeLessThanOrEqual(width+1);expect(bounds.y).toBeGreaterThanOrEqual(-1);
  await page.keyboard.press("Escape");await expect(trigger).toBeFocused();await expect(trigger).toHaveAttribute("aria-expanded","false");
  await page.locator('.sidebar__nav a[href="#objects"]').click();await expect(page.locator('.sidebar__nav a[href="#objects"]')).toHaveAttribute("aria-current","page");
  if(mobile){await expect(rail).toBeHidden();await expect(burger).toBeFocused();await burger.click();}
  await page.locator('.sidebar__nav a[href="#settings"]').click();
  if(mobile)await expect(rail).toBeHidden();else await expect.poll(async()=>{const w=(await rail.boundingBox()).width,viewport=page.viewportSize().width;return w>=(viewport<1200?96:112)&&w<=(viewport<1200?112:160)}).toBe(true);
  await page.evaluate(()=>window.scrollTo(0,0));await info.attach("compact-"+width,{body:await page.screenshot({animations:"disabled",fullPage:true}),contentType:"image/png"});
 }
 await page.setViewportSize({width:1280,height:900});await page.goto("/compact.html");await page.locator("#userTrigger").click();await page.locator("#umdsThemeOpen").click();await page.locator(`input[name=umds-theme-choice][value=${dark?"light":"dark"}]`).check();expect(await page.evaluate(()=>JSON.parse(localStorage.getItem("umds-preferences:demo")).theme)).toBe(dark?"light":"dark");await page.reload();expect(await page.evaluate(()=>document.body.classList.contains("dark"))).toBe(!dark);await page.goto("/classic.html");expect(await page.evaluate(()=>document.body.classList.contains("dark"))).toBe(!dark);
});
for(const dark of [false,true])test("Analytical Edition computed styles "+(dark?"dark":"light"),async({page})=>{
 await page.addInitScript(d=>localStorage.setItem("umds-theme",d?"dark":"light"),dark);
 await page.goto("/");
 const color=dark?"rgb(228, 231, 237)":"rgb(35, 40, 51)",muted=dark?"rgb(164, 173, 187)":"rgb(89, 99, 115)",primary=dark?"rgb(160, 183, 224)":"rgb(48, 71, 109)",border=dark?"rgb(116, 129, 150)":"rgb(117, 128, 145)",on=dark?"rgb(18, 20, 24)":"rgb(255, 255, 255)",hover=dark?"rgb(177, 196, 230)":"rgb(41, 61, 94)";
 const nav=page.locator("#umdsPrimaryNav a");
 const subtle=dark?"rgb(36, 40, 49)":"rgb(239, 240, 243)";
 const live=await page.locator("body").getAttribute("data-umds-appearance")==="liquid"&&await page.locator("body").getAttribute("data-liquid-capable")==="true";
 if(live){await expect(page.locator("#sidebar")).toHaveCSS("background-color",/\/ 0\.(?:7|88)\)/);for(const tile of await page.locator(".umds-overview-grid>.umds-overview-card").all())await expect(tile).toHaveCSS("background-color",/\/ 0\.(?:32|72)\)/);}else{await expect(page.locator("#sidebar")).toHaveCSS("background-color",subtle);for(const tile of await page.locator(".umds-overview-grid>.umds-overview-card").all())await expect(tile).toHaveCSS("background-color",subtle);}
 await expect(page.locator(".sidebar__logo-mark")).toHaveCSS("background-color",color);
 await expect(page.locator("#userTrigger .avatar")).toHaveCSS("background-color",muted);
 for(const item of await nav.all()){
  await item.click();await expect(item).toHaveAttribute("aria-current","page");
  await expect(nav.filter({has:page.locator(".icon")})).not.toHaveCount(0);
  await expect(page.locator(".sidebar__nav a.active")).toHaveCount(1);
  await expect(item).toHaveCSS("background-color",hover);
  await expect(item).toHaveCSS("color",on);
  await expect(item.locator(".icon")).toHaveCSS("color",on);
  await page.mouse.move(300,5);
  await expect(item).toHaveCSS("background-color",primary);
  for(const inactive of await page.locator(".sidebar__nav a:not(.active)").all()){
   await expect(inactive.locator(".icon")).toHaveCSS("color",muted);
   await expect(inactive).toHaveCSS("color",color);
  }
 }
 await page.keyboard.press("Tab");await page.keyboard.press("Shift+Tab");
 await expect(page.locator(".sidebar__nav a.active")).toHaveCSS("outline-color",on);
 const bell=page.locator(".umds-desktop-notifications"),popup=page.locator("#umdsNotificationPopup");
 const current=page.url();await bell.click();await expect(bell).toHaveAttribute("aria-expanded","true");await expect(bell).not.toHaveAttribute("aria-current","page");await expect(popup).toBeVisible();await expect(page).toHaveURL(current);await expect(page.locator("#umdsPrimaryNav a.active")).toHaveCount(1);
 await expect(bell).toHaveCSS("color",color);await expect(bell.locator(".icon")).toHaveCSS("color",muted);await expect(popup).toHaveCSS("color",color);
 await page.keyboard.press("Escape");await expect(popup).toBeHidden();await expect(bell).toBeFocused();
 await expect(page.locator(".sidebar__nav a:not(.active) .icon").first()).toHaveCSS("color",muted);
 await expect(page.locator(".umds-overview-grid strong").first()).toHaveCSS("color",color);
 await expect(page.locator(".umds-overview-grid strong").first()).toHaveCSS("font-weight","600");
 await page.goto("/components/");
 await expect(page.locator(".field input").first()).toHaveCSS("border-top-color",border);
 await expect(page.locator(".field label").first()).toHaveCSS("font-weight","500");
 await expect(page.locator(".button.primary").first()).toHaveCSS("font-weight","500");
 await expect(page.locator("#adv-auto-input")).toHaveCSS("border-top-color",border);
 await expect(page.locator(".umds-textarea").first()).toHaveCSS("border-top-color",border);
 await expect(page.locator(".data-table th").first()).toHaveCSS("font-weight","500");
});

for(const dark of [false,true])test("Typography reference roles "+(dark?"dark":"light"),async({page})=>{
 await page.addInitScript(d=>{localStorage.setItem("umds-theme",d?"dark":"light");localStorage.setItem("umds-preferences:demo",JSON.stringify({theme:d?"dark":"light",appearance:"solid",typography:"large",wallpaper:"midnight"}));},dark);
 await page.goto("/components/");await expect(page.locator("body")).toHaveAttribute("data-umds-typography","large");
 const roles=[["caption",14,400,20],["label",16,500,24],["body",16,400,24],["button",16,500,24],["input",16,400,24],["navigation",16,500,24],["data",16,400,24],["data-compact",14,400,20],["table-header",14,500,20],["badge",14,500,20],["section",20,500,28],["panel",20,600,28],["heading",24,600,32],["page-title",32,600,40],["display",40,700,48],["overview",40,600,48],["chart-label",14,400,20],["mobile-input",16,400,24],["brand",14,700,20],["brand-compact",12,700,16],["brand-mark",20,600,24],["avatar",14,600,20],["avatar-large",16,600,24],["profile-name",16,600,24],["rail",12,500,16],["rail-active",12,600,16],["body-emphasis",16,600,24],["navigation-active",16,600,24],["nav-count",10,600,14]];
 const check=async(el,s,w,l)=>{
  await expect(el).toHaveCSS("font-size",s+"px");await expect(el).toHaveCSS("font-weight",String(w));await expect(el).toHaveCSS("line-height",l+"px");
  expect(await el.evaluate(e=>getComputedStyle(e).fontFamily.replace(/["']/g,"").replace(/\s+/g,""))).toBe("Inter,Arial");
 };
 for(const [r,s,w,l] of roles)await check(page.locator(".type-"+r).first(),s,w,l);
 await check(page.locator(".button.primary").first(),16,500,24);
 await check(page.locator(".field label").first(),16,500,24);
 await check(page.locator("#adv-auto-input"),16,400,24);
 await check(page.locator(".umds-textarea").first(),16,400,24);
 await check(page.locator(".data-table th").first(),14,500,20);
 await page.goto("/");
 await check(page.locator(".sidebar__nav a.active"),12,600,16);
 await check(page.locator(".sidebar__nav a:not(.active)").first(),12,500,16);
 await check(page.locator("#userTrigger .avatar"),14,600,20);
 await check(page.locator(".umds-overview-grid strong").first(),40,600,48);
});
for(const [mode,caption,body] of [["small",12,12],["standard",12,14],["large",14,16]])test("Typography preference scale "+mode,async({page})=>{
 await page.addInitScript(mode=>localStorage.setItem("umds-preferences:demo",JSON.stringify({theme:"light",appearance:"solid",typography:mode,wallpaper:"midnight"})),mode);
 await page.goto("/components/");
 const root=page.locator("body");await expect(root).toHaveAttribute("data-umds-typography",mode);
 await expect(page.locator(".type-caption").first()).toHaveCSS("font-size",caption+"px");
 await expect(page.locator(".type-body").first()).toHaveCSS("font-size",body+"px");
});

for(const dark of [false,true])test("Inactive Module "+(dark?"dark":"light"),async({page})=>{
 await page.addInitScript(d=>localStorage.setItem("umds-theme",d?"dark":"light"),dark);
 for(const width of [320,1280]){
  await page.setViewportSize({width,height:900});
  await page.goto("/");
  if(width<768)await page.locator("#umdsMobileBurger").click();
  const item=page.locator(".sidebar__nav .umds-nav-inactive-module");
  const color=dark?"rgb(121, 131, 146)":"rgb(120, 129, 143)";
  await expect(item).toBeVisible();await expect(item).toHaveAttribute("role","link");await expect(item).toHaveAttribute("aria-disabled","true");
  expect(await item.getAttribute("href")).toBeNull();expect(await item.getAttribute("tabindex")).toBeNull();expect(await item.getAttribute("aria-current")).toBeNull();
  await expect(item).toHaveCSS("color",color);await expect(item.locator(".icon")).toHaveCSS("color",color);
  await expect(item).toHaveCSS("font-size",width<768?"16px":"12px");await expect(item).toHaveCSS("font-weight","500");await expect(item).toHaveCSS("line-height",width<768?"24px":"16px");await expect(item.locator(".icon")).toHaveCSS("font-size","16px");
  await expect(item).toHaveCSS("min-height",width<768?"48px":"64px");await expect(item).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
  await item.hover();await expect(item).toHaveCSS("background-color","rgba(0, 0, 0, 0)");await expect(item).toHaveCSS("color",color);
  const url=page.url();await item.click({force:true});expect(page.url()).toBe(url);
  await expect(page.locator(".sidebar__nav [aria-current=page]")).toHaveCount(1);
  await page.locator('.sidebar__nav a[href="#objects"]').focus();await page.keyboard.press("Tab");await expect(page.locator('.sidebar__nav a[href="#settings"]')).toBeFocused();
 }
});

for(const dark of [false,true])test("rail preference and notification badge "+(dark?"dark":"light"),async({page})=>{
 await page.addInitScript(d=>localStorage.setItem("umds-theme",d?"dark":"light"),dark);
 await page.setViewportSize({width:1280,height:900});await page.goto("/");
 const root=page.locator(".umds-shell-compact"),rail=page.locator("#sidebar"),toggle=page.locator(".umds-rail-toggle"),burger=page.locator("#umdsMobileBurger"),link=page.locator('.umds-desktop-notifications'),badge=link.locator("[data-umds-count]");
 await page.mouse.move(600,10);await expect(toggle).toBeVisible();await expect(toggle).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
 await page.evaluate(()=>document.fonts.ready);
 const r=await rail.boundingBox(),t=await toggle.boundingBox(),last=await page.locator('.sidebar__nav li').last().boundingBox();
 expect(t.x).toBeGreaterThanOrEqual(r.x);expect(t.x+t.width).toBeLessThanOrEqual(r.x+r.width+1);expect(t.y).toBeGreaterThanOrEqual(last.y+last.height-1);
 for(const label of await page.locator(".sidebar__nav .umds-nav-label").all()){
  const rects=await label.evaluate(el=>{const range=document.createRange();range.selectNodeContents(el);return Array.from(range.getClientRects()).map(r=>r.y);});expect(new Set(rects).size).toBe(1);
 }
 await link.click();await expect(link).toHaveAttribute("aria-expanded","true");await expect(page.locator("#umdsNotificationPopup")).toBeVisible();await page.keyboard.press("Escape");await expect(link).toBeFocused();await expect(page.locator("#sidebar [data-umds-center],#sidebar a[href=\"#notifications\"],#sidebar .umds-notification-area,#sidebar [data-count-kind=attention]")).toHaveCount(0);
 await expect(link).toHaveCSS("position","fixed");
 await toggle.click();await expect(rail).toHaveCSS("width","56px");await expect(link).toBeVisible();await expect(link).toHaveAccessibleName(/2/);
 await expect(badge).toHaveCSS("font-size","14px");await expect(badge).toHaveText("2");
 const fits=async()=>{const x=await link.boundingBox(),y=await badge.boundingBox(),z={x:0,width:page.viewportSize().width};expect(y.x).toBeGreaterThanOrEqual(x.x-1);expect(y.x+y.width).toBeLessThanOrEqual(Math.min(x.x+x.width,z.x+z.width)+1);expect(y.y).toBeGreaterThanOrEqual(x.y-1);expect(y.y+y.height).toBeLessThanOrEqual(x.y+x.height+1);};
 await fits();
 for(const n of [0,1,9,10,99]){await root.evaluate((el,n)=>el.dataset.umdsUnread=String(n),n);if(!n)await expect(badge).toBeHidden();else{await expect(badge).toHaveText(n>9?"9+":String(n));await fits();}}
 await page.reload();await expect(rail).toHaveCSS("width","56px");
 await root.evaluate(el=>el.dataset.umdsAccount="another-account");await expect.poll(async()=>{const w=(await rail.boundingBox()).width,viewport=page.viewportSize().width;return w>=(viewport<1200?96:112)&&w<=(viewport<1200?112:160)}).toBe(true);await root.evaluate(el=>el.dataset.umdsAccount="demo");await expect(rail).toHaveCSS("width","56px");
 for(const width of [320,360,375,390,428,767]){
  await page.setViewportSize({width,height:844});await expect(rail).toBeHidden();await expect(page.locator(".umds-mobile-notifications [data-umds-count]")).toHaveText("2");await burger.click();await expect(rail).toBeVisible();await expect(link).toBeHidden();
  await page.keyboard.press("Escape");await expect(rail).toBeHidden();await expect(burger).toBeFocused();
 }
 await page.setViewportSize({width:1280,height:900});await expect(rail).toHaveCSS("width","56px");
});

for(const dark of [false,true])test("module activity and unseen state "+(dark?"dark":"light"),async({page})=>{
 await page.addInitScript(d=>localStorage.setItem("umds-theme",d?"dark":"light"),dark);await page.setViewportSize({width:1280,height:900});await page.goto("/");
 const object=page.locator('a[href="#objects"][aria-label]').first(),count=object.locator('[data-umds-count]'),attention=page.locator('.umds-desktop-notifications [data-umds-count]');
 await expect(count).toHaveText("2");await expect(attention).toHaveText("2");
 await page.locator('#objects tr[data-umds-event="object-horizon"] [data-umds-seen]').click();await expect(count).toHaveText("1");await expect(attention).toHaveText("2");await expect(page.locator('#objects tr[data-umds-event="object-horizon"]')).toHaveAttribute("data-umds-unseen","false");await expect(page.locator('#umdsRecentEvents tr[data-umds-event="object-horizon"]')).toHaveAttribute("data-umds-unseen","false");await expect(page.locator('#umdsAttentionEvents [data-umds-event="object-horizon"]')).toHaveAttribute("data-umds-unseen","false");
 await page.locator('#umdsAttentionEvents [data-umds-open-event="object-horizon"]').click();await expect(page).toHaveURL(/#objects$/);await expect(attention).toHaveText("2");await expect(count).toHaveText("1");
 await expect(page.locator('#umdsAttentionEvents [data-umds-ack]')).toHaveCount(0);
 await page.locator('#umdsEventModule').selectOption("objects");await expect(page.locator('#umdsActivityEvents [data-umds-event="file-new"]')).toHaveCount(0);
 await page.setViewportSize({width:320,height:844});await expect(page.locator('.umds-mobile-notifications')).toBeVisible();await expect(page.locator('#umdsMobileBurger [data-umds-count]')).toHaveCount(0);
});

test("personalization auto and account isolation",async({page})=>{
 await page.setViewportSize({width:1280,height:900});await page.emulateMedia({colorScheme:"light"});await page.goto("/");
 const root=page.locator(".umds-shell-compact"),body=page.locator("body");
 await expect(body).toHaveAttribute("data-umds-typography","standard");
 await page.locator("#userTrigger").click();await page.locator("#umdsThemeOpen").click();
 await expect(page.locator("input[name=umds-theme-choice][value=auto]")).toBeChecked();
 await page.emulateMedia({colorScheme:"dark"});await expect(body).toHaveClass(/dark/);
 await page.locator("input[name=umds-type-choice][value=small]").check();
 await expect(body).toHaveAttribute("data-umds-typography","small");
 await page.locator("input[name=umds-theme-choice][value=light]").check();await expect(body).not.toHaveClass(/dark/);
 await page.reload();await expect(body).toHaveAttribute("data-umds-typography","small");await expect(body).not.toHaveClass(/dark/);
 await root.evaluate(el=>el.dataset.umdsAccount="other");await expect(body).toHaveAttribute("data-umds-typography","standard");await expect(body).toHaveClass(/dark/);
 await root.evaluate(el=>el.dataset.umdsAccount="demo");await expect(body).toHaveAttribute("data-umds-typography","small");
});
for(const width of [320,390,1280])test("notification popup and independent Seen "+width,async({page})=>{
 await page.setViewportSize({width,height:844});await page.goto("/");
 const bell=page.locator(width<768?".umds-mobile-notifications":".umds-desktop-notifications"),popup=page.locator("#umdsNotificationPopup");
 await bell.click();await expect(popup).toBeVisible();await expect(bell).toHaveAttribute("aria-expanded","true");
 await expect(bell.locator("[data-umds-count]")).toHaveText("2");
 const box=await popup.boundingBox();expect(box.x).toBeGreaterThanOrEqual(0);expect(box.x+box.width).toBeLessThanOrEqual(width+1);expect(box.y+box.height).toBeLessThanOrEqual(845);
 const more=page.locator("#umdsPopupMore"),actions=page.locator("#umdsPopupActions"),seen=page.locator("#umdsSeenAll");await popup.evaluate(async el=>{await Promise.all(el.getAnimations().map(a=>a.finished.catch(()=>{})));});const before=await popup.boundingBox();await more.click();await expect(actions).toBeVisible();await expect(seen).toBeFocused();await expect(actions).toHaveCSS("position","absolute");const after=await popup.boundingBox();expect(after.height).toBe(before.height);await page.keyboard.press("Escape");await expect(actions).toBeHidden();await expect(popup).toBeVisible();await expect(more).toBeFocused();await more.click();await seen.click();await expect(actions).toBeHidden();await expect(popup).toBeVisible();await expect(more).toBeFocused();
 await expect(bell.locator("[data-umds-count]")).toHaveText("2");
 await expect(page.locator('.sidebar__nav [data-count-kind=activity]:not([hidden])')).toHaveCount(0);
 await page.keyboard.press("Escape");await expect(popup).toBeHidden();await expect(bell).toBeFocused();
 await bell.click();await page.locator("#umdsAllNotifications").click();await expect(popup).toBeHidden();await expect(page).toHaveURL(/#notifications$/);
});

for(const width of [320,1280])test("notification item opens module and marks only that event Seen "+width,async({page})=>{
 await page.setViewportSize({width,height:844});await page.goto("/");
 const bell=page.locator(width<768?".umds-mobile-notifications":".umds-desktop-notifications"),popup=page.locator("#umdsNotificationPopup"),item=popup.locator('[data-umds-open-event="object-horizon"]');
 await bell.click();await expect(item).toBeVisible();const grid=popup.getByRole("table",{name:"Последние уведомления"});await expect(grid).toHaveClass(/umds-data-grid/);await expect(grid).toHaveAttribute("data-density","compact");await expect(grid.locator("thead")).toHaveCount(0);await expect(grid.locator("tbody td").first()).toHaveCSS("padding-top","4px");await expect(grid.locator("tbody tr")).toHaveCount(5);await expect(item.locator("..")).toHaveJSProperty("tagName","TD");const marker=item.locator("..").locator(".umds-dot.umds-unseen-marker");await expect(marker).toHaveAttribute("aria-label","Новое");await expect(marker).toHaveCSS("width","6px");await expect(grid).toHaveAttribute("data-border","0");await expect(grid.locator("..")).toHaveCSS("border-top-width","0px");await expect(grid.locator("tbody td").first()).toHaveCSS("border-bottom-width","0px");await expect(popup.locator("tbody button")).toHaveCount(0);const bounds=await grid.boundingBox();const panelBounds=await popup.boundingBox();expect(bounds.x+bounds.width).toBeLessThanOrEqual(panelBounds.x+panelBounds.width+1);
 await expect(popup.getByText("К разделу",{exact:true})).toHaveCount(0);
 await item.focus();await page.keyboard.press("Enter");
 await expect(popup).toBeHidden();await expect(page).toHaveURL(/#objects$/);await expect(page.locator("#objects h2")).toBeFocused();
 await expect(page.locator('#objects tr[data-umds-event="object-horizon"]')).toHaveAttribute("data-umds-unseen","false");
 await expect(page.locator('#objects tr[data-umds-event="object-horizon"] .umds-unseen-marker')).toBeHidden();
 await expect(page.locator('#objects tr[data-umds-event="object-orion"]')).toHaveAttribute("data-umds-unseen","true");await expect(page.locator('#umdsRecentEvents tr[data-umds-event="object-orion"]')).toHaveAttribute("data-umds-unseen","true");
 await expect(bell.locator("[data-umds-count]")).toHaveText("2");
 await page.locator('#umdsActivityEvents [data-umds-open-event="report-2"]').click();
 await expect(page).toHaveURL(/#reports$/);await expect(page.locator('#umdsActivityEvents [data-umds-event="report-2"]')).toHaveAttribute("data-umds-unseen","false");
});

for(const width of [390,1280])test("system theme panel order and canonical roles "+width,async({page})=>{
 await page.setViewportSize({width,height:844});await page.goto("/");
 if(width<768)await page.locator("#umdsMobileBurger").click();
 await page.locator("#userTrigger").click();await page.locator("#umdsThemeOpen").click();
 const panel=page.locator("#umdsThemePanel"),back=panel.locator("[data-umds-back]"),heading=panel.locator("h3");
 await expect(heading).toBeFocused();await expect(panel.locator(":scope > :last-child")).toHaveAttribute("data-umds-back","");
 await expect(panel.locator("#umdsAutoThemeNote")).toHaveText("По системной теме устройства");
 for(const [scale,size,line] of [["small",12,16],["standard",14,20],["large",16,24]]){
  await panel.locator('input[name=umds-type-choice][value='+scale+']').check();
  await expect(back).toHaveCSS("font-size",size+"px");await expect(back).toHaveCSS("line-height",line+"px");await expect(back).toHaveCSS("font-weight","500");
  await expect(panel.locator("label").first()).toHaveCSS("font-size",size+"px");
  await expect(panel.locator("label").first()).toHaveCSS("min-height",width<768?"44px":"32px");await expect(panel).toHaveCSS("row-gap","12px");
 }
 await back.click();await expect(panel).toBeHidden();await expect(page.locator("#umdsThemeOpen")).toBeFocused();
});

for(const dark of [false,true])test("Unified material and automatic opaque fallback "+(dark?"dark":"light"),async({page},info)=>{
 await page.setViewportSize({width:1280,height:900});await page.emulateMedia({colorScheme:dark?"dark":"light"});await page.goto("/");
 const body=page.locator("body"),rail=page.locator("#sidebar"),card=page.locator("#overview"),sheet=page.locator("#main-content > .umds-liquid-sheet"),layer=page.locator(".umds-wallpaper-layer");
 await expect(body).toHaveAttribute("data-umds-appearance","solid");await expect(body).toHaveAttribute("data-umds-layout","unified");await expect(sheet).toHaveCount(1);await expect(sheet).toBeHidden();await expect(layer).toBeHidden();await page.locator("#userTrigger").click();await page.locator("#umdsThemeOpen").click();await expect(page.locator("#umdsGlass")).not.toBeChecked();await expect(page.locator("#umdsWallpaperPicker")).toBeHidden();await page.locator("#umdsGlass").locator("..").click();await expect(body).toHaveAttribute("data-umds-appearance","liquid");await expect(page.locator("#umdsWallpaperPicker")).toBeVisible();await page.keyboard.press("Escape");await page.keyboard.press("Escape");
 const live=await body.getAttribute("data-liquid-capable")==="true";
 if(live){await expect(sheet).toBeVisible();await expect(card).toHaveCSS("background-color","rgba(0, 0, 0, 0)");await expect(rail).toHaveCSS("background-color",dark?/\/ 0\.7\)/:/\/ 0\.88\)/);await expect(layer).toBeVisible();}
 await info.attach("unified-material",{body:await page.screenshot({animations:"disabled"}),contentType:"image/png"});
 await body.evaluate(el=>el.dataset.liquidCapable="false");await expect(sheet).toBeHidden();await expect(layer).toBeHidden();await expect(card).toHaveCSS("box-shadow","none");await expect(rail).toHaveCSS("box-shadow","none");
 await expect(card).toHaveCSS("background-image","none");await expect(card).toHaveCSS("background-color","rgba(0, 0, 0, 0)");await expect(page.locator("#main-content")).toHaveCSS("background-color",/^rgb\(/);
 await info.attach("technical-fallback",{body:await page.screenshot({animations:"disabled"}),contentType:"image/png"});
 await page.reload();await expect(body).toHaveAttribute("data-umds-appearance","liquid");await page.locator("#userTrigger").click();await page.locator("#umdsThemeOpen").click();await expect(page.locator("#umdsGlass")).toBeChecked();await page.locator("#umdsGlass").locator("..").click();await expect(body).toHaveAttribute("data-umds-appearance","solid");await expect(sheet).toBeHidden();await expect(layer).toBeHidden();await expect(page.locator("#umdsWallpaperPicker")).toBeHidden();await page.reload();await expect(body).toHaveAttribute("data-umds-appearance","solid");
});

test("Unified Radius uses the same canonical surface roles in Solid and Liquid",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce"});
 const expectRadius=async(selector,radius)=>{const tile=page.locator(selector).first();await expect(tile).toBeAttached();for(const corner of ["top-left","top-right","bottom-right","bottom-left"])await expect(tile).toHaveCSS("border-"+corner+"-radius",radius+"px");};
 for(const width of [390,1280])for(const appearance of ["solid","liquid"]){
  await page.setViewportSize({width,height:900});await page.goto("/");
  await page.evaluate(appearance=>localStorage.setItem("umds-preferences:demo",JSON.stringify({theme:"light",appearance,typography:"standard",wallpaper:"midnight"})),appearance);await page.reload();
  const body=page.locator("body");await expect(body).toHaveAttribute("data-umds-appearance",appearance);
  if(width<768)await page.locator("#umdsMobileBurger").click();
  for(const selector of ["#sidebar","#main-content",".umds-compact-footer"])await expectRadius(selector,12);
  await expectRadius("#overview",0);await expectRadius(".umds-overview-grid>div",8);
  await page.locator(width<768?".umds-mobile-notifications":".umds-desktop-notifications").click();await expectRadius("#umdsNotificationPopup",8);await page.keyboard.press("Escape");
  await page.goto("/components/");await expect(body).toHaveAttribute("data-umds-appearance",appearance);
  for(const selector of ["#sidebar",".page",".catalog-footer"])await expectRadius(selector,12);
  await expectRadius(".page .panel",0);
  await page.locator("#adv-auto-input").fill("Aur");await expectRadius("#adv-auto-list",8);await page.keyboard.press("Escape");
  await page.locator("#notification-demo .umds-notification-trigger").click();await expectRadius("#notification-demo .umds-notification-panel",8);await page.keyboard.press("Escape");
  await page.locator("#pattern-delete").click();await expectRadius("#pattern-confirm",12);await page.keyboard.press("Escape");
 }
});

for(const dark of [false,true])test("Unified catalog and legacy URL migration "+(dark?"dark":"light"),async({page})=>{
 await page.goto("/");await page.evaluate(d=>localStorage.setItem("umds-preferences:demo",JSON.stringify({theme:d?"dark":"light",appearance:"glass",typography:"large",wallpaper:"retired"})),dark);
 for(const path of ["/components/","/components/?layout=standard","/classic.html","/compact.html","/workspace.html","/?layout=standard"]){
  await page.goto(path);const body=page.locator("body");await expect(body).toHaveAttribute("data-umds-layout","unified");await expect(body).toHaveAttribute("data-umds-appearance","liquid");await expect(body).toHaveAttribute("data-umds-wallpaper","aurora");await expect(body).toHaveAttribute("data-umds-typography","large");expect(await page.evaluate(()=>JSON.parse(localStorage.getItem("umds-preferences:demo")).wallpaper)).toBe("aurora");
  expect(await body.evaluate(el=>el.classList.contains("dark"))).toBe(dark);await expect(page.locator(".umds-liquid-sheet")).toHaveCount(1);
  await expect(page.locator("#liquid-toggle,#umdsLiquid")).toHaveCount(0);await expect(page.locator("#glass-toggle,#umdsGlass")).toHaveCount(1);await expect(page.locator("#glass-toggle,#umdsGlass")).toBeChecked();
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem("umds-preferences:demo")).appearance)).toBe("liquid");expect(await page.evaluate(()=>JSON.parse(localStorage.getItem("umds-preferences:demo")).wallpaper)).toBe("aurora");
 }
});

for(const width of [320,1280])test("dashboard structured records use canonical Data Grid "+width,async({page})=>{
 await page.setViewportSize({width,height:844});await page.goto("/");
 for(const name of ["Динамика активности","Файлы","Требуют внимания","Активность системы"]){
  const grid=page.getByRole("table",{name,exact:true});await expect(grid).toHaveClass(/umds-data-grid/);
  await expect(grid.locator("..")).toHaveClass(/umds-data-scroll/);if(["Требуют внимания","Активность системы"].includes(name)){await expect(grid.locator("thead th")).toHaveText("Событие");await expect(grid.locator("..")).toHaveCSS("border-top-width","1px");await expect(grid).toHaveAttribute("data-density","compact");await expect(grid.locator("tbody td").first()).toHaveCSS("padding-top","4px");await expect(grid.locator("tbody td").first()).toHaveCSS("font-size","12px");}else{await expect(grid.locator("thead th").first()).toHaveAttribute("scope","col");}
 }
 await expect(page.locator("#objects table.umds-data-grid tbody tr")).toHaveCount(3);
 await expect(page.locator("#reports table tbody tr")).toHaveCount(6);
 await expect(page.locator("#umdsFileRows tr")).toHaveCount(5);
 await expect(page.locator("#umdsAttentionEvents tr[data-umds-event]")).toHaveCount(2);
 await expect(page.locator("#umdsActivityEvents tr[data-umds-event]")).toHaveCount(9);
 const files=page.locator('#umdsPrimaryNav [data-umds-count="files"]');
 await expect(files).toHaveText("5");
 await page.locator('#umdsFileRows [data-umds-seen="file-new"]').click();
 await expect(files).toHaveText("4");
 await expect(page.locator('#umdsFileRows tr[data-umds-event="file-new"]')).toHaveAttribute("data-umds-unseen","false");
 await expect(page.locator('#umdsActivityEvents tr[data-umds-event="file-new"]')).toHaveAttribute("data-umds-unseen","false");
 await expect(page.locator('#umdsFileRows [data-umds-seen="file-new"]')).toBeFocused();
 await page.locator("#umdsEventSeverity").selectOption("error");
 await expect(page.locator("#umdsActivityEvents tr td")).toHaveText("Нет событий");
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
});


for(const dark of [false,true])test("dot-only novelty, borderless notifications and bounded table width "+(dark?"dark":"light"),async({page})=>{
 await page.setViewportSize({width:1920,height:1080});await page.emulateMedia({colorScheme:dark?"dark":"light"});await page.goto("/");
 const color=el=>el.evaluate(node=>getComputedStyle(node).backgroundColor);
 for(const selector of ["#objects table","#files table","#notifications table","#umdsNotificationPopup table"]){
  const grids=page.locator(selector);for(let i=0;i<await grids.count();i++){
   const grid=grids.nth(i);await expect(grid.locator(".umds-data-new,.umds-badge.umds-unseen-marker")).toHaveCount(0);
   const row=grid.locator("tbody tr[data-umds-unseen=true]").first(),cell=row.locator("td").first();
   await expect(cell).toHaveClass(/umds-data-name/);await expect(cell.locator(".umds-dot.umds-unseen-marker")).toHaveAttribute("aria-label","Новое");
   if(selector.includes("Notification")){await expect(grid).toHaveAttribute("data-border","0");await expect(cell).toHaveCSS("border-bottom-width","0px");}else if(selector.includes("notification")){await expect(grid.locator("thead th")).toHaveText("Событие");await expect(cell).toHaveCSS("border-bottom-width","1px");}
  }
 }
 const row=page.locator('#objects tr[data-umds-event="object-horizon"]'),cell=row.locator("td").first(),normal=page.locator("#objects tbody tr").first().locator("td").first();
 expect(await color(cell)).toBe(await color(normal));expect(await color(row)).toBe(await color(page.locator("#objects tbody tr").first()));
 const button=row.locator("[data-umds-seen]"),x=(await button.boundingBox()).x;await button.click();await expect(cell.locator(".umds-unseen-marker")).toBeHidden();expect((await button.boundingBox()).x).toBe(x);
 for(const selector of ["#reports","#objects","#files","#notifications"]){for(const el of await page.locator(selector+" .umds-data-scroll").all())expect(await el.evaluate(node=>Math.abs(node.getBoundingClientRect().width-(node.parentElement.clientWidth-parseFloat(getComputedStyle(node.parentElement).paddingLeft)-parseFloat(getComputedStyle(node.parentElement).paddingRight))))).toBeLessThanOrEqual(2);}
 await page.setViewportSize({width:320,height:844});expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
});

test("sparse data uses leading half of full-width frame; popup intrinsic measure",async({page})=>{
 await page.setViewportSize({width:1920,height:1080});await page.goto("/");
 const grid=page.locator("#reports table"),value=grid.locator("tbody tr").first().locator("td").last();
 const measure=await value.evaluate(el=>{const t=el.closest("table").getBoundingClientRect(),r=el.getBoundingClientRect();return {width:t.width,end:r.right-parseFloat(getComputedStyle(el).paddingRight)-t.left};});
 expect(measure.width).toBeGreaterThan(768);expect(measure.end).toBeLessThanOrEqual(measure.width/2+2);
 const popup=page.locator("#umdsNotificationPopup");await page.locator("[data-umds-center]:visible").click();await expect(popup).toBeVisible();
 const before=(await popup.boundingBox()).width;expect(before).toBeGreaterThanOrEqual(330);
 const immediate=await popup.locator("tbody strong").first().evaluate(el=>{el.textContent="Длинное уведомление о состоянии объекта и обновлении аналитических данных за отчётный период";const p=el.closest("#umdsNotificationPopup").getBoundingClientRect();return {left:p.left,right:p.right,width:p.width};});
 expect(immediate.left).toBeGreaterThanOrEqual(7);expect(immediate.right).toBeLessThanOrEqual(1913);
 await expect.poll(async()=>(await popup.boundingBox()).width).toBeGreaterThan(before);
 const bounds=await popup.boundingBox();expect(bounds.x+bounds.width).toBeLessThanOrEqual(1913);expect(bounds.x).toBeGreaterThanOrEqual(7);
 await page.setViewportSize({width:320,height:844});await page.locator("[data-umds-center]:visible").click();await expect(popup).toBeVisible();expect((await popup.boundingBox()).width).toBeLessThanOrEqual(304);
});

for(const width of [390,1280])test("Liquid 4K SVG wallpapers and account preferences "+width,async({page})=>{
 await page.setViewportSize({width,height:844});await page.emulateMedia({colorScheme:"light"});await page.goto("/");
 const body=page.locator("body"),picker=page.locator("#umdsWallpaperPicker"),layer=page.locator(".umds-wallpaper-layer");
 const open=async()=>{if(width<768)await page.locator("#umdsMobileBurger").click();await page.locator("#userTrigger").click();await page.locator("#umdsThemeOpen").click();};
 const live=await body.getAttribute("data-liquid-capable")==="true";
 const assertWallpaper=async(name)=>{if(live){await expect.poll(()=>layer.evaluate(el=>getComputedStyle(el).backgroundImage)).toContain(name+".svg");const url=await layer.evaluate(el=>getComputedStyle(el).backgroundImage.match(/url\(["']?([^"')]+)["']?\)/)?.[1]);expect(await page.evaluate(async url=>{const img=new Image();img.src=url;await img.decode();return [img.naturalWidth,img.naturalHeight]},url)).toEqual([3840,2160]);}};
 await open();await expect(picker).toBeHidden();await page.locator("#umdsGlass").locator("..").click();await expect(picker).toBeVisible();await assertWallpaper("midnight-depth-light");await page.locator("#umdsWallpaperNext").click();await assertWallpaper("aurora-flow-light");await page.emulateMedia({colorScheme:"dark"});await expect(body).toHaveClass(/dark/);await assertWallpaper("aurora-flow-dark");
 await page.reload();await expect(body).toHaveAttribute("data-umds-wallpaper","aurora");await open();await page.locator("input[name=umds-theme-choice][value=light]").check();await assertWallpaper("aurora-flow-light");
 await page.locator(".umds-shell-compact").evaluate(el=>el.dataset.umdsAccount="wallpaper-test-other");await expect(body).toHaveAttribute("data-umds-wallpaper","midnight");await expect(body).toHaveAttribute("data-umds-appearance","solid");
 await page.locator(".umds-shell-compact").evaluate(el=>el.dataset.umdsAccount="demo");await expect(body).toHaveAttribute("data-umds-wallpaper","aurora");
 await page.goto("/components/");await expect(body).toHaveAttribute("data-umds-wallpaper","aurora");await page.goto("/classic.html");await expect(body).toHaveAttribute("data-umds-wallpaper","aurora");
});

test("dashboard uses shared analytical components and functional object filters",async({page})=>{
 await page.setViewportSize({width:1280,height:900});const errors=[];page.on("pageerror",e=>errors.push(e.message));await page.goto("/");
 for(const id of ["chart-area","chart-bar","chart-donut"])await expect(page.locator("#"+id+" svg")).toHaveCount(1);await expect(page.locator(".umds-overview-grid .umds-overview-card")).toHaveCount(4);await expect(page.locator(".umds-overview-grid .umds-chart")).toHaveCount(0);
 await expect(page.locator("#chart-donut .umds-chart-total")).toHaveText("128");
 await expect(page.locator("#tasks progress")).toHaveCount(3);await expect(page.locator("#umdsOverviewNewEvents")).toHaveText("11");
 await page.locator("#umdsObjectSearch").fill("Horizon");await expect(page.locator("#objects tbody tr:visible")).toHaveCount(1);await expect(page.locator("#umdsObjectResults")).toHaveText("1 / 3 записей");
 await page.locator("#umdsObjectStatus").selectOption("Активен");await expect(page.locator("#objects tbody tr:visible")).toHaveCount(0);await page.locator("#umdsObjectSearch").fill("");await expect(page.locator("#objects tbody tr:visible")).toHaveCount(2);
 await page.locator("#umdsObjectStatus").selectOption("");await page.locator('#objects [data-umds-seen="object-horizon"]').click();await expect(page.locator("#umdsOverviewNewEvents")).toHaveText("10");expect(errors).toEqual([]);
 await page.goto("/components/");
 const catalogCards=page.locator("#charts .umds-overview-grid .umds-overview-card");await expect(catalogCards).toHaveCount(4);
 for(const [index,value] of ["128","112","11","99,8%"].entries())await expect(catalogCards.nth(index).locator(".umds-overview-value")).toHaveText(value);
 const type=await catalogCards.first().evaluate(el=>{const body=getComputedStyle(document.body),card=getComputedStyle(el),value=getComputedStyle(el.querySelector(".umds-overview-value"));return {cardFamily:card.fontFamily.replace(/["']/g,"").replace(/\s+/g," ").trim(),bodyFamily:body.fontFamily.replace(/["']/g,"").replace(/\s+/g," ").trim(),manifestFamily:body.getPropertyValue("--umds-font-body").replace(/["']/g,"").replace(/\s+/g," ").trim(),valueFamily:value.fontFamily.replace(/["\']/g,"").replace(/\s+/g," ").trim(),valueSize:value.fontSize,valueWeight:value.fontWeight,valueLine:value.lineHeight,kpiSize:body.getPropertyValue("--umds-type-overview-size").trim(),kpiWeight:body.getPropertyValue("--umds-type-overview-weight").trim(),kpiLine:body.getPropertyValue("--umds-type-overview-line").trim(),rootSize:getComputedStyle(document.documentElement).fontSize};});
 const toPx=v=>v.endsWith("rem")?(parseFloat(v)*parseFloat(type.rootSize))+"px":v;
 expect(type.cardFamily).toBe(type.bodyFamily);expect(type.bodyFamily).toBe(type.manifestFamily);expect(type.valueFamily).toBe(type.manifestFamily);await page.evaluate(()=>document.fonts.ready);expect(await page.evaluate(()=>[...document.fonts].some(f=>f.family.replace(/["\']/g,"")==="Inter"&&f.status==="loaded"))).toBe(true);
 expect(type.valueSize).toBe(toPx(type.kpiSize));expect(type.valueWeight).toBe(type.kpiWeight);expect(type.valueLine).toBe(toPx(type.kpiLine));
 expect(errors).toEqual([]);
});
test("shared notification center in catalog has dot-only rows, context and close",async({page})=>{
 await page.goto("/components/");const root=page.locator("#notification-demo"),trigger=root.locator(".umds-notification-trigger"),panel=root.locator(".umds-notification-panel"),more=root.locator("[data-notification-more]"),menu=root.locator(".umds-notification-context");
 await trigger.click();await expect(panel).toBeVisible();await expect(panel.locator("thead")).toHaveCount(0);await expect(panel.locator(".umds-notification-chevron")).toHaveCount(2);await expect(panel.locator(".umds-unseen-marker")).toHaveCount(2);await expect(menu).toBeHidden();
 await more.click();await expect(menu).toBeVisible();await expect(menu.getByRole("menuitem")).toHaveText("Прочитать всё");await page.keyboard.press("Escape");await expect(menu).toBeHidden();await expect(panel).toBeVisible();
 await panel.locator(".umds-notification-item-link").first().click();await expect(panel).toBeHidden();await expect(trigger.locator(".umds-notification-count")).toHaveText("1");await trigger.click();await more.click();await menu.getByRole("menuitem").click();await expect(panel.locator(".umds-unseen-marker")).toHaveCount(0);await expect(panel).toBeVisible();await panel.locator("[data-notification-close]").click();await expect(panel).toBeHidden();await expect(trigger).toBeFocused();
});
test("system preferences reuse Switch and Radio within a single container",async({page})=>{
 await page.setViewportSize({width:1280,height:900});await page.goto("/");await page.locator("#userTrigger").click();await page.locator("#umdsThemeOpen").click();
 const container=page.locator("#umdsThemePanel .umds-theme-controls");await expect(container.locator(".umds-radio-group")).toHaveCount(2);await expect(container.getByRole("radio")).toHaveCount(6);await expect(container.getByRole("switch")).toHaveCount(1);
 await expect(page.locator("body")).toHaveAttribute("data-umds-appearance","solid");await expect(container.locator("#umdsWallpaperPicker")).toBeHidden();await container.locator(".umds-switch").click();await expect(container.getByRole("switch")).toBeChecked();await expect(page.locator("body")).toHaveAttribute("data-umds-appearance","liquid");await expect(container.locator("#umdsWallpaperPicker")).toBeVisible();
});

for(const width of [390,1440,3440])test("visual acceptance matrix Unified themes and fallback "+width,async({page},info)=>{
 await page.setViewportSize({width,height:900});for(const [theme,appearance,wallpaper] of [["light","solid","midnight"],["dark","solid","midnight"],["light","liquid","midnight"],["dark","liquid","midnight"],["light","liquid","aurora"],["dark","liquid","aurora"],["light","fallback","midnight"],["dark","fallback","midnight"]]){
  await page.goto("/");await page.evaluate(p=>localStorage.setItem("umds-preferences:demo",JSON.stringify(p)),{theme,appearance:appearance==="fallback"?"liquid":appearance,wallpaper,typography:"standard"});await page.reload();await page.evaluate(()=>document.fonts.ready);
  const body=page.locator("body");await expect(body).toHaveAttribute("data-umds-appearance",appearance==="fallback"?"liquid":appearance);if(appearance==="fallback")await body.evaluate(el=>el.dataset.liquidCapable="false");await expect(body).toHaveAttribute("data-umds-wallpaper",wallpaper);
  if(theme==="dark")await expect(body).toHaveClass(/dark/);else await expect(body).not.toHaveClass(/dark/);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  await info.attach([theme,appearance,wallpaper,width].join("-"),{body:await page.screenshot({animations:"disabled",fullPage:width<2560}),contentType:"image/png"});
  const bell=page.locator(width<768?".umds-mobile-notifications":".umds-desktop-notifications");await bell.click();await expect(page.locator("#umdsNotificationPopup")).toBeVisible();
  await info.attach(["notification",theme,appearance,wallpaper,width].join("-"),{body:await page.screenshot({animations:"disabled"}),contentType:"image/png"});await page.keyboard.press("Escape");
 }
});

test("responsive workspace at 320 through 3840 CSS pixels",async({page})=>{
 await page.goto("/");await page.evaluate(()=>localStorage.setItem("umds-preferences:demo",JSON.stringify({theme:"light",appearance:"solid",typography:"standard",wallpaper:"midnight"})));await page.reload();
 const main=page.locator(".umds-shell-compact .main"),content=page.locator("#main-content"),chart=page.locator("#chart-area"),bell=page.locator(".umds-desktop-notifications");
 for(const width of [320,390,768,1024,1280,1440,1920,2560,3440,3840]){
  await page.setViewportSize({width,height:900});await expect.poll(async()=>content.evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(" ").length)).toBe(1);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  const c=await chart.boundingBox();expect(c.height).toBeLessThanOrEqual(225);expect(await chart.evaluate(el=>Math.abs(el.clientWidth-el.parentElement.clientWidth))).toBeLessThanOrEqual(2);
  await expect(page.locator(".umds-compact-title")).toHaveCSS("font-size","24px");
  if(width>=768){await expect(bell).toBeVisible();const first=await bell.boundingBox();await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));const last=await bell.boundingBox();expect(Math.abs(first.y-last.y)).toBeLessThanOrEqual(1);expect(last.x+last.width).toBeLessThanOrEqual(width);await page.evaluate(()=>window.scrollTo(0,0));}
 }
});
test("catalog responsive geometry at wide and ultrawide widths",async({page})=>{
 await page.goto("/components/");for(const width of [320,390,768,1024,1440,1920,2560,3440,3840]){
 await page.setViewportSize({width,height:900});expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 const offenders=await page.locator(".page :is(.section)").evaluateAll(sections=>sections.flatMap(el=>{const r=el.getBoundingClientRect();return r.left<-.5||r.right>innerWidth+1?[el.id||el.getAttribute("aria-label")||"(unnamed section)"]:[]}));expect(offenders).toEqual([]);
 for(const id of ["chart-line","chart-bar","chart-donut","chart-area"]){const c=await page.locator("#"+id).boundingBox();if(c){expect(c.height).toBeLessThanOrEqual(225);if(id!=="chart-area")expect(c.width).toBeLessThanOrEqual(641);else expect(await page.locator("#"+id).evaluate(el=>Math.abs(el.clientWidth-(el.parentElement.clientWidth-parseFloat(getComputedStyle(el.parentElement).paddingLeft)-parseFloat(getComputedStyle(el.parentElement).paddingRight))))).toBeLessThanOrEqual(2);}}
 }
});

for(const width of [320,1440,3840])test("all catalog sections and dashboard typography at "+width,async({page})=>{
 test.setTimeout(120000);await page.setViewportSize({width,height:900});
 for(const theme of ["light","dark"])for(const typography of ["small","standard","large"]){
  await page.goto("/");await page.evaluate(p=>localStorage.setItem("umds-preferences:demo",JSON.stringify(p)),{theme,typography,appearance:"solid",wallpaper:"midnight"});await page.reload();await expect(page.locator("body")).toHaveAttribute("data-umds-typography",typography);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  await page.goto("/components/");await page.locator("body").evaluate((el,v)=>el.dataset.umdsTypography=v,typography);
  const sections=page.locator(".page :is(.section)");await expect(sections).toHaveCount(34);await expect(page.locator(".page :is(.section)[id]")).toHaveCount(33);await expect(page.locator(".page :is(.section)#side-sheet")).toHaveCount(1);await expect(page.locator('.page :is(.section)[aria-label="Data Grid width and novelty specimens"]')).toHaveCount(1);
  const offenders=await sections.evaluateAll(els=>els.flatMap(el=>{const r=el.getBoundingClientRect();return r.left<-.5||r.right>innerWidth+1?[el.id]:[]}));expect(offenders).toEqual([]);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 }
});

test("data-aware compact and full-width charts preserve plot height and workspace spans",async({page})=>{
 for(const path of ["/","/components/"]){
  await page.goto(path);
  for(const width of [320,1440,2560,3840]){
   await page.setViewportSize({width,height:900});
   const area=page.locator("#chart-area"),bar=page.locator("#chart-bar"),donut=page.locator("#chart-donut");
   await expect(area).toHaveAttribute("data-chart-layout","full");
   await expect(bar).toHaveAttribute("data-chart-layout","compact");await expect(bar).toHaveAttribute("data-chart-count","3");
   await expect(donut).toHaveAttribute("data-chart-layout","compact");
   for(const [plot,limit] of [[bar,352],[donut,320]]){
    const box=await plot.boundingBox();expect(box.width).toBeLessThanOrEqual(limit+1);expect(box.height).toBeLessThanOrEqual(225);
    const card=plot.locator("xpath=ancestor::*[contains(concat(' ',normalize-space(@class),' '),' content__card ') or contains(concat(' ',normalize-space(@class),' '),' panel ')][1]");
    const frame=await card.boundingBox();expect(box.width).toBeLessThanOrEqual(frame.width+1);if(!(await card.evaluate(el=>el.matches(".umds-container--half,.umds-container--third"))))expect(frame.width).toBeLessThanOrEqual(641);
    await expect(card).toHaveCSS("grid-column-start","auto");
   }
   await expect(area).toHaveCSS("height","224px");
   const geometry=await area.evaluate(el=>{const panel=el.closest(".content__card,.panel"),grid=panel.parentElement,css=getComputedStyle(grid),available=grid.clientWidth-parseFloat(css.paddingLeft)-parseFloat(css.paddingRight);return {plot:el.clientWidth,panel:panel.getBoundingClientRect().width,available,inner:panel.clientWidth-parseFloat(getComputedStyle(panel).paddingLeft)-parseFloat(getComputedStyle(panel).paddingRight)}});
   expect(Math.abs(geometry.plot-geometry.inner)).toBeLessThanOrEqual(2);expect(Math.abs(geometry.panel-geometry.available)).toBeLessThanOrEqual(2);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  }
 }
});

test("canonical native Select across Dashboard, notification filters and Data Grid",async({page})=>{
 for(const width of [390,1440,3840]){
  await page.setViewportSize({width,height:900});
  for(const path of ["/","/components/"]){
   await page.goto(path);
   await expect(page.locator("select:not(.umds-select)")).toHaveCount(0);
   const fields=page.locator("select.umds-select");const expectedIds=path==="/"?["umdsObjectStatus","umdsEventModule","umdsEventStatus","umdsEventSeverity"]:["status","status-error","status-disabled","table-density","table-status","essential-filter","error-variant"];await expect(fields).toHaveCount(expectedIds.length);expect((await fields.evaluateAll(els=>els.map(e=>e.id))).sort()).toEqual(expectedIds.sort());
   for(const field of await fields.all()){
    const style=await field.evaluate(el=>{const c=getComputedStyle(el);return {appearance:c.appearance,background:c.backgroundImage,padding:parseFloat(c.paddingInlineEnd),height:el.getBoundingClientRect().height,position:c.backgroundPosition};});
    expect(style.appearance).toBe("none");expect(style.background).toContain("data:image/svg+xml");expect(style.padding).toBeGreaterThanOrEqual(40);
    expect(style.height).toBeGreaterThanOrEqual(width<768?44:40);
    expect(style.height).toBeLessThanOrEqual(49);
   }
   if(path==="/"){await page.locator("#umdsEventModule").selectOption("objects");await expect(page.locator("#umdsEventModule")).toHaveValue("objects");await expect(page.locator(".umds-overview-grid .umds-chart")).toHaveCount(0);if(width>=768)for(const field of await page.locator(".umds-event-filters select").all())expect((await field.boundingBox()).width).toBeLessThanOrEqual(257);}
   else{await page.locator("#table-density").selectOption("compact");await expect(page.locator("#table-density")).toHaveValue("compact");await expect(page.locator("#status-error")).toHaveAttribute("aria-invalid","true");await expect(page.locator("#status-disabled")).toBeDisabled();}
  }
 }
});


test("Liquid preference, static material and unified view",async({page})=>{
 await page.setViewportSize({width:1280,height:900});await page.goto("/");
 await expect(page.locator("body")).toHaveAttribute("data-umds-appearance","solid");
 await page.locator("#userTrigger").click();await page.locator("#umdsThemeOpen").click();await page.locator("#umdsGlass").locator("..").click();
 await expect(page.locator("body")).toHaveAttribute("data-umds-appearance","liquid");
 await page.reload();await expect(page.locator("body")).toHaveAttribute("data-umds-appearance","liquid");
 await page.goto("/components/");await expect(page.locator("body")).toHaveAttribute("data-umds-appearance","liquid");
 await expect(page.locator("#liquid-toggle")).toHaveCount(0);await expect(page.locator("#umdsGlass")).toBeChecked();
 await page.goto("/workspace.html");await expect(page.locator("body")).toHaveAttribute("data-umds-layout","unified");
 await expect(page.locator("body")).toHaveAttribute("data-umds-appearance","liquid");
 const support=await page.evaluate(()=>CSS.supports("background-color","color-mix(in srgb,white 70%,transparent)")&&!matchMedia("(prefers-reduced-transparency: reduce)").matches);
 const body=page.locator("body");await expect(body).toHaveAttribute("data-liquid-capable",String(support));
 const readNested=locator=>locator.evaluate(el=>{
  const c=getComputedStyle(el),v=c.backgroundColor;
  const canvas=document.createElement("canvas");canvas.width=canvas.height=1;
  const ctx=canvas.getContext("2d",{willReadFrequently:true});
  if(!ctx||!CSS.supports("color",v))throw new Error("Cannot decode computed color: "+v);
  ctx.fillStyle=v;ctx.fillRect(0,0,1,1);
  const pixelAlpha=ctx.getImageData(0,0,1,1).data[3]/255;
  const slash=v.match(/\/\s*([\d.]+)(%)?\s*\)$/),rgba=v.match(/^rgba\([^,]+,[^,]+,[^,]+,\s*([\d.]+)\)$/);
  const alpha=slash?Number(slash[1])/(slash[2]?100:1):rgba?Number(rgba[1]):pixelAlpha;
  return {id:el.id||el.className||el.tagName,color:v,alpha,pixelAlpha,tint:c.getPropertyValue("--umds-glass-nested-opacity").trim(),transition:c.transitionProperty,animations:el.getAnimations().map(a=>a.transitionProperty||a.animationName||a.constructor.name),filters:[c.getPropertyValue("backdrop-filter"),c.getPropertyValue("-webkit-backdrop-filter"),c.backdropFilter,c.webkitBackdropFilter].filter(v=>v&&v!=="none"),opacity:c.opacity,image:c.backgroundImage,shadow:c.boxShadow};
 });
 const expectNested=async(locator,rim)=>{
  const immediate=await readNested(locator);
  expect(immediate.transition.split(/\s*,\s*/).every(p=>p==="color"||p==="none"),JSON.stringify(immediate)).toBe(true);
  expect(immediate.animations.some(p=>p==="all"||p.startsWith("background")),JSON.stringify(immediate)).toBe(false);
  await expect.poll(async()=>(await readNested(locator)).alpha).toBeCloseTo(Number(immediate.tint),2);
  const m=await readNested(locator);
  expect(m.alpha,JSON.stringify(m)).toBeCloseTo(Number(immediate.tint),2);
  expect(m.pixelAlpha,JSON.stringify(m)).toBeCloseTo(Number(immediate.tint),2);
  expect(["0.32","0.72"]).toContain(m.tint);expect(m.filters).toEqual([]);expect(m.opacity).toBe("1");
  if(rim){expect(m.image).toContain("linear-gradient");expect(m.shadow).toContain("inset");}
 };
 const sheet=page.locator("#main-content > .umds-liquid-sheet");
 await expect(sheet).toHaveCount(1);await expect(sheet).toHaveAttribute("aria-hidden","true");
 if(support){
  await expect(sheet).toBeVisible();
  const material=()=>sheet.evaluate(el=>{const c=getComputedStyle(el);return {background:c.backgroundColor,image:c.backgroundImage,shadow:c.boxShadow,position:c.position,pointer:c.pointerEvents,filters:[c.getPropertyValue("backdrop-filter"),c.getPropertyValue("-webkit-backdrop-filter"),c.backdropFilter,c.webkitBackdropFilter].filter(v=>v&&v!=="none")};});
  const m=await material();expect(m.background).not.toBe("rgba(0, 0, 0, 0)");expect(m.image).toContain("linear-gradient");
  expect(m.shadow).toContain("inset");expect(m.position).toBe("absolute");expect(m.pointer).toBe("none");expect(m.filters).toEqual([]);
  await expect(page.locator("#overview")).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
  await expectNested(page.locator(".umds-overview-grid>.umds-overview-card").first(),true);
  await expectNested(page.locator("#reports .umds-data-grid"),false);
  await expectNested(page.locator("#reports .umds-data-grid thead"),false);
  await expect(page.locator(".content__card.chart-panel").first()).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
  await expect(page.locator("#chart-area")).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
  await expect(page.locator("#reports .chart-panel")).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
  const solid=page.locator("#overview");
  await solid.evaluate(el=>el.setAttribute("data-umds-glass-surface","solid"));
  await expect.poll(async()=>(await readNested(solid)).alpha).toBe(1);
  await expect.poll(async()=>(await readNested(page.locator(".umds-overview-grid>.umds-overview-card").first())).alpha).toBe(1);
  await solid.evaluate(el=>el.removeAttribute("data-umds-glass-surface"));await expect(solid).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
  const activeFilters=await page.locator("body *").evaluateAll(els=>els.filter(el=>{
   const s=getComputedStyle(el);return [s.backdropFilter,s.webkitBackdropFilter,s.getPropertyValue("backdrop-filter"),s.getPropertyValue("-webkit-backdrop-filter")].some(v=>v&&v!=="none");
  }).map(el=>el.id||el.className||el.tagName));
  expect(activeFilters).toEqual([]);
 }else{await expect(sheet).toBeHidden();}
 await expect(page.locator("#chart-area svg")).toHaveCount(1);
 await page.goto("/components/?layout=unified");await expect(page.locator("body")).toHaveAttribute("data-umds-layout","unified");
 const catalogSheet=page.locator(".page > .umds-liquid-sheet");await expect(catalogSheet).toHaveCount(1);
 if(support){
  await expect(catalogSheet).toBeVisible();
  const m=await catalogSheet.evaluate(el=>{const c=getComputedStyle(el);return {background:c.backgroundColor,image:c.backgroundImage,shadow:c.boxShadow,filter:c.backdropFilter||c.webkitBackdropFilter||"none"};});
  expect(m.background).not.toBe("rgba(0, 0, 0, 0)");expect(m.image).toContain("linear-gradient");expect(m.shadow).toContain("inset");expect(m.filter).toBe("none");
  await expect(page.locator(".page .panel").first()).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
  await expect(page.locator(".page .chart-panel").first()).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
  await expectNested(page.locator(".page .umds-overview-card").first(),true);
  await expectNested(page.locator(".page .data-table").first(),false);
  await expect(page.locator("#chart-area")).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
  await expect(page.locator(".umds-notification-center-popup .umds-notification-grid")).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
  for(const dark of [false,true]){
   await page.evaluate(dark=>document.body.classList.toggle("dark",dark),dark);
   await expect(page.locator(".page .panel").first()).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
   await expectNested(page.locator(".page .umds-overview-card").first(),true);
   await expectNested(page.locator(".page .data-table").first(),false);
  }
  await page.evaluate(()=>document.body.dataset.liquidCapable="false");
  await expect(catalogSheet).toBeHidden();expect((await readNested(page.locator(".page .panel").first())).alpha).toBe(0);expect((await readNested(page.locator(".page"))).alpha).toBe(1);
 }else await expect(catalogSheet).toBeHidden();
});

test("mobile drawer motion preserves inert, focus and reduced motion",async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto("/");const rail=page.locator("#sidebar"),burger=page.locator("#umdsMobileBurger");
 await expect(rail).toBeHidden();await burger.click();await expect(rail).toBeVisible();await expect(burger).toHaveAttribute("aria-expanded","true");
 const motion=await rail.evaluate(el=>{const s=getComputedStyle(el);return {duration:s.transitionDuration.split(",")[0].trim(),property:s.transitionProperty.split(",")[0].trim(),token:s.getPropertyValue("--umds-motion-open").trim()};});expect(motion.property).toBe("transform");expect(parseFloat(motion.duration)*1000).toBe(parseFloat(motion.token));
 await page.keyboard.press("Escape");await expect(burger).toBeFocused();await expect(rail).toBeHidden();expect(await rail.evaluate(el=>el.inert)).toBe(true);
 await page.emulateMedia({reducedMotion:"reduce"});await burger.click();await expect(rail).toBeVisible();expect(await rail.evaluate(el=>getComputedStyle(el).transitionDuration)).toBe("0s");
});
test("packed composition and catalog sidebar retain canonical order",async({page})=>{
 await page.setViewportSize({width:1920,height:900});await page.goto("/");const content=page.locator("#main-content");await expect(content).not.toHaveAttribute("data-umds-packed","true");
 await expect(page.locator("#notifications")).toHaveCSS("grid-row-end","auto");
 expect(await content.evaluate(el=>getComputedStyle(el).gridAutoFlow)).toBe("row");
 await page.goto("/components/");await expect(page.locator(".page")).not.toHaveAttribute("data-umds-packed","true");await expect(page.locator(".umds-catalog-nav a")).toHaveCount(33);await expect(page.locator(".umds-catalog-nav a[href='#side-sheet']")).toHaveCount(1);await expect(page.locator(".umds-catalog-nav a").first()).toHaveAttribute("aria-current","location");
 await page.setViewportSize({width:390,height:844});const menu=page.locator(".umds-mobile-burger");await expect(menu).toBeVisible();await expect(page.locator("#sidebar")).toBeHidden();await menu.click();await expect(page.locator("#sidebar")).toBeVisible();
});


test("Liquid shell, catalog and floating surfaces have deliberate spacing",async({page})=>{
 await page.setViewportSize({width:1280,height:900});
 await page.goto("/");
 await page.evaluate(()=>localStorage.setItem("umds-preferences:demo",JSON.stringify({theme:"light",appearance:"liquid",typography:"standard",wallpaper:"midnight"})));
 await page.reload();await expect(page.locator("body")).toHaveAttribute("data-umds-appearance","liquid");
 const shell=page.locator(".umds-shell-compact"),main=page.locator(".umds-shell-compact .main"),rail=page.locator("#sidebar"),content=page.locator("#main-content"),footer=page.locator(".umds-compact-footer");
 expect(parseFloat(await shell.evaluate(el=>getComputedStyle(el).columnGap))).toBeGreaterThanOrEqual(16);
 expect(parseFloat(await main.evaluate(el=>getComputedStyle(el).rowGap))).toBeGreaterThanOrEqual(16);
 const rb=await rail.boundingBox(),mb=await main.boundingBox(),cb=await content.boundingBox(),fb=await footer.boundingBox();
 expect(mb.x-rb.x-rb.width).toBeGreaterThanOrEqual(15);
 expect(fb.y-cb.y-cb.height).toBeGreaterThanOrEqual(15);
 await page.locator("[data-umds-center]:visible").click();const popup=page.locator("#umdsNotificationPopup");await expect(popup).toBeVisible();
 expect(parseFloat(await popup.evaluate(el=>getComputedStyle(el).paddingLeft))).toBeGreaterThanOrEqual(20);
 await expect(page.locator("#umdsAllNotifications")).toHaveText("Все уведомления");
 await page.keyboard.press("Escape");
 await page.locator("#userTrigger").click();const profile=page.locator(".user-menu__dropdown");await expect(profile).toBeVisible();
 expect(parseFloat(await profile.evaluate(el=>getComputedStyle(el).paddingLeft))).toBeGreaterThanOrEqual(20);

 await page.goto("/components/");await expect(page.locator("body")).toHaveAttribute("data-umds-appearance","liquid");
 const layout=page.locator(".layout"),toc=page.locator("#sidebar"),catalogPage=page.locator(".page"),catalogFooter=page.locator(".layout>.catalog-footer");
 expect(parseFloat(await layout.evaluate(el=>getComputedStyle(el).columnGap))).toBeGreaterThanOrEqual(16);
 await page.evaluate(()=>document.fonts.ready);
 // Measure all three boxes in the same layout snapshot; keep the exact 2px tolerance.
 const boxes=()=>layout.evaluate(el=>{const box=s=>{const r=el.querySelector(s).getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height};};return {rail:box(":scope > #sidebar"),content:box(":scope > .page"),footer:box(":scope > .catalog-footer")};});
 await expect.poll(async()=>{const {content,footer}=await boxes();return Math.max(Math.abs(footer.x-content.x),Math.abs(footer.width-content.width));}).toBeLessThanOrEqual(2);
 const {rail:tb,content:pb,footer:fb2}=await boxes();
 expect(pb.x-tb.x-tb.width).toBeGreaterThanOrEqual(15);
 expect(fb2.y-pb.y-pb.height).toBeGreaterThanOrEqual(15);expect(Math.abs(fb2.x-pb.x)).toBeLessThanOrEqual(2);expect(Math.abs(fb2.width-pb.width)).toBeLessThanOrEqual(2);
 await expect(toc.locator(".sidebar__logo")).toBeVisible();
 const active=toc.locator(".umds-catalog-nav a[aria-current=location]");
 await expect(active).toHaveCount(1);
 const readSelection=el=>{const s=getComputedStyle(el),probe=document.createElement("span");probe.style.color="var(--umds-color-primary)";el.append(probe);const primary=getComputedStyle(probe).color;probe.style.color="var(--umds-color-primary-hover)";const hover=getComputedStyle(probe).color;probe.style.color="var(--umds-color-on-primary)";const foreground=getComputedStyle(probe).color;probe.remove();return {background:s.backgroundColor,color:s.color,icon:getComputedStyle(el.querySelector("i")).color,font:s.fontFamily,duration:s.transitionDuration,primary,hover,foreground};};
 const assertSelection=async()=>{const navStyle=await active.evaluate(readSelection);expect([navStyle.primary,navStyle.hover]).toContain(navStyle.background);expect(navStyle.color).toBe(navStyle.foreground);expect(navStyle.icon).toBe(navStyle.color);expect(navStyle.font).toContain("Inter");expect(navStyle.duration.split(",").every(x=>parseFloat(x)===0)).toBe(true);};
 await assertSelection();
 await page.evaluate(()=>location.hash="#foundations");await expect(active).toHaveAttribute("href","#foundations");await assertSelection();
 await page.evaluate(()=>location.hash="#typography");await expect(active).toHaveAttribute("href","#typography");await assertSelection();
 const overview=page.locator("#charts .umds-overview-grid .umds-overview-card .umds-overview-value").first();
 await expect(overview).toBeVisible();expect(await overview.evaluate(el=>getComputedStyle(el).fontFamily)).toContain("Inter");

 await page.setViewportSize({width:2560,height:900});await page.goto("/components/");await expect(page.locator(".page")).not.toHaveAttribute("data-umds-packed","true");
 const packed=await page.locator(".page").evaluate(el=>({tracks:getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length,columnGap:getComputedStyle(el).columnGap,rowGap:getComputedStyle(el).rowGap,rows:[...el.querySelectorAll(":scope > .section")].every(x=>x.style.gridRowEnd.startsWith("span "))}));
 expect(packed.tracks).toBe(1);expect(packed.columnGap).toBe("32px");expect(packed.rowGap).toBe("32px");expect(packed.rows).toBe(false);
});

test("Native flow geometry: no overlaps, no inline placement and preserved order",async({page})=>{
 test.setTimeout(240000);
 for(const path of ["/","/components/","/?layout=unified","/components/?layout=unified"])for(const width of [390,1440,1920,2560,3840]){
  await page.setViewportSize({width,height:900});await page.goto(path);await page.evaluate(()=>document.fonts.ready);
  const grid=page.locator(path.startsWith("/components/")?".page":"#main-content");if(width>=1440)await expect(grid).not.toHaveAttribute("data-umds-packed","true");
  {
   await expect(page.locator("body")).toHaveAttribute("data-umds-layout","unified");
   const sheet=grid.locator(":scope > .umds-liquid-sheet");await expect(sheet).toHaveCount(1);
   if(await page.locator("body").getAttribute("data-umds-appearance")==="liquid"&&await page.locator("body").getAttribute("data-liquid-capable")==="true"){
    await expect(sheet).toBeVisible();await expect.poll(()=>grid.evaluate(el=>{const s=el.querySelector(":scope > .umds-liquid-sheet"),a=el.getBoundingClientRect(),b=s.getBoundingClientRect(),c=getComputedStyle(s);return {aligned:[a.left-b.left,a.top-b.top,a.right-b.right,a.bottom-b.bottom].every(v=>Math.abs(v)<=1),absolute:c.position,pointer:c.pointerEvents,hidden:s.getAttribute("aria-hidden")};}),{message:path+" "+width+" sheet bounds"}).toEqual({aligned:true,absolute:"absolute",pointer:"none",hidden:"true"});
   }else await expect(sheet).toBeHidden();
  }
  await expect.poll(()=>grid.evaluate(el=>{
   const items=[...el.children].filter(c=>!c.classList.contains("umds-liquid-sheet")).flatMap(c=>c.classList.contains("umds-dashboard-chart-grid")?[...c.children]:[c]).filter(c=>c.getBoundingClientRect().height>0);
   const rs=items.map(c=>({id:c.id||c.className,...c.getBoundingClientRect().toJSON()}));const errors=[];
   for(let i=0;i<rs.length;i++)for(let j=i+1;j<rs.length;j++){const a=rs[i],b=rs[j];if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1)errors.push("overlap "+a.id+" / "+b.id);if(b.top<a.top-1)errors.push("order "+a.id+" / "+b.id);}
   return errors;
  }),{message:path+" "+width+" geometry"}).toEqual([]);
  await expect.poll(()=>grid.evaluate(el=>[...el.children].filter(c=>!c.classList.contains("umds-liquid-sheet")).every(c=>!c.style.gridRowStart&&!c.style.gridRowEnd))).toBe(true);
 }
});

for(const width of [390,1440])test("right-side data sheet focus, dismissal and geometry "+width,async({page})=>{
 await page.setViewportSize({width,height:844});
 await page.goto("/components/");
 const button=page.locator("#side-sheet-demo-open"),sheet=page.locator("#side-sheet-demo");
 await button.click();
 await expect(sheet).toHaveJSProperty("open",true);
 await expect(button).toHaveAttribute("aria-expanded","true");
 await expect(page.locator("#side-sheet-demo-title")).toBeFocused();
 await sheet.evaluate(async el=>{await Promise.all(el.getAnimations().map(a=>a.finished.catch(()=>{})));});const rect=await sheet.boundingBox();
 expect(Math.abs(rect.x+rect.width-width)).toBeLessThanOrEqual(1);
 if(width<600)expect(Math.abs(rect.width-width)).toBeLessThanOrEqual(1);
 else expect(rect.width).toBeLessThanOrEqual(560);
 await page.keyboard.press("Escape");
 await expect(sheet).toBeHidden();
 await expect(button).toHaveAttribute("aria-expanded","false");
 await expect(button).toBeFocused();
 await button.click();
 await sheet.locator("[data-umds-sheet-close]").first().click();
 await expect(sheet).toBeHidden();
 await expect(button).toBeFocused();
 if(width>600){
  await button.click();
  await page.mouse.click(12,200);
  await expect(sheet).toBeHidden();
  await expect(button).toBeFocused();
 }
});
for(const path of ["/","/compact.html","/components/"])test("Mobile controls stay in place without a bar "+path,async({page})=>{
 test.setTimeout(120000);
 await page.setViewportSize({width:390,height:844});
 for(const theme of ["light","dark"])for(const appearance of ["solid","liquid"]){
  await page.goto(path);
  await page.evaluate(({theme,appearance})=>localStorage.setItem("umds-preferences:demo",JSON.stringify({theme,appearance,typography:"standard",wallpaper:"midnight"})),{theme,appearance});
  await page.reload();await page.mouse.move(195,120);
  const root=page.locator(".umds-shell-compact"),burger=page.locator("#umdsMobileBurger"),bell=page.locator(".umds-mobile-notifications"),body=page.locator("body");
  await expect(root.locator(".umds-mobile-header,.umds-mobile-brand")).toHaveCount(0);
  await expect(root.locator(":scope > #umdsMobileBurger")).toHaveCount(1);
  await expect(burger).toHaveCSS("position","fixed");await expect(burger).toHaveCSS("border-top-width","0px");
  const material=el=>{const s=getComputedStyle(el);return {background:s.backgroundColor,image:s.backgroundImage,rim:s.boxShadow,radius:s.borderTopLeftRadius,backdrop:s.backdropFilter||s.webkitBackdropFilter||"none"};};
  const normal=await burger.evaluate(material),live=appearance==="liquid"&&await body.getAttribute("data-liquid-capable")==="true";
  expect(normal.backdrop).toBe("none");
  if(live){expect(normal.image).not.toBe("none");expect(normal.rim).not.toBe("none");}
  else {expect(normal.image).toBe("none");expect(normal.rim).toBe("none");expect(normal.background).not.toBe("rgba(0, 0, 0, 0)");}
  const b=await burger.boundingBox();expect(b.x).toBeCloseTo(12,0);expect(b.y+b.height/2).toBeCloseTo(28,0);expect(b.width).toBeGreaterThanOrEqual(44);expect(b.height).toBeGreaterThanOrEqual(44);
  if(path!=="/components/"){
   await expect(root.locator(":scope > .umds-mobile-notifications")).toHaveCount(1);await expect(bell).toHaveCSS("position","fixed");await expect(bell).toHaveCSS("border-top-width","0px");
   const n=await bell.boundingBox();expect(390-n.x-n.width).toBeCloseTo(12,0);expect(n.y+n.height/2).toBeCloseTo(28,0);expect(n.height).toBeGreaterThanOrEqual(44);
   expect(await bell.evaluate(material)).toEqual(normal);
   await burger.hover();const hover=await burger.evaluate(material);expect(hover.background).not.toBe(normal.background);await bell.hover();await expect.poll(()=>bell.evaluate(material)).toEqual(hover);await page.mouse.move(195,120);
   await bell.click();await expect(page.locator("#umdsNotificationPopup")).toBeVisible();await page.keyboard.press("Escape");await expect(page.locator("#umdsNotificationPopup")).toBeHidden();await expect(bell).toBeFocused();
  }else await expect(bell).toHaveCount(0);
  // Real theme preference change while the drawer is open, without reloading.
  await burger.click();await expect(page.locator("#sidebar")).toBeVisible();await page.locator("#userTrigger").click();await page.locator("#umdsThemeOpen").click();
  const nextTheme=theme==="light"?"dark":"light";await page.locator(`input[name="umds-theme-choice"][value="${nextTheme}"]`).check();await expect.poll(()=>body.evaluate(el=>el.classList.contains("dark"))).toBe(nextTheme==="dark");
  await page.locator("#umdsGlass").locator("..").click();await expect(body).toHaveAttribute("data-umds-appearance",appearance==="solid"?"liquid":"solid");
  await page.keyboard.press("Escape");await page.keyboard.press("Escape");await page.keyboard.press("Escape");
  await expect(root.locator(".umds-mobile-header,.umds-mobile-brand")).toHaveCount(0);
  await expect(burger).toHaveCSS("border-top-width","0px");if(path!=="/components/"){await expect(bell).toHaveCSS("border-top-width","0px");await expect.poll(()=>bell.evaluate(material)).toEqual(await burger.evaluate(material));}
  await expect(page.locator("#sidebar")).toBeHidden();await expect(burger).toBeFocused();
  await page.evaluate(()=>window.scrollTo(0,500));await expect(burger).toBeInViewport();const moved=await burger.boundingBox();expect(moved.y).toBeCloseTo(b.y,0);
 }
 await page.setViewportSize({width:1280,height:844});await expect(page.locator("#umdsMobileBurger")).toBeHidden();if(path!=="/components/")await expect(page.locator(".umds-mobile-notifications")).toBeHidden();
});
test("Side Sheet close guard prevents losing pending edits",async({page})=>{
 await page.goto("/components/");
 await page.evaluate(()=>{
  const d=document.createElement("dialog");
  d.className="umds-side-sheet";
  d.innerHTML='<header class="umds-side-sheet__header"><h2 data-umds-sheet-title>Pending</h2><button data-umds-sheet-close type="button">Close</button></header>';
  document.body.append(d);
  window.__guardedSheet=window.UMDSSideSheet.bind(d,{onBeforeClose:()=>false});
  window.__guardedSheet.open();
 });
 const sheet=page.locator("dialog.umds-side-sheet").last();
 await page.keyboard.press("Escape");
 await expect(sheet).toHaveJSProperty("open",true);
 await sheet.locator("[data-umds-sheet-close]").click();
 await expect(sheet).toHaveJSProperty("open",true);
 await page.evaluate(()=>window.__guardedSheet.destroy());
 await expect(sheet).toBeHidden();
});


test("Native flow scale matrix preserves geometry on dashboard and catalog",async({page})=>{
 test.setTimeout(240000);
 for(const path of ["/","/components/"]){
  await page.goto(path);
  for(const scale of [.8,1,1.25,1.5,1.75,2,1]){
   await page.setViewportSize({width:Math.round(1920/scale),height:Math.round(1080/scale)});
   await page.evaluate(()=>document.fonts.ready);
   const grid=page.locator(path==="/"? "#main-content":".page");
   await expect.poll(()=>grid.evaluate(el=>{
    const items=[...el.children].filter(c=>!c.classList.contains("umds-liquid-sheet")).flatMap(c=>c.classList.contains("umds-dashboard-chart-grid")?[...c.children]:[c]).filter(c=>c.getBoundingClientRect().height>0);
    const rects=items.map(c=>c.getBoundingClientRect()),errors=[];
    for(let i=0;i<rects.length;i++){const a=rects[i];if(a.left< -1||a.right>innerWidth+1)errors.push("overflow "+i);for(let j=i+1;j<rects.length;j++){const b=rects[j];if(b.top<a.top-1)errors.push("order "+i+"/"+j);if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1)errors.push("overlap "+i+"/"+j);}}
    if(document.documentElement.scrollWidth>innerWidth+1)errors.push("document overflow");return errors;
   }),{message:path+" effective viewport scale "+scale}).toEqual([]);
  }
 }
});

test("Pietra Noctis resolves theme-specific vector wallpaper across pages",async({page})=>{
 for(const theme of ["light","dark"]){
  await page.goto("/");await page.evaluate(theme=>localStorage.setItem("umds-preferences:demo",JSON.stringify({theme,typography:"standard",appearance:"liquid",wallpaper:"pietra"})),theme);
  for(const path of ["/","/components/"]){await page.goto(path);await expect(page.locator("body")).toHaveAttribute("data-umds-wallpaper","pietra");if(await page.locator("body").getAttribute("data-liquid-capable")==="true"){const layer=page.locator(".umds-wallpaper-layer");await expect(layer).toHaveCSS("background-image",new RegExp("pietra-noctis-"+theme+"\\.svg"));const result=await page.evaluate(async theme=>{const img=new Image();img.src=new URL("assets/glass/pietra-noctis-"+theme+".svg",location.origin+"/").href;await img.decode();return [img.naturalWidth,img.naturalHeight];},theme);expect(result).toEqual([3840,2160]);}}
 }
});

test("Side Sheet contextual create edit history and guarded discard",async({page})=>{
 await page.goto("/components/");
 const sheet=page.locator("#side-sheet-demo"),create=page.locator("#side-sheet-demo-create"),edit=page.locator("#side-sheet-demo-edit"),history=page.locator("#side-sheet-demo-history");
 await create.click();await expect(sheet).toBeVisible();await expect(page.locator("#sheet-record-name")).toHaveValue("");
 await page.locator("#sheet-record-name").fill("QA record");
 await page.keyboard.press("Escape");await expect(sheet.getByRole("group",{name:"Несохранённые изменения"})).toBeVisible();await sheet.getByRole("button",{name:"Продолжить редактирование"}).click();await expect(sheet).toBeVisible();await expect(page.locator("#sheet-record-name")).toHaveValue("QA record");
 await sheet.getByRole("button",{name:"Сохранить",exact:true}).click();await expect(sheet).toBeHidden();await expect(create).toBeFocused();
 await expect(page.locator("#side-sheet-demo-status")).toContainText("QA record");
 await edit.click();await expect(page.locator("#sheet-record-name")).toHaveValue("QA record");
 await page.locator("#sheet-record-name").fill("Discard me");await sheet.getByRole("button",{name:"Отмена",exact:true}).click();await expect(sheet).toBeVisible();await sheet.getByRole("button",{name:"Отменить изменения",exact:true}).click();await expect(sheet).toBeHidden();await expect(edit).toBeFocused();
 await history.click();await expect(sheet).toContainText("Текущая ревизия: 2");await page.keyboard.press("Escape");await expect(sheet).toBeHidden();await expect(history).toBeFocused();
 await page.locator("#side-sheet-demo-open").click();await expect(sheet).toContainText("QA record");await sheet.getByRole("button",{name:"Закрыть",exact:true}).click();await expect(sheet).toBeHidden();
});
for(const outcome of ["conflict","uncertain"])test("Side Sheet "+outcome+" blocks retry until reconciliation",async({page})=>{
 await page.goto("/components/");await page.locator("#side-sheet-demo-edit").click();
 const sheet=page.locator("#side-sheet-demo"),save=sheet.getByRole("button",{name:"Сохранить",exact:true});
 await page.locator("#sheet-record-name").fill("QA conflict");await page.locator("#sheet-demo-outcome").selectOption(outcome);
 await save.click();await expect(save).toBeDisabled();await expect(sheet.locator("#sheet-demo-error")).toContainText(outcome==="conflict"?"Конфликт":"не подтверждено");
 await expect(sheet).toBeVisible();await expect(save).toBeDisabled();await page.keyboard.press("Escape");await expect(sheet).toBeVisible();await expect(save).toBeDisabled();await sheet.getByRole("button",{name:"Обновить данные",exact:true}).click();await expect(sheet).toBeHidden();
 await page.locator("#side-sheet-demo-edit").click();await expect(page.locator("#sheet-record-name")).toHaveValue("Контрольный узел A");await expect(save).toBeEnabled();
});

test("Continuous Workspace typography and effective scale preserve bounds",async({page})=>{
 test.setTimeout(240000);
 for(const typography of ["small","standard","large"]){
  await page.goto("/");
  await page.evaluate(typography=>localStorage.setItem("umds-preferences:demo",JSON.stringify({theme:"light",appearance:"solid",typography,wallpaper:"midnight"})),typography);
  for(const path of ["/","/components/"]){
   await page.goto(path);await expect(page.locator("body")).toHaveAttribute("data-umds-typography",typography);
   const grid=page.locator(path==="/"? "#main-content":".page");
   for(const scale of [.8,1,1.25,1.5,1.75,2,1]){
    await page.setViewportSize({width:Math.round(1920/scale),height:Math.round(1080/scale)});
    await page.evaluate(()=>document.fonts.ready);
    const active=1920/scale>=768;
    if(active)await expect(grid).not.toHaveAttribute("data-umds-packed","true");else await expect(grid).not.toHaveAttribute("data-umds-packed","true");
    await expect.poll(()=>grid.evaluate(el=>{
     const items=[...el.children].filter(c=>!c.classList.contains("umds-liquid-sheet")).flatMap(c=>c.classList.contains("umds-dashboard-chart-grid")?[...c.children]:[c]).filter(c=>c.getBoundingClientRect().height>0);
     const rects=items.map(c=>c.getBoundingClientRect()),errors=[];
     for(let i=0;i<rects.length;i++){const a=rects[i];for(let j=i+1;j<rects.length;j++){const b=rects[j];if(b.top<a.top-1)errors.push("order "+i+"/"+j);if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1)errors.push("overlap "+i+"/"+j);}}
     if(document.documentElement.scrollWidth>innerWidth+1)errors.push("document overflow");
     if(items.some(c=>c.style.gridRowStart||c.style.gridRowEnd))errors.push("unexpected inline placement");
     return errors;
    }),{message:path+" "+typography+" effective scale "+scale}).toEqual([]);
   }
  }
 }
});

 test("post-merge catalog controls and independent sparkline packing",async({page})=>{
 await page.setViewportSize({width:2560,height:900});await page.goto("/components/");
 await expect(page.locator("#umdsCatalogTheme,#glass-toggle")).toHaveCount(0);await expect(page.locator("#userTrigger")).toHaveCount(1);await expect(page.locator(".umds-catalog-dashboard-link")).toHaveText(/Dashboard/);
 await expect(page.locator(".page > #sparkline #chart-sparkline")).toHaveCount(1);await expect(page.locator(".page")).not.toHaveAttribute("data-umds-packed","true");
 await expect.poll(()=>page.evaluate(()=>document.querySelector("#breadcrumbs").getBoundingClientRect().top>=document.querySelector("#sparkline").getBoundingClientRect().bottom-1)).toBe(true);
 await page.goto("/");await expect(page.locator(".umds-wallpaper-indicators span")).toHaveCount(3);
 });

test("Native flow catalog dynamic content repacks without overlap or trailing height growth",async({page})=>{
 test.setTimeout(120000);
 await page.setViewportSize({width:2560,height:900});await page.goto("/components/");await page.evaluate(()=>document.fonts.ready);
 const grid=page.locator(".page");await expect(grid).not.toHaveAttribute("data-umds-packed","true");
 const geometry=()=>grid.evaluate(el=>{
  const items=[...el.children].filter(x=>!x.classList.contains("umds-liquid-sheet")&&x.getBoundingClientRect().height>0);
  const rs=items.map(x=>x.getBoundingClientRect()),errors=[];
  for(let i=0;i<rs.length;i++)for(let j=i+1;j<rs.length;j++){
   const a=rs[i],b=rs[j];if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1)errors.push("overlap "+i+"/"+j);
   if(b.top<a.top-1)errors.push("order "+i+"/"+j);
  }
  const css=getComputedStyle(el),tail=el.getBoundingClientRect().bottom-Math.max(...rs.map(r=>r.bottom))-parseFloat(css.paddingBottom);
  if(tail>parseFloat(css.columnGap)+2)errors.push("trailing height "+tail);
  return errors;
 });
 await expect.poll(geometry).toEqual([]);
 const initial=await grid.evaluate(el=>el.getBoundingClientRect().height);
 const details=page.locator("#chart-area").locator("..").locator("details");
 await details.evaluate(el=>el.open=true);await expect.poll(geometry).toEqual([]);
 await details.evaluate(el=>el.open=false);await expect.poll(geometry).toEqual([]);
 await expect.poll(async()=>Math.abs(await grid.evaluate(el=>el.getBoundingClientRect().height)-initial)).toBeLessThanOrEqual(4);
});


test("Side Sheet contextual triggers expose only their own expanded state and restore focus",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce"});
 await page.goto("/components/");
 const sheet=page.locator("#side-sheet-demo");
 for(const id of ["open","create","edit","history"]){
  const trigger=page.locator("#side-sheet-demo-"+id);
  await expect(trigger).toHaveAttribute("aria-expanded","false");
  await trigger.click();
  await expect(sheet).toBeVisible();
  await expect(trigger).toHaveAttribute("aria-expanded","true");
  await expect(page.locator('[aria-controls="side-sheet-demo"][aria-expanded="true"]')).toHaveCount(1);
  await expect(sheet).toHaveCSS("animation-name","none");
  await page.keyboard.press("Escape");
  await expect(sheet).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(page.locator('[aria-controls="side-sheet-demo"][aria-expanded="true"]')).toHaveCount(0);
 }
});

test("Desktop rail logo and profile control have symmetric edge insets",async({page})=>{
 for(const width of [1024,1440,2560]){
  await page.setViewportSize({width,height:900});
  await page.goto("/");
  await page.evaluate(()=>document.fonts.ready);
  await expect.poll(()=>page.locator(".sidebar").evaluate(rail=>{
   const bounds=rail.getBoundingClientRect();
   const logo=rail.querySelector(".sidebar__logo-mark").getBoundingClientRect();
   const profile=rail.querySelector(".user-menu__trigger").getBoundingClientRect();
   return Math.abs((logo.top-bounds.top)-(bounds.bottom-profile.bottom));
  })).toBeLessThanOrEqual(1);
 }
});

test("Side Sheet exit retains native modality until animation completes",async({page})=>{
 await page.emulateMedia({reducedMotion:"no-preference"});
 await page.goto("/components/");
 const trigger=page.locator("#side-sheet-demo-open"),sheet=page.locator("#side-sheet-demo");
 await trigger.click();
 await sheet.evaluate(async el=>{await Promise.all(el.getAnimations().map(a=>a.finished.catch(()=>{})));});
 const state=await sheet.evaluate(el=>{
  el.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true,cancelable:true}));
  return {open:el.open,modal:el.matches(":modal"),closing:el.hasAttribute("data-umds-closing"),expanded:document.getElementById("side-sheet-demo-open").getAttribute("aria-expanded"),animation:getComputedStyle(el).animationName};
 });
 expect(state).toEqual({open:true,modal:true,closing:true,expanded:"true",animation:"umds-sheet-exit"});
 await expect(sheet).toBeHidden();
 await expect(trigger).toBeFocused();
 await expect(trigger).toHaveAttribute("aria-expanded","false");
 await expect(sheet).not.toHaveAttribute("data-umds-closing","");
 await trigger.click();
 await expect(sheet).toBeVisible();
 await expect(sheet).toHaveCSS("animation-name","umds-sheet-enter");
});

test("Side Sheet canonical controls validate and preserve switch changes",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce"});
 await page.goto("/components/");
 const sheet=page.locator("#side-sheet-demo"),create=page.locator("#side-sheet-demo-create"),edit=page.locator("#side-sheet-demo-edit");
 await create.click();
 const name=sheet.locator("#sheet-record-name"),toggle=sheet.getByRole("switch"),save=sheet.getByRole("button",{name:"Сохранить",exact:true});
 await save.click();
 await expect(name).toHaveAttribute("aria-invalid","true");
 await expect(name).toBeFocused();
 await expect(sheet.locator("#sheet-name-error")).not.toBeEmpty();
 await name.fill("Canonical QA");
 await expect(name).not.toHaveAttribute("aria-invalid","true");
 await sheet.locator("label.umds-switch").click();
 await expect(toggle).toBeChecked();
 await save.click();
 await expect(sheet.locator("form")).toHaveAttribute("aria-busy","true");
 await expect(toggle).toBeDisabled();
 await expect(sheet).toBeHidden();
 await edit.click();
 await expect(name).toHaveValue("Canonical QA");
 await expect(toggle).toBeChecked();
 await toggle.focus();
 await page.keyboard.press("Space");
 await expect(toggle).not.toBeChecked();
 await page.keyboard.press("Escape");
 await expect(sheet.getByRole("group",{name:"Несохранённые изменения"})).toBeVisible();
 await sheet.getByRole("button",{name:"Отменить изменения",exact:true}).click();
 await expect(sheet).toBeHidden();
 await edit.click();
 await expect(toggle).toBeChecked();
});


test("catalog header and button specimens retain accessible aligned controls",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce"});
 for(const width of [320,390,768,1440,2560]){
  await page.setViewportSize({width,height:900});await page.goto("/components/");
  await setCatalogTheme(page,"dark");await expect(page.locator("body")).toHaveClass(/dark/);
  const metrics=await page.evaluate(()=>{
   const controls=[...document.querySelectorAll(".umds-catalog-dashboard-link")];
   const rects=controls.map(el=>el.getBoundingClientRect());
   const buttons=[...document.querySelectorAll("#buttons .panel:nth-child(2) .demo-row .button")].map(el=>el.getBoundingClientRect());
   return {count:rects.length,contained:rects.every(r=>r.left>=-1&&r.right<=innerWidth+1),height:Math.min(...rects.map(r=>r.height)),aligned:rects.every((r,i)=>rects.slice(i+1).every(q=>Math.min(r.bottom,q.bottom)<=Math.max(r.top,q.top)||Math.abs((r.top+r.bottom-q.top-q.bottom)/2)<=2)),buttonCount:buttons.length,buttonDelta:buttons.length?Math.max(...buttons.map(r=>r.height))-Math.min(...buttons.map(r=>r.height)):0};
  });
  expect(metrics.count).toBe(1);expect(metrics.contained).toBe(true);
  expect(metrics.height).toBeGreaterThanOrEqual(width<768?44:40);expect(metrics.aligned).toBe(true);
  expect(metrics.buttonCount).toBe(5);expect(metrics.buttonDelta).toBeLessThanOrEqual(1);
 }
});

test("catalog chart resize redraws only changed SVG and retains theme updates",async({page})=>{
 await page.setViewportSize({width:1280,height:900});await page.goto("/components/");
 await expect(page.locator("#chart-sparkline svg")).toHaveCount(1);
 await setCatalogTheme(page,"light");
 await page.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r))));});
 await page.evaluate(()=>{window.__catalogChartRefs=[...document.querySelectorAll(".umds-chart")].filter(p=>p.querySelector("svg")).map(p=>({p,svg:p.querySelector("svg")}));});
 await page.locator("#chart-sparkline").evaluate(p=>p.style.inlineSize="120px");
 await expect.poll(()=>page.evaluate(()=>document.querySelector("#chart-sparkline svg").getAttribute("viewBox").split(" ")[2])).toBe("120");
 expect(await page.evaluate(()=>window.__catalogChartRefs.filter(x=>x.p.id!=="chart-sparkline").every(x=>x.p.querySelector("svg")===x.svg))).toBe(true);
 await setCatalogTheme(page,"dark");
 await expect.poll(()=>page.evaluate(()=>window.__catalogChartRefs.filter(x=>x.p.id!=="chart-sparkline").every(x=>x.p.querySelector("svg")===x.svg))).toBe(true);
 await expect(page.locator("#chart-line polyline")).toHaveCSS("stroke","rgb(160, 183, 224)");
});

test("Minimal Foundations semantic colors resolve in both themes",async({page})=>{
 for(const path of ["/","/components/"]){
  await page.goto(path);
  for(const dark of [false,true]){
   const values=await page.evaluate(dark=>{
    document.body.classList.toggle("dark",dark);
    const s=getComputedStyle(document.body),v=n=>s.getPropertyValue("--umds-color-"+n).trim().toUpperCase();
    return {primary:v("primary"),info:v("info"),focus:v("focus"),unseen:v("unseen-marker"),infoBg:v("info-bg"),subtle:v("surface-subtle"),error:v("error"),destructive:v("destructive"),onPrimary:v("on-primary"),onDestructive:v("on-destructive")};
   },dark);
   expect(values.primary).toBe(dark?"#A0B7E0":"#30476D");
   expect([values.info,values.focus,values.unseen]).toEqual(Array(3).fill(values.primary));
   expect(values.infoBg).toBe(values.subtle);expect(values.destructive).toBe(values.error);expect(values.onDestructive).toBe(values.onPrimary);
  }
 }
});

 test("Unified Typography resolves all role triples across preferences and themes",async({page})=>{
 await page.goto("/components/");
 const expected={"small":[["caption",12,400,16],["label",12,500,16],["body",12,400,16],["button",12,500,16],["input",12,400,16],["navigation",12,500,16],["data",12,400,16],["data-compact",12,400,16],["table-header",12,500,16],["badge",12,500,16],["section",14,500,20],["panel",14,600,20],["heading",16,600,24],["page-title",20,600,28],["display",24,700,32],["overview",24,600,32],["chart-label",12,400,16],["mobile-input",16,400,24],["brand",14,700,20],["brand-compact",12,700,16],["brand-mark",20,600,24],["avatar",14,600,20],["avatar-large",16,600,24],["profile-name",12,600,16],["rail",12,500,16],["rail-active",12,600,16],["body-emphasis",12,600,16],["navigation-active",12,600,16],["nav-count",10,600,14]],"standard":[["caption",12,400,16],["label",14,500,20],["body",14,400,20],["button",14,500,20],["input",14,400,20],["navigation",14,500,20],["data",14,400,20],["data-compact",12,400,16],["table-header",12,500,16],["badge",12,500,16],["section",16,500,24],["panel",16,600,24],["heading",20,600,28],["page-title",24,600,32],["display",32,700,40],["overview",32,600,40],["chart-label",12,400,16],["mobile-input",16,400,24],["brand",14,700,20],["brand-compact",12,700,16],["brand-mark",20,600,24],["avatar",14,600,20],["avatar-large",16,600,24],["profile-name",14,600,20],["rail",12,500,16],["rail-active",12,600,16],["body-emphasis",14,600,20],["navigation-active",14,600,20],["nav-count",10,600,14]],"large":[["caption",14,400,20],["label",16,500,24],["body",16,400,24],["button",16,500,24],["input",16,400,24],["navigation",16,500,24],["data",16,400,24],["data-compact",14,400,20],["table-header",14,500,20],["badge",14,500,20],["section",20,500,28],["panel",20,600,28],["heading",24,600,32],["page-title",32,600,40],["display",40,700,48],["overview",40,600,48],["chart-label",14,400,20],["mobile-input",16,400,24],["brand",14,700,20],["brand-compact",12,700,16],["brand-mark",20,600,24],["avatar",14,600,20],["avatar-large",16,600,24],["profile-name",16,600,24],["rail",12,500,16],["rail-active",12,600,16],["body-emphasis",16,600,24],["navigation-active",16,600,24],["nav-count",10,600,14]]};
 for(const [mode,roles] of Object.entries(expected))for(const dark of [false,true]){
  await page.evaluate(({mode,dark})=>{document.body.dataset.umdsTypography=mode;document.body.classList.toggle("dark",dark);},{mode,dark});
  const actual=await page.evaluate(roles=>roles.map(([role])=>{const s=getComputedStyle(document.querySelector(".type-"+role));return [role,parseFloat(s.fontSize),Number(s.fontWeight),parseFloat(s.lineHeight)];}),roles);
  expect(actual).toEqual(roles);
 }
});


test("Unified Spacing preserves symmetric Hint and gap-owned Shared Patterns",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce"});
 for(const width of [320,1280,2560]){
  await page.setViewportSize({width,height:900});await page.goto("/components/");
  const hint=page.locator("#side-sheet .panel > .hint").first();
  await expect(hint).toHaveCSS("margin-top","16px");await expect(hint).toHaveCSS("margin-bottom","16px");await expect(hint.locator("..")).toHaveCSS("row-gap","16px");
  const standalone=await page.evaluate(()=>{const p=document.createElement("p");p.className="hint umds-hint--standalone";p.textContent="Standalone hint probe";document.querySelector("#side-sheet").append(p);const css=getComputedStyle(p),result=[css.marginTop,css.marginBottom];p.remove();return result;});expect(standalone).toEqual(["16px","16px"]);
  const sample=page.locator(".typography-specimen").first();
  await expect(sample).toHaveCSS("row-gap","8px");
  await expect(sample.locator(".hint")).toHaveCSS("margin-top","16px");
  await expect(sample.locator(".hint")).toHaveCSS("margin-bottom","16px");
  const group=page.locator("#patterns .umds-page-header > div").first();
  await expect(group).toHaveCSS("row-gap","16px");
  await expect(group.locator("p")).toHaveCSS("margin-top","0px");
  await expect(group.locator("p")).toHaveCSS("margin-bottom","0px");
  const gaps=await group.evaluate(el=>{const a=[...el.children].map(c=>c.getBoundingClientRect());return a.slice(1).map((r,i)=>r.top-a[i].bottom);});
  for(const gap of gaps)expect(Math.abs(gap-16)).toBeLessThanOrEqual(1);
  await page.locator("#pattern-delete").click();
  const dialog=page.locator("#pattern-confirm");
  await expect(dialog).toBeVisible();
  await expect(dialog.locator("form")).toHaveCSS("row-gap","16px");
  await expect(dialog.locator(".umds-pattern-actions")).toHaveCSS("column-gap","16px");
  await expect(dialog.locator("p")).toHaveCSS("margin-bottom","0px");
  await page.keyboard.press("Escape");await expect(page.locator("#pattern-result")).toHaveText("Отменено");
  await expect(page.locator("#pattern-delete")).toBeFocused();
 }
});

test("Canonical Overview typography and geometry match across Dashboard and Components",async({page})=>{
 await page.setViewportSize({width:1280,height:900});
 for(const typography of ["small","standard","large"])for(const theme of ["light","dark"]){
  await page.goto("/");
  await page.evaluate(p=>localStorage.setItem("umds-preferences:demo",JSON.stringify(p)),{theme,typography,appearance:"solid",wallpaper:"midnight"});await page.reload();
  const read=async(selector)=>page.locator(selector).evaluateAll(async cards=>{
   await document.fonts.ready;
   const props=["fontFamily","fontSize","fontWeight","lineHeight","letterSpacing","fontVariantNumeric"];
   const style=(el,keys)=>Object.fromEntries(keys.map(k=>[k,getComputedStyle(el)[k]]));
   const font=await Promise.all([400,500,600].flatMap(w=>["Объекты","128"].map(async sample=>(await document.fonts.load(w+' 16px Inter',sample)).some(f=>f.family.replace(/["']/g,"")==="Inter"&&f.status==="loaded"))));
   return {font,cards:cards.map(el=>({box:style(el,["rowGap","paddingTop","paddingRight","paddingBottom","paddingLeft","borderTopLeftRadius","alignContent"]),text:[...el.querySelectorAll(":scope > .umds-overview-label,:scope > .umds-overview-value,:scope > small")].map(e=>style(e,props))}))};
  });
  const a=await read(".umds-overview-grid>.umds-overview-card");await page.goto("/components/");const b=await read(".umds-overview-grid>.umds-overview-card");
  expect(a.font).toEqual(Array(6).fill(true));expect(b.font).toEqual(a.font);
  expect(a.cards).toHaveLength(4);expect(b.cards).toEqual(a.cards);
 }
});

test("Native flow bounds local grids and survives tall content",async({page})=>{
 for(const path of ["/","/components/"])for(const width of [390,1280,1920,3840]){
  await page.setViewportSize({width,height:900});await page.goto(path);
  const grid=page.locator(path==="/"?".content":".page");
  const groups=page.locator(path==="/"?".umds-dashboard-chart-grid,.umds-container--tiles":".umds-row,.page .chart-grid,.umds-container--tiles");
  for(const group of await groups.all()){
   const n=await group.evaluate(el=>getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length);
   expect(n).toBeGreaterThanOrEqual(1);expect(n).toBeLessThanOrEqual(3);
  }
  const first=grid.locator(path==="/"?":scope > #overview":":scope > .umds-foundations-row");
  await first.evaluate(el=>el.style.minHeight="1800px");
  await expect.poll(()=>grid.evaluate(el=>{const a=[...el.children].filter(c=>!c.classList.contains("umds-liquid-sheet")&&c.getBoundingClientRect().height>0);return a.every((c,i)=>!i||c.getBoundingClientRect().top>=a[i-1].getBoundingClientRect().bottom-1)})).toBe(true);
  await first.evaluate(el=>el.style.removeProperty("min-height"));
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 }
});
test("Shared rail and Glass material conform across pages",async({page})=>{
 await page.setViewportSize({width:1280,height:900});
 await page.goto("/");await page.evaluate(()=>localStorage.setItem("umds-preferences:demo",JSON.stringify({theme:"light",appearance:"liquid",typography:"standard",wallpaper:"midnight"})));await page.reload();
 await expect(page.locator("#sidebar")).toHaveCSS("width","112px");
 await page.goto("/components/");await expect(page.locator("#sidebar")).toHaveCSS("width","112px");await expect(page.locator(".eyebrow")).toHaveCount(0);
 const hint=page.locator(".hint").first(),alert=page.locator(".umds-alert").first();
 for(const prop of ["font-family","font-size","font-weight","line-height"])await expect(alert).toHaveCSS(prop,await hint.evaluate((el,p)=>getComputedStyle(el).getPropertyValue(p),prop));
 if(await page.locator("body").getAttribute("data-liquid-capable")==="true"){
  for(const selector of ["#ship","#ship-error","#ship-filled",".umds-error-page",".umds-file-preview-body",".umds-track"]){
   const el=page.locator(selector).first();await expect(el).toBeAttached();const alpha=await el.evaluate(e=>{const c=document.createElement("canvas");c.width=c.height=1;const ctx=c.getContext("2d");ctx.fillStyle=getComputedStyle(e).backgroundColor;ctx.fillRect(0,0,1,1);return ctx.getImageData(0,0,1,1).data[3]});expect(alpha,selector).toBeGreaterThan(0);expect(alpha,selector).toBeLessThan(255);
  }
  await page.locator("[data-toast]").first().click();await expect(page.locator(".umds-toast").first()).toHaveCSS("background-image",/gradient/);
 }
});

test("Bounded Workspace exact shell widths and explicit container geometry",async({page})=>{
 test.setTimeout(180000);
 for(const path of ["/","/components/"]){
  await page.goto(path);
  for(const appearance of ["solid","liquid"]){
   await page.evaluate(a=>localStorage.setItem("umds-preferences:demo",JSON.stringify({theme:"light",appearance:a,typography:"standard",wallpaper:"midnight"})),appearance);await page.reload();
   for(const [width,expected] of [[320,320],[390,390],[768,768],[1024,1024],[1280,1280],[1440,1440],[1920,1920],[2560,2048],[3440,2752],[3840,3072],[5120,3072],[7680,3072]]){
    await page.setViewportSize({width,height:900});
    const shell=page.locator(path==="/"?".umds-shell-compact":".layout");
    const dimensions=await shell.evaluate(el=>{const r=el.getBoundingClientRect();return {width:r.width,left:r.left,right:document.documentElement.clientWidth-r.right,viewport:document.documentElement.clientWidth}});
    expect(Math.abs(dimensions.width-Math.min(expected,dimensions.viewport))).toBeLessThanOrEqual(2);
    expect(Math.abs(dimensions.left-dimensions.right)).toBeLessThanOrEqual(2);
    const root=page.locator(path==="/"?".content":".page");
    const errors=await root.evaluate(el=>{
     const errors=[],c=getComputedStyle(el),available=el.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight);
     const visible=n=>n.getBoundingClientRect().width>0&&n.getBoundingClientRect().height>0;
     const expectedPadding=innerWidth<768?12:innerWidth<1280?16:24,expectedRowGap=innerWidth<768?24:32;
     const near=(a,b)=>Math.abs(a-b)<=2;
     if(!near(parseFloat(c.rowGap),expectedRowGap))errors.push("workspace row gap");
     if(!near(parseFloat(c.paddingLeft),innerWidth<768?16:24))errors.push("workspace padding");
     for(const n of el.querySelectorAll(".umds-container--full,.umds-container--half,.umds-container--third")){
      if(!visible(n))continue;const css=getComputedStyle(n);
      for(const side of ["paddingTop","paddingRight","paddingBottom","paddingLeft"])if(!near(parseFloat(css[side]),expectedPadding))errors.push("region "+side+" "+(n.id||n.className));
      if(!near(parseFloat(css.rowGap),n.id==="foundations"?24:16))errors.push("component gap "+(n.id||n.className));
     }
     const rows=[...el.querySelectorAll(".umds-row")];
     if(!rows.some(n=>n.classList.contains("umds-row--thirds")))errors.push("missing real thirds");
     if(el.matches(".page")&&!rows.some(n=>!n.classList.contains("umds-row--thirds")))errors.push("missing real halves");
     for(const row of rows){
      const third=row.classList.contains("umds-row--thirds"),children=[...row.children].filter(n=>n.matches(third?".umds-container--third":".umds-container--half")&&visible(n)),css=getComputedStyle(row),r=row.getBoundingClientRect(),tracks=css.gridTemplateColumns.trim().split(/\s+/).length;
      const expected=available<916?1:third&&available>=1382?3:2;
      if(children.length!==(third?3:2))errors.push("row region count");
      if(tracks!==expected)errors.push("row tracks "+tracks+" expected "+expected);
      if(!near(r.width,available))errors.push("row width");
      if(!near(parseFloat(css.columnGap),16)||!near(parseFloat(css.rowGap),expectedRowGap))errors.push("row gaps");
      const boxes=children.map(n=>n.getBoundingClientRect()),trackWidth=(r.width-(expected-1)*16)/expected;
      boxes.forEach((box,i)=>{
       const full=third&&expected===2&&i===2,slot=full?0:i%expected,w=full?r.width:trackWidth;
       if(!near(box.width,w)||!near(box.left,r.left+slot*(trackWidth+16)))errors.push("region track "+i+" "+box.width+" expected "+w);
       if(i&&slot>0&&!near(box.top,boxes[i-1].top))errors.push("region top alignment");
       if(i&&slot===0){const prev=boxes.slice(Math.max(0,i-expected),i);if(!near(box.top,Math.max(...prev.map(b=>b.bottom))+expectedRowGap))errors.push("region row gap/overlap");}
      });
     }
     for(const n of el.querySelectorAll(":scope > .umds-container--full"))if(visible(n)&&Math.abs(n.getBoundingClientRect().width-available)>2)errors.push("full width "+n.id);
     for(const n of el.querySelectorAll(".umds-chart:not([data-chart-layout=full]),.umds-file-preview,.umds-error-page,.umds-textarea,.umds-alert,.grid-form,.umds-width-bounded"))if(visible(n)&&!n.matches("#sparkline #chart-sparkline[data-chart-layout=spark]")&&n.getBoundingClientRect().width>901)errors.push("bounded component cap "+(n.id||n.className));
     for(const n of el.querySelectorAll(".umds-width-fluid,.umds-chart[data-chart-layout=full],#sparkline #chart-sparkline[data-chart-layout=spark]")){
      if(!visible(n)||n.closest(".umds-notification-panel,.umds-notification-popup,details"))continue;
      const p=n.parentElement,c=getComputedStyle(p),inner=p.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight);
      if(Math.abs(n.getBoundingClientRect().width-inner)>2)errors.push("fluid width "+(n.id||n.className));
     }
     for(const n of el.querySelectorAll(".umds-container--tiles")){if(!visible(n))continue;const count=getComputedStyle(n).gridTemplateColumns.split(/\s+/).length;if(count>3)errors.push("tile tracks "+count);}
     if(document.documentElement.scrollWidth>innerWidth+1)errors.push("document overflow");
     return errors;
    });expect(errors,path+" "+appearance+" "+width).toEqual([]);
   }
  }
 }
});


test("Overview spans the available container and uses the same canonical grid on all pages",async({page})=>{
 for(const path of ["/","/compact.html","/components/"]){
  for(const width of [390,768,1440,2560]){
   await page.setViewportSize({width,height:900});await page.goto(path);
   const grid=page.locator(".umds-overview-grid");await expect(grid).toHaveCount(1);await expect(grid.locator(".umds-overview-card")).toHaveCount(4);
   const geometry=await grid.evaluate(e=>{const r=e.getBoundingClientRect(),p=e.parentElement,s=getComputedStyle(p),pr=p.getBoundingClientRect();const cards=[...e.children].map(c=>c.getBoundingClientRect());return {w:r.width,available:pr.width-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight)-parseFloat(s.borderLeftWidth)-parseFloat(s.borderRightWidth),right:Math.max(...cards.map(c=>c.right)),edge:r.right,left:Math.min(...cards.map(c=>c.left)),start:r.left,rows:[...new Set(cards.map(c=>c.top))].map(y=>Math.max(...cards.filter(c=>c.top===y).map(c=>c.right)))}});
   expect(Math.abs(geometry.w-geometry.available)).toBeLessThan(2);expect(Math.abs(geometry.right-geometry.edge)).toBeLessThan(2);expect(Math.abs(geometry.left-geometry.start)).toBeLessThan(2);for(const right of geometry.rows)expect(Math.abs(right-geometry.edge)).toBeLessThan(2);
  }
 }
});


test("Overview numerals are rendered with local Inter and Notification Center shares visual roles",async({page,browserName})=>{
 await page.setViewportSize({width:1280,height:900});
 const styles=async(selector,keys)=>page.locator(selector).first().evaluate((el,keys)=>Object.fromEntries(keys.map(k=>[k,getComputedStyle(el)[k]])),keys);
 const buttonKeys=["fontFamily","fontSize","fontWeight","lineHeight","paddingTop","paddingRight","paddingBottom","paddingLeft","borderTopLeftRadius","borderTopWidth","backgroundColor","color","columnGap"];
 const panelKeys=["fontFamily","borderTopLeftRadius","borderTopWidth","backgroundColor","paddingTop","paddingRight","rowGap","boxShadow"];
 for(const theme of ["light","dark"])for(const appearance of ["solid","liquid"]){
  await page.goto("/");await page.evaluate(p=>localStorage.setItem("umds-preferences:demo",JSON.stringify(p)),{theme,appearance,typography:"standard",wallpaper:"midnight"});await page.reload();
  const local=await page.evaluate(async()=>{await document.fonts.ready;const faces=await document.fonts.load('600 32px Inter','128 99,8% Объекты');return faces.some(f=>f.family.replace(/["']/g,"")==="Inter"&&f.status==="loaded");});expect(local).toBe(true);
  const values=page.locator(".umds-overview-value");for(const value of await values.all())await expect(value).toHaveCSS("font-family",/Inter.*Arial/);
  if(browserName==="chromium"){const session=await page.context().newCDPSession(page);await session.send("DOM.enable");await session.send("CSS.enable");const {root}=await session.send("DOM.getDocument");const {nodeId}=await session.send("DOM.querySelector",{nodeId:root.nodeId,selector:".umds-overview-value"});const {fonts}=await session.send("CSS.getPlatformFontsForNode",{nodeId});assertOverviewSubsetFont(fonts);await session.detach();}
  const trigger=await styles(".umds-desktop-notifications",buttonKeys);await page.locator(".umds-desktop-notifications").click();const panel=await styles("#umdsNotificationPopup",panelKeys);
  await page.goto("/components/");await page.evaluate(()=>document.fonts.ready);
  const catalog=page.locator("#notification-demo .umds-notification-trigger");await catalog.scrollIntoViewIfNeeded();expect(await styles("#notification-demo .umds-notification-trigger",buttonKeys)).toEqual(trigger);await catalog.click();expect(await styles("#notification-panel",panelKeys)).toEqual(panel);
 }
});

test("Approved reference: full Foundation, Typography and Sparkline widths; bounded Dropdown",async({page})=>{
 for(const width of [390,768,1280,2560]){
  await page.setViewportSize({width,height:900});await page.goto("/components/");
  const row=page.locator(".umds-foundations-row");await expect(row.locator(":scope > .umds-container--half")).toHaveCount(2);
  const regions=await row.locator(":scope > .umds-container").evaluateAll(els=>els.map(e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width}}));
  if(width>=1280){expect(Math.abs(regions[0].w-regions[1].w)).toBeLessThan(2);expect(Math.abs(regions[0].y-regions[1].y)).toBeLessThan(2);}else expect(regions[1].y).toBeGreaterThan(regions[0].y);
  const fills=async(selector)=>{const els=page.locator(selector);expect(await els.count()).toBeGreaterThan(0);for(const el of await els.all())expect(await el.evaluate(e=>{const p=e.parentElement,s=getComputedStyle(p);return Math.abs(e.getBoundingClientRect().width-(p.clientWidth-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight)));})).toBeLessThan(2);};
  await expect(page.locator("#foundations > .umds-palette-group")).toHaveCount(5);
  for(const s of ["#foundations > .umds-palette-group","#typography > .panel","#foundations .swatches","#sparkline > .umds-overview-card","#chart-sparkline"])await fills(s);
  await page.locator("#adv-menu-button").click();const menu=page.locator("#adv-menu-list");await expect(menu).toBeVisible();const m=await menu.boundingBox(),t=await page.locator("#adv-menu-button").boundingBox();expect(m.width).toBeGreaterThanOrEqual(t.width-1);expect(m.width).toBeLessThanOrEqual(320+1);expect(m.x).toBeGreaterThanOrEqual(0);expect(m.x+m.width).toBeLessThanOrEqual(width+1);await page.keyboard.press("Escape");
  await expect(page.locator("#combobox")).toHaveCount(0);
 }
});
test("Approved field reference matches Dashboard and Compact",async({page})=>{
 await page.setViewportSize({width:1280,height:900});
 const keys=["fontFamily","fontSize","fontWeight","lineHeight","paddingLeft","paddingRight","minHeight","borderTopLeftRadius","borderTopWidth","borderTopColor","backgroundColor","color"];
 const read=selector=>page.locator(selector).evaluate((e,keys)=>Object.fromEntries(keys.map(k=>[k,getComputedStyle(e)[k]])),keys);
 for(const theme of ["light","dark"])for(const appearance of ["solid","liquid"]){
  await page.goto("/");await page.evaluate(p=>localStorage.setItem("umds-preferences:demo",JSON.stringify(p)),{theme,appearance,typography:"standard",wallpaper:"midnight"});await page.reload();const a=await read("#umdsObjectSearch");
  await page.goto("/compact.html");expect(await read("#umdsObjectSearch")).toEqual(a);
  await page.goto("/components/");expect(await read("#essential-search")).toEqual(a);
 }
});


test("Canonical Hint and Notification Center counter match every page",async({page})=>{
 await page.setViewportSize({width:1280,height:900});
 const keys=["fontFamily","fontSize","fontWeight","lineHeight","marginTop","marginBottom","color"];
 const read=(selector,props)=>page.locator(selector).first().evaluate((el,props)=>Object.fromEntries(props.map(k=>[k,getComputedStyle(el)[k]])),props);
 for(const theme of ["light","dark"])for(const appearance of ["solid","liquid"]){
  await page.goto("/components/");await page.evaluate(p=>localStorage.setItem("umds-preferences:demo",JSON.stringify(p)),{theme,appearance,typography:"standard",wallpaper:"midnight"});await page.reload();
  const hint=await read("[data-umds-reference=hint] .hint",keys);expect(hint.marginTop).toBe("16px");expect(hint.marginBottom).toBe("16px");
  const countKeys=["fontFamily","fontSize","fontWeight","lineHeight","minHeight","minWidth","borderTopLeftRadius","backgroundColor","color"];
  const count=await read("#notification-demo .umds-notification-count",countKeys);expect(count.fontSize).toBe("14px");
  for(const path of ["/","/compact.html"]){
   await page.goto(path);expect(await read(".umds-compact-note",keys)).toEqual(hint);expect(await read(".umds-desktop-notifications .umds-notification-count",countKeys)).toEqual(count);
   await page.locator(".umds-desktop-notifications").click();
   const alignment=await page.locator("#umdsNotificationPopup").evaluate(p=>{const title=p.querySelector(".umds-notification-actions strong"),entry=p.querySelector(".umds-notification-item-link");return Math.abs(title.getBoundingClientRect().left-entry.getBoundingClientRect().left);});expect(alignment).toBeLessThan(2);
  }
 }
});


test("Wallpaper palette and Overview font/spacing contract across entry points",async({page,browserName})=>{
 test.setTimeout(180000);
 for(const width of [390,1440]){
  await page.setViewportSize({width,height:900});
  for(const [wallpaper,theme,primary] of [["aurora","dark","#74BAB1"],["aurora","light","#27675F"],["pietra","dark","#DCDCDC"],["pietra","light","#3B3B3B"]]){
   for(const path of ["/","/compact.html","/components/"]){
    await page.goto(path);await page.evaluate(p=>localStorage.setItem("umds-preferences:demo",JSON.stringify(p)),{theme,appearance:"liquid",typography:"standard",wallpaper});await page.reload();await page.evaluate(()=>document.fonts.ready);
    expect(await page.evaluate(()=>getComputedStyle(document.body).getPropertyValue("--umds-color-primary").trim().toUpperCase())).toBe(primary.toUpperCase());
    const cards=page.locator(".umds-overview-grid>.umds-overview-card,.umds-overview-card[data-chart-variant=sparkline]");expect(await cards.count()).toBeGreaterThan(0);
    for(const card of await cards.all()){await expect(card).toHaveCSS("padding-top",width===390?"16px":"24px");await expect(card).toHaveCSS("row-gap","12px");const value=card.locator(".umds-overview-value");await expect(value).toHaveCSS("font-family",/Inter.*Arial/);await expect(value).toHaveCSS("font-variant-numeric","lining-nums proportional-nums");}
    if(browserName==="chromium"){const session=await page.context().newCDPSession(page);await session.send("DOM.enable");await session.send("CSS.enable");const {root}=await session.send("DOM.getDocument");const {nodeIds}=await session.send("DOM.querySelectorAll",{nodeId:root.nodeId,selector:".umds-overview-card .umds-overview-value"});for(const nodeId of nodeIds){const {fonts}=await session.send("CSS.getPlatformFontsForNode",{nodeId});assertOverviewSubsetFont(fonts);}await session.detach();}
   }
  }
 }
});


test("Wallpaper variants preserve original background and glass tokens across pages",async({page})=>{
 test.setTimeout(120000);
 const roles=["canvas","surface","surface-subtle","selected-bg","input-bg","input-disabled-bg","unseen-bg","info-bg","warning-bg","success-bg","error-bg","overlay"].map(s=>"--umds-color-"+s).concat(["--umds-liquid-highlight","--umds-glass-rim","--umds-liquid-nav-tint","--umds-liquid-card-tint","--umds-liquid-overlay-tint","--umds-glass-wallpaper-wash"]);
 await page.setViewportSize({width:1280,height:900});
 for(const path of ["/","/compact.html","/components/"])for(const theme of ["light","dark"]){
  let baseline;
  for(const wallpaper of ["midnight","aurora","pietra"]){
   await page.goto(path);await page.evaluate(p=>localStorage.setItem("umds-preferences:demo",JSON.stringify(p)),{theme,appearance:"liquid",typography:"standard",wallpaper});await page.reload();
   const tokens=await page.evaluate(roles=>{const s=getComputedStyle(document.body);return Object.fromEntries(roles.map(k=>[k,s.getPropertyValue(k).trim()]));},roles);
   if(wallpaper==="midnight")baseline=tokens;else expect(tokens).toEqual(baseline);
  }
 }
});


test("Final preparation: Foundations group order and theme-primary Notification Center counts",async({page})=>{
 test.setTimeout(180000);
 for(const width of [390,1440]){
  await page.setViewportSize({width,height:900});
  for(const wallpaper of ["midnight","aurora","pietra"])for(const theme of ["light","dark"]){
   for(const path of ["/components/","/","/compact.html"]){
    await page.goto(path);await page.evaluate(p=>localStorage.setItem("umds-preferences:demo",JSON.stringify(p)),{theme,appearance:"liquid",typography:"standard",wallpaper});await page.reload();
    const result=await page.evaluate(()=>{const s=getComputedStyle(document.body),node=document.createElement("span");document.body.append(node);node.style.color=s.getPropertyValue("--umds-color-primary").trim();const primary=getComputedStyle(node).color;node.style.color=s.getPropertyValue("--umds-color-on-primary").trim();const onPrimary=getComputedStyle(node).color;node.remove();return {primary,onPrimary,counts:[...document.querySelectorAll(".umds-notification-count")].map(e=>{const c=getComputedStyle(e);return {background:c.backgroundColor,color:c.color};})};});
    expect(result.counts.length).toBeGreaterThan(0);for(const count of result.counts){expect(count.background).toBe(result.primary);expect(count.color).toBe(result.onPrimary);}
    if(path==="/components/"){const groups=page.locator("#foundations > [data-palette-group]");expect(await groups.evaluateAll(es=>es.map(e=>e.dataset.paletteGroup))).toEqual(["theme","theme","theme","semantic","spacing"]);await expect(page.locator("#foundations")).toHaveCSS("row-gap","24px");}
   }
  }
 }
});


test("Typography and Foundations precede independent Buttons and Checkbox row",async({page})=>{
 await page.goto("/components/");
 for(const width of [390,1440,2560]){
  await page.setViewportSize({width,height:900});
  const foundations=page.locator(".umds-foundations-row"),controls=page.locator(".umds-controls-row");
  expect(await foundations.evaluate(e=>[...e.children].map(c=>c.id))).toEqual(["typography","foundations"]);
  expect(await controls.evaluate(e=>[...e.children].map(c=>c.id))).toEqual(["buttons","checkboxes"]);
  expect(await foundations.evaluate(e=>e.nextElementSibling?.classList.contains("umds-controls-row"))).toBe(true);
  expect(await controls.evaluate(e=>e.nextElementSibling?.querySelector("section")?.id)).toBe("inputs");
  const a=await foundations.boundingBox(),b=await controls.boundingBox();expect(b.y).toBeGreaterThanOrEqual(a.y+a.height-1);
  await expect(page.locator("#buttons #save-btn")).toBeEnabled();
 }
});


test("Data Grid Checkbox matches the canonical native Checkbox in all states",async({page})=>{
 test.setTimeout(120000);
 for(const width of [390,1440]){
  await page.setViewportSize({width,height:900});
  for(const [wallpaper,theme,appearance] of [["midnight","light","solid"],["midnight","dark","solid"],["aurora","light","liquid"],["aurora","dark","liquid"],["pietra","light","liquid"],["pietra","dark","liquid"]]){
   await page.goto("/components/");await page.evaluate(p=>localStorage.setItem("umds-preferences:demo",JSON.stringify(p)),{theme,appearance,wallpaper,typography:"standard"});await page.reload();
   const reference=page.locator("#reports"),header=page.locator("#table-select-all"),row=page.locator("#table-body input[type=checkbox]").first();
   await expect(row).toBeVisible();
   for(const state of ["unchecked","checked","indeterminate","disabled"]){
    const result=await page.evaluate(state=>{const ref=document.querySelector("#checkboxes #reports"),nodes=[ref,document.querySelector("#table-select-all"),document.querySelector("#table-body input[type=checkbox]")];for(const n of nodes){n.checked=state==="checked";n.indeterminate=state==="indeterminate";n.disabled=state==="disabled";}return nodes.map(n=>{const c=getComputedStyle(n),r=n.getBoundingClientRect();return [r.width,r.height,c.accentColor,c.appearance,c.padding,c.borderRadius,c.borderWidth,c.backgroundColor,c.backgroundImage,c.cursor];});},state);
    expect(result[0].slice(0,2)).toEqual([17,17]);expect(result[1]).toEqual(result[0]);expect(result[2]).toEqual(result[0]);
   }
   await page.evaluate(()=>{for(const n of document.querySelectorAll("#checkboxes #reports,#table-select-all,#table-body input[type=checkbox]")){n.checked=false;n.indeterminate=false;n.disabled=false;}});
   if(width===390){const label=await header.locator("..").boundingBox();expect(label.width).toBeGreaterThanOrEqual(44);expect(label.height).toBeGreaterThanOrEqual(44);}
   await row.check();await expect(header).toHaveJSProperty("indeterminate",true);await header.check();await expect(row).toBeChecked();
  }
 }
});

async function openCatalogPreferences(page){const burger=page.locator(".umds-mobile-burger");if(await burger.isVisible()&&await burger.getAttribute("aria-expanded")!=="true")await burger.click();if(await page.locator("#userTrigger").getAttribute("aria-expanded")!=="true")await page.locator("#userTrigger").click();if(!await page.locator("#umdsThemePanel").isVisible())await page.locator("#umdsThemeOpen").click();}
async function setCatalogTheme(page,theme){await openCatalogPreferences(page);await page.locator('input[name="umds-theme-choice"][value="'+theme+'"]').check();await page.keyboard.press("Escape");await page.keyboard.press("Escape");const burger=page.locator(".umds-mobile-burger");if(await burger.isVisible()&&await burger.getAttribute("aria-expanded")==="true")await burger.click();}


test("Canonical Dashboard rail and personal cabinet shared by Components",async({page})=>{
 await page.setViewportSize({width:1440,height:900});await page.goto("/");await page.evaluate(()=>localStorage.removeItem("umds-sidebar-mode:demo"));await page.reload();
 const capture=async()=>page.locator("#sidebar").evaluate(el=>{const props=["width","height","paddingTop","paddingRight","paddingBottom","paddingLeft","backgroundColor","borderRadius"];const get=n=>Object.fromEntries(props.map(k=>[k,getComputedStyle(n)[k]]));return {rail:get(el),logo:get(el.querySelector(".sidebar__logo-mark")),toggle:get(el.querySelector(".umds-rail-toggle")),avatar:get(el.querySelector("#userTrigger .avatar"))};});
 const reference=await capture();await page.goto("/components/");expect(await capture()).toEqual(reference);await expect(page.locator(".umds-rail-toggle")).toBeVisible();await page.locator(".umds-rail-toggle").click();await expect(page.locator("#sidebar")).toHaveCSS("width","56px");await expect(page.locator(".umds-nav-label").first()).toBeHidden();await page.goto("/");await expect(page.locator(".umds-shell-compact")).toHaveAttribute("data-rail-mode","collapsed");await page.goto("/components/");await expect(page.locator("#sidebar")).toHaveCSS("width","56px");await page.locator(".umds-rail-toggle").click();await expect(page.locator("#sidebar")).toHaveCSS("width","112px");
 await page.locator("#userTrigger").click();await page.locator("#umdsProfileOpen").click();await expect(page.locator("#umdsProfilePanel")).toBeVisible();await page.keyboard.press("Escape");await page.keyboard.press("Escape");await setCatalogTheme(page,"dark");await page.goto("/");await expect(page.locator("body")).toHaveClass(/dark/);
 await page.goto("/components/");await page.setViewportSize({width:390,height:844});await expect(page.locator(".umds-mobile-burger")).toBeVisible();await page.locator(".umds-mobile-burger").click();await expect(page.locator("#sidebar")).toBeVisible();await page.locator("#userTrigger").click();await page.locator("#umdsThemeOpen").click();await expect(page.locator("#umdsThemePanel")).toBeVisible();await page.keyboard.press("Escape");await page.keyboard.press("Escape");await page.locator(".umds-catalog-nav a[href='#buttons']").click();await expect(page.locator(".umds-mobile-burger")).toBeFocused();await expect(page.locator("#sidebar")).toBeHidden();
});


test("Catalog order, canonical Hint margins and viewport-centered dialogs",async({page})=>{
 test.setTimeout(120000);await page.emulateMedia({reducedMotion:"reduce"});
 for(const width of [390,1440,2560])for(const appearance of ["solid","liquid"]){
  await page.setViewportSize({width,height:900});await page.goto("/components/");await page.evaluate(appearance=>localStorage.setItem("umds-preferences:demo",JSON.stringify({theme:"light",appearance,typography:"standard",wallpaper:"pietra"})),appearance);await page.reload();
  const sequence=await page.evaluate(()=>({nav:[...document.querySelectorAll("#umdsCatalogNav a")].map(a=>a.hash.slice(1)),sections:[...document.querySelectorAll(".page section[id]")].map(s=>s.id)}));expect(sequence.nav).toEqual(sequence.sections);
  expect(await page.locator("#buttons").evaluate(e=>e.nextElementSibling?.id)).toBe("checkboxes");
  for(const hint of await page.locator(".hint.umds-hint--grouped").all()){await expect(hint).toHaveCSS("margin-top","16px");await expect(hint).toHaveCSS("margin-bottom","16px");}
  for(const [trigger,modal] of [["#open-demo-modal","#demo-modal"],["#pattern-delete","#pattern-confirm"]]){await page.locator(trigger).click();const dialog=page.locator(modal);await expect(dialog).toBeVisible();const p=await dialog.evaluate(e=>{const r=e.getBoundingClientRect();return {x:r.x+r.width/2-innerWidth/2,y:r.y+r.height/2-innerHeight/2};});expect(Math.abs(p.x)).toBeLessThanOrEqual(1);expect(Math.abs(p.y)).toBeLessThanOrEqual(1);await page.keyboard.press("Escape");await expect(dialog).toBeHidden();}
 }
});


test("Early preferences and deferred resources keep the first workspace geometry",async({page})=>{
 await page.addInitScript(()=>{localStorage.setItem("umds-preferences:demo",JSON.stringify({theme:"dark",appearance:"liquid",typography:"standard",wallpaper:"pietra"}));localStorage.setItem("umds-sidebar-mode:demo","collapsed");});
 for(const path of ["/","/compact.html","/components/"]){await page.goto(path);await expect(page.locator("body")).toHaveClass(/dark/);await expect(page.locator("body")).toHaveAttribute("data-umds-wallpaper","pietra");await expect(page.locator(".umds-shell-compact")).toHaveAttribute("data-rail-mode","collapsed");expect(await page.evaluate(()=>[...document.querySelectorAll("script[src]")].every(s=>s.defer))).toBe(true);const line=page.locator("#chart-area polyline");await expect(line).toHaveCSS("stroke","rgb(220, 220, 220)");}
});


test("Mobile drawer scrolls independently and keeps personal cabinet accessible",async({page})=>{
 test.setTimeout(120000);await page.emulateMedia({reducedMotion:"reduce"});
 for(const path of ["/","/compact.html","/components/"])for(const appearance of ["solid","liquid"]){
  await page.setViewportSize({width:390,height:320});await page.goto(path);
  await page.evaluate(appearance=>localStorage.setItem("umds-preferences:demo",JSON.stringify({theme:"light",appearance,typography:"standard",wallpaper:"pietra"})),appearance);await page.reload();
  const burger=page.locator("#umdsMobileBurger"),nav=page.locator("#sidebar .sidebar__nav"),footer=page.locator("#sidebar .sidebar__footer"),profile=page.locator("#userTrigger");
  await burger.click();await expect(nav).toHaveCSS("overflow-y","auto");await expect(profile).toBeInViewport();
  const geometry=await nav.evaluate(n=>({client:n.clientHeight,scroll:n.scrollHeight}));expect(geometry.client).toBeGreaterThan(0);expect(geometry.scroll).toBeGreaterThan(geometry.client);
  const y=await page.evaluate(()=>window.scrollY),before=await footer.boundingBox(),box=await nav.boundingBox();
  await page.mouse.move(box.x+box.width/2,box.y+box.height/2);await page.mouse.wheel(0,4000);await expect.poll(()=>nav.evaluate(n=>n.scrollTop)).toBeGreaterThan(0);
  const last=nav.locator("a[href]").last();
  // Firefox may limit a single native wheel event; verify continued real wheel scrolling to the end.
  for(let i=0;i<20;i++){if(await last.evaluate(el=>{const r=el.getBoundingClientRect(),n=el.closest(".sidebar__nav").getBoundingClientRect();return r.bottom>n.top&&r.top<n.bottom;}))break;await page.mouse.wheel(0,600);await page.waitForTimeout(80);}
  await expect(last).toBeInViewport();await expect(profile).toBeInViewport();const after=await footer.boundingBox();expect(Math.abs(after.y-before.y)).toBeLessThanOrEqual(1);expect(await page.evaluate(()=>window.scrollY)).toBe(y);
  await profile.click();await expect(page.locator("#userDropdown")).toBeVisible();await page.keyboard.press("Escape");await burger.click();await expect(page.locator("html")).not.toHaveCSS("overflow-y","hidden");await expect(burger).toBeFocused();
  await page.setViewportSize({width:390,height:844});await burger.click();await expect(profile).toBeInViewport();await nav.locator("a[href^='#']").last().click();await expect(burger).toBeFocused();await expect(page.locator(".umds-shell-compact")).toHaveAttribute("data-drawer-open","false");
 }
});


test("Local icon font loads offline with every canonical demo glyph",async({page})=>{
 const external=[];await page.route("**/*",route=>{const url=new URL(route.request().url());if(url.protocol.startsWith("http")&&!["127.0.0.1","localhost"].includes(url.hostname)){external.push(url.href);return route.abort();}return route.continue();});
 for(const path of ["/","/compact.html","/components/"]){
  await page.goto(path);await page.evaluate(()=>document.fonts.ready);
  const result=await page.evaluate(()=>({loaded:document.fonts.check('900 16px "Font Awesome 6 Free"'),bad:[...document.querySelectorAll(".fa-solid")].filter(el=>{const s=getComputedStyle(el,"::before");return s.content==="none"||s.content==="normal"||s.content==='""'||!s.fontFamily.includes("Font Awesome 6 Free");}).map(el=>el.className),fonts:performance.getEntriesByType("resource").filter(e=>e.name.includes("umds-icons-47-v2.woff2")).map(e=>new URL(e.name).origin)}));
  expect(result.loaded).toBe(true);expect(result.bad).toEqual([]);expect(result.fonts.length).toBeGreaterThan(0);expect(await page.evaluate(()=>performance.getEntriesByType("resource").some(e=>e.name.includes("fa-solid-900.woff2")))).toBe(false);
 }
 expect(external).toEqual([]);
});


test("All 47 optimized icon glyphs match original Font Awesome pixels and metrics",async({page})=>{
 await page.goto("/");
 const result=await page.evaluate(async()=>{
  const original=await new FontFace("UMDSOriginalIcons","url(/assets/icons/fa-solid-900.woff2)",{weight:"900"}).load();
  const reduced=await new FontFace("UMDSReducedIcons","url(/assets/icons/umds-icons-47-v2.woff2)",{weight:"900"}).load();document.fonts.add(original);document.fonts.add(reduced);
  const css=await (await fetch("/assets/icons/fontawesome-6.5.2.css")).text();const glyphs=[...css.matchAll(/\.fa-[a-z0-9-]+:before\{content:"\\([0-9a-f]+)"\}/gi)].map(m=>String.fromCodePoint(parseInt(m[1],16)));
  const canvas=document.createElement("canvas");canvas.width=160;canvas.height=120;const ctx=canvas.getContext("2d",{willReadFrequently:true});const errors=[];
  const paint=(glyph,family,size)=>{ctx.clearRect(0,0,160,120);ctx.font='900 '+size+'px "'+family+'"';ctx.fillStyle="#000";ctx.textBaseline="alphabetic";ctx.fillText(glyph,40,80);const m=ctx.measureText(glyph);return {pixels:ctx.getImageData(0,0,160,120).data,metrics:[m.width,m.actualBoundingBoxLeft,m.actualBoundingBoxRight,m.actualBoundingBoxAscent,m.actualBoundingBoxDescent]};};
  for(const glyph of glyphs)for(const size of [16,24,44]){const a=paint(glyph,"UMDSOriginalIcons",size),b=paint(glyph,"UMDSReducedIcons",size);if(!a.pixels.some(x=>x!==0)||a.metrics.some((x,i)=>Math.abs(x-b.metrics[i])>0.001)||a.pixels.some((x,i)=>x!==b.pixels[i]))errors.push({glyph:glyph.codePointAt(0),size});}
  return {count:glyphs.length,errors};
 });expect(result.count).toBe(47);expect(result.errors).toEqual([]);
});
