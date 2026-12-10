import test, { expect } from "@playwright/test";


test.beforeEach(async({page}) => {
    await page.goto('https://sdetqa.vercel.app/filters_practice')
})

test.afterEach(async({page}) => {
    await page.close()
})

test('1.Verify "add to cart" for product 2', async({page}) => {
    // await page.goto('https://sdetqa.vercel.app/filters_practice.html')
    const productButton = page.getByRole('listitem').filter({hasText: 'Product 2'}).getByRole('button', {name: 'Add to cart'})
    await expect(productButton).toBeVisible();
    // console.log('p==>', await productButton.innerHTML());
    await productButton.click()
})


test('2.Count items not having "Out of stock (in stock)"', async({page}) => {
    const inStockItems = page.locator('.card').nth(1).getByRole('listitem').filter({hasNotText: 'Out of stock'})
    console.log(inStockItems);
    await expect(inStockItems).toHaveCount(3)
})


test('3.Find items with "In stock"', async({page}) => {
    const inStockItems = page.getByRole('listitem').filter({hasText: 'In stock'})
    console.log(inStockItems);
    await expect(inStockItems).toHaveCount(3)
})


test('4.Verify elements using data-testid', async({page}) => {
    const apple = page.getByTestId('apple')
    const banana = page.getByTestId('banana')
    const orange = page.getByTestId('orange')

    // verify visibility
    await expect(apple).toBeVisible()
    await expect(banana).toBeVisible()
    await expect(orange).toBeVisible()

    await expect(apple).toContainText('apple')
    await expect(banana).toContainText('banana')
    await expect(orange).toContainText('orange')
})

test('5.Count all elements with test ids', async({page}) => {
    const testIdElements = page.locator('[data-testid]')
    
    // access different positions
    const firstElement = testIdElements.first()
    const lastElement = testIdElements.last()
    const fourthElement = testIdElements.nth(3)

    console.log('Fruits==>', await firstElement.innerText(), await lastElement.innerText(), await fourthElement.innerText());
})


test('6. Find "Say goodbye" button for John', async({page}) => {
    const goodbyeButton = page.getByRole('listitem').filter({hasText: "John"}).getByRole('button', {name: 'Say goodbye'})
    await expect(goodbyeButton).toBeVisible()
    await expect(goodbyeButton).toHaveText('Say goodbye')
})


test('7.Find "Say hello" button for Mary', async({page}) => {
    const helloButton = page.getByRole('listitem').filter({hasText: "Mary"}).getByRole('button', {name: 'Say hello'})
    await expect(helloButton).toBeVisible()
    await expect(helloButton).toHaveText('Say hello')
})


test('8.Find "Subscribe" buttons using multiple conditions', async({page}) => {
    const subscribeButton = page.getByRole('button').and(page.getByTitle('Subscribe', {exact: true}))
    console.log('Subscribe count==>', await subscribeButton.count());
    await expect(subscribeButton).toHaveCount(2)
    await expect(subscribeButton.first()).toBeVisible()
    await expect(subscribeButton.last()).toBeVisible()
})


test('9.Find "details" buttons for done tasks', async({page}) => {
    const doneTaskDetails = page.getByRole('listitem').filter({hasText: 'done'}).getByRole('button', {name: 'details'})
    await expect(doneTaskDetails).toHaveCount(2)
})


test('10.Verify stock status counts', async({page}) => {
    const instock = page.getByRole('listitem').filter({hasText: 'In stock'})
    const outOfstock = page.getByRole('listitem').filter({hasText: 'Out of stock'})
    await expect(instock).toHaveCount(3)
    await expect(outOfstock).toHaveCount(2)
})