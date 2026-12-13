import test, { expect } from "@playwright/test";

test('Common Popup overlay', async({page}) => {
    await page.goto('https://sdetqa.vercel.app/autoplay')

    await page.locator('#PopUp').click()

    const popupBox = page.locator('#inlinePopup')
    await expect(popupBox).toBeVisible()

    await expect(popupBox.getByRole('heading', {name: 'Be always in touch'})).toBeVisible()

    await popupBox.getByRole('button', {name: 'Yes'}).click()
    await expect(popupBox).toBeHidden()

    await page.close()
})