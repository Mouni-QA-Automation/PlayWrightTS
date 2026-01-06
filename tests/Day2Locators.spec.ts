/* playwright locators

page.getByAltText() 
- images
page.getByText() 
- text included b/e the tags, mostly used for elements which doesn't have any attributes
- it works on complete text or substring or regular expression
page.getByRole()
- Role is not an attribute - interactable elements
-Role checkbox,button,heading
- for certain elements role is implicit means tag and role are same
- for certain elements role is explicit means tag and role are different
page.getByLabel()
- for forms especially
page.getByPlaceholder()
- with the help of attribute placeholder
page.getByTitle()
- by using title attribute
page.getByTestId()
- data-testid attribute 

*/

import {test,expect,Locator} from '@playwright/test'

test("Verify getbyalttext locator", async({page})=>{
    await page.goto("https://demo.nopcommerce.com/");
    const  img:Locator = page.getByAltText("nopCommerce demo store");
    await expect(img).toBeVisible();
})

test("verify getbyText Locator",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/");
    const welcomeNote:Locator = page.getByText(/Welcome\s+to\s+our\s+store/i);
    await expect(welcomeNote).toBeVisible();


})

test("verify getByLabel Locator", async({page})=>{
    await page.goto("https://demo.nopcommerce.com/");
    await page.getByRole("link",{name:"Register"}).click();
    await page.getByLabel("Male").click();

    await page.getByLabel("First name:").fill("Raj");
    await page.getByLabel("Last name:").fill("L");
    await page.getByLabel("Email:").fill("abc135@xyz.com");

})





