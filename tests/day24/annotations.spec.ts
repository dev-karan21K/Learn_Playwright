import test, { expect } from "@playwright/test";

const URL = 'https://playwright.dev';

// test.skip() - skip using test() annotation
test.skip('Skip example - using test.skip()', async({page}) => {
    await page.goto(URL)
    await expect(page).toHaveTitle(/Playwright/)
})

test('Runtime skip example', async({page, browserName}) => {
    console.log('browser name==>', browserName);
    test.skip(browserName !== 'firefox', 'runs only in firefox')
    await page.goto(URL)
    await expect(page).toHaveTitle(/Playwright/)
})

// 2. test.fail() - expected to fail
test.fail('Fail Example - using test.fail()', async({page}) => {
    await page.goto(URL)
    await expect(page).toHaveTitle('Wrong Title')
})

// 3. test.fixme() - test is not ready
test.fixme('fixme example', async({page}) => {
    await page.goto(URL)
    await expect(page).toHaveTitle(/Playwright/)
})

// 4. test.slow() - increase timeout
// default timeout is 30s, so slow test will have 90s timeout
test('Slow Example', async({page}) => {
    test.slow()
    await page.goto(URL)
    await page.waitForTimeout(5000)
    await expect(page).toHaveTitle(/Playwright/)
})

// 5. test.only() 
test.only('Only Example - Using test.only()', async({page}) => {
    await page.goto(URL)
    await expect(page).toHaveTitle(/Playwright/)
})
