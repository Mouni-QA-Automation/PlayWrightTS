import {test,expect,Locator} from '@playwright/test'

test("verify select Dropdowns",async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator('#country').selectOption("India")//by visible text
    //await page.locator('#country').selectOption({value:"china"})//by value attribute
   // await page.locator('#country').selectOption({label:"france"})//by label
   // await page.locator('#country').selectOption({index:0})//by index
     await page.waitForTimeout(10000);

     //check number of options

     const dropdownOptions:Locator=page.locator('#country>option');
     expect(dropdownOptions).toHaveCount(10);

     //check wether given option is present

     const optionsText:string[]=(await dropdownOptions.allTextContents()).map(text=>text.trim());
     console.log(optionsText)
     expect(optionsText).toContain('Japan');


})