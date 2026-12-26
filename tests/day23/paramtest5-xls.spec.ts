import test, { expect } from '@playwright/test';
import * as XLSX from 'xlsx';
import fs from 'fs';

// reading data from json
const excelPath = "testdata/data.xlsx";
const workbook = XLSX.readFile(excelPath)
const sheetNames = workbook.SheetNames[0]
const worksheet = workbook.Sheets[sheetNames]

// convert sheet into json
const loginData:any[] = XLSX.utils.sheet_to_json(worksheet)


test.describe('Login data driven test', () => {
    for(const {email, password, validity} of loginData){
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
// const loginData = XLSX.utils.sheet_to_json(worksheet)


// test.describe('Login data driven test', () => {
//     for(const {email, password, validity} of loginData){
//         test(`login test for ${email} - ${password}`, async({page}) => {
//             await page.goto('https://demowebshop.tricentis.com/login')
//             await page.locator('#Email').fill(email)
//             await page.locator('#Password').fill(password)
//             await page.locator('input[value="Log in"]').click()

//             if(validity.toLowerCase() === 'valid'){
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