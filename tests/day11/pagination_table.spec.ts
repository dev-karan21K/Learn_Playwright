import test from "@playwright/test";
import fs from 'fs'

test('Extracting data from table', async({page}) => {
    const filePath = "./tests/day11/testdata.txt";
    
    if(fs.existsSync(filePath)){
        fs.unlinkSync(filePath)
    }

    await page.goto('https://datatables.net/examples/core/basic_init/zero_configuration.html')

    const tableRowsLocator = page.locator('#example tbody tr')
    const nextButtonLocator = page.getByRole('link', {name: 'Next'})

    let hasNextPage = true;
    let pageCount = 1;
    while(hasNextPage){
        await tableRowsLocator.first().waitFor({state: 'visible'})
        console.log('page No==>', pageCount);
        const rows = await tableRowsLocator.all()
        let pageDataString=`--- Page ${pageCount} ---\n`
        // let pageDataString=''
        for(const row of rows){
            const cells = await row.locator('td').allTextContents()
            if(cells.length>0){
                pageDataString += cells.join(', ')+ '\n'
                console.log(pageDataString);
            }
        }

        fs.appendFileSync(filePath, pageDataString)

        // check next button visible or enable before click on it
        if(await nextButtonLocator.isVisible() && await nextButtonLocator.isEnabled()){
            await nextButtonLocator.click()
            pageCount += 1
        } else {
            console.log('Reached end of the page');
            hasNextPage = false
        }
    }
})