const{test,expect}=require('@playwright/test')

test('shadow',async({page})=>{

await page.goto('http://localhost:8080/ShopPractice.html')


page.on('dialog',async dialog =>{

await dialog.accept()

})

 const sh=page.getByText('Shadow DOM Button')
await sh.click()
})