import test, { expect } from "@playwright/test";

test.beforeEach('Navigate to the file upload page',async({page}) => {
    await page.goto('https://sdetqa.vercel.app/autoplay')
    await expect(page).toHaveURL('https://sdetqa.vercel.app/autoplay')
})

test.afterEach('Closing the page', async({page}) => {
    await page.close()
})

test('single file upload', async({page}) => {
    const singleFileInput = page.locator('#singleFileInput')
    const uploadSingleButton = page.getByRole('button', {name: 'Upload Single File'})
    const uploadStatus = page.locator('#singleFileStatus')

    // txt
    await singleFileInput.setInputFiles('uploads/test1.txt')
    await uploadSingleButton.click()
    await expect(uploadStatus).toHaveText(/Single file selected/)

    await page.waitForTimeout(3000)
    // pdf
    await singleFileInput.setInputFiles('uploads/Playwright_agents_guide.pdf')
    await uploadSingleButton.click()
    await expect(uploadStatus).toHaveText(/Single file selected/)
    await page.waitForTimeout(3000)
})


test('multiple file upload', async({page}) => {
    const multipleFileInput = page.locator('#multipleFilesInput')
    const uploadSingleButton = page.getByRole('button', {name: 'Upload Multiple Files'})
    const uploadStatus = page.locator('#multipleFilesStatus')

    await page.waitForLoadState('load')
    
    // upload multiple file
    await multipleFileInput.setInputFiles(['uploads/test1.txt', 'uploads/test2.txt'])
    await uploadSingleButton.click()
    await expect(uploadStatus).toHaveText(/Multiple files selected/)
    await page.waitForTimeout(3000)
})