import test, { expect, Page } from "@playwright/test";


async function selectDate(page:Page, targetYear:string, targetMonth:string, targetDay:string, isFurture?:boolean){
    while(true){
        const currentMonth = await page.locator('.ui-datepicker-month').innerText()
        const currentYear = await page.locator('.ui-datepicker-year').innerText()

        if(currentMonth === targetMonth && currentYear === targetYear){
            break;
        }

        if(isFurture){
            await page.locator('.ui-datepicker-next').click()
        } else {
            await page.locator('.ui-datepicker-prev').click()
        }
    }

    const dates = await page.locator('.ui-datepicker-calendar td').all()
    // for(const date of dates){
    //     const dayText = await date.innerText()
    //     if(dayText === targetDay){
    //         await date.click()
    //         break
    //     }
    // }
    await page.locator('.ui-datepicker-calendar td', {hasText: targetDay}).first().click()

}


test('jQuery datepicker', async({page}) => {
    await page.goto('https://sdetqa.vercel.app/autoplay')

    const dateInput = page.locator('#datepicker1')
    await expect(dateInput).toBeVisible()

    // approach 1
    // await dateInput.fill('12/18/2026')

    // approach 2
    await dateInput.click()

    // target date
    const targetYear = '2026'
    const targetMonth = 'December'
    const targetDay = '13'

    // select the date from the calendar
    await selectDate(page, targetYear, targetMonth, targetDay, true)

    // verify selected date
    await expect(dateInput).toHaveValue('12/13/2026')

    await page.waitForTimeout(3000)
})