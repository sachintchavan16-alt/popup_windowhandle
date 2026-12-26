const{test,expect}=require('@playwright/test')


test('check box',async({page,context})=>{


    await page.goto('http://localhost:8080/ShopPractice.html')

const cl= page.locator('#popupBtn')
    const newpromise=context.waitForEvent('page')
    await cl.click()
    const newpage=await newpromise

const box=newpage.locator('[data-testid="help-question"]')
await box.fill('rudra')

const sub=newpage.getByTestId('help-submit')
await sub.click()

await page.waitForTimeout(5000)

})