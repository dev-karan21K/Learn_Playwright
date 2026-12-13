import test, { expect } from "@playwright/test";

const pageUrl = 'https://sdetqa.vercel.app/autoplay';

test.describe('Handle dialogs/alert', () => {

    test.beforeEach('Navigate to the File Upload page', async({page}) => {
        await page.goto(pageUrl)
        await expect(page.getByText('AutoPlay')).toBeVisible()
    })

    // test('simple alert', async({page}) => {
    //     page.on('dialog', (dialog) => {
    //         expect(dialog.type()).toBe('alert')
    //         expect(dialog.message()).toContain('Simple alert!')
    //         dialog.accept()
    //     })
    //     await page.getByRole('button', {name: 'Simple'}).click()
    //     await page.waitForTimeout(3000)
    // })


    test('confirmation dialog', async({page}) => {
        page.on('dialog', (dialog) => {
            expect(dialog.type()).toBe('confirm')
            expect(dialog.message()).toContain('Confirm?')
            dialog.dismiss()  
        })
        await page.getByRole('button', {name: 'Confirm'}).click()
        // await page.waitForTimeout(3000)
    })

    test('prompt dialog', async({page}) => {
        page.on('dialog', (dialog) => {
            if(dialog.type() === "prompt"){
                dialog.accept("Welcome")
            } else if(dialog.type() === 'alert'){
                dialog.accept()
            } 
        })

        await page.getByRole('button', {name: 'Prompt'}).click()
    })

})