import test, { expect } from "@playwright/test";


const pageUrl  = 'https://sdetqa.vercel.app/autoplay';

test.describe("Data entry form validations", () => {
    test.beforeEach(async({page}) => {
        await page.goto(pageUrl)
        await expect(page.getByText('AutoPlay')).toBeVisible()
    })

    // page load validations
    test('1.page load validation', async({page}) => {
        // 1.Open the URL and verify the page loaded
        await expect(page).toHaveURL('https://sdetqa.vercel.app/autoplay')
        await expect(page.getByText('AutoPlay')).toBeVisible()
    })

    test('2.Input fields validations', async({page}) => {
        const nameField = page.getByLabel('Full name')
        const emailField = page.getByLabel('Email')
        const phoneField = page.getByLabel('Phone')
        const addressField = page.getByLabel('Address')

        await expect(nameField).toBeVisible()
        await expect(nameField).toBeEnabled()
        await expect(nameField).toHaveAttribute('maxlength', '15')
        await nameField.fill('John Canedy')
        await expect(nameField).toHaveValue('John Canedy')

        await expect(emailField).toBeVisible()
        await emailField.fill('tester@example.com')
        await expect(emailField).toHaveValue('tester@example.com')

        await expect(phoneField).toBeVisible()
        await phoneField.fill('+91 1234567898')
        await expect(phoneField).toHaveValue('+91 1234567898')

        await expect(addressField).toBeVisible()
        await addressField.fill('123 XYZ Lane \n Delhi, India')
        await expect(addressField).toHaveValue('123 XYZ Lane \n Delhi, India')
        await page.waitForTimeout(2000)
    })


    test('Radio button validations', async({page}) => {
        const maleRadio = page.getByLabel('Male', {exact: true})
        const femaleRadio = page.getByLabel("Female", {exact: true})

        await expect(maleRadio).toBeVisible()
        await expect(femaleRadio).toBeVisible()

        await femaleRadio.check()

        await expect(maleRadio).not.toBeChecked()
        await expect(femaleRadio).toBeChecked()
    })
})