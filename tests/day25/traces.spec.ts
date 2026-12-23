import test, { chromium, expect } from '@playwright/test';

test('Capture trace manually', async({}, testInfo) => {
    const browser = await chromium.launch()
    const context = await browser.newContext()

    // start tracing
    await context.tracing.start({
        screenshots: true,
        snapshots: true,
        sources: true
    })

    const page = await context.newPage()
    
    await page.goto('https://www.demoblaze.com/index.html')
    await page.getByRole('link', {name: 'Log in'}).click()

    await page.locator('#loginusername').fill('pavanol')
    await page.locator('#loginpassword').fill('test@123')
    await page.getByRole('button', {name: 'Log in'}).click()

    await expect(page.getByRole('link',{name: 'Log out'})).toBeVisible()
    await expect(page.locator('#nameofuser')).toContainText('Welcome pavanol')
    // await context.close()

    const tracePath = `traces/trace-${Date.now()}.zip`;

    await context.tracing.stop({
        path: tracePath
    })

    await testInfo.attach('Playwright Trace', {
        path: tracePath,
        contentType: 'application/zip'
    })

    await browser.close()
})



// npx kill-port 9323
// npx playwright show-trace traces/trace-1797956331246.zip
// https://trace.playwright.dev/