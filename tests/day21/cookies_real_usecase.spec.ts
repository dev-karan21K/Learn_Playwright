import test, { expect } from '@playwright/test';
import fs from 'fs'; // only access text format

const cookieFile = './storage-data/cookies.data.json';
const appURL = 'https://sdetqa.vercel.app/login_app';

test.describe.configure({mode: 'serial'})

test("Login and save cookies", async({browser}) => {
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto(appURL)

    // login
    await page.getByRole('textbox', {name: 'Username'}).fill('admin')
    await page.getByRole('textbox', {name: 'Password'}).fill('admin123')
    await page.getByLabel('🍪 Cookie').check()
    await page.getByRole('button', {name: 'Login'}).click()
    // await expect(page.getByText('Dashboard')).toContainText('Dashboard')
    await expect(page.getByText("Dashboard Welcome", {exact: true})).toBeVisible()

    // Get all the cookies
    const cookies = await context.cookies()

    fs.writeFileSync(cookieFile, JSON.stringify(cookies,null,2))
    console.log('Cookies saved success');
})

test("Login and saved cookies", async({browser}) => {
    const context = await browser.newContext()
    const savedCookies = JSON.parse(fs.readFileSync(cookieFile, 'utf-8'))
    context.addCookies(savedCookies)

    const page = await context.newPage()
    await page.goto(appURL)
    // not providing any login credentials
    await expect(page.getByText("Dashboard Welcome", {exact: true})).toBeVisible()
})