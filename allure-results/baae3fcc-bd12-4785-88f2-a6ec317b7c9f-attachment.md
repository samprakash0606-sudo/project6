# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dropdown.spec.js >> Dropdown handling
- Location: tests\dropdown.spec.js:3:5

# Error details

```
ReferenceError: single is not defined
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e3]:
    - navigation "main navigation" [ref=e4]:
      - generic [ref=e5]:
        - link "LetCode Home" [ref=e6] [cursor=pointer]:
          - /url: /
          - img "LetCode" [ref=e7]
        - generic [ref=e8]:
          - link "Work-Space" [ref=e9] [cursor=pointer]:
            - /url: /test
          - generic [ref=e10]:
            - button "Products" [ref=e11] [cursor=pointer]:
              - text: Products
              - img [ref=e12]
            - generic:
              - link "Ortoni Report":
                - /url: /product/ortoni-report
              - link "LetXPath":
                - /url: /product/letxpath
              - link "Playwright Runner":
                - /url: /product/playwright-runner
          - generic [ref=e15]:
            - button "Grooming" [ref=e16] [cursor=pointer]:
              - text: Grooming
              - img [ref=e17]
            - generic:
              - link "Test Practice":
                - /url: /test-practice
              - link "Interview Q & A":
                - /url: /interview
              - link "Playwright Quiz":
                - /url: /pw-quiz
          - link "Courses" [ref=e20] [cursor=pointer]:
            - /url: /courses
          - link "Contact" [ref=e21] [cursor=pointer]:
            - /url: /contact
        - button "Switch to dark mode" [ref=e23] [cursor=pointer]:
          - img [ref=e24]
    - main [ref=e26]:
      - generic [ref=e28]:
        - generic [ref=e30]:
          - navigation "Breadcrumb" [ref=e31]:
            - link "Workspace" [ref=e32] [cursor=pointer]:
              - /url: /test
              - img [ref=e33]
              - generic [ref=e38]: Workspace
            - img [ref=e39]
            - generic [ref=e41]: Dropdown
          - heading "Dropdown" [level=1] [ref=e44]
        - generic [ref=e46]:
          - generic [ref=e48]:
            - generic [ref=e49]:
              - generic [ref=e50]: Select the apple using visible text
              - combobox "Select the apple using visible text" [ref=e52]:
                - option "Select Fruit" [selected]
                - option "Apple"
                - option "Mango"
                - option "Orange"
                - option "Banana"
                - option "Pine Apple"
            - generic [ref=e53]:
              - generic [ref=e54]: Select your super hero's
              - listbox "Select your super hero's" [ref=e56]:
                - option "Ant-Man" [ref=e57]
                - option "Aquaman" [ref=e58]
                - option "The Avengers" [ref=e59]
                - option "Batman" [ref=e60]
                - option "Batwoman" [ref=e61]
                - option "Black Panther" [ref=e62]
                - option "Captain America" [ref=e63]
                - option "Captain Marvel" [ref=e64]
                - option "Daredevil" [ref=e65]
                - option "Doc Savage" [ref=e66]
                - option "Doctor Strange" [ref=e67]
                - option "Elektra" [ref=e68]
                - option "Fantastic Four" [ref=e69]
                - option "Ghost Rider" [ref=e70]
                - option "Green Lantern" [ref=e71]
                - option "Guardians of the Galaxy" [ref=e72]
                - option "Hellboy" [ref=e73]
                - option "Incredible Hulk" [ref=e74]
                - option "Iron Man" [ref=e75]
                - option "Marvelman" [ref=e76]
                - option "Robin" [ref=e77]
                - option "The Shadow" [ref=e78]
                - option "Spider-Man" [ref=e79]
                - option "Supergirl" [ref=e80]
                - option "Superman" [ref=e81]
                - option "Thor" [ref=e82]
                - option "Wolverine" [ref=e83]
                - option "Wonder Woman" [ref=e84]
                - option "X-Men" [ref=e85]
            - generic [ref=e86]:
              - generic [ref=e87]: Select the last programming language and print all the options
              - combobox "Select the last programming language and print all the options" [ref=e89]:
                - option "JavaScript" [selected]
                - option "Java"
                - option "Python"
                - option "Swift"
                - option "C#"
            - generic [ref=e90]:
              - generic [ref=e91]: Select India using value & print the selected value
              - combobox "Select India using value & print the selected value" [ref=e93]:
                - option "Argentina" [selected]
                - option "Bolivia"
                - option "Brazil"
                - option "Chile"
                - option "Colombia"
                - option "Ecuador"
                - option "India"
                - option "Paraguay"
                - option "Peru"
                - option "Suriname"
                - option "Uruguay"
                - option "Venezuela"
          - generic [ref=e95]:
            - generic [ref=e96]:
              - img [ref=e97]
              - heading "Learning Points" [level=3] [ref=e100]
            - list [ref=e101]:
              - listitem [ref=e102]:
                - img [ref=e103]
                - generic [ref=e106]: selectByVisibleText()
              - listitem [ref=e107]:
                - img [ref=e108]
                - generic [ref=e111]: isMultiple()
              - listitem [ref=e112]:
                - img [ref=e113]
                - generic [ref=e116]: How to select multiple values
              - listitem [ref=e117]:
                - img [ref=e118]
                - generic [ref=e121]: selectByIndex()
              - listitem [ref=e122]:
                - img [ref=e123]
                - generic [ref=e126]: getOptions()
              - listitem [ref=e127]:
                - img [ref=e128]
                - generic [ref=e131]: selectByValue()
              - listitem [ref=e132]:
                - img [ref=e133]
                - generic [ref=e136]: getFirstSelectedOption()
            - generic [ref=e137]:
              - link "Watch Tutorial" [ref=e138] [cursor=pointer]:
                - /url: /video/dropdowns
                - img [ref=e139]
                - generic [ref=e141]: Watch Tutorial
              - generic [ref=e142]:
                - text: "Practice ID:"
                - code [ref=e143]: dropdowns
          - generic [ref=e144]:
            - generic:
              - generic:
                - insertion
        - generic:
          - generic:
            - generic:
              - insertion
    - contentinfo [ref=e145]:
      - generic [ref=e146]:
        - paragraph [ref=e147]:
          - text: © 2026 LetCode ·
          - link "Koushik Chatterjee" [ref=e148] [cursor=pointer]:
            - /url: https://www.linkedin.com/in/ortoni/
          - text: "&"
          - link "Bollineni Yaswanth" [ref=e149] [cursor=pointer]:
            - /url: https://www.linkedin.com/in/bollineni-lakshmi-yaswanth-14472a199
        - generic [ref=e150]:
          - link "GitHub" [ref=e151] [cursor=pointer]:
            - /url: https://github.com/ortoniKC
            - img [ref=e152]
          - link "YouTube" [ref=e155] [cursor=pointer]:
            - /url: https://www.youtube.com/@letcode
            - img [ref=e156]
          - link "LinkedIn" [ref=e159] [cursor=pointer]:
            - /url: https://www.linkedin.com/in/ortoni/
            - img [ref=e160]
          - link "Contact" [ref=e165] [cursor=pointer]:
            - /url: /contact
          - link "🍕 Support" [ref=e166] [cursor=pointer]:
            - /url: https://buymeacoffee.com/letcode
  - generic:
    - insertion:
      - generic:
        - iframe
```

# Test source

```ts
  1  | 
  2  | import{test}from'@playwright/test'
  3  | test ('Dropdown handling',async({page})=> {
  4  | await page.goto('https://letcode.in/dropdowns/')
  5  | await page.waitForTimeout(3000);
> 6  | single--
     |  ^ ReferenceError: single is not defined
  7  | const fruite = await page.locator('//select[@id="fruits"]')
  8  | await fruite.selectOption({label:"Banana"})
  9  | const fruiteText = await fruite.locator('option:checked').textContent()
  10 | console.log("selected fruite:",fruiteText)
  11 | 
  12 | multi--
  13 | const superHeros=await page .locator ('//select[@id="superheros"]')
  14 | await superHeros.selectOption([{index:2},{label:"Robin"},{value:"hb"}])
  15 | const heros= superHeros.locator('option:checked').allTextContents()
  16 | await page.waitForTimeout(3000);
  17 | console.log("selected text",heros)})
  18 | 
```