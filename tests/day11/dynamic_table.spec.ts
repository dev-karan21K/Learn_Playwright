import test, { expect } from "@playwright/test";

test.describe('Dynamic table', () => {

    test.beforeEach('Navigate to the file upload page', async({page}) => {
        await page.goto('https://sdetqa.vercel.app/autoplay')
        await expect(page.getByText('AutoPlay')).toBeVisible()
    })

    test('Test case 1: Chrome CPU load validation', async({page}) => {
        const rows = await page.locator('#taskTable tbody tr').all()
        expect(rows.length).toBeGreaterThan(0)

        let cpuLoad='';
        for(const row of rows){
            const processName = await row.locator('td').nth(0).innerText()
            if(processName==="Chrome"){
                cpuLoad = await row.locator('td', {hasText: '%'}).innerText()
                const expcpuLoad = await page.locator('strong.chrome-cpu').innerText()
                expect(cpuLoad).toBe(expcpuLoad)
                break
            }
        }

        expect(cpuLoad).toContain('%')
        const label = page.locator('strong.chrome-cpu')
        await expect(label).toBeVisible()
        await expect(label).toContainText(cpuLoad)

    })


    test('firefox memory usage validation', async({page}) => {
        const rows = await page.locator('#taskTable tbody tr').all()
        expect(rows.length).toBeGreaterThan(0)

        let memoryUsage = ''
        for(const row of rows){
            const processName = await row.locator('td').nth(0).innerText()
            if(processName==="Firefox"){
                memoryUsage = await row.locator('td', {hasText: /MB$/}).innerText()
                const expectedMemory = await page.locator('strong.firefox-memory').innerText()
                expect(memoryUsage).toBe(expectedMemory)
                break
            }
        }

        expect(memoryUsage).not.toBe('')
        expect(memoryUsage).toContain('MB')

        const label = page.locator('strong.firefox-memory')

        await expect(label).toBeVisible()
        await expect(label).toContainText(memoryUsage)

    })


})