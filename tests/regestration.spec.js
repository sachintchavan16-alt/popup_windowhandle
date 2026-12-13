const {test,expect}=require('@playwright/test');

const{reg}=require('../POM/regestation.js')


///** @type {reg} */
let re;

test.beforeEach('url',async ({page})=>{

 re=new reg(page)

await re.url();

})

test('valid user',async ({page})=>{
await re.validuser()

await page.waitForTimeout(5000)

})

test('invalid user',async ({page})=>{
await re.invaliduser()

await page.waitForTimeout(5000)

})