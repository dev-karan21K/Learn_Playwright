import test from "@playwright/test";

test('Lazy loading page', async({page}) => {
    await page.goto('https://www.booksbykilo.in/new-books?pricerange=201to500')
    let prevHeight = 0
    while(true){
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))

        await page.waitForTimeout(2000)
        const currenteight = await page.evaluate(() => {
            return document.body.scrollHeight
        })

        console.log('==================');
        console.log(prevHeight);
        console.log(currenteight);
        
        if(prevHeight===currenteight){
            break
        }
        prevHeight = currenteight
    }
    console.log('reached end');
})