import test, { chromium } from '@playwright/test';

test('Cookies demo', async() => {
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page = await context.newPage()

    await page.goto('https://playwright.dev')

    await context.addCookies([
        {
            name: 'username',
            value: 'karan',
            domain: 'playwright.dev',
            path: '/',
            httpOnly: false,
            secure: true,
            sameSite: 'Lax'
        },
        {
            name: 'auth_token',
            value: 'xyz123secret',
            url: 'https://example.com'
        }
    ])

    // Get all cookies
    let cookies = await context.cookies()
    console.log("Cookies==>", cookies); 
    console.log(cookies.length);

    // clear the cookies
    await context.clearCookies()
    cookies = await context.cookies()
    console.log('After clearing cookies==>',cookies);
})