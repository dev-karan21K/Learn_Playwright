import test, { expect } from "@playwright/test";

const URL = 'https://sdetqa.vercel.app/autoplay';

test.describe('SVG handling', () => {
    test.beforeEach(async ({page}) => {
        await page.goto(URL)
    })

    test.afterEach(async ({page}) => {
        await page.close()
    })

    test('handle SVG shape chart', async({page}) => {
        // 1. click on an SVG circle Icon
        let circle = page.locator('svg circle')
        await expect(circle).toBeVisible()

        // 2. Locate SVG rectangle by ID
        const rect = page.locator('#rect-shape')
        await rect.click()

        // 3. Locate SVG circle using Attributes
        circle = page.locator('circle[fill="DeepSkyBlue"]')
        await expect(circle).toBeVisible()

        // 4. verify SVG Color
        const fill = await page.locator('svg circle').getAttribute('fill')
        expect(fill).toBe('DeepSkyBlue')

        // 5. Count Multiple SVG Icons
        const shapes_count = page.locator('.shape')
        console.log(await shapes_count.count());
        expect(shapes_count).toHaveCount(4)
    })


    test('handle SVG Bar chart', async({page}) => {
        // 1 click a specific bar
        await page.locator('svg rect').nth(1).click()

        // 2. bars & labels counts validations
        const bars = page.locator('svg').nth(1).locator('rect')
        expect(await bars.count()).toBe(5)
        const bars_count = await bars.count()

        const labels = page.locator('svg').nth(1).locator('text')
        expect(await labels.count()).toBe(5)
        const labels_count = await labels.count()

        expect(bars_count).toEqual(labels_count)

        // 3. Print label along with heights
        for(let i=0; i<bars_count; i++){
            const label = await labels.nth(i).textContent()
            const height = await bars.nth(i).getAttribute('height')
            console.log(`${label}: ${height}`);
        }

        let maxHeight = 0
        for(let i=0; i<bars_count; i++){
            const height = Number(await bars.nth(i).getAttribute('height'))
            if(height>maxHeight){
                maxHeight = height
            }
        }
        expect(maxHeight).toBe(70)
        console.log(maxHeight);
    })
})