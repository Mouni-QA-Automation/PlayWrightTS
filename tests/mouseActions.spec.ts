import {test,expect,Locator} from '@playwright/test'

test("verify mouse hover", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("button.dropbtn").hover();
    await page.locator('a:has-text("Mobiles")').click();

    await page.waitForTimeout(1000);

})

test("verify double click", async({page})=>{
        await page.goto("https://testautomationpractice.blogspot.com/");
        await page.getByText("Copy Text").dblclick();
        let value = await page.locator("#field2").inputValue();
        expect(value).toBe("Hello World!");

        await page.waitForTimeout(2000)

})

test("verify drag and drop", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    let source = page.locator("#draggable");
    let target = page.locator("#droppable");
    source.dragTo(target);
    await page.waitForTimeout(2000);
})

test.only("verify right click",async({page})=>{
   await page.goto("https://swisnl.github.io/jQuery-contextMenu/demo.html");
   let btn_rightClick = page.locator(".context-menu-one");
   btn_rightClick.click({button:'right'});
   let option = page.locator('ul li span:has-text("Copy")');
   await expect(option).toBeVisible();

   await page.waitForTimeout(2000);



})



