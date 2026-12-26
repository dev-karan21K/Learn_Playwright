import test, { expect } from "@playwright/test";

// approach1
test('@sanity check title of the homepage', async({page}) => {
    await page.goto('https://www.google.com/')
    await expect(page).toHaveTitle('Google')
})

// approach2
test('check url of the homepage',{tag: '@regression'}, async({page}) => {
    await page.goto('https://www.google.com/')
    await expect(page).toHaveURL(/google/)
})


test('check url of the homepagee',{tag: ['@regression', '@sanity']}, async({page}) => {
    await page.goto('https://www.google.com/')
    await expect(page).toHaveURL(/google/)
})

// npx playwright test tests/day24/tagging.spec.ts --grep "@sanity"
// npx playwright test tests/day24/tagging.spec.ts --grep "@regression"
// npx playwright test tests/day24/tagging.spec.ts --grep "(?=.*@sanity)(?=.*@regression)"
// (?=    ) -> positive lookahead
// .*       -> any number of characters
// @sanity  -> followed by @sanity

// npx playwright test tests/day24/tagging.spec.ts --grep "@sanity" --grep-invert "@regression"