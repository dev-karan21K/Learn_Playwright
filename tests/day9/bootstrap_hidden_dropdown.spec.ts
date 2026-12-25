import test, { expect } from '@playwright/test';


test('Bootstrap dropdown', async({page}) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await expect(page.getByRole('heading', {name: "Login"})).toBeVisible()

    // enter username as Admin
    await page.locator('input[name="username"]').fill('Admin')
    await expect(page.locator('input[name="username"]')).toHaveValue('Admin')

    // enter password as admin123
    await page.locator('input[name="password"]').fill('admin123')
    await expect(page.locator('input[name="password"]')).toHaveValue('admin123')

    // click on login button
    await page.locator('button[type="submit"]').click()
    await expect(page.getByRole('link', {name: 'PIM'})).toBeVisible()

    // click on PIM Menu
    await page.getByRole('link', {name: 'PIM'}).click()

    // click on job title dropdown (hidden/bootstrap dropdown)
    const jobTitleDropdown = page.locator('form i').nth(2)
    await jobTitleDropdown.click()

    // check dropdown options are visible
    // await expect(page.locator('div[role="listbox"] span').first()).toBeVisible()  // it's also work

    // capturing the options
    const options = page.locator('div[role="listbox"] span')
    await expect(options.first()).toBeVisible()
    // count no of options
    const count = await options.count()
    console.log('No of options in dropdown', count);

    // Get text of all the options
    const optionTexts = await options.allTextContents()
    console.log('Dropdown options:', optionTexts);

    // iterate through options and print each one
    for(let i=0; i<count; i++){
        const option = options.nth(i) 
        const optionText = await options.nth(i).textContent()
        console.log('optionText==>',optionText);
        if(optionText === 'Automaton Tester'){
            await option.click()
            break
        }
    }

    // verification
    await expect(page.locator('.oxd-select-text-input').nth(2)).toHaveText('Automaton Tester')
})