const {test,expect}=require('@playwright/test')

test('upload test',async ({page})=>{

await page.goto('http://localhost:8080/ShopPractice.html')
await page.mouse.wheel(0,300)
await page.locator('#fileUpload').setInputFiles(['C:/Users/DELL/OneDrive/Desktop/plan .png'])

await page.waitForTimeout(5000)
await page.locator('#fileUpload').setInputFiles([])
await page.waitForTimeout(5000)

})