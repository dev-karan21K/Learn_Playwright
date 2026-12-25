import test from "@playwright/test";

test('all text comparision', async({page}) => {
    await page.goto('https://demowebshop.tricentis.com/')
    let products = page.locator('.product-title')

    let productNames = await products.allInnerTexts()
    console.log('all product innertext==>', productNames);

    productNames = await products.allTextContents()
    console.log('all product textcontent==>', productNames);

    let productNamesTrimmed = productNames.map((text) => text.trim())
    console.log('after trimmed==>', productNamesTrimmed);

    // normal
    products = page.locator('.product-title')
    console.log(await products.nth(1).innerText());
    console.log(await products.nth(2).innerText());

    // all()
    let productLocators = await products.all()
    
    console.log(await productLocators[0].innerText())
    console.log(await productLocators[1].innerText())

    for(let product of productLocators){
        console.log(await product.innerText());
    }
})