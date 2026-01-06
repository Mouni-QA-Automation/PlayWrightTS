import {test,expect,Locator} from '@playwright/test';

test("verify frmaes", async({page})=>{

    await page.goto("https://ui.vision/demo/webtest/frames/");
    let frames = page.frames();
    console.log(frames.length);
   await frames[1].locator("[name='mytext1']").fill("hello");
   await page.waitForTimeout(1000);

   //Approach 2

   let frame2 = page.frame({url:"https://ui.vision/demo/webtest/frames/frame_2.html"});
   frame2?.locator("[name='mytext2']").fill("hello");
   await page.waitForTimeout(2000);
   //approach 3
   let frame3 = page.frameLocator("frame[src='frame_3.html']");
   await frame3.locator("[name='mytext3']").fill("hello");
   let frame3_1 =  page.frame({url:"https://ui.vision/demo/webtest/frames/frame_3.html"});
   let innerFrames=frame3_1?.childFrames();
   console.log(innerFrames?.length);
   if(innerFrames){
    await innerFrames[0].getByLabel("Web Testing").check();

    await page.waitForTimeout(2000);

   }
   
   
    
    
})