import test, { expect } from "@playwright/test";

test('page fixture shop', async({page}) => {
    await page.goto('https://demowebshop.tricentis.com/')
    await page.click('text=Register')
    await expect(page).toHaveURL(/register/)
})


test('context fixture shop', async({context}) => {
    const myPage = await context.newPage()
    await myPage.goto('https://demowebshop.tricentis.com/')
    await myPage.locator('text=Register').click()
    await expect(myPage).toHaveURL(/register/)

    const myPage1 = await context.newPage()
    await myPage1.goto('https://demowebshop.tricentis.com/')
    await myPage1.locator('text=Register').click()
    await expect(myPage1).toHaveURL(/register/)
})


test('browser fixture test', async({browser}) => {
    const context1 = await browser.newContext()
    const context1_page1= await context1.newPage()
        await context1_page1.goto('https://www.google.com/')
    const context1_page2 = await context1.newPage()
        await context1_page2.goto('https://www.rediff.com/')
   
    
    const context2 = await browser.newContext()
    const context2_page1= await context2.newPage()
        await context2_page1.goto('https://www.google.com/')
    const context2_page2 = await context2.newPage()
        await context2_page2.goto('https://www.rediff.com/')
})