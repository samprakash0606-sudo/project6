// WindowHandling

import { test } from '@playwright/test'

test('windowHandling', async ({ browser }) => {

    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto('https://www.amazon.in/')

    await page.locator('//input[@id="twotabsearchtextbox"]').fill('iphone 17pro')

    await page.keyboard.press('Enter')
//Product click pannumbodhu new tab open aagum.
//Andha new tab-ah capture panna Promise.all() use panrom.

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page.click('(//h2[contains(@aria-label,"iPhone Air 1 TB: Thinnest iPhone Ever, 16.63 cm (6.5”)")])[1]')
    ])

    await newPage.waitForLoadState()
    const title = await newPage.title()
    console.log(title)

})


