import test, { expect } from "@playwright/test";

const url = 'https://www.worldometers.info/geography/flags-of-the-world/';

test('Automatic scrolling', async({page}) => {
    await page.goto(url)
    // pw automatically scrolls the element into view before performing the assertion
    const usFlag = page.getByAltText('Flag of United States')
    // verify the U.S. flag is visible
    await expect(usFlag).toBeVisible()
})

test('Scroll by Pixel Values', async({page}) => {
    await page.goto(url)
   
    // await page.evaluate(() => window.scrollBy(0,2000)) // scroll by
    await page.evaluate(() => window.scrollTo(0,2000)) // scroll to

    const scrollPosition = await page.evaluate(() => window.scrollY)
    console.log("Pixels scrolled:", scrollPosition);
    expect(scrollPosition).toBe(2000)
})

test('Scroll by Specific Element', async({page}) => {
    await page.goto(url)
    const indiaFlag = page.getByAltText('Flag of India')
    await indiaFlag.scrollIntoViewIfNeeded()
    await expect(indiaFlag).toBeVisible()
    await page.waitForTimeout(5000)
})


test('Scroll to bottom of the document', async({page}) => {
    await page.goto(url)
    // await page.evaluate(() => window.scrollTo(0,document.body.scrollHeight))
    await page.keyboard.press('End') // alternative to scroll
    await expect(page.locator('.text-zinc-200')).toBeVisible()
    await page.waitForTimeout(5000)
})


test('Scroll to bottom to top', async({page}) => {
    await page.goto(url)
    await page.evaluate(() => window.scrollTo(0,document.body.scrollHeight))
    await expect(page.locator('.text-zinc-200')).toBeVisible()
    await page.waitForTimeout(3000)

    // bottom to top
    // await page.evaluate(() => window.scrollTo(0,0))
    await page.evaluate(() => window.scrollTo(0,document.body.scrollTop))
    await page.waitForTimeout(2000)
})