import test, { expect } from "@playwright/test";

test('nested frames', async({page}) => {
    await page.goto('https://sdetqa.vercel.app/autoplay')

    const outerFrame = page.locator('iframe').first().contentFrame()

    const inputBox = outerFrame.frameLocator('iframe').locator('#innerInput')
    await inputBox.fill('Welcome')
    await expect(inputBox).toHaveValue('Welcome')

})


test('External frames', async({page}) => {
    await page.goto('https://sdetqa.vercel.app/autoplay')

    let pwiframe = page.locator('iframe').nth(1)
    await expect(pwiframe).toHaveAttribute('src', 'https://playwright.dev/')
    let innerFrame = pwiframe.contentFrame()
    await expect(innerFrame.getByAltText('Playwright logo').first()).toBeVisible()

})