# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Instagram.spec.js >> Instagram Login
- Location: tests\Instagram.spec.js:3:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//button[@type="submit"]')

```

# Page snapshot

```yaml
- generic [ref=e12]:
  - generic [ref=e14]:
    - generic [ref=e15]:
      - img "Instagram" [ref=e19]
      - generic [ref=e22]:
        - generic [ref=e24]: See everyday moments from your close friends.
        - img [ref=e25]
    - generic [ref=e35]:
      - generic [ref=e42]: Log into Instagram
      - generic [ref=e47]:
        - generic [ref=e51]:
          - textbox "Mobile number, username or email" [ref=e52]: prakash
          - generic: Mobile number, username or email
        - generic [ref=e56]:
          - textbox "Password" [ref=e57]: Samprakash@13
          - generic: Password
          - button "Show password" [ref=e59] [cursor=pointer]:
            - img [ref=e60]
        - button "Log In" [active] [ref=e66] [cursor=pointer]:
          - generic [ref=e69]: Log in
        - link "Forgot password?" [ref=e72] [cursor=pointer]:
          - /url: /accounts/password/reset/
          - generic [ref=e75]: Forgot password?
        - button "Log in with Facebook" [ref=e78] [cursor=pointer]:
          - generic [ref=e79]:
            - img [ref=e81]
            - generic [ref=e84]: Log in with Facebook
        - link "Create new account" [ref=e87] [cursor=pointer]:
          - /url: /accounts/emailsignup/?next=
          - generic [ref=e90]: Create new account
        - img "Meta logo" [ref=e92]
  - separator [ref=e100]
  - contentinfo [ref=e102]:
    - generic [ref=e103]:
      - generic [ref=e105]:
        - link "Meta" [ref=e107] [cursor=pointer]:
          - /url: https://about.meta.com/
          - generic [ref=e108]: Meta
        - link "About" [ref=e110] [cursor=pointer]:
          - /url: https://about.instagram.com/
          - generic [ref=e111]: About
        - link "Blog" [ref=e113] [cursor=pointer]:
          - /url: https://about.instagram.com/blog/
          - generic [ref=e114]: Blog
        - link "Jobs" [ref=e116] [cursor=pointer]:
          - /url: https://about.instagram.com/about-us/careers
          - generic [ref=e117]: Jobs
        - link "Help" [ref=e119] [cursor=pointer]:
          - /url: https://help.instagram.com/
          - generic [ref=e120]: Help
        - link "API" [ref=e122] [cursor=pointer]:
          - /url: https://developers.facebook.com/docs/instagram
          - generic [ref=e123]: API
        - link "Privacy" [ref=e125] [cursor=pointer]:
          - /url: /legal/privacy/
          - generic [ref=e126]: Privacy
        - link "Terms" [ref=e128] [cursor=pointer]:
          - /url: /legal/terms/
          - generic [ref=e129]: Terms
        - link "Locations" [ref=e131] [cursor=pointer]:
          - /url: /explore/locations/
          - generic [ref=e132]: Locations
        - link "Popular" [ref=e134] [cursor=pointer]:
          - /url: /popular/
          - generic [ref=e135]: Popular
        - link "Instagram Lite" [ref=e137] [cursor=pointer]:
          - /url: /web/lite/
          - generic [ref=e138]: Instagram Lite
        - link "Meta AI" [ref=e140] [cursor=pointer]:
          - /url: https://www.meta.ai/?utm_source=foa_web_footer
          - generic [ref=e141]: Meta AI
        - link "Threads" [ref=e143] [cursor=pointer]:
          - /url: https://www.threads.com/
          - generic [ref=e144]: Threads
        - link "Contact Uploading & Non-Users" [ref=e146] [cursor=pointer]:
          - /url: https://www.facebook.com/help/instagram/261704639352628
          - generic [ref=e147]: Contact Uploading & Non-Users
        - link "Meta Verified" [ref=e149] [cursor=pointer]:
          - /url: /accounts/meta_verified/?entrypoint=web_footer
          - generic [ref=e150]: Meta Verified
      - generic [ref=e151]:
        - generic [ref=e152] [cursor=pointer]:
          - generic [ref=e153]:
            - generic [ref=e154]: English
            - img "Down chevron icon" [ref=e157]
          - combobox "Switch Display Language" [ref=e159]:
            - option "Afrikaans"
            - option "العربية"
            - option "Čeština"
            - option "Dansk"
            - option "Deutsch"
            - option "Ελληνικά"
            - option "English" [selected]
            - option "English (UK)"
            - option "Español (España)"
            - option "Español"
            - option "فارسی"
            - option "Suomi"
            - option "Français"
            - option "עברית"
            - option "Bahasa Indonesia"
            - option "Italiano"
            - option "日本語"
            - option "한국어"
            - option "Bahasa Melayu"
            - option "Norsk"
            - option "Nederlands"
            - option "Polski"
            - option "Português (Brasil)"
            - option "Português (Portugal)"
            - option "Русский"
            - option "Svenska"
            - option "ภาษาไทย"
            - option "Filipino"
            - option "Türkçe"
            - option "中文(简体)"
            - option "中文(台灣)"
            - option "বাংলা"
            - option "ગુજરાતી"
            - option "हिन्दी"
            - option "Hrvatski"
            - option "Magyar"
            - option "ಕನ್ನಡ"
            - option "മലയാളം"
            - option "मराठी"
            - option "नेपाली"
            - option "ਪੰਜਾਬੀ"
            - option "සිංහල"
            - option "Slovenčina"
            - option "தமிழ்"
            - option "తెలుగు"
            - option "اردو"
            - option "Tiếng Việt"
            - option "中文(香港)"
            - option "Български"
            - option "Français (Canada)"
            - option "Română"
            - option "Српски"
            - option "Українська"
        - generic [ref=e161]: © 2026 Instagram from Meta
```

# Test source

```ts
  1  | import { test } from '@playwright/test';
  2  | 
  3  | test('Instagram Login', async({page}) =>{
  4  | 
  5  |   await page.goto('https://www.instagram.com/accounts/login/');
  6  | 
  7  |   // Username
  8  |   await page.locator('//input[@autocomplete="username webauthn"]').fill('prakash');
  9  | 
  10 |   // Password
  11 |   await page.locator('//input[@type="password"]').fill('Samprakash@13');
  12 | 
  13 |   // Login Button
> 14 |   await page.locator('//button[@type="submit"]').click();
     |                                                  ^ Error: locator.click: Test timeout of 30000ms exceeded.
  15 |   
  16 | });
  17 | 
  18 | 
  19 | 
```