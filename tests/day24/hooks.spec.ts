import test, { expect } from "@playwright/test";

const URL = 'https://www.saucedemo.com/';

test.beforeAll(async() => {
    console.log('Start test execution');
})

test.afterAll(async() => {
    console.log('finished test execution');
})

test.beforeEach(async ({page}) => {
    await page.goto(URL)
    await page.fill('#user-name', 'standard_user')
    await page.fill('#password', 'secret_sauce')
    await page.click('#login-button')
    console.log('Login completed');
})

test.afterEach(async({page}, testInfo) => {
    console.log(`Test Name: ${testInfo.title}`);
    console.log(`Status: ${testInfo.status}`);

    // logout
    await page.locator('#react-burger-menu-btn').click()
    await page.locator('#logout_sidebar_link').click()
    console.log('logout completed');
})

// test 1
test('Verify Products Page', async({page}) => {
    await expect(page).toHaveURL(/inventory/)
    await expect(page.locator('.title')).toHaveText('Products')
})


test('Verify Product Count', async({page}) => {
    const products = page.locator('.inventory_item')
    await expect(products).toHaveCount(6)
})

test('Verify Shopping Cart Icon', async({page}) => {
    await expect(page.locator('.shopping_cart_link')).toBeVisible()
})
