import test, { expect } from "@playwright/test";
import fs from 'fs'

test.beforeEach('Navigate to the file upload page',async({page}) => {
    await page.goto('https://sdetqa.vercel.app/autoplay')
    await expect(page).toHaveURL('https://sdetqa.vercel.app/autoplay')
})

test.afterEach('Closing the page', async({page}) => {
    await page.close()
})

test('File download', async({page}) => {
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.locator('button', {hasText: 'Download File'}).click(),
    ])
    expect(download.suggestedFilename()).toContain('sample.txt')
    // save the file in the custom path
    const downloadPath = "downloads/sample.txt"
    // const downloadPath = `downloads/${download.suggestedFilename()}`
    await download.saveAs(downloadPath)

    const fileExists = fs.existsSync(downloadPath)
    await expect(fileExists).toBeTruthy()

    // delete the file/ clean up the file inside the folder
    if(fileExists){
        fs.unlinkSync(downloadPath)
    }
})

// code give error
test('Open PDF1 page', async({browser}) => {
    const context = await browser.newContext()
    const page = await context.newPage()

    await page.goto('https://sdetqa.vercel.app/autoplay')
    await expect(page).toHaveURL(/autoplay/)

    const [pdfPage] = await Promise.all([
        context.waitForEvent('page'),
        page.locator('button', {hasText: 'Open PDF'}).click()
    ])
    expect(pdfPage).toBeTruthy()
    await page.waitForTimeout(2000)
    await browser.close()
})


test('Open PDF2', async({page}) => {
    const [pdfPage] = await Promise.all([
        page.context().waitForEvent('page'),
        page.locator('button', {hasText: 'Open PDF'}).click()
    ])
    expect(pdfPage).toBeTruthy()
    await page.waitForTimeout(3000)
})