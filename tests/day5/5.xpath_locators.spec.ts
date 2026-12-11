import test, { expect } from "@playwright/test";

test('xpath locators', async({page}) => {
    await page.goto('https://demowebshop.tricentis.com/')
    // absolute xpath (full xpath)
    const logo = page.locator('//html/body/div[4]/div[1]/div[1]/div[1]/a/img')
    await expect(logo).toBeVisible()

    // relative xpath (partial xpath) or with single attribute
    // syntax //tagname[@attr=value]
    const relativeLogo = page.locator("//img[@alt='Tricentis Demo Web Shop']")
    await expect(relativeLogo).toBeVisible()

    // xpath with contains()
    let products = page.locator("//h2/a[contains(@href,'computer')]")
    const productsCount = await products.count()
    expect(productsCount).toBeGreaterThan(0)
    // console.log(await products.textContent());
    console.log(await products.nth(1).textContent());
    console.log(await products.allTextContents());

    // await products.nth(1).click()

    // xpath startswith
    let buildingProducts = page.locator("//h2/a[starts-with(@href, '/build')]")
    const count = await buildingProducts.count()
    console.log('c==>',count);
    expect(count).toBeGreaterThan(0)
    expect(count).toBe(3)


    // xpath with text
    let registerLink = page.locator("//a[text()='Register']")
    await expect(registerLink).toBeVisible()

    // xpath with last
    // const wishLish = page.locator("//div[@class='column my-account']//li").last() 
    const wishLish = await page.locator("//div[@class='column my-account']//li[last()]").textContent() // [2] or [position()=3]
    expect(wishLish).toBe('Wishlist')

    // xpath with position
    const wishLish1 = await page.locator("//div[@class='column my-account']//li[position()=2]").textContent()
    expect(wishLish1).toBe('Orders')
})