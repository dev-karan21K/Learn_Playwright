import test from "@playwright/test";

test('comparing methods', async({page}) => {
    await page.goto('https://demowebshop.tricentis.com/')
    let products = page.locator('.product-title')
    const text = await products.nth(1).textContent()
    console.log(text);
    console.log(await products.nth(1).innerText());
    if(text!==null && text!==undefined){
        console.log(text.trim());
    }
})