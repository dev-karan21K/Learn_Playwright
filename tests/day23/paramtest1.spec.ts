import test, { expect } from '@playwright/test';

// testdata
const searchItems:string[] = ['laptop','Gift card', 'smartphone']

// using for of loop
for(const item of searchItems){
    test(`search test 1 ${item}`, async({page}) => {
        await page.goto('https://demowebshop.tricentis.com/')
        await page.locator('#small-searchterms').fill(item)
        await page.locator('input[value="Search"]').click()
        await expect(page.locator('h2 a').nth(0)).toContainText(item, {ignoreCase: true})
    })
}

// using forEach funtion
searchItems.forEach((item) => {
    test(`search test 2 ${item}`, async({page}) => {
        await page.goto('https://demowebshop.tricentis.com/')
        await page.locator('#small-searchterms').fill(item)
        await page.locator('input[value="Search"]').click()
        await expect(page.locator('h2 a').nth(0)).toContainText(item, {ignoreCase: true})
    })
})


// describe
test.describe('Searching items', () => {
    searchItems.forEach((item) => {
        test(`search test 2 ${item}`, async({page}) => {
            await page.goto('https://demowebshop.tricentis.com/')
            await page.locator('#small-searchterms').fill(item)
            await page.locator('input[value="Search"]').click()
            await expect(page.locator('h2 a').nth(0)).toContainText(item, {ignoreCase: true})
        })
    })
})