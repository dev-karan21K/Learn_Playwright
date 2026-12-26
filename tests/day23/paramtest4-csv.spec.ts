import test, { expect } from '@playwright/test';
import { parse } from 'csv-parse/sync';
import fs from 'fs';

// reading data from json
const csvPath = "testdata/data.csv";
const fileContent = fs.readFileSync(csvPath, 'utf-8')
const records:any[] = parse(fileContent, {columns:true, skip_empty_lines:true})

// approach 1
test.describe('Login data driven test', () => {
    for(const {email, password, validity} of records){
        test(`login test for ${email} - ${password}`, async({page}) => {
            await page.goto('https://demowebshop.tricentis.com/login')
            await page.locator('#Email').fill(email)
            await page.locator('#Password').fill(password)
            await page.locator('input[value="Log in"]').click()

            if(validity.toLowerCase() === 'valid'){
                const logoutLink = page.locator('a[href="/logout"]')
                await expect(logoutLink).toBeVisible({timeout: 5000})
            } else {
                const erroMessge = page.locator('.validation-summary-errors')
                await expect(erroMessge).toBeVisible({timeout: 5000})

                await expect(page).toHaveURL('https://demowebshop.tricentis.com/login')
            }
        })
    }
})

// approach 2
//const records = parse(fileContent, {columns:true, skip_empty_lines:true})
// test.describe('Login data driven test', () => {
//     for(const data of records){
//         test(`login test for ${data.email} - ${data.password}`, async({page}) => {
//             await page.goto('https://demowebshop.tricentis.com/login')
//             await page.locator('#Email').fill(data.email)
//             await page.locator('#Password').fill(data.password)
//             await page.locator('input[value="Log in"]').click()

//             if(data.validity.toLowerCase() === 'valid'){
//                 const logoutLink = page.locator('a[href="/logout"]')
//                 await expect(logoutLink).toBeVisible({timeout: 5000})
//             } else {
//                 const erroMessge = page.locator('.validation-summary-errors')
//                 await expect(erroMessge).toBeVisible({timeout: 5000})

//                 await expect(page).toHaveURL('https://demowebshop.tricentis.com/login')
//             }
//         })
//     }
// })