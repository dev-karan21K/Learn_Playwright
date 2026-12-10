import test, { expect } from "@playwright/test";

const URL = "https://demowebshop.tricentis.com/"

test.describe('', () => {

    test.beforeEach(async ({page}) => {
        await page.goto(URL)
    })

    test.afterEach(async ({page}) => {
        await page.close()
    })

    test('Css with ID', async({page}) => {
        // tag with id or id
        // const searchbox_with_id = page.locator('input#small-searchterms')
        const searchbox_with_id = page.locator('#small-searchterms')
        searchbox_with_id.fill('14.1-inch Laptop')

        // tag with attribute
        // await page.locator('input[value="Search"]').click()
        await page.locator('[value="Search"]').click()

        await expect(page.locator('h2[class="product-title"] a')).toHaveText('14.1-inch Laptop')
        // await page.close()
    })


    test('Css with class', async({page}) => {
        const searchbox_with_class = page.locator('.search-box-text')
        await searchbox_with_class.fill('14.1-inch Laptop')
        await page.locator('[value="Search"]').click()
        // await page.waitForTimeout(5000)
        await expect(page.locator('h2[class="product-title"] a')).toHaveText('14.1-inch Laptop')
        // await page.close()
    })


    test('Css with attribute', async({page}) => {
        const searchbox_with_attr = page.locator('[value="Search store"]')
        searchbox_with_attr.fill('14.1-inch Laptop')
        await page.locator('[value="Search"]').click()
        await expect(page.locator('h2[class="product-title"] a')).toHaveText('14.1-inch Laptop')
        // await page.close()
    })


    test('Css with class+attribute', async({page}) => {
        const searchbox_with_class_attr = page.locator('.search-box-text[name="q"]')
        await searchbox_with_class_attr.fill('14.1-inch Laptop')
        await page.locator('[value="Search"]').click()
        await expect(page.locator('h2[class="product-title"] a')).toHaveText('14.1-inch Laptop')
        // await page.close()
    })

})




