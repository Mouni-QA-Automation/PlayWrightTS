import {test,expect,Locator} from '@playwright/test'

test("verify inputBox",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    let inputBox:Locator= page.getByPlaceholder("Enter Name");
    await expect(inputBox).toBeVisible();
    await expect(inputBox).toBeEnabled();
    const maxlength:string|null= await inputBox.getAttribute("maxlength"); 
    expect(maxlength).toBe("15");
    await inputBox.fill("Ammy")
    console.log(await inputBox.inputValue())
    expect(await inputBox.inputValue()).toBe("Ammy")
    await page.waitForTimeout(1000)

   // await page.getByLabel("Email:").fill("Ammy@xyz.com")
   // await page.getByLabel("Phone:").fill("2343454567")
   // await page.getByLabel("Address:").fill("am street")
} )

test("verify Radio Button", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    let genderMale:Locator = page.locator("#male");
    expect(await genderMale.isChecked()).toBe(false);
    await genderMale.check();
    await expect(genderMale).toBeChecked()
    expect(await genderMale.isChecked()).toBe(true);

    await page.waitForTimeout(2000)

})

test.only("verify checkboxes",async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    //const chk_sunday:Locator =page.getByLabel('Sunday');
    //await chk_sunday.check();
    //await expect(chk_sunday).toBeChecked();

    

    //select all checkboxes

    const days:string[]=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    for(let i of days){
        await page.getByLabel(i).check();
        await expect(page.getByLabel(i)).toBeChecked();
    }

    for(let i of days.slice(-3)){
        await page.getByLabel(i).uncheck();
        await expect(page.getByLabel(i)).not.toBeChecked();

    }

    await page.waitForTimeout(2000);

})