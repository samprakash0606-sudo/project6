# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Alerthandling.spec.js >> Alert Handling
- Location: tests\Alerthandling.spec.js:4:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//button[@class="btn btn-primary"]')
    - locator resolved to <button onclick="confirmbox()" class="btn btn-primary">click the button to display a confirm box </button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
      - waiting 100ms
    36 × waiting for element to be visible, enabled and stable
       - element is not visible
     - retrying click action
       - waiting 500ms
    - waiting for element to be visible, enabled and stable

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e5]:
      - link [ref=e7] [cursor=pointer]:
        - /url: http://www.automationtesting.in
        - img [ref=e8]
      - heading [level=1] [ref=e10]: Automation Demo Site
    - navigation [ref=e11]:
      - list [ref=e14]:
        - listitem [ref=e15]:
          - link [ref=e16] [cursor=pointer]:
            - /url: Index.html
            - text: Home
        - listitem [ref=e17]:
          - link [ref=e18] [cursor=pointer]:
            - /url: Register.html
            - text: Register
        - listitem [ref=e19]:
          - link [ref=e20] [cursor=pointer]:
            - /url: WebTable.html
            - text: WebTable
        - listitem [ref=e21]:
          - link [ref=e22] [cursor=pointer]:
            - /url: SwitchTo.html
            - text: SwitchTo
          - generic [ref=e23]: 
        - listitem [ref=e24]:
          - link [ref=e25] [cursor=pointer]:
            - /url: Widgets.html
            - text: Widgets
          - generic [ref=e26]: 
        - listitem [ref=e27]:
          - link [ref=e28] [cursor=pointer]:
            - /url: Interactions.html
            - text: Interactions
          - generic [ref=e29]: 
        - listitem [ref=e30]:
          - link [ref=e31] [cursor=pointer]:
            - /url: SwitchTo.html
            - text: Video
          - generic [ref=e32]: 
        - listitem [ref=e33]:
          - link [ref=e34] [cursor=pointer]:
            - /url: WYSIWYG.html
            - text: WYSIWYG
          - generic [ref=e35]: 
        - listitem [ref=e36]:
          - link [ref=e37] [cursor=pointer]:
            - /url: "#"
            - text: More
          - generic [ref=e38]: 
        - listitem [ref=e39]:
          - link [ref=e40] [cursor=pointer]:
            - /url: http://practice.automationtesting.in/
            - text: Practice Site
  - generic [ref=e44]:
    - list [ref=e46]:
      - listitem [ref=e47]:
        - link [ref=e48]:
          - /url: "#OKTab"
          - text: Alert with OK
      - listitem [ref=e49]:
        - link [ref=e50] [cursor=pointer]:
          - /url: "#CancelTab"
          - text: Alert with OK & Cancel
      - listitem [ref=e51]:
        - link [ref=e52] [cursor=pointer]:
          - /url: "#Textbox"
          - text: Alert with Textbox
    - button [ref=e54] [cursor=pointer]: "click the button to display an alert box:"
  - generic [ref=e56]:
    - insertion [ref=e59]:
      - generic [ref=e62]:
        - heading [level=2] [ref=e64]: Discover more
        - link [ref=e65] [cursor=pointer]:
          - generic [ref=e66]: API testing tools
          - img [ref=e68]
        - link [ref=e70] [cursor=pointer]:
          - generic [ref=e71]: Test reporting software
          - img [ref=e73]
        - link [ref=e75] [cursor=pointer]:
          - generic [ref=e76]: Input Devices
          - img [ref=e78]
        - link [ref=e80] [cursor=pointer]:
          - generic [ref=e81]: Mobile app testing
          - img [ref=e83]
        - link [ref=e85] [cursor=pointer]:
          - generic [ref=e86]: Acting & Theater
          - img [ref=e88]
        - link [ref=e90] [cursor=pointer]:
          - generic [ref=e91]: Performance testing services
          - img [ref=e93]
        - link [ref=e95] [cursor=pointer]:
          - generic [ref=e96]: Continuous integration services
          - img [ref=e98]
        - link [ref=e100] [cursor=pointer]:
          - generic [ref=e101]: Test automation frameworks
          - img [ref=e103]
    - insertion [ref=e107]:
      - generic [ref=e110]:
        - heading [level=2] [ref=e112]: Discover more
        - link [ref=e113] [cursor=pointer]:
          - generic [ref=e114]: Entertainment Industry
          - img [ref=e116]
        - link [ref=e118] [cursor=pointer]:
          - generic [ref=e119]: Load testing tools
          - img [ref=e121]
        - link [ref=e123] [cursor=pointer]:
          - generic [ref=e124]: Data validation tools
          - img [ref=e126]
        - link [ref=e128] [cursor=pointer]:
          - generic [ref=e129]: Development Tools
          - img [ref=e131]
        - link [ref=e133] [cursor=pointer]:
          - generic [ref=e134]: Software testing services
          - img [ref=e136]
        - link [ref=e138] [cursor=pointer]:
          - generic [ref=e139]: UI testing solutions
          - img [ref=e141]
        - link [ref=e143] [cursor=pointer]:
          - generic [ref=e144]: Cross-browser testing
          - img [ref=e146]
        - link [ref=e148] [cursor=pointer]:
          - generic [ref=e149]: Software
          - img [ref=e151]
    - insertion [ref=e155]:
      - generic [ref=e158]:
        - heading [level=2] [ref=e160]: Discover more
        - link [ref=e161] [cursor=pointer]:
          - generic [ref=e162]: Factory Automation
          - img [ref=e164]
        - link [ref=e166] [cursor=pointer]:
          - generic [ref=e167]: Security testing services
          - img [ref=e169]
        - link [ref=e171] [cursor=pointer]:
          - generic [ref=e172]: Test automation frameworks
          - img [ref=e174]
        - link [ref=e176] [cursor=pointer]:
          - generic [ref=e177]: QA consulting services
          - img [ref=e179]
        - link [ref=e181] [cursor=pointer]:
          - generic [ref=e182]: Continuous integration services
          - img [ref=e184]
        - link [ref=e186] [cursor=pointer]:
          - generic [ref=e187]: Automation testing platform
          - img [ref=e189]
        - link [ref=e191] [cursor=pointer]:
          - generic [ref=e192]: Acting & Theater
          - img [ref=e194]
        - link [ref=e196] [cursor=pointer]:
          - generic [ref=e197]: Internet & Telecom
          - img [ref=e199]
    - insertion [ref=e203]:
      - generic [ref=e206]:
        - heading [level=2] [ref=e208]: Discover more
        - link [ref=e209] [cursor=pointer]:
          - generic [ref=e210]: Input Devices
          - img [ref=e212]
        - link [ref=e214] [cursor=pointer]:
          - generic [ref=e215]: Automation training courses
          - img [ref=e217]
        - link [ref=e219] [cursor=pointer]:
          - generic [ref=e220]: Performance testing services
          - img [ref=e222]
        - link [ref=e224] [cursor=pointer]:
          - generic [ref=e225]: Cloud testing platforms
          - img [ref=e227]
        - link [ref=e229] [cursor=pointer]:
          - generic [ref=e230]: Test case management
          - img [ref=e232]
        - link [ref=e234] [cursor=pointer]:
          - generic [ref=e235]: Mobile app testing
          - img [ref=e237]
        - link [ref=e239] [cursor=pointer]:
          - generic [ref=e240]: Programming
          - img [ref=e242]
        - link [ref=e244] [cursor=pointer]:
          - generic [ref=e245]: Technical Reference
          - img [ref=e247]
    - contentinfo [ref=e250]:
      - generic [ref=e252]:
        - generic [ref=e253]:
          - text: "\"@ 2016\""
          - link [ref=e254] [cursor=pointer]:
            - /url: "#"
            - text: Automation Testing
          - text: "\"All Rights Reserved.\""
        - generic [ref=e255]:
          - link [ref=e256] [cursor=pointer]:
            - /url: https://www.facebook.com/automationtesting2016/
            - generic [ref=e257]: 
          - link [ref=e258] [cursor=pointer]:
            - /url: https://twitter.com/krishnasakinala
            - generic [ref=e259]: 
          - link [ref=e260] [cursor=pointer]:
            - /url: https://www.linkedin.com/nhome/?trk=hb_signin
            - generic [ref=e261]: 
          - link [ref=e262] [cursor=pointer]:
            - /url: https://plus.google.com/105286300926085335367
            - generic [ref=e263]: 
          - link [ref=e264] [cursor=pointer]:
            - /url: https://www.youtube.com/channel/UCmQRa3pWM9zsB474URz8ESg
            - generic [ref=e265]: 
