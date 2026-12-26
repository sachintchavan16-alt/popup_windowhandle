const{test,expect}=require('@playwright/test')

test('frames',async({page})=>{


await page.goto('http://localhost:8080/ShopPractice.html')
const frame=page.frameLocator('#outerFrame')
const innerframe=frame.frameLocator('#innerFrame')
const search=innerframe.getByPlaceholder('Type keyword...')
await search.fill('rudra')
const box = innerframe.getByRole('button' ,{name:'Search'})
await box.click()
await page.waitForTimeout(4000)

})