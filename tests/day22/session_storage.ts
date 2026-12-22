import { chromium } from "@playwright/test";
import fs from 'fs';

async function saveSessionStorage(){
    let browser = await chromium.launch({headless: false})
    let context = await browser.newContext()
    let page = await context.newPage()

    // login
    await page.goto('https://sdetqa.vercel.app/login_app')
    await page.getByRole('textbox', {name: 'Username'}).fill('admin')
    await page.getByRole('textbox', {name: 'Password'}).fill('admin123')
    await page.getByLabel('⏳ Session').check()
    // await page.getByLabel('💾 Local').check()
    await page.getByRole('button', {name: 'Login'}).click()
    await page.waitForSelector('text=Dashboard Welcome', {state: 'visible'})
    
    const sessionStorageData = await page.evaluate(() => {
        return sessionStorage
    })

    fs.writeFileSync('../../storage_data/session_data.json', JSON.stringify(sessionStorageData))

}
saveSessionStorage()
