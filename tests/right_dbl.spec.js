const{test,expect}=require('@playwright/test')

test('bootstrp',async ({page})=>{
await page.goto('http://localhost:8080/ShopPractice.html')

page.on('dialog',async dialog=>{

await dialog.accept();
})
const dbl=page.getByText('Double Click Me')

await dbl.dblclick()
await page.waitForTimeout(5000)

const right=page.locator('#rightClickBtn')
await right.click({button : 'right'})



//drag and drop 

const dr1=page.locator('[draggable="true"]')

const drop=page.locator('#drop1')

await dr1.dragTo(drop)

await page.waitForTimeout(5000)

})