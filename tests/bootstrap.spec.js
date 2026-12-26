const{test,expect}=require('@playwright/test')

test('bootstrp',async ({page})=>{

await page.goto('http://localhost:8080/ShopPractice.html');

const clk=page.locator('#bsMultiDropdown')
await clk.click()

const options=await page.locator('#bsMultiDropdown label').all()

for(let op of options){

const value=await op.textContent()

if(value.includes(' Option A') || value.includes(' Option B')){

    await op.check()
}

}

const opt=page.locator('#colorSelect')
await opt.selectOption(['Green','Blue'])

await page.waitForTimeout(5000)

})





