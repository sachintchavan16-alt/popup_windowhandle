const{test,expect,chromium}=require('@playwright/test')

test('popup',async({})=>{

    const browser=await chromium.launch();
    const context=await browser.newContext();
    const page1=await context.newPage();
await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

await page1.waitForTimeout(5000)
const promise=gitcontext.waitForEvent('page')
await page1.locator('//a[@href="http://www.orangehrm.com"]').click()
const newpage=await promise;


await expect(newpage).toHaveTitle('OrangeHRM: All in One HR Software for Businesses | OrangeHRM')

await page1.mouse.wheel(0,2000)
await page1.waitForTimeout(5000)

await page1.close()
})
