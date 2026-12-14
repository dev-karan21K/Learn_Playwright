import test, { devices } from "@playwright/test";

// own emulator
test('Emulator test on iphone15', async({browser}) => {
    const context = await browser.newContext({...devices['iPhone 15']})
    const page = await context.newPage()
    await page.goto('https://www.google.com/')
    await page.waitForTimeout(10000)
})

// using emulator setup from config file.
test('emulation setup on config file', async({page}) => {
    await page.goto('https://www.google.com/')
    await page.waitForTimeout(3000)
})