```

# Test source

```ts
  1  | // Alert Handling
  2  | 
  3  | import { test } from'@playwright/test';
  4  | test('Alert Handling', async ({ page }) => {
  5  |   await page.goto('https://demo.automationtesting.in/Alerts.html');
  6  | 
  7  |     // Simple Alert
  8  |     await page.on('dialog', async (dialog) => {
  9  |         await dialog.accept();
  10 |         console.log("Alert: ", dialog.message()); // Print alert message
  11 |     });
  12 | 
  13 |     await page.locator('//button[@onclick="alertbox()"]').click();
  14 | 
  15 |     // Click Confirmation Alert Tab
  16 |     await page.locator('(//a[@class="analystic"])[2]').click();
  17 |     
  18 |     // Confirmation Alert
  19 |     await page.on('dialog', async(dialog) => {
  20 |         await dialog.dismiss();
  21 |         console.log("Confirmation Alert: ", dialog.message());
  22 |     });
  23 | 
> 24 |     await page.locator('//button[@class="btn btn-primary"]').click();
     |                                                              ^ Error: locator.click: Test timeout of 30000ms exceeded.
  25 | 
  26 |     // Click Prompt Alert Tab
  27 |     await page.locator('(//a[@class="analystic"])[3]').click();
  28 | 
  29 |     // Prompt Alert
  30 |     await page.on('dialog', async (dialog) => {
  31 |         await dialog.accept('Hii Buddy');
  32 |         console.log("Prompt Alert: ", dialog.message());
  33 |     });
  34 | 
  35 |     await page.locator('//button[@class="btn btn-info"]').click();
  36 | 
  37 |     // Wait for 3 Seconds
  38 |     await page.waitForTimeout(3000);
  39 | });
  40 | 
  41 | 
  42 | 
```