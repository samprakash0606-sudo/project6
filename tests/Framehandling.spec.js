// Frame Handling

import { test } from '@playwright/test';

test('Frame Handling', async ({ page }) => {

    await page.goto('https://demo.automationtesting.in/Frames.html');

    // Single Frame
    const singleFrame = page.frameLocator('//iframe[@id="singleframe"]');
    await singleFrame.locator('//input[@type="text"]').fill('Hii Bro');

    // Click Multiple Frame tab
    await page.locator('(//a[@class="analystic"])[2]').click();
 
    // Multi Frame
    const outerFrame = page.frameLocator('//iframe[@src="MultipleFrames.html"]');
    const innerFrame = outerFrame.frameLocator('//iframe[@src="SingleFrame.html"]');

    await innerFrame.locator('//input[@type="text"]').fill('Hello Dude');

    // Wait for 3 seconds
    await page.waitForTimeout(3000);

});


await test('Frame Handling with waitForSelector', async ({ page }) => {     
    const frame = page.frameLocator('//iframe[@id="singleframe"]');
    const inputField = frame.locator('//input[@type="text"]');
    await inputField.waitFor({ state: 'visible' });
    await inputField.fill('Hello World');
}

