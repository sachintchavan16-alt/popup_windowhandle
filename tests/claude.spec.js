const {test,expect}=require('@playwright/test')
let page;

test.beforeAll(async({browser})=>{
 const context = await browser.newContext()
 page=await context.newPage()
await page.goto('http://localhost:8080/ShopPractice.html');
})

test.describe.skip('username',()=>{
        
 test('min_len', async()=>{



const user = page.locator('#username');
const usererror=page.locator('#usernameError')
await user.fill('as')
await user.press('Tab')

await expect(usererror).toHaveText('Username must be at least 3 characters.')

})

test('num', async()=>{



const user = page.locator('#username');
const usererror=page.locator('#usernameError')
await user.fill('123214234')
await usererror.press('Tab')

await expect(usererror).toHaveText('Username must start with a letter.')

})

test('num1', async()=>{



const user = page.locator('#username');
const usererror=page.locator('#usernameError')
await user.fill('123214234')
await user.press('Tab')

await expect(usererror).toHaveText('Username must start with a letter.')

})

test('more than 20', async()=>{



const user = page.locator('#username');
const usererror=page.locator('#usernameError')
await user.fill('etetertdfdgdfgdfgfdggdfgdfgfdg')
await user.press('Tab')

await expect(usererror).toHaveText('Username cannot exceed 20 characters.')

})


test('valid user', async()=>{



const user = page.locator('#username');
const usererror=page.locator('#usernameError')
await user.fill('sachin')
await user.press('Tab')
await expect(usererror).toHaveText('')

})
})

test.describe.skip('password_test',()=>{


test('blank password',async()=>{
  

const password=page.locator('#password')
await password.fill('')

const passerror=page.locator('#passwordError')
await password.press('Tab')

await expect(passerror).toHaveText('Password is required.')
})


test('valid password',async()=>{
   

const password=page.locator('#password')
await password.fill('Test@1234')

const passerror=page.locator('#passwordError')
await password.press('Tab')

await expect(passerror).toHaveText('')
})

test.describe('date picker',()=>{



    test('date',async()=>{

const pick= page.locator('#picker')
await pick.fill('1993-06-16')
})

})
})



test.skip('country_selections',async({})=>{

    const option=page.locator('#country')

    await expect(page.locator('#country option')).toHaveCount(3)

await option.selectOption('India');


await expect(option).toHaveValue('India');

await page.waitForTimeout(5000)

})


test.skip('gender selection',async()=>{

const gen=await page.locator('#male')
await gen.check()

await expect(gen).toBeChecked()
})

test('multiselect checkboxes',async({})=>{

const options=await page.$$('#skillsGroup label')

console.log(options)

for(let op of  options){

const value=await op.textContent()

if(value.includes('Selenium') ||value.includes('Playwright') ){

await op.check()

}

}

await page.waitForTimeout(5000)


})


test.only('multiselect_checkboxes',async({})=>{

const opsel=  page.locator('#colorSelect')
await opsel.selectOption(['Red','Green'])

await expect(opsel).toHaveValue('Red','Green')

await page.waitForTimeout(5000)

})


test('upload',async()=>{


  await  page.mouse.wheel(0,1500)
const upload =page.locator('#fileUpload')

await upload.setInputFiles('D:/test_a.png');

})