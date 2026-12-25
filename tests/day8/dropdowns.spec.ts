import test, { expect } from '@playwright/test';


const pageUrl = 'https://sdetqa.vercel.app/autoplay';
test.describe('Handling dropdowns', () => {
    test.beforeEach(async({page}) => {
        await page.goto(pageUrl)
        await expect(page.getByText('AutoPlay')).toBeVisible()
    })

    test('single select dropdown', async({page}) => {
        // jquery dropdown
        const countrySelect = page.locator('#country')
        await expect(countrySelect).toBeVisible()

        // default selection should be India
        await expect(countrySelect).toHaveValue('india')

        // select by visible text or label
        await countrySelect.selectOption({label: "USA"})
        // await countrySelect.selectOption("USA")
        await expect(countrySelect).toHaveValue('usa')

        // select by option value
        await countrySelect.selectOption({value: 'uk'})
        await expect(countrySelect).toHaveValue('uk')

        // select by index
        await countrySelect.selectOption({index: 3})
        await expect(countrySelect).toHaveValue('germany')

        // select by a combination of value and label
        await countrySelect.selectOption({value: 'france', label: 'France'})
        await expect(countrySelect).toHaveValue('france')

        // validate dropdown option count
        const options = countrySelect.locator('option') // locator chaining
        await expect(options).toHaveCount(5)

        const option_multiple = page.locator('#country option') //directly capture all
        await expect(option_multiple).toHaveCount(5)

        const dropCount = await page.locator('#country option').count()
        expect(dropCount).toBe(5)

        // validate option contains Germany
        const optionText = await options.allTextContents() // capture text from all the option
        expect(optionText).toContain('Germany')

        for(const option of optionText){
            console.log(option);
        }
    })



    test('multi select dropdown', async({page}) => {
        const colorSelect = page.locator('#colors')
        await expect(colorSelect).toBeVisible()

        await expect(colorSelect).toHaveValue('blue')

        await colorSelect.selectOption([{label: 'Red'}, {label: 'Green'}, {label: 'Yellow'}])
        await colorSelect.selectOption([{value : 'red'}, {value : 'green'}, {value : 'yellow'}])
        await colorSelect.selectOption([{index: 0}, {index: 1}, {index: 2}])

    })


    test('sorted option in a dropdown', async({page}) => {
        const dropdownOptions = page.locator('#sorted option')
        // const dropdownOptions = page.locator('#colors option')
        const optionText = await dropdownOptions.allTextContents()
        console.log('Options in the dropdown', optionText);

        // original array
        const originalList = optionText

        // sort the option list
        const sortedList = [...optionText].sort()

        console.log('Original List:', originalList);
        console.log('Sorted List:', sortedList);

        expect(originalList).toEqual(sortedList)
    })
})