import test, { expect } from "@playwright/test";

test('Date range picker', async({page}) => {
    await page.goto('https://sdetqa.vercel.app/autoplay')

    const startDate = page.locator('#start-date')
    const endDate = page.locator('#end-date')

    await startDate.fill('2026-12-14')
    await endDate.fill('2026-12-25')

    await page.locator('button').filter({hasText: 'Submit'}).nth(1).click()

    const successMessage = page.locator('#result')
    await expect(successMessage).toBeVisible()

    console.log('starting==>', await startDate.inputValue());
    console.log('ending==>', await endDate.inputValue());

    await expect(startDate).toHaveValue('2026-12-14')
    await expect(endDate).toHaveValue('2026-12-25')
})