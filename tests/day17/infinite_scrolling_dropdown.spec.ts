import test, { expect } from "@playwright/test";

test('infinite scrolling', async({page}) => {
    await page.goto('https://sdetqa.vercel.app/autoplay')
    const dropdown = page.locator('#scrollable')

    await dropdown.evaluate(async (select:HTMLSelectElement) => {
        while(true){
            const itemFound = Array.from(select.options).some(option => option.text === 'Item 200')
            if(itemFound) break

            select.scrollTop = select.scrollHeight

            // wait for new items to load
            await new Promise((resolve) => setTimeout(resolve, 100))
        }
    })

    await dropdown.selectOption({label: 'Item 200'})
    await expect(dropdown).toHaveValue('Item 200')
    await page.waitForTimeout(3000)
})