import {test,expect,Locator} from '@playwright/test'

test("Verify static table", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    const bookTable:Locator= page.locator("table[name='BookTable']");
    await expect(bookTable).toBeVisible();
    
    //counting number of rows and number of 
    
    const bookTableRows:Locator = bookTable.locator("tr")
    await expect(bookTableRows).toHaveCount(7);
    
    const bookTableColumns:Locator =bookTableRows.locator("th");
    let col_count:number=await bookTableColumns.count();
    await expect(bookTableColumns).toHaveCount(4);
    expect(col_count).toBe(4);

    //print the data from all rows

    const rows:Locator[]= await bookTableRows.all();
    for(let row of rows.slice(1)){
        console.log((await row.locator("td").allInnerTexts()).join("\t"));
        
    }

    //Print data from specific row

    console.log(await bookTableRows.nth(2).locator("td").allInnerTexts());

    console.log("book names print by mukesh")
    for(let row of rows.slice(1)){
        let cell = await row.locator("td").allInnerTexts();
        console.log(cell)
        let author = cell[1];
        let books = cell[0];

        if(author == "Mukesh"){
            console.log(books);
        }

        
    }
    



    
})