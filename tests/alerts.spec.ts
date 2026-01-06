import {test,expect,Locator} from '@playwright/test'

test("verify simple alert", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    page.on('dialog',(dialog)=>{
        let type:string = dialog.type();
        expect(type).toBe("alert");
        let msg:string = dialog.message();
        expect(msg).toBe("I am an alert box!"); 
        dialog.accept();

    })

    page.locator("#alertBtn").click();

    await page.waitForTimeout(1000);

})

test("verify confirmation alert", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on('dialog',(dialog)=>{

        let type:string = dialog.type();
        expect(type).toBe("confirm");
        let message:string = dialog.message();
        expect(message).toBe("Press a button!");
        dialog.accept();

    })
    //await page.waitForTimeout(1000);
    await page.locator("#confirmBtn").click();
    let mesg:string = await page.locator("#demo").innerText();
    expect(mesg).toBe("You pressed OK!"); 


})

test.only("verify prompt alert", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    page.on('dialog',(dialog)=>{
        let type:string = dialog.type();
        expect(type).toBe("prompt");
        let message:string = dialog.message();
        expect(message).toBe("Please enter your name:");
        let defVal:string = dialog.defaultValue();
        expect(defVal).toBe("Harry Potter");
        dialog.accept("john"); 
    })

    await page.locator("#promptBtn").click();
    let mesg:string = await page.locator("#demo").innerText();
    expect(mesg).toContain("john")


})