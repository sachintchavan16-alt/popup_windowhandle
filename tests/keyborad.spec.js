const{test,expect}=require('@playwright/test')

test('check box',async({page})=>{


    await page.goto('http://localhost:8080/ShopPractice.html')

     const copy=page.locator('#inputText1')
     await copy.fill('rudra')

await page.keyboard.press('Control+A')
await page.keyboard.press('Control+C')
await page.keyboard.press('Tab')
await page.keyboard.press('Control+V')

await page.waitForTimeout(5000)

})