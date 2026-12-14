import test, { chromium } from '@playwright/test';

test('Browser context demo', async({page}) => {
    const browser = await chromium.launch()
    const context1 = await browser.newContext()
    const context2 = await browser.newContext()
    const page1 = await context1.newPage()
    const page2 = await context2.newPage()

    await page1.goto('https://www.saucedemo.com/')
    await page2.goto('https://www.saucedemo.com/')

    await page1.waitForTimeout(5000)
    await page2.waitForTimeout(10000)
})