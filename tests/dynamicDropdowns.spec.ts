import {test,expect,Locator} from '@playwright/test'

test("verify dynamic dropdown",async({page})=>{

    await page.goto("https://www.flipkart.com/");
    const inp_box:Locator = page.locator("input[name='q']");
    await inp_box.fill("smart");
    await page.waitForTimeout(5000);
    const recomendations_list:Locator = page.locator("ul>li");
    let count:number=await recomendations_list.count();
    console.log(count);
    for(let i=0; i<count; i++){

        let text = await recomendations_list.nth(i).innerText();
        console.log(text);
        if(text=="smartphone"){

            recomendations_list.nth(i).click();
            await page.waitForTimeout(2000);
            break;
        }

    }

})