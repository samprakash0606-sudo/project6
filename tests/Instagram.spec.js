import { test } from '@playwright/test';

test('Instagram Login', async({page}) =>{

  await page.goto('https://www.instagram.com/accounts/login/');

  // Username
  await page.locator('//input[@autocomplete="username webauthn"]').fill('prakash');

  // Password
  await page.locator('//input[@type="password"]').fill('Samprakash@13');

  // Login Button
  await page.locator('//span[text()="Log in"]').click();
  
});


