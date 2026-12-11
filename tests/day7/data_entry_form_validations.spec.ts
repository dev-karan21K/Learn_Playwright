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

    test('checkboxes validation', async({page}) => {
        const sundayCheckbox = page.getByLabel('Sun')
        // await sundayCheckbox.check()

        // select all checkboxes
        let allDays = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
        // with map
        const allCheckboxes = allDays.map((day) => page.getByLabel(day))
        console.log('allcheckbox==>', allCheckboxes);

        // for (const checkbox of allCheckboxes){
        //     await checkbox.check()
        //     await expect(checkbox).toBeChecked()
        // }

        // without using map
        // for(const day of allDays){
        //     const checkbox = page.getByLabel(day)
        //     await checkbox.check()
        //     await expect(checkbox).toBeChecked()
        // }

        // uncheck Fri, Sat, Sun and verify
        // for(const day of ['Fri','Sat','Sun']){
        //     const checkbox = page.getByLabel(day)
        //     await checkbox.uncheck()
        //     await expect(checkbox).not.toBeChecked()
        //     // await page.waitForTimeout(2000)
        // }

        // Toggle all checkboxes checked -> unchecked, unchecked -> checked
        // for(const day of allDays){
        //     const checkbox = page.getByLabel(day)
        //     if(await checkbox.isChecked()){
        //         await checkbox.uncheck()
        //         await expect(checkbox).not.toBeChecked()
        //     } else {
        //         await checkbox.check()
        //         await expect(checkbox).toBeChecked()
        //     }
        // }

        // select checkboxes using index
        // const index = [1,3,6]
        // for(const i of index){
        //     await allCheckboxes[i].check()
        //     await expect(allCheckboxes[i]).toBeChecked()
        // }
        
        // select checkbox with label "Fri"
        const fridayCheckbox = page.getByLabel('Fri')
        await fridayCheckbox.check()
        await expect(fridayCheckbox).toBeChecked()
    })


    test('Submit button validation', async({page}) => {
        const submitbutton = page.getByRole('button', {name: 'Submit'}).first()
        // visibility
        await expect(submitbutton).toBeVisible()
        // click submit button
        await submitbutton.click()
        // enabled
        await expect(submitbutton).toBeEnabled()
        await page.pause()
    })


    test('empty form submission', async({page}) => {
        const nameField = page.getByLabel('Full name')
        const emailField = page.getByLabel('Email')
        const phoneField = page.getByLabel('Phone')
        const addressField = page.getByLabel('Address')
        const submitButton = page.getByRole('button', {name: 'Submit'}).first()
        const errorMessage = page.locator('#formErrors')

        await nameField.fill('')
        await emailField.fill('')
        await phoneField.fill('')
        await addressField.fill('')
        
        await submitButton.click()

        await expect(errorMessage).toBeVisible()
        await expect(errorMessage).toContainText('Please fix the following:')
        // await page.pause()
    })


    test('invalid email format', async({page}) => {
        const emailField = page.getByLabel('Email')
        const submitButton = page.getByRole('button', {name: 'Submit'}).first()
        const errorMessage = page.locator('#formErrors')

        await emailField.fill('xyz.com')
        await submitButton.click()

        await expect(errorMessage).toBeVisible()
        await expect(errorMessage).toContainText('Please enter a valid email address.')
    })

    test('Full name input should restrict more than 15 char', async({page}) => {
        const nameField = page.getByLabel('Full name')
        await nameField.fill('ABCD12345678907XYZ')
        await expect(nameField).toHaveValue('ABCD12345678907')
        await expect(nameField).toHaveValue(/.{15}/)
        await page.pause()
    })


    test('Phone input should restrict alphabet character', async({page}) => {
        const phoneField = page.getByLabel('Phone')
        await phoneField.fill('123ABC456 def789')
        await expect(phoneField).toHaveValue(/^[^A-Za-z]*$/)
        await page.pause()
    })

    

})