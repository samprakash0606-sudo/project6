// Alert Handling

import { test } from'@playwright/test';
test('Alert Handling', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Alerts.html');

    // Simple Alert
    await page.on('dialog', async (dialog) => {
        await dialog.accept();
        console.log("Alert: ", dialog.message()); // Print alert message
    });

    await page.locator('//button[@onclick="alertbox()"]').click();

    // Click Confirmation Alert Tab
    await page.locator('(//a[@class="analystic"])[2]').click();
    
    // Confirmation Alert
    await page.on('dialog', async(dialog) => {
        await dialog.dismiss();
        console.log("Confirmation Alert: ", dialog.message());git 
    });

    await page.locator('//button[@class="btn btn-primary"]').click();

    // Click Prompt Alert Tab
    await page.locator('(//a[@class="analystic"])[3]').click();

    // Prompt Alert
    await page.on('dialog', async (dialog) => {
        await dialog.accept('Hii Buddy');
        console.log("Prompt Alert: ", dialog.message());
    });

    await page.locator('//button[@class="btn btn-info"]').click();

    // Wait for 3 Seconds
    await page.waitForTimeout(3000);
});


