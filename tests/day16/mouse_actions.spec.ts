import test, { expect } from "@playwright/test"

test.beforeEach('Navigate to the file upload page',async({page}) => {
    await page.goto('https://sdetqa.vercel.app/autoplay')
    await expect(page).toHaveURL('https://sdetqa.vercel.app/autoplay')
})

test.afterEach('Closing the page', async({page}) => {
    await page.close()
})

test('Toggle button changes state when clicked', async({page}) => {
    const toggleButton = page.locator('#toggleBtn')
    const originalToggleText = await toggleButton.textContent()

    await toggleButton.click() //locator based
    // await page.mouse.click(X, Y) // coordinate based - not recommended

    const toggledText = await toggleButton.textContent()
    expect(toggledText).not.toBe(originalToggleText)
})

test('right click/context click', async({page}) => {
    const rightClickButton = page.locator('button', {hasText: 'Right Click Me'})
    await rightClickButton.click({button: 'right'})
    await page.waitForTimeout(3000)

    const allOptions = await page.locator('#customContextMenu button').allInnerTexts()
    console.log(allOptions);
    expect(allOptions).toEqual(['Edit', 'Cut', 'Copy', 'Paste', 'Delete', 'Quit'])

    let quitOption = page.locator('button', {hasText: 'Quit'})
    await expect(quitOption).toBeVisible()
    await quitOption.click()
    page.once('dialog', (dialog) => {
        expect(dialog.message()).toContain('Quit')
        dialog.accept()
    })
})


test('Mouse Hover interaction & tooltip', async({page}) => {
    const hoverButton = page.locator('span:has-text("Hover me")')
    await hoverButton.hover()
    await expect(hoverButton).toBeVisible()

    console.log("attribute value:", await hoverButton.getAttribute('title'));
    expect(await hoverButton.getAttribute('title')).toBe('This is a tooltip')
})


test('Double-click button triggers the exepected action', async({page}) => {
    page.once('dialog', (dialog) => {
        expect(dialog.message()).toContain('Double clicked')
        dialog.accept()
    })
    await page.getByRole('button', {name: 'Double click'}).dblclick()
})

test('Copy text button transfers value from field1 to field2', async({page}) => {
    const field1 = page.locator('#field1')
    const field2 = page.locator('#field2')
    const copyTextButton = page.locator('button', {hasText: 'Copy Text'})

    await field1.fill('Welcome')
    await copyTextButton.dblclick()
    await expect(field2).toHaveValue('Welcome')
})

test('Drag and Drop', async({page}) => {
    let sourceItem = page.getByText('Drag me', {exact: true})
    let targetItem = page.getByText('Drop zone', {exact: true})

    page.once('dialog', (dialog) => {
        expect(dialog.message()).toContain('Dropped!')
        dialog.accept()
    })
    await sourceItem.dragTo(targetItem)
    await page.waitForTimeout(3000)
})


test('range slider', async({page}) => {
    const slider = page.locator('#priceSlider')
    await slider.focus()

    await page.keyboard.press('Home') //start to 0
    // await page.keyboard.press('End') // go end 100
    for(let i=0; i<50; i++){
        await page.keyboard.press('ArrowRight')
    }
    // assertion
    await expect(slider).toHaveValue('50')
    await page.waitForTimeout(3000)
})