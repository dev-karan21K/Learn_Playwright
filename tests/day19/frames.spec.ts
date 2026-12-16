import test, { expect } from '@playwright/test';

test('frames', async({page}) => {
    await page.goto('https://ui.vision/demo/webtest/frames/')
    const frames = page.frames()
    console.log('No of frames:', frames.length);

    expect(frames.length).toBe(7)

    // approach 1 - page.frames
    const frame1 = page.frame({url: 'https://ui.vision/demo/webtest/frames/frame_1'})
    // page.locator('frameset').locator('frame').nth(0)
    // page.locator('frame[src="frame_1.html"]')
    if(frame1){
        await frame1.locator('input[name="mytext1"]').fill('Hello')
    } else {
        console.log('frame 1 is not available');
    }

    // await page.locator('frameset').locator('frame').nth(0).locator('input[name="mytext1"]').fill('hello')

    // approach 2 - frameLocator
    const textName = page.frameLocator('frame[src="frame_1.html"]').locator('input[name="mytext1"]')
    await textName.fill('John')
})


test('inner frames', async({page}) => {
    await page.goto('https://ui.vision/demo/webtest/frames/')
    // parent frame
    const frame3 = page.frameLocator('frame[src="frame_3.html"]')
    await frame3.locator('input[name="mytext3"]').fill('Welcome')

    // child frame
    const childFrame = frame3.frameLocator('iframe')
    await childFrame.getByRole('radio', {name: 'I am a human'}).check()  // it works in firefox
    await childFrame.getByRole('checkbox', {name: "Form Autofilling"}).check()
})