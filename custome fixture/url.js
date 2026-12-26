const{test : base,expect}=require('@playwright/test')


base.extend({
url1 :async ({page,context},use)=>{

await page.goto('file:///C:/Users/DELL/OneDrive/Desktop/shoppractice_with_validation.html');

}
})




module.exports={url}