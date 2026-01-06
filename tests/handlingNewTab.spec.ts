import {test,expect,Locator, chromium,Page, firefox} from '@playwright/test'

test("verify launching own chrome browser",async()=>{

    let browser = await chromium.launch();
    let context = await browser.newContext();
    let page1 = await context.newPage();
    //let page2 = await context.newPage();
    await page1.goto("https://testautomationpractice.blogspot.com/#");
    //await page2.goto("https://ui.vision/demo/webtest/frames/");
    let firefoxBrowser = await firefox.launch();
    let context1 = await firefoxBrowser.newContext();
    let page2 = await context1.newPage();
    await page2.goto("https://ui.vision/demo/webtest/frames/");

})

test("handling new tab",async({context})=>{
    let page = await context.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/#");
    let [newTab] = await Promise.all([context.waitForEvent("page"),page.locator('button:has-text("New Tab")').click()]);
     let newURL = newTab.url();
     console.log(newURL);
     let numberOfPages = context.pages().length;
     console.log(numberOfPages);

})

test.only("Verify handling popup window",async({browser})=>{
    let context = await browser.newContext();
    let page = await context.newPage();
    page.goto("https://testautomationpractice.blogspot.com/#");
    let [childPage]=await Promise.all([page.waitForEvent('popup'),page.locator("#PopUp").click()]);
    console.log(childPage.url());
    let pages = context.pages();
    console.log(context.pages().length)
    console.log(await pages[0].title());
    console.log(await pages[1].title());
    //console.log(await pages[2].url());
    

    //page.waitForTimeout(1000);
    await childPage.waitForTimeout(5000);

})

