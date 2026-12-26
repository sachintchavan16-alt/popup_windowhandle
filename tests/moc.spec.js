const {test,expect}=require('@playwright/test')

test('mock',async({page})=>{


    await page.mouse.wheel(0,1500)

await page.route('http://localhost:8080/products.json',async route =>{
const json = [{ name : 'sachin',id: 523 }]

await route.fulfill({json})

})

await page.goto('http://localhost:8080/ShopPractice.html')
  await page.mouse.wheel(0,1800)
await page.waitForTimeout(5000)
})