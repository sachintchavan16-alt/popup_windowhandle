const{test,expect}=require('@playwright/test')

test('check box',async({page})=>{

await page.goto('http://localhost:8080/ShopPractice.html')
const options= page.locator('#skillsGroup')
const sel=options.locator('[value="Selenium"]')
const cy=options.locator('[value="Cypress"]')

await sel.check()
await cy.check()

await page.waitForTimeout(5000)
await expect(sel).toBeChecked()
await expect(cy).toBeChecked()
})