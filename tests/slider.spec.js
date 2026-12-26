const {test,expect}=require('@playwright/test')

test('slider',async({page})=>{

await page.goto('http://localhost:8080/ShopPractice.html')

const slider=page.locator('#rangeSlider')
await slider.fill('10')

await page.waitForTimeout(5000)
})