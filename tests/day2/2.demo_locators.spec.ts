import test, { expect } from "@playwright/test";

test('Playwright locators', async({page}) => {
    await page.goto('https://sdetqa.vercel.app/pw-locators-demo-app.html')
    // await page.goto('https://sdetqa.vercel.app/pw-locators-practice-app.html')

    // getByRole
    const projectsLink = page.getByRole('link', {name: 'Projects'})
    await expect(projectsLink).toBeVisible()

    const signInButton = page.getByRole('button', {name: 'Sign In'})
    await expect(signInButton).toBeVisible()
    await signInButton.click()


    // getByText
    const welcomeText = page.getByText('Welcome, John! 👋')
    // const welcomeText = page.getByText('Welcome, John! 👋', {exact: true})
    // const welcomeText = page.getByText('Welcome, John! 👋', {exact: false})
    await expect(welcomeText).toBeVisible()

    // getByLabel
    const emailField = page.getByLabel('Email Address')
    await expect(emailField).toBeVisible()
    await emailField.fill('tester@gmail.com')

    // getByPlaceholder
    const searchInput = page.getByPlaceholder('Search tests...')
    await expect(searchInput).toBeVisible()
    await searchInput.fill('Locator practice.')

    // getByAltText
    await expect(page.getByAltText('Playwright logo')).toBeVisible()

    // getByTitle
    const totalRunsBox = page.getByTitle('Total test runs')
    await expect(totalRunsBox).toBeVisible()
    // await expect(totalRunsBox).toHaveText('4,821Total Runs')
    await expect(totalRunsBox).toContainText('4,821')

    // getByTestId
    const proPlanButton = page.getByTestId('add-to-cart-pro')
    await expect(proPlanButton).toBeVisible()
    await proPlanButton.click()

    const searchButton = page.getByTestId('search-button')
    await expect(searchButton).toBeVisible()
    await searchButton.click()


})