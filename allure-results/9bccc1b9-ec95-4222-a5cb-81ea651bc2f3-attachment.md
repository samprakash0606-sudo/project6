# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Framehandling.spec.js >> Frame Handling
- Location: tests\Framehandling.spec.js:4:5

# Error details

```
Error: page.waitForTimeout: Target page, context or browser has been closed
```

# Test source

```ts
  1  | // Frame Handling
  2  | 
  3  | import { test } from '@playwright/test';
  4  | test('Frame Handling', async ({ page }) =>{
  5  | await page.goto('https://demo.automationtesting.in/Frames.html');
  6  | // Single Frame
  7  | const singleFrame = page.frameLocator('//iframe[@id="singleframe"]');
  8  | await singleFrame.locator('//input[@type="text"]').fill('Hii Bro');
  9  | // Click Multiple Frame tab
  10 | await page.locator('(//a[@class="analystic"])[2]').click();
  11 | // Multi Frame
  12 | const outerFrame = page.frameLocator('//iframe[@src="MultipleFrames.html"]');
  13 | const innerFrame = outerFrame.frameLocator('//iframe[@src="SingleFrame.html"]');
  14 | await innerFrame.locator('//input[@type="text"]').fill('Hello Dude');
  15 | // Wait for 3 seconds
> 16 | await page.waitForTimeout(3000);
     |            ^ Error: page.waitForTimeout: Target page, context or browser has been closed
  17 | 
  18 | })
  19 | 
```