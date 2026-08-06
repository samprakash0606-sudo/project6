
import{test}from'@playwright/test'
test ('Dropdown handling',async({page})=> {
await page.goto('https://letcode.in/dropdowns/')
await page.waitForTimeout(3000);
single--
const fruite = await page.locator('//select[@id="fruits"]')
await fruite.selectOption({label:"Banana"})
const fruiteText = await fruite.locator('option:checked').textContent()
console.log("selected fruite:",fruiteText)

multi--
const superHeros=await page .locator ('//select[@id="superheros"]')
await superHeros.selectOption([{index:2},{label:"Robin"},{value:"hb"}])
const heros= superHeros.locator('option:checked').allTextContents()
await page.waitForTimeout(3000);
console.log("selected text",heros)})
