import test, { expect } from "@playwright/test";

test('new tab handling', async({browser}) => {
    const context = await browser.newContext()
    const page = await context.newPage()

    await page.goto('https://sdetqa.vercel.app/autoplay')
    const [newTab] = await Promise.all([
        context.waitForEvent('page'),
        page.locator('button', {hasText: 'New Tab'}).click()
    ])
    console.log(await newTab.title());
    await expect(newTab).toHaveTitle(/Playwright/)
    await expect(newTab).toHaveURL('https://playwright.dev/')
    await page.waitForTimeout(2000)
    await context.close()
})

test('new window handling', async({browser}) => {
    const context = await browser.newContext()
    const page = await context.newPage()

    await page.goto('https://sdetqa.vercel.app/autoplay')
    const [newTab] = await Promise.all([
        context.waitForEvent('page'),
        page.locator('button', {hasText: 'New Window'}).click()
    ])
    console.log('no of pages==>', context.pages().length);
    console.log(await newTab.title());
    await expect(newTab).toHaveTitle(/Playwright/)
    await expect(newTab).toHaveURL('https://playwright.dev/')
    await page.waitForTimeout(2000)
    await context.close()
})