import {test,expect} from '@playwright/test'
import fs from 'fs';

test("verify download file", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/p/download-files_25.html");
    await page.locator("textarea#inputText").fill("Welcome");
    await page.locator("button#generateTxt").click();
    const [download] =await Promise.all([page.waitForEvent("download"),page.locator('#txtDownloadLink').click()]);
    const downloadpath = 'downloads/testFile.txt';
    await download.saveAs(downloadpath);

    let fileexists:boolean = fs.existsSync(downloadpath);
    expect(fileexists).toBeTruthy();

    if(fileexists){
        fs.unlinkSync(downloadpath)
    }




} )