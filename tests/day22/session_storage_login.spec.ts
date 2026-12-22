import test, { expect } from '@playwright/test';
import fs from 'fs';

// test.describe.configure({mode: 'serial'})
test('Login as admin and check dashboard', async({browser}) => {
    const context = await browser.newContext()
    const page = await context.newPage()

    const sessionStorageData = JSON.parse(fs.readFileSync('./storage_data/session_data.json', 'utf8'))

    await context.addInitScript((storage) => {
        Object.keys(storage).forEach(key => {
            sessionStorage.setItem(key, storage[key]);
        });
    }, sessionStorageData)

    // or loop
    // await context.addInitScript((storage) => {
    //     for(const key in storage){
    //         sessionStorage.setItem(key, storage[key])
    //     }
    // }, sessionStorageData)

    await page.goto('https://sdetqa.vercel.app/login_app')
    await page.waitForTimeout(3000)

    await expect(page.getByText('Dashboard Welcome', {exact: true})).toBeVisible()
    await expect(page.locator('#displayUser')).toContainText('admin')
})

// test('Login as user and check dashboard', async({browser}) => {
//     const context = await browser.newContext({storageState: './storage_data/user_data.json'})
//     const page = await context.newPage()
//     await page.goto('https://sdetqa.vercel.app/login_app')
//     await page.waitForTimeout(3000)

//     await expect(page.getByText('Dashboard Welcome', {exact: true})).toBeVisible()
//     await expect(page.locator('#displayUser')).toContainText('testuser1')
// })