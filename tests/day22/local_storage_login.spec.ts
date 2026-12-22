import test, { expect } from '@playwright/test';

test.describe.configure({mode: 'serial'})
test('Login as admin and check dashboard', async({browser}) => {
    const context = await browser.newContext({storageState: './storage_data/admin_data.json'})
    const page = await context.newPage()
    await page.goto('https://sdetqa.vercel.app/login_app')
    await page.waitForTimeout(3000)

    await expect(page.getByText('Dashboard Welcome', {exact: true})).toBeVisible()
    await expect(page.locator('#displayUser')).toContainText('admin')
})

test('Login as user and check dashboard', async({browser}) => {
    const context = await browser.newContext({storageState: './storage_data/user_data.json'})
    const page = await context.newPage()
    await page.goto('https://sdetqa.vercel.app/login_app')
    await page.waitForTimeout(3000)

    await expect(page.getByText('Dashboard Welcome', {exact: true})).toBeVisible()
    await expect(page.locator('#displayUser')).toContainText('testuser1')
})