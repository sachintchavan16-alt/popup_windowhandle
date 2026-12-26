const{test,expect}=require('@playwright/test')

test('dailog',async({page})=>{

await page.goto('http://localhost:8080/ShopPractice.html')

await page.waitForTimeout(5000)

 page.on('dialog', async dialog =>{

   const mes= dialog.message()

await dialog.accept('sachin')


})
await page.locator('#promptButton').click()
})