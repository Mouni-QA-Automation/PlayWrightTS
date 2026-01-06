import {test,expect} from '@playwright/test'

test("Verify to have url",async({page})=>{
    await page.goto("http://www.automationpractice.pl/index.php");
    let url:string = await page.url();
    await expect(page).toHaveURL(/automationpractice/);

})

/*commands

npx playwright test
npx playwright show-report
npx playwright test --ui
npx playwright test --debug
npx playwright test --project=chromium
npx playwright test filename.spec.ts
npx playwright test --headed
npx playwright test -g "Verify"

*/