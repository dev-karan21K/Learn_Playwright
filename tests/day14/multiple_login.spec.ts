import test, { chromium } from "@playwright/test";

test('Browser context demo for two different users', async() => {
    const browser = await chromium.launch()

    const adminContext = await browser.newContext()
    const adminPage = await adminContext.newPage()

    const customerContext = await browser.newContext()
    const customerPage = await customerContext.newPage()

    await adminPage.goto('https://www.saucedemo.com/')
    await adminPage.locator('#user-name').fill('standard_user')
    await adminPage.locator('#password').fill('secret_sauce')
    await adminPage.locator('#login-button').click()

    await customerPage.goto('https://www.saucedemo.com/')
    await customerPage.locator('#user-name').fill('visual_user')
    await customerPage.locator('#password').fill('secret_sauce')
    await customerPage.locator('#login-button').click()

    console.log('Both user are logged in independently');

    await adminPage.waitForTimeout(5000)
    await adminContext.close()
    await customerPage.waitForTimeout(5000)
    await customerContext.close()

})