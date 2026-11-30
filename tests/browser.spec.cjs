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
for(const width of [320,390,768,1024,1440])test("responsive "+width,async({page})=>{await page.setViewportSize({width,height:900});await page.goto("/components/");await expect(page.locator("html")).toBeVisible();const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);expect(overflow).toBe(false);});
test("mobile shell",async({page})=>{await page.setViewportSize({width:390,height:844});await page.goto("/");await expect(page.locator("#sidebar")).toHaveJSProperty("inert",true);await page.locator("#burger").click();await expect(page.locator("#sidebar")).toHaveJSProperty("inert",false);await page.keyboard.press("Escape");await expect(page.locator("#burger")).toBeFocused();});
