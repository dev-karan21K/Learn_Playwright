import test from "@playwright/test";

// test('context options', async({browser}) => {
//     const context = await browser.newContext({
//         colorScheme: "dark", 
//         permissions: ['notifications','geolocation','microphone'], 
//         locale: 'en-IN', 
//         timezoneId: 'Asia/Kolkata', 
//         viewport: {width: 1280, height: 720}, 
//         geolocation: {latitude: 17.3842, longitude: 78.4583},
//         ignoreHTTPSErrors: true
//     })
//     const page = await context.newPage()
//     // await page.goto('https://www.google.com/')
//     await page.goto('https://expired.badssl.com/')
//     await page.waitForTimeout(4000)
// })

test('page options', async({page}) => {
    await page.setViewportSize({width:1280, height:720})
    await page.goto('https://www.google.com/')
    await page.waitForTimeout(4000)
})