import test from '@playwright/test';

test.beforeEach(async({page}) => {
    await page.goto('https://playwright.dev')
})

test('viewport screenshot', async({page}) => {
    await page.screenshot({path: 'screenshots/01-viewport.png'})
})

test('full page screenshot', async({page}) => {
    await page.screenshot({path: 'screenshots/02-viewport.png', fullPage: true})
})

test('JPEG screenshot', async({page}) => {
    await page.screenshot({path: 'screenshots/03-quality.jpg', type: 'jpeg', quality: 70})
})

test('clip screenshot', async({page}) => {
    await page.screenshot({path: 'screenshots/04-clip.jpg', clip: {x: 100, y:200, width: 700, height: 400}})
})

test('Element screenshot', async({page}) => {
    const logo = page.locator('.navbar__brand')
    await logo.screenshot({path: 'screenshots/05-logo.png'})
})

test('scroll after screenshot', async({page}) => {
    await page.evaluate(() => window.scrollBy(0, 600))
    await page.screenshot({path: 'screenshots/06-scroll.png'})
})

test('screenshot with mask', async({page}) => {
    const searchBox = page.locator('.DocSearch-Button')
    await page.screenshot({path: 'screenshots/07-mask.png', mask: [searchBox]})
})

test('Hide caret screenshot', async({page}) => {
    await page.keyboard.press('/')
    await page.screenshot({path: 'screenshots/08-hide-caret.png', caret: 'hide'})
})

test('Transparent Background screenshot', async({page}) => {
    await page.screenshot({path: 'screenshots/09-transparent.png', omitBackground: true})
})

test('animation disable screenshot', async({page}) => {
    await page.screenshot({path: 'screenshots/10-no-animation.png', animations: 'disabled'})
})

test('mix option screenshot', async({page}) => {
    const searchBox = page.locator('.DocSearch-Button')
    await page.screenshot({path: 'screenshots/11-combined.png', fullPage: true, animations: 'disabled', mask: [searchBox]})
})

// save screenshots with timestamps (dynamic) - preserves old screenshots
test('Dynamic', async({page}, testInfo) => {
    const timestamp = Date.now();
    // method1 add current ms
    let fileName = `screenshots/homepage_${timestamp}.png`
    await page.screenshot({path: fileName})

    // method1 include test name + timestamp
    fileName = `screenshots/${testInfo.title}_${timestamp}.png`
    await page.screenshot({path: fileName})
})


// capture screenshot into buffer
// (no file created)
test('Screenshot buffer', async({page}) => {
    const imageBuffer = await page.screenshot()
    console.log(`Buffer Size = ${imageBuffer.length} bytes`);
})

test('Attach screenshot as buffer', async({page}, testInfo) => {
    const screenshot = await page.screenshot()
    // attact to html report
    await testInfo.attach('Homepage Screenshot', {
        body: screenshot, // to see show-report
        contentType: 'image/png'
    })
})

test('Attach Saved screenshot', async({page}, testInfo) => {
    const fileName = `screenshots/home_${Date.now()}.png`;
    await page.screenshot({path: fileName})
    // attact to html report
    await testInfo.attach('Homepage Screenshot', {
        body: fileName, // to see show-report
        contentType: 'image/png'
    })
})