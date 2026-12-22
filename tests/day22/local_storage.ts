import { chromium } from '@playwright/test';

async function saveAdminStorage(){
    let browser = await chromium.launch({headless: false})
    let context = await browser.newContext()
    let page = await context.newPage()

    // login
    await page.goto('https://sdetqa.vercel.app/login_app')
    await page.getByRole('textbox', {name: 'Username'}).fill('admin')
    await page.getByRole('textbox', {name: 'Password'}).fill('admin123')
    await page.getByLabel('🍪 Cookie').check()
    // await page.getByLabel('💾 Local').check()
    await page.getByRole('button', {name: 'Login'}).click()
    await page.waitForSelector('text=Dashboard Welcome', {state: 'visible'})
    // able to capture both cookies and local storage
    await context.storageState({path: '../../storage_data/admin_data.json'})
}


async function saveUserStorage(){
    let browser = await chromium.launch({headless: false})
    let context = await browser.newContext()
    let page = await context.newPage()

    // login
    await page.goto('https://sdetqa.vercel.app/login_app')
    await page.getByRole('textbox', {name: 'Username'}).fill('testuser1')
    await page.getByRole('textbox', {name: 'Password'}).fill('testuser123')
    // await page.getByLabel('🍪 Cookie').check()
    await page.getByLabel('💾 Local').check()
    await page.getByRole('button', {name: 'Login'}).click()
    await page.waitForSelector('text=Dashboard Welcome', {state: 'visible'})
    // able to capture both cookies and local storage
    await context.storageState({path: '../../storage_data/user_data.json'})
}

saveAdminStorage()
saveUserStorage()