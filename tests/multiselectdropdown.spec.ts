import {test,expect,Locator} from '@playwright/test'

test("verify multi-select dropdown",async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
   // page.locator("#colors").selectOption(['Red','Green','Yellow']);
   // page.locator('#colors').selectOption(['Red','Green','Yellow']);
   // page.locator('#colors').selectOption([{label:'Red'},{label:'Green'},{label:'Yellow'}])

    //how to get the count

    let ddn_colors:Locator =page.locator('#colors>option');
    await expect(ddn_colors).toHaveCount(7);

    //verify if given element is present
    let ddn_colors_ele:string[]=(await (ddn_colors.allTextContents())).map(elements=>elements.trim()); 
    expect(ddn_colors_ele).toContain("Green")

    console.log(await ddn_colors.allInnerTexts());

})