import test, { expect } from "@playwright/test";

test('keyboard actions', async({page}) => {
    await page.goto('https://gotranscript.com/text-compare')
    const input = page.locator('textarea[name="text1"]')
    // focus on full name
    await input.focus()
    // providing the text
    await page.keyboard.insertText('Welcome') // one shot
    // await page.keyboard.type('Welcome') // character by character

    // ctrl + A
    // await page.keyboard.down('Control')
    // await page.keyboard.press('A')
    // await page.keyboard.up('Control')
    await page.keyboard.press('Control+A')

    // ctrl + C
    // await page.keyboard.down('Control')
    // await page.keyboard.press('C')
    // await page.keyboard.up('Control')
    await page.keyboard.press('Control+C')

    // tab
    await page.keyboard.press('Tab')

    // ctrl + V
    // await page.keyboard.down('Control')
    // await page.keyboard.press('V')
    // await page.keyboard.up('Control')
    await page.keyboard.press('Control+V')

    await expect(page.locator('textarea[name="text2"]')).toHaveValue('Welcome')
})