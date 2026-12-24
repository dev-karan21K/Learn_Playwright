import test, { expect } from "@playwright/test";
import {SignUpPage} from './SignUpPage';
import { LoginPage } from "./LoginPage";
import {HomePage} from "./HomePage";
import { CartPage } from "./CartPage";

test.describe('Demoblaze tests', () => {
    const baseUrl = 'https://demoblaze.com/'
    const testPassword = 'Test@1234';
    const testProduct = "Nexus 6"
    let signedUpUser: {username: string; password: string} | undefined;

    test.beforeEach(async({page}) => {
        await page.goto(baseUrl)
    })

    test('User can sign up with a new account', async({page}) => {
        const signUpPage = new SignUpPage(page)
        signedUpUser = {
            // username: `karan_${Date.now()}`,
            username: 'karan_1798095509007',
            password: testPassword
        }
        console.log('username ==>',signedUpUser.username);
        const alertMessage = await signUpPage.signUp(signedUpUser.username, signedUpUser.password)
        expect(alertMessage).toContain('Sign up successful')

    })

    test('User can login, add a product to cart and verify it', async({page}) => {
        // expect(signedUpUser).toBeDefined()

        const loginPage = new LoginPage(page)
        const homePage = new HomePage(page)
        const cartPage = new CartPage(page)

        await loginPage.navigateToLogin()
        await loginPage.login('karan_1798095509007', testPassword)
        await page.waitForTimeout(1000)

        await homePage.addProductToCart(testProduct)
        await page.waitForTimeout(1000)

        await homePage.navigateToCart()
        await page.waitForTimeout(1000)

        await cartPage.waitForCartToLoad()
        const isProductInCart = await cartPage.isProductInCart(testProduct)
        expect(isProductInCart).toBe(true)
    })
})