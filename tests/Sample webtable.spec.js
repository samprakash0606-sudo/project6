
import { test, expect }from'@playwright/test'
test('Static Web Table', async ({ page }) => {
await page.goto('https://testautomationpractice.blogspot.com/')

// 1. Get First Row Data

const rowData = await page.locator('//table[@name="BookTable"]//tr[2]//td') .allTextContents()
console.log(rowData)    
await expect(rowData).toEqual(['Learn Selenium','Amit','Selenium','300'])


    // 2. Get BookName Column Data

const columnData = await page.locator('//table[@name="BookTable"]//tr//td[1]').allTextContents()
console.log(columnData)

await expect(columnData).toContain('Master In Java')

columnData.forEach(value => console.log(value))

    // 3. Get Particular Cell Data
    // Row 4 -> Learn JS, Column 2 -> Animesh
    
const data = await page.locator('//table[@name="BookTable"]//tr[4]//td[2]').textContent()
console.log(data)
await expect(data).toEqual('Animesh')
})

