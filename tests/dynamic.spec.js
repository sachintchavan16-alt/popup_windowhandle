const{test,expect}=require('@playwright/test')

test('dailog',async({page})=>{
await page.goto('http://localhost:8080/ShopPractice.html')
const row=page.locator('#valueTable tr')
 const op=row.filter({hasText : 'ShopPractice Main'},{hasText : 'Rudra Store API'})

await op.locator('#rowCheck101').check()
await op.locator('#rowCheck102').check()

await page.waitForTimeout(5000)
})