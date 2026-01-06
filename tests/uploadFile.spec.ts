import {test,expect, Locator} from '@playwright/test'

test("verify file upload functionality",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    let chooseFile:Locator= page.locator("#singleFileInput");
    await chooseFile.setInputFiles("uploads/info.pdf");
    let uploadSingleFile:Locator = page.locator('button:has-text("Upload Single File")');
    await uploadSingleFile.click();
    let msg:String=await page.locator('#singleFileStatus').innerText();
    expect(msg).toContain("info.pdf");

})

test.only("verify multiple file uploads",async({page})=>{
     await page.goto("https://testautomationpractice.blogspot.com/");
    let chooseFile:Locator= page.locator("#multipleFilesInput");
    await chooseFile.setInputFiles(["uploads/info.pdf","uploads/info.txt"]);
    let uploadMultipleFile:Locator = page.locator('button:has-text("Upload Multiple Files")');
    await uploadMultipleFile.click();
    let msg:String=await page.locator('#multipleFilesStatus').innerText();
    expect(msg).toContain("info.pdf");
    expect(msg).toContain("info.txt");

    await page.waitForTimeout(1000);


})