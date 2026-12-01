const {test,expect}=require("@playwright/test");
test("catalog interactions and keyboard",async({page})=>{
 const errors=[];page.on("pageerror",e=>errors.push(e.message));await page.goto("/components/");
 const row=page.locator("#table-body input").first();await row.focus();await row.press("Space");await expect(row).toBeFocused();await expect(row).toBeChecked();
 await page.locator("#table-pagination button[aria-label='Страница 2']").click();
 await expect(page.locator("#table-pagination [aria-current=page]")).toHaveText("2");
 await page.locator("#table-search").fill("not-present");await expect(page.locator("#table-body")).toContainText("ничего не найдено");
 await page.locator("#basic-comment").fill("test");await expect(page.locator("#basic-comment-count")).toHaveText("4 / 500");
 await page.locator("#adv-combo-input").fill("Aur");await page.locator("#adv-combo-input").press("Enter");await expect(page.locator("#adv-combo-input")).toHaveValue("Aurora");
 await page.locator("#adv-menu-button").click();await page.keyboard.press("Escape");await expect(page.locator("#adv-menu-button")).toBeFocused();
 await page.locator("#pattern-delete").click();await expect(page.locator("#pattern-confirm [data-cancel]")).toBeFocused();await page.keyboard.press("Escape");await expect(page.locator("#pattern-delete")).toBeFocused();await expect(page.locator("#pattern-result")).toHaveText("Отменено");
 await page.locator("#theme-toggle").click();const theme=await page.locator("#theme-toggle").getAttribute("aria-pressed");await page.reload();await expect(page.locator("#theme-toggle")).toHaveAttribute("aria-pressed",theme);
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
test("classic mobile shell",async({page})=>{await page.setViewportSize({width:390,height:844});await page.goto("/classic.html");await expect(page.locator("#sidebar")).toHaveJSProperty("inert",true);await page.locator("#burger").click();await expect(page.locator("#sidebar")).toHaveJSProperty("inert",false);await page.keyboard.press("Escape");await expect(page.locator("#burger")).toBeFocused();});

test("namespace and legacy theme migration",async({page})=>{
 await page.addInitScript(()=>{if(!localStorage.getItem("umds-theme"))localStorage.setItem("vms-theme","dark");});await page.goto("/components/");await expect(page.locator("body")).toHaveClass(/dark/);expect(await page.evaluate(()=>localStorage.getItem("umds-theme"))).toBe("dark");
 expect(await page.evaluate(()=>["Basic","Advanced","Structural","Files","Interaction","Patterns"].every(n=>window["UMDS"+n]&&window["UMDS"+n]===window["VMS"+n]))).toBe(true);
 await page.addStyleTag({url:"/tokens/legacy-vms.css"});expect(await page.evaluate(()=>{const s=getComputedStyle(document.body);return s.getPropertyValue("--vms-color-primary").trim()===s.getPropertyValue("--umds-color-primary").trim()&&s.getPropertyValue("--umds-color-primary").trim()==="#A0B7E0";})).toBe(true);
 await page.locator("#theme-toggle").click();expect(await page.evaluate(()=>[localStorage.getItem("umds-theme"),localStorage.getItem("vms-theme")])).toEqual(["light","light"]);
});

test("picker semantics, multi-open accordion and free icons",async({page})=>{await page.goto("/components/");const auto=page.locator("#adv-auto-input"),combo=page.locator("#adv-combo-input");await auto.fill("Custom station");await auto.press("Tab");await expect(auto).toHaveValue("Custom station");await expect(page.locator("#adv-auto-status")).toContainText("Custom station");await combo.fill("Invalid station");await combo.press("Tab");await expect(combo).toHaveValue("");await page.locator("#adv-combo .umds-picker-toggle").click();await expect(page.locator("#adv-combo-list [role=option]")).toHaveCount(4);await page.locator("#adv-combo-list [role=option]").first().click();await expect(combo).toHaveValue("Aurora");const items=page.locator("#struct-accordion details");await items.nth(1).locator("summary").click();await items.nth(2).locator("summary").click();await expect(page.locator("#struct-accordion details[open]")).toHaveCount(3);await expect(page.locator("#notification-demo .fa-bell")).toHaveCount(1);await expect(page.locator("#context-trigger .fa-ellipsis-vertical")).toHaveCount(1);await expect(page.locator("#pattern-editable")).toHaveCount(0);});

test("combobox disclosure icon and flat radius specimens",async({page})=>{await page.goto("/components/");const toggle=page.locator("#adv-combo .umds-picker-toggle");await expect(toggle.locator(".fa-chevron-down")).toHaveCount(1);await toggle.click();await expect(toggle).toHaveAttribute("aria-expanded","true");await expect(toggle.locator(".fa-chevron-up")).toHaveCount(1);await page.locator("#adv-combo-input").press("Escape");await expect(toggle).toHaveAttribute("aria-expanded","false");await expect(toggle.locator(".fa-chevron-down")).toHaveCount(1);const specimens=page.locator("#foundations .foundation-sample[style*='border-radius']");await expect(specimens).toHaveCount(4);for(const el of await specimens.all())await expect(el).toHaveCSS("box-shadow","none");});

for(const dark of [false,true])test("flat UI visual review "+(dark?"dark":"light"),async({page},info)=>{await page.addInitScript(d=>localStorage.setItem("umds-theme",d?"dark":"light"),dark);for(const width of [390,1280]){await page.setViewportSize({width,height:900});await page.goto("/classic.html");await page.evaluate(()=>document.fonts.ready);await expect(page.locator(".topbar")).toHaveCSS("box-shadow","none");for(const card of await page.locator(".content__card").all())await expect(card).toHaveCSS("box-shadow","none");await info.attach("dashboard-"+width,{body:await page.screenshot({animations:"disabled",fullPage:true}),contentType:"image/png"});await page.goto("/components/");await page.evaluate(()=>document.fonts.ready);await expect(page.locator("#foundations .panel").first()).toHaveCSS("box-shadow","none");await info.attach("foundations-"+width,{body:await page.locator("#foundations").screenshot({animations:"disabled"}),contentType:"image/png"});await page.locator("#adv-combo .umds-picker-toggle").click();await info.attach("combobox-"+width,{body:await page.locator("#combobox").screenshot({animations:"disabled"}),contentType:"image/png"});await page.locator("#adv-combo-input").press("Escape");await page.locator("#struct-accordion details").nth(1).locator("summary").click();await info.attach("accordion-"+width,{body:await page.locator("#accordion").screenshot({animations:"disabled"}),contentType:"image/png"});await page.locator(".umds-notification-trigger").click();await info.attach("notifications-"+width,{body:await page.screenshot({animations:"disabled"}),contentType:"image/png"});await page.keyboard.press("Escape");await page.locator("#context-trigger").click();await info.attach("context-"+width,{body:await page.screenshot({animations:"disabled"}),contentType:"image/png"});await page.keyboard.press("Escape");}});


for(const dark of [false,true])test("responsive compact shell "+(dark?"dark":"light"),async({page},info)=>{
 await page.addInitScript(d=>{if(localStorage.getItem("umds-theme")===null)localStorage.setItem("umds-theme",d?"dark":"light");},dark);
 for(const width of [320,360,375,390,428,480,600,767,768,1024,1280,1440,1920]){
  await page.setViewportSize({width,height:680});await page.goto("/");
  const mobile=width<768,rail=page.locator("#sidebar"),burger=page.locator("#umdsMobileBurger");
  if(mobile){await expect(rail).toBeHidden();await expect(rail).toHaveJSProperty("inert",true);await expect(burger).toBeVisible();await expect(page.locator(".umds-rail-toggle")).toBeHidden();await burger.click();}
  else{await expect(burger).toBeHidden();await expect.poll(async()=>{const w=(await rail.boundingBox()).width,viewport=page.viewportSize().width;return w>=(viewport<1200?96:112)&&w<=(viewport<1200?112:160)}).toBe(true);}
  await expect(rail).toBeVisible();await expect(rail).toHaveJSProperty("inert",false);
  for(const glyph of await page.locator(".sidebar__nav .icon").all())await expect(glyph).toHaveCSS("font-size","16px");
  await expect(rail).toHaveCSS("box-shadow","none");
  for(const surface of await page.locator(".sidebar,.sidebar__footer,.content__card,.umds-compact-kpis>div,.umds-compact-footer").all()){await expect(surface).toHaveCSS("border-top-width","0px");await expect(surface).toHaveCSS("border-right-width","0px");await expect(surface).toHaveCSS("border-bottom-width","0px");await expect(surface).toHaveCSS("border-left-width","0px");await expect(surface).toHaveCSS("box-shadow","none");}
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
 await page.setViewportSize({width:1280,height:900});await page.goto("/compact.html");await page.locator("#userTrigger").click();await page.locator("#umdsThemeOpen").click();await page.locator(`input[name=umds-theme-choice][value=${dark?"light":"dark"}]`).check();expect(await page.evaluate(()=>JSON.parse(localStorage.getItem("umds-preferences:demo")).theme)).toBe(dark?"light":"dark");await page.reload();expect(await page.evaluate(()=>document.body.classList.contains("dark"))).toBe(!dark);await page.goto("/classic.html");expect(await page.evaluate(()=>document.body.classList.contains("dark"))).toBe(dark);
});
for(const dark of [false,true])test("Analytical Edition computed styles "+(dark?"dark":"light"),async({page})=>{
 await page.addInitScript(d=>localStorage.setItem("umds-theme",d?"dark":"light"),dark);
 await page.goto("/");
 const color=dark?"rgb(228, 231, 237)":"rgb(35, 40, 51)",muted=dark?"rgb(164, 173, 187)":"rgb(89, 99, 115)",primary=dark?"rgb(160, 183, 224)":"rgb(48, 71, 109)",border=dark?"rgb(116, 129, 150)":"rgb(117, 128, 145)",on=dark?"rgb(18, 20, 24)":"rgb(255, 255, 255)",hover=dark?"rgb(177, 196, 230)":"rgb(41, 61, 94)";
 const nav=page.locator("#umdsPrimaryNav a");
 const subtle=dark?"rgb(36, 40, 49)":"rgb(239, 240, 243)";
 await expect(page.locator("#sidebar")).toHaveCSS("background-color",subtle);
 for(const tile of await page.locator(".umds-compact-kpis>div").all())await expect(tile).toHaveCSS("background-color",subtle);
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
 await expect(page.locator(".umds-compact-kpis strong").first()).toHaveCSS("color",color);
 await expect(page.locator(".umds-compact-kpis strong").first()).toHaveCSS("font-weight","600");
 await page.goto("/components/");
 await expect(page.locator(".field input").first()).toHaveCSS("border-top-color",border);
 await expect(page.locator(".field label").first()).toHaveCSS("font-weight","500");
 await expect(page.locator(".button.primary").first()).toHaveCSS("font-weight","500");
 await expect(page.locator("#adv-combo-input")).toHaveCSS("border-top-color",border);
 await expect(page.locator(".umds-textarea").first()).toHaveCSS("border-top-color",border);
 await expect(page.locator(".data-table th").first()).toHaveCSS("font-weight","500");
});

for(const dark of [false,true])test("Typography reference roles "+(dark?"dark":"light"),async({page})=>{
 await page.addInitScript(d=>localStorage.setItem("umds-theme",d?"dark":"light"),dark);
 await page.goto("/components/");
 const roles=[["caption",12,400,16],["label",13,500,18],["body",14,400,20],["button",14,500,20],["input",14,400,20],["navigation",14,500,20],["data",14,400,20],["data-compact",13,400,18],["table-header",12,500,16],["badge",12,500,16],["section",15,500,22],["panel",17,600,24],["heading",20,600,28],["page-title",24,600,32],["display",32,700,40],["kpi",32,600,40],["chart-label",12,400,16],["mobile-input",16,400,24],["brand",14,700,20],["brand-compact",12,700,16],["brand-mark",20,600,24],["avatar",13,600,18],["avatar-large",16,600,24],["profile-name",14,600,20],["rail",12,500,16],["rail-active",12,600,16],["body-emphasis",14,600,20],["navigation-active",14,600,20],["nav-count",10,600,14]];
 const check=async(el,s,w,l)=>{
  await expect(el).toHaveCSS("font-size",s+"px");await expect(el).toHaveCSS("font-weight",String(w));await expect(el).toHaveCSS("line-height",l+"px");
  expect(await el.evaluate(e=>getComputedStyle(e).fontFamily.replace(/["']/g,"").replace(/\s+/g,""))).toBe("Inter,Arial,sans-serif");
 };
 for(const [r,s,w,l] of roles)await check(page.locator(".type-"+r).first(),s,w,l);
 await check(page.locator(".button.primary").first(),14,500,20);
 await check(page.locator(".field label").first(),13,500,18);
 await check(page.locator("#adv-combo-input"),14,400,20);
 await check(page.locator(".umds-textarea").first(),14,400,20);
 await check(page.locator(".data-table th").first(),12,500,16);
 await page.goto("/");
 await check(page.locator(".sidebar__nav a.active"),12,600,16);
 await check(page.locator(".sidebar__nav a:not(.active)").first(),12,500,16);
 await check(page.locator("#userTrigger .avatar"),13,600,18);
 await check(page.locator(".umds-compact-kpis strong").first(),32,600,40);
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
  await expect(item).toHaveCSS("font-size",width<768?"14px":"12px");await expect(item).toHaveCSS("font-weight","500");await expect(item).toHaveCSS("line-height",width<768?"20px":"16px");await expect(item.locator(".icon")).toHaveCSS("font-size","16px");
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
 await expect(badge).toHaveCSS("font-size","10px");await expect(badge).toHaveText("2");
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
 for(const [scale,size,line] of [["small",12,16],["standard",13,18],["large",14,20]]){
  await panel.locator('input[name=umds-type-choice][value='+scale+']').check();
  await expect(back).toHaveCSS("font-size",size+"px");await expect(back).toHaveCSS("line-height",line+"px");await expect(back).toHaveCSS("font-weight","500");
  await expect(panel.locator("label").first()).toHaveCSS("font-size",size+"px");
  await expect(panel.locator("label").first()).toHaveCSS("min-height",width<768?"44px":"32px");await expect(panel).toHaveCSS("row-gap","12px");
 }
 await back.click();await expect(panel).toBeHidden();await expect(page.locator("#umdsThemeOpen")).toBeFocused();
});

for(const dark of [false,true])test("Glass preview surfaces, persistence and Solid fallback "+(dark?"dark":"light"),async({page},info)=>{
 await page.setViewportSize({width:1280,height:900});await page.emulateMedia({colorScheme:dark?"dark":"light"});await page.goto("/");
 const body=page.locator("body"),rail=page.locator("#sidebar"),card=page.locator(".content__card").first(),glass=page.locator("#umdsGlass");
 const alpha=el=>el.evaluate(node=>{const color=getComputedStyle(node).backgroundColor;const slash=color.match(/\/\s*([\d.]+)(%)?\s*\)$/);if(slash)return Number(slash[1])/(slash[2]?100:1);const rgba=color.match(/^rgba\([^,]+,[^,]+,[^,]+,\s*([\d.]+)\)$/);if(rgba)return Number(rgba[1]);if(/^rgb\(|^color\(/.test(color))return 1;if(color==="transparent")return 0;throw new Error("Unexpected computed color: "+color);});
 const blur=el=>el.evaluate(node=>{const css=getComputedStyle(node);return [css.getPropertyValue("backdrop-filter"),css.getPropertyValue("-webkit-backdrop-filter")].find(v=>v&&v!=="none")||"none";});
 const supported=await page.evaluate(()=> CSS.supports("background-color","color-mix(in srgb, white 78%, transparent)")&&!matchMedia("(prefers-reduced-transparency: reduce)").matches);
 await expect(body).toHaveAttribute("data-umds-appearance","solid");expect(await alpha(rail)).toBe(1);
 await info.attach("solid-material-reference",{body:await page.screenshot({animations:"disabled"}),contentType:"image/png"});
 await page.locator("#userTrigger").click();await page.locator("#umdsThemeOpen").click();await glass.locator('..').click();
 await expect(body).toHaveAttribute("data-umds-appearance","glass");await expect(body).toHaveAttribute("data-umds-typography","standard");
 await expect.poll(()=>alpha(rail)).toBeCloseTo(supported ? .76 : 1,2);await expect.poll(()=>alpha(card)).toBeCloseTo(supported ? .78 : 1,2);
 expect(await blur(rail)).toBe("none");expect(await blur(card)).toBe("none");
 const kpi=page.locator(".umds-compact-kpis>div").first();await expect.poll(()=>alpha(kpi)).toBeCloseTo(supported ? .32 : 1,2);
 for(const surface of [rail,card]){if(supported){await expect(surface).toHaveCSS("background-image",/linear-gradient/);await expect(surface).toHaveCSS("box-shadow",/inset/);}else{await expect(surface).toHaveCSS("background-image","none");}await expect(surface).toHaveCSS("opacity","1");}

 expect(await alpha(page.getByRole("table",{name:"Динамика активности",exact:true}))).toBeCloseTo(supported ? .32 : 1,2);
 expect(await alpha(page.locator("#umdsNotificationPopup .umds-notification-grid"))).toBeCloseTo(supported ? 0 : 1,2);
 expect(await alpha(page.locator('#objects .umds-data-grid'))).toBeCloseTo(supported ? .32 : 1,2);expect(await alpha(page.locator('#umdsObjectStatus'))).toBeCloseTo(supported ? .65 : 1,2);expect(await alpha(page.locator('.umds-compact-footer'))).toBeCloseTo(supported ? .78 : 1,2);expect(await alpha(page.locator('.umds-desktop-notifications'))).toBeCloseTo(supported ? .78 : 1,2);expect(await page.locator('#objects tr[data-umds-unseen=true] td').first().evaluate(el=>getComputedStyle(el).backgroundColor)).toBe(await page.locator('#objects tbody tr').first().locator('td').first().evaluate(el=>getComputedStyle(el).backgroundColor));
 expect(await alpha(page.locator(".sidebar__nav a.active"))).toBe(1);
 await expect(rail).toHaveCSS("opacity","1");
 await page.reload();await expect(body).toHaveAttribute("data-umds-appearance","glass");
 await info.attach("optical-glass-material-reference",{body:await page.screenshot({animations:"disabled"}),contentType:"image/png"});
 await info.attach("glass-rail-material",{body:await rail.screenshot({animations:"disabled"}),contentType:"image/png"});await info.attach("glass-information-material",{body:await card.screenshot({animations:"disabled"}),contentType:"image/png"});
 await page.locator(".umds-desktop-notifications").click();const popup=page.locator("#umdsNotificationPopup");await expect(popup).toBeVisible();expect(await blur(popup)).toBe("none");expect(await alpha(popup)).toBeCloseTo(supported ? .90 : 1,2);if(supported){await expect(popup).toHaveCSS("background-image",/linear-gradient/);expect(await alpha(popup.locator(".umds-notification-grid"))).toBe(0);}
 await info.attach("glass-desktop",{body:await page.screenshot({animations:"disabled"}),contentType:"image/png"});
 await page.keyboard.press("Escape");await page.setViewportSize({width:390,height:844});
 expect(await blur(page.locator(".umds-mobile-header"))).toBe("none");
 await info.attach("glass-mobile",{body:await page.screenshot({animations:"disabled"}),contentType:"image/png"});
 await page.locator("#umdsMobileBurger").click();await page.locator("#userTrigger").click();await page.locator("#umdsThemeOpen").click();await glass.locator('..').click();
 await expect(body).toHaveAttribute("data-umds-appearance","solid");expect(await alpha(rail)).toBe(1);expect(await blur(rail)).toBe("none");await expect(rail).toHaveCSS("background-image","none");await expect(rail).toHaveCSS("box-shadow","none");await expect(card).toHaveCSS("box-shadow","none");
});

for(const dark of [false,true])test("shared Glass contract in component catalog and Classic "+(dark?"dark":"light"),async({page})=>{
 await page.emulateMedia({colorScheme:dark?"dark":"light"});await page.setViewportSize({width:1280,height:900});await page.goto("/components/");
 const supported=await page.evaluate(()=> CSS.supports("background-color","color-mix(in srgb, white 78%, transparent)")&&!matchMedia("(prefers-reduced-transparency: reduce)").matches);
 const read=el=>el.evaluate(node=>{const c=getComputedStyle(node),v=c.backgroundColor;const slash=v.match(/\/\s*([\d.]+)(%)?\s*\)$/),rgba=v.match(/^rgba\([^,]+,[^,]+,[^,]+,\s*([\d.]+)\)$/);return {alpha:slash?Number(slash[1])/(slash[2]?100:1):rgba?Number(rgba[1]):v==="transparent"?0:1,blur:[c.getPropertyValue("backdrop-filter"),c.getPropertyValue("-webkit-backdrop-filter")].find(v=>v&&v!=="none")||"none",opacity:c.opacity};});
 const header=page.locator(".site-header"),panel=page.locator(".panel").first(),grid=page.locator(".data-table").first();
 await page.locator("#glass-toggle").click();await expect(page.locator("body")).toHaveAttribute("data-umds-appearance","glass");
 await expect.poll(async()=>(await read(header)).alpha).toBeCloseTo(supported ? .78 : 1,2);
 expect((await read(header)).blur).toBe("none");
 expect((await read(panel)).alpha).toBeCloseTo(supported ? .78 : 1,2);expect((await read(panel)).blur).toBe("none");expect((await read(panel)).opacity).toBe("1");if(supported){await expect(panel).toHaveCSS("background-image",/linear-gradient/);await expect(panel).toHaveCSS("box-shadow",/inset/);await expect(header).toHaveCSS("box-shadow",/inset/);}
 expect((await read(grid)).alpha).toBeCloseTo(supported ? .32 : 1,2);expect((await read(grid)).blur).toBe("none");
 for(const selector of [".umds-menu-list",".umds-picker-list",".umds-context-list",".umds-notification-panel"]){const overlay=page.locator(selector).first();expect((await read(overlay)).blur).toBe("none");expect((await read(overlay)).alpha,selector+" material alpha").toBeCloseTo(supported ? .90 : 1,2);}
 expect((await read(page.locator(".umds-notification-center-popup .umds-notification-grid"))).alpha).toBeCloseTo(supported ? 0 : 1,2);
 for(const selector of [".umds-dialog",".umds-confirm"]){const modal=page.locator(selector).first();expect((await read(modal)).blur).toBe("none");expect((await read(modal)).alpha).toBeCloseTo(supported ? .90 : 1,2);}
 await page.goto("/classic.html");await expect(page.locator("body")).toHaveAttribute("data-umds-appearance","glass");
 await page.goto("/");await expect(page.locator("body")).toHaveAttribute("data-umds-appearance","glass");
 await page.goto("/components/");await expect(page.locator("#glass-toggle")).toHaveAttribute("aria-pressed","true");await page.locator("#glass-toggle").click();await expect(page.locator("body")).toHaveAttribute("data-umds-appearance","solid");expect((await read(header)).alpha).toBe(1);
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

for(const width of [390,1280])test("Glass wallpaper collections follow resolved theme and account preferences "+width,async({page})=>{
 await page.setViewportSize({width,height:844});await page.emulateMedia({colorScheme:"light"});await page.goto("/");
 const body=page.locator("body"),picker=page.locator("#umdsWallpaperPicker"),glass=page.locator("#umdsGlass");
 const open=async()=>{if(width<768)await page.locator("#umdsMobileBurger").click();await page.locator("#userTrigger").click();await page.locator("#umdsThemeOpen").click();};
 const layer=page.locator(".umds-wallpaper-layer"),background=()=>layer.evaluate(el=>getComputedStyle(el).backgroundImage);
 const supported=await page.evaluate(()=>CSS.supports("background-color","color-mix(in srgb,white 78%,transparent)")&&!matchMedia("(prefers-reduced-transparency: reduce)").matches);
 const assertWallpaper=async(name)=>{if(supported){await expect.poll(background).toContain(name+"-soft.webp");expect(await layer.evaluate(el=>(getComputedStyle(el).filter||getComputedStyle(el).webkitFilter||getComputedStyle(el).getPropertyValue("-webkit-filter")||"none"))).toBe("none");expect(await body.evaluate(el=>(getComputedStyle(el).filter||getComputedStyle(el).webkitFilter||getComputedStyle(el).getPropertyValue("-webkit-filter")||"none"))).toBe("none");expect(await page.locator(".content__card").first().evaluate(el=>(getComputedStyle(el).filter||getComputedStyle(el).webkitFilter||getComputedStyle(el).getPropertyValue("-webkit-filter")||"none"))).toBe("none");const url=await layer.evaluate(el=>getComputedStyle(el).backgroundImage.match(/url\(["']?([^"')]+)["']?\)/)?.[1]);const size=await page.evaluate(async url=>{const img=new Image();img.src=url;await img.decode();return [img.naturalWidth,img.naturalHeight]},url);expect(size).toEqual([640,360]);const original=await page.evaluate(async url=>{const img=new Image();img.src=url.replace("-soft.webp",".webp");await img.decode();return [img.naturalWidth,img.naturalHeight]},url);expect(original).toEqual([1920,1080]);}};
 await open();await expect(picker).toBeHidden();expect(await background()).toBe("none");
 await glass.locator('..').click();await expect(picker).toBeVisible();await expect(page.locator("#umdsWallpaperName")).toHaveText("Midnight Depth");await assertWallpaper("midnight-depth-light");
 await page.locator("#umdsWallpaperNext").click();await expect(page.locator("#umdsWallpaperName")).toHaveText("Prism Glass");await assertWallpaper("prism-glass-light");
 await page.emulateMedia({colorScheme:"dark"});await expect(body).toHaveClass(/dark/);await assertWallpaper("prism-glass-dark");
 await page.locator("#umdsWallpaperPrev").click();await assertWallpaper("midnight-depth-dark");
 await page.locator("#umdsWallpaperNext").click();await glass.locator('..').click();await expect(picker).toBeHidden();expect(await background()).toBe("none");await expect(layer).toBeHidden();expect(await layer.evaluate(el=>getComputedStyle(el).filter||getComputedStyle(el).webkitFilter||getComputedStyle(el).getPropertyValue("-webkit-filter")||"none")).toBe("none");
 await glass.locator('..').click();await expect(picker).toBeVisible();await assertWallpaper("prism-glass-dark");await page.reload();
 await expect(body).toHaveAttribute("data-umds-wallpaper","prism");await assertWallpaper("prism-glass-dark");await open();
 await page.locator("input[name=umds-theme-choice][value=light]").check();await assertWallpaper("prism-glass-light");
 await page.locator(".umds-shell-compact").evaluate(el=>el.dataset.umdsAccount="wallpaper-test-other");
 await expect(body).toHaveAttribute("data-umds-wallpaper","midnight");await expect(body).toHaveAttribute("data-umds-appearance","solid");
 await page.locator(".umds-shell-compact").evaluate(el=>el.dataset.umdsAccount="demo");
 await expect(body).toHaveAttribute("data-umds-wallpaper","prism");await expect(body).toHaveAttribute("data-umds-appearance","glass");
 await page.goto("/components/");await expect(body).toHaveAttribute("data-umds-wallpaper","prism");
 await page.goto("/classic.html");await expect(body).toHaveAttribute("data-umds-wallpaper","prism");
});

test("dashboard uses shared analytical components and functional object filters",async({page})=>{
 await page.setViewportSize({width:1280,height:900});const errors=[];page.on("pageerror",e=>errors.push(e.message));await page.goto("/");
 for(const id of ["chart-area","chart-bar","chart-donut"])await expect(page.locator("#"+id+" svg")).toHaveCount(1);await expect(page.locator(".umds-compact-kpis .chart-kpi")).toHaveCount(4);await expect(page.locator(".umds-compact-kpis .umds-chart")).toHaveCount(0);
 await expect(page.locator("#chart-donut .umds-chart-total")).toHaveText("128");
 await expect(page.locator("#tasks progress")).toHaveCount(3);await expect(page.locator("#umdsKpiNewEvents")).toHaveText("11");
 await page.locator("#umdsObjectSearch").fill("Horizon");await expect(page.locator("#objects tbody tr:visible")).toHaveCount(1);await expect(page.locator("#umdsObjectResults")).toHaveText("1 / 3 записей");
 await page.locator("#umdsObjectStatus").selectOption("Активен");await expect(page.locator("#objects tbody tr:visible")).toHaveCount(0);await page.locator("#umdsObjectSearch").fill("");await expect(page.locator("#objects tbody tr:visible")).toHaveCount(2);
 await page.locator("#umdsObjectStatus").selectOption("");await page.locator('#objects [data-umds-seen="object-horizon"]').click();await expect(page.locator("#umdsKpiNewEvents")).toHaveText("10");expect(errors).toEqual([]);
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
 await container.locator(".umds-switch").click();await expect(container.getByRole("switch")).toBeChecked();await expect(page.locator("body")).toHaveAttribute("data-umds-appearance","glass");await expect(container.locator("#umdsWallpaperPicker")).toBeVisible();
});

for(const width of [390,1440,3440])test("visual acceptance matrix six appearances "+width,async({page},info)=>{
 await page.setViewportSize({width,height:900});for(const [theme,appearance,wallpaper] of [["light","solid","midnight"],["dark","solid","midnight"],["light","glass","midnight"],["dark","glass","midnight"],["light","glass","prism"],["dark","glass","prism"]]){
  await page.goto("/");await page.evaluate(p=>localStorage.setItem("umds-preferences:demo",JSON.stringify(p)),{theme,appearance,wallpaper,typography:"standard"});await page.reload();await page.evaluate(()=>document.fonts.ready);
  const body=page.locator("body");await expect(body).toHaveAttribute("data-umds-appearance",appearance);await expect(body).toHaveAttribute("data-umds-wallpaper",wallpaper);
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
  await page.setViewportSize({width,height:900});await expect.poll(async()=>content.evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(" ").length)).toBe(width<768?1:await main.evaluate(el=>el.clientWidth>=1600?4:el.clientWidth>=1152?3:el.clientWidth>=704?2:1));
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  const c=await chart.boundingBox();expect(c.height).toBeLessThanOrEqual(225);expect(await chart.evaluate(el=>Math.abs(el.clientWidth-el.parentElement.clientWidth))).toBeLessThanOrEqual(2);
  await expect(page.locator(".umds-compact-title")).toHaveCSS("font-size","22px");
  if(width>=768){await expect(bell).toBeVisible();const first=await bell.boundingBox();await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));const last=await bell.boundingBox();expect(Math.abs(first.y-last.y)).toBeLessThanOrEqual(1);expect(last.x+last.width).toBeLessThanOrEqual(width);await page.evaluate(()=>window.scrollTo(0,0));}
 }
});
test("catalog responsive geometry at wide and ultrawide widths",async({page})=>{
 await page.goto("/components/");for(const width of [320,390,768,1024,1440,1920,2560,3440,3840]){
 await page.setViewportSize({width,height:900});expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 const offenders=await page.locator(".page > .section").evaluateAll(sections=>sections.flatMap(el=>{const r=el.getBoundingClientRect();return r.left<-.5||r.right>innerWidth+1?[el.id||el.getAttribute("aria-label")||"(unnamed section)"]:[]}));expect(offenders).toEqual([]);
 for(const id of ["chart-line","chart-bar","chart-donut","chart-area"]){const c=await page.locator("#"+id).boundingBox();if(c){expect(c.height).toBeLessThanOrEqual(225);if(id!=="chart-area")expect(c.width).toBeLessThanOrEqual(641);else expect(await page.locator("#"+id).evaluate(el=>Math.abs(el.clientWidth-(el.parentElement.clientWidth-parseFloat(getComputedStyle(el.parentElement).paddingLeft)-parseFloat(getComputedStyle(el.parentElement).paddingRight))))).toBeLessThanOrEqual(2);}}
 }
});

for(const width of [320,1440,3840])test("all catalog sections and dashboard typography at "+width,async({page})=>{
 test.setTimeout(120000);await page.setViewportSize({width,height:900});
 for(const theme of ["light","dark"])for(const typography of ["small","standard","large"]){
  await page.goto("/");await page.evaluate(p=>localStorage.setItem("umds-preferences:demo",JSON.stringify(p)),{theme,typography,appearance:"solid",wallpaper:"midnight"});await page.reload();await expect(page.locator("body")).toHaveAttribute("data-umds-typography",typography);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  await page.goto("/components/");await page.locator("body").evaluate((el,v)=>el.dataset.umdsTypography=v,typography);
  const sections=page.locator(".page > .section");await expect(sections).toHaveCount(32);await expect(page.locator(".page > .section[id]")).toHaveCount(31);await expect(page.locator('.page > .section[aria-label="Data Grid width and novelty specimens"]')).toHaveCount(1);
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
    expect((await card.boundingBox()).width).toBeLessThanOrEqual(641);
    await expect(card).toHaveCSS("grid-column-start","auto");
   }
   await expect(area).toHaveCSS("height","224px");
   const geometry=await area.evaluate(el=>{const panel=el.closest(".content__card,.panel"),grid=panel.parentElement,css=getComputedStyle(grid),available=grid.clientWidth-parseFloat(css.paddingLeft)-parseFloat(css.paddingRight);return {plot:el.clientWidth,panel:panel.getBoundingClientRect().width,available,inner:panel.clientWidth-parseFloat(getComputedStyle(panel).paddingLeft)-parseFloat(getComputedStyle(panel).paddingRight)}});
   expect(Math.abs(geometry.panel-geometry.available)).toBeLessThanOrEqual(2);expect(Math.abs(geometry.plot-geometry.inner)).toBeLessThanOrEqual(2);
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
   const fields=page.locator("select.umds-select");await expect(fields).toHaveCount(path==="/"?4:7);
   for(const field of await fields.all()){
    const style=await field.evaluate(el=>{const c=getComputedStyle(el);return {appearance:c.appearance,background:c.backgroundImage,padding:parseFloat(c.paddingInlineEnd),height:el.getBoundingClientRect().height,position:c.backgroundPosition};});
    expect(style.appearance).toBe("none");expect(style.background).toContain("data:image/svg+xml");expect(style.padding).toBeGreaterThanOrEqual(40);
    expect(style.height).toBeGreaterThanOrEqual(width<768?44:40);
    expect(style.height).toBeLessThanOrEqual(49);
   }
   if(path==="/"){await page.locator("#umdsEventModule").selectOption("objects");await expect(page.locator("#umdsEventModule")).toHaveValue("objects");await expect(page.locator(".umds-compact-kpis .umds-chart")).toHaveCount(0);if(width>=768)for(const field of await page.locator(".umds-event-filters select").all())expect((await field.boundingBox()).width).toBeLessThanOrEqual(257);}
   else{await page.locator("#table-density").selectOption("compact");await expect(page.locator("#table-density")).toHaveValue("compact");await expect(page.locator("#status-error")).toHaveAttribute("aria-invalid","true");await expect(page.locator("#status-disabled")).toBeDisabled();}
  }
 }
});


test("Liquid preference, scoped material and unified view",async({page})=>{
 await page.setViewportSize({width:1280,height:900});await page.goto("/");
 await page.locator("#userTrigger").click();await page.locator("#umdsThemeOpen").click();await page.locator("#umdsLiquid").click();await expect(page.locator("body")).toHaveAttribute("data-umds-appearance","liquid");
 await page.reload();await expect(page.locator("body")).toHaveAttribute("data-umds-appearance","liquid");
 await page.goto("/components/");await expect(page.locator("body")).toHaveAttribute("data-umds-appearance","liquid");await expect(page.locator("#liquid-toggle")).toHaveAttribute("aria-pressed","true");
 await page.goto("/workspace.html");await expect(page.locator("body")).toHaveAttribute("data-umds-layout","unified");await expect(page.locator("body")).toHaveAttribute("data-umds-appearance","liquid");
 const support=await page.evaluate(()=> (CSS.supports("backdrop-filter","blur(1px)")||CSS.supports("-webkit-backdrop-filter","blur(1px)"))&&CSS.supports("background-color","color-mix(in srgb,white 70%,transparent)")&&!matchMedia("(prefers-reduced-transparency: reduce)").matches);
 const body=page.locator("body");
 const diagnostic=await body.evaluate(el=>JSON.parse(el.dataset.liquidFilterDiagnostics||"{}"));console.log("Liquid filter diagnostics",JSON.stringify(diagnostic));
 await expect(body).toHaveAttribute("data-liquid-capable",String(support));
 if(support){expect(diagnostic.installed).toBe(4);expect(diagnostic.blur).toBe("20px");expect(diagnostic.overlayBlur).toBe("24px");expect(diagnostic.saturation).toBe("150%");}
 const readNested=locator=>locator.evaluate(el=>{
  const c=getComputedStyle(el),v=c.backgroundColor;
  // Do not infer opaque alpha from an unfamiliar serialization. Normalize with a
  // one-pixel detached canvas in the test only; never sample the composed page.
  const canvas=document.createElement("canvas");canvas.width=canvas.height=1;
  const ctx=canvas.getContext("2d",{willReadFrequently:true});
  if(!ctx||!CSS.supports("color",v))throw new Error("Cannot decode computed color: "+v);
  ctx.fillStyle=v;ctx.fillRect(0,0,1,1);
  const pixelAlpha=ctx.getImageData(0,0,1,1).data[3]/255;
  const slash=v.match(/\/\s*([\d.]+)(%)?\s*\)$/),rgba=v.match(/^rgba\([^,]+,[^,]+,[^,]+,\s*([\d.]+)\)$/);
  const alpha=slash?Number(slash[1])/(slash[2]?100:1):rgba?Number(rgba[1]):pixelAlpha;
  return {id:el.id||el.className||el.tagName,theme:document.body.classList.contains("dark")?"dark":"light",color:v,alpha,pixelAlpha,tint:c.getPropertyValue("--umds-glass-kpi-opacity").trim(),child:c.getPropertyValue("--liquid-child").trim(),kpi:c.getPropertyValue("--liquid-child-kpi").trim(),transition:c.transitionProperty,animations:el.getAnimations().map(a=>a.transitionProperty||a.animationName||a.constructor.name),filters:[c.getPropertyValue("backdrop-filter"),c.getPropertyValue("-webkit-backdrop-filter"),c.backdropFilter,c.webkitBackdropFilter].filter(v=>v&&v!=="none"),opacity:c.opacity,image:c.backgroundImage,shadow:c.boxShadow};
 });
 const expectNested=async(locator,rim)=>{
  const immediate=await readNested(locator);
  console.log("Nested Glass immediate",JSON.stringify(immediate));
  // The actual CSS must forbid background transitions, not merely wait them out.
  expect(immediate.transition.split(/\s*,\s*/).every(p=>p==="color"||p==="none"),JSON.stringify(immediate)).toBe(true);
  expect(immediate.animations.some(p=>p==="all"||p.startsWith("background")),JSON.stringify(immediate)).toBe(false);
  await expect.poll(async()=> (await readNested(locator)).alpha,{message:"Nested Glass final alpha: "+JSON.stringify(immediate)}).toBeCloseTo(.32,2);
  const m=await readNested(locator);console.log("Nested Glass final",JSON.stringify(m));
  expect(m.alpha,JSON.stringify(m)).toBeCloseTo(.32,2);
  expect(m.pixelAlpha,JSON.stringify(m)).toBeCloseTo(.32,2);
  expect(immediate.alpha,JSON.stringify(immediate)).toBeCloseTo(.32,2);
  expect(m.tint).toBe("0.32");expect(m.filters).toEqual([]);expect(m.opacity).toBe("1");
  if(rim){expect(m.image).toContain("linear-gradient");expect(m.shadow).toContain("inset");}
 };
 const sheet=page.locator("#main-content > .umds-liquid-sheet");
 await expect(sheet).toHaveCount(1);await expect(sheet).toHaveAttribute("aria-hidden","true");
 if(support){
  await expect(sheet).toBeVisible();
  const material=()=>sheet.evaluate(el=>{const c=getComputedStyle(el);return {standard:c.getPropertyValue("backdrop-filter"),prefixed:c.getPropertyValue("-webkit-backdrop-filter"),blur:c.getPropertyValue("--umds-liquid-blur").trim(),saturation:c.getPropertyValue("--umds-liquid-saturation").trim(),position:c.position,pointer:c.pointerEvents,capable:document.body.dataset.liquidCapable,standardIDL:c.backdropFilter,prefixedIDL:c.webkitBackdropFilter,diagnostic:document.body.dataset.liquidFilterDiagnostics};});
  await expect.poll(async()=>{const m=await material();return [m.standard,m.prefixed,m.standardIDL,m.prefixedIDL].find(v=>v&&v!=="none")||"none";},{message:"Unified sheet computed backdrop-filter: "+JSON.stringify(diagnostic)}).toContain("blur(20px)");
  const m=await material();expect([m.standard,m.prefixed,m.standardIDL,m.prefixedIDL].some(v=>/blur\(20px\).*saturate\((?:1\.5|150%)\)/.test(v||"")),JSON.stringify(m)).toBe(true);
  expect(m.blur).toBe("20px");expect(m.saturation).toBe("150%");expect(m.position).toBe("absolute");expect(m.pointer).toBe("none");
  await expectNested(page.locator("#overview"),true);
  await expectNested(page.locator(".umds-compact-kpis>div").first(),true);
  await expectNested(page.locator("#reports .umds-data-grid"),false);
  await expectNested(page.locator("#reports .umds-data-grid thead"),false);
  await expectNested(page.locator(".content__card.chart-panel").first(),true);
  await expect(page.locator("#chart-area")).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
  await expect(page.locator("#reports .chart-panel")).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
  const solid=page.locator("#overview");await solid.evaluate(el=>el.setAttribute("data-umds-glass-surface","solid"));await expect.poll(async()=> (await readNested(solid)).alpha).toBe(1);await expect.poll(async()=> (await readNested(page.locator(".umds-compact-kpis>div").first())).alpha).toBe(1);await solid.evaluate(el=>el.removeAttribute("data-umds-glass-surface"));await expectNested(solid,true);
  // A missing unsupported alias is not an active filter. The supported alias must
  // explicitly compute to none; both aliases and IDL accessors must be inactive.
  const unfiltered=async locator=>locator.evaluate(el=>{const c=getComputedStyle(el),props=["backdrop-filter","-webkit-backdrop-filter"];return {supported:props.filter(p=>CSS.supports(p,"blur(1px)")).map(p=>c.getPropertyValue(p)),active:[...props.map(p=>c.getPropertyValue(p)),c.backdropFilter,c.webkitBackdropFilter].filter(v=>v&&v!=="none")};});
  const parent=await unfiltered(page.locator("#main-content"));expect(parent.supported.length).toBeGreaterThan(0);expect(parent.supported.every(v=>v==="none")).toBe(true);expect(parent.active).toEqual([]);
 }else{await expect(sheet).toBeHidden();}

 await expect(page.locator("#chart-area svg")).toHaveCount(1);
 await page.goto("/components/?layout=unified");await expect(page.locator("body")).toHaveAttribute("data-umds-layout","unified");
 const catalogSheet=page.locator(".page > .umds-liquid-sheet");await expect(catalogSheet).toHaveCount(1);
 if(support){await expect.poll(()=>catalogSheet.evaluate(el=>{const c=getComputedStyle(el);return [c.getPropertyValue("backdrop-filter"),c.getPropertyValue("-webkit-backdrop-filter"),c.backdropFilter,c.webkitBackdropFilter].find(v=>v&&v!=="none")||"none";})).toContain("blur(20px)");
  const c=await catalogSheet.evaluate(el=>{const s=getComputedStyle(el),p=getComputedStyle(el.parentElement);return {filters:[s.getPropertyValue("backdrop-filter"),s.getPropertyValue("-webkit-backdrop-filter"),s.backdropFilter,s.webkitBackdropFilter],parent:[p.getPropertyValue("backdrop-filter"),p.getPropertyValue("-webkit-backdrop-filter"),p.backdropFilter,p.webkitBackdropFilter]};});expect(c.filters.some(v=>/blur\(20px\).*saturate\((?:1\.5|150%)\)/.test(v||"")),JSON.stringify(c)).toBe(true);expect(c.parent.filter(v=>v&&v!=="none")).toEqual([]);
  await expectNested(page.locator(".page .panel").first(),true);
  await expectNested(page.locator(".page .chart-panel").first(),true);
  await expectNested(page.locator(".page .chart-kpi").first(),true);
  await expectNested(page.locator(".page .data-table").first(),false);
  await expect(page.locator("#chart-area")).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
  await expect(page.locator(".umds-notification-center-popup .umds-notification-grid")).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
  for(const dark of [false,true]){
   await page.evaluate(dark=>document.body.classList.toggle("dark",dark),dark);
   await expectNested(page.locator(".page .panel").first(),true);
   await expectNested(page.locator(".page .chart-kpi").first(),true);
   await expectNested(page.locator(".page .data-table").first(),false);
  }
  // Exercise the same opaque fallback used when live filters/transparency are unavailable.
  await page.evaluate(()=>document.body.dataset.liquidCapable="false");
  await expect(catalogSheet).toBeHidden();expect((await readNested(page.locator(".page .panel").first())).alpha).toBe(1);
 }else await expect(catalogSheet).toBeHidden();
});
test("mobile drawer motion preserves inert, focus and reduced motion",async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto("/");const rail=page.locator("#sidebar"),burger=page.locator("#umdsMobileBurger");
 await expect(rail).toBeHidden();await burger.click();await expect(rail).toBeVisible();await expect(burger).toHaveAttribute("aria-expanded","true");
 expect(await rail.evaluate(el=>getComputedStyle(el).transitionDuration)).toContain("0.3s");
 await page.keyboard.press("Escape");await expect(burger).toBeFocused();await expect(rail).toBeHidden();expect(await rail.evaluate(el=>el.inert)).toBe(true);
 await page.emulateMedia({reducedMotion:"reduce"});await burger.click();await expect(rail).toBeVisible();expect(await rail.evaluate(el=>getComputedStyle(el).transitionDuration)).toBe("0s");
});
test("packed composition and catalog sidebar retain canonical order",async({page})=>{
 await page.setViewportSize({width:1920,height:900});await page.goto("/");const content=page.locator("#main-content");await expect(content).toHaveAttribute("data-umds-packed","true");
 await expect.poll(()=>page.locator("#notifications").evaluate(el=>el.style.gridRowEnd)).toMatch(/^span /);
 expect(await content.evaluate(el=>getComputedStyle(el).gridAutoFlow)).toBe("row");
 await page.goto("/components/");await expect(page.locator(".page")).toHaveAttribute("data-umds-packed","true");await expect(page.locator(".umds-catalog-nav a")).toHaveCount(31);await expect(page.locator(".umds-catalog-nav a").first()).toHaveAttribute("aria-current","location");
 await page.setViewportSize({width:390,height:844});const menu=page.locator(".umds-catalog-menu");await expect(menu).toBeVisible();await expect(page.locator(".umds-catalog-nav")).toBeHidden();await menu.click();await expect(page.locator(".umds-catalog-nav")).toBeVisible();
});


test("packed geometry: no overlaps, bounded avoidable holes and preserved order",async({page})=>{
 test.setTimeout(240000);
 for(const path of ["/","/components/","/?layout=unified","/components/?layout=unified"])for(const width of [390,1440,1920,2560,3840]){
  await page.setViewportSize({width,height:900});await page.goto(path);await page.evaluate(()=>document.fonts.ready);
  const grid=page.locator(path.startsWith("/components/")?".page":"#main-content");if(width>=1440)await expect(grid).toHaveAttribute("data-umds-packed","true");
  if(path.includes("layout=unified")){
   await expect(page.locator("body")).toHaveAttribute("data-umds-layout","unified");
   const sheet=grid.locator(":scope > .umds-liquid-sheet");await expect(sheet).toHaveCount(1);
   if(await page.locator("body").getAttribute("data-liquid-capable")==="true"){
    await expect(sheet).toBeVisible();await expect.poll(()=>grid.evaluate(el=>{const s=el.querySelector(":scope > .umds-liquid-sheet"),a=el.getBoundingClientRect(),b=s.getBoundingClientRect(),c=getComputedStyle(s);return {aligned:[a.left-b.left,a.top-b.top,a.right-b.right,a.bottom-b.bottom].every(v=>Math.abs(v)<=1),absolute:c.position,pointer:c.pointerEvents,hidden:s.getAttribute("aria-hidden")};}),{message:path+" "+width+" sheet bounds"}).toEqual({aligned:true,absolute:"absolute",pointer:"none",hidden:"true"});
   }else await expect(sheet).toBeHidden();
  }
  await expect.poll(()=>grid.evaluate(el=>{
   const items=[...el.children].filter(c=>!c.classList.contains("umds-liquid-sheet")).flatMap(c=>c.classList.contains("umds-dashboard-chart-grid")?[...c.children]:[c]).filter(c=>c.getBoundingClientRect().height>0);
   const rs=items.map(c=>({id:c.id||c.className,...c.getBoundingClientRect().toJSON()}));const errors=[];
   for(let i=0;i<rs.length;i++)for(let j=i+1;j<rs.length;j++){const a=rs[i],b=rs[j];if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1)errors.push("overlap "+a.id+" / "+b.id);if(b.top<a.top-1)errors.push("order "+a.id+" / "+b.id);}
   return errors;
  }),{message:path+" "+width+" geometry"}).toEqual([]);
  if(width>=1440)await expect.poll(()=>grid.evaluate(el=>{
   const items=[...el.children].filter(c=>!c.classList.contains("umds-liquid-sheet")).flatMap(c=>c.classList.contains("umds-dashboard-chart-grid")?[...c.children]:[c]);const rs=items.map(c=>c.getBoundingClientRect());const holes=[];
   const css=getComputedStyle(el),step=parseFloat(css.gridAutoRows),gap=parseFloat(css.columnGap),n=css.gridTemplateColumns.trim().split(/\s+/).length;
   const skyline=Array(n).fill(1);let cursor=1,lastColumn=0;
   for(let i=0;i<items.length;i++){const c=getComputedStyle(items[i]),end=parseInt(c.gridColumnEnd,10),start=parseInt(c.gridColumnStart,10),col=Number.isFinite(start)?start-1:end-2;const span=Number((c.gridColumnEnd.match(/span (\d+)/)||[])[1]||1),row=parseInt(c.gridRowStart,10),height=Number((c.gridRowEnd.match(/span (\d+)/)||[])[1]);
    if(!Number.isFinite(col)||!Number.isFinite(row)||!height){holes.push("unplaced "+i);continue;}
    let earliest=Infinity;for(let k=0;k<=n-span;k++){let y=Math.max(cursor,...skyline.slice(k,k+span));if(y===cursor&&k<lastColumn)y++;earliest=Math.min(earliest,y);}
    if((row-earliest)*step>gap+step)holes.push("avoidable gap "+(items[i].id||i));
    for(let k=col;k<col+span;k++)skyline[k]=row+height;cursor=row;lastColumn=col;
   }return holes;
  }),{message:path+" "+width+" avoidable holes"}).toEqual([]);
 }
});
