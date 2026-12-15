
const{testdata}=require('../testdata.js')
class reg{

constructor(page){

this.page=page;
this.username='#username';
this.password='Enter password';
this.email='#email';
this.date='#testDate';
this.country='#country';
this.amount='#amount';
this.colour='//select[@id="colorSelect"]/option';
this.bootstrap='#bsMultiBtnText';
this.check='#male';
this.file='#fileUpload';
this.submit='Submit & Register ➔'
this.data=new testdata()

}

async url(){
    await this.page.goto(this.data.url1)
}

async validuser(){

const us=await this.page.locator(this.username);
await us.fill(this.data.username)
}

async invaliduser(){

const us=await this.page.locator(this.username);
await us.fill(this.data.invuser)
}

async validpassword(){

const pass=await this.page.getByPlaceholder(this.password)
await pass.fill(this.data.passw)

}

async validmail(){

const em=this.page.locator(this.email)
em.fill(this.data.eid)

}

async datepicker(){
 const date=this.page.locator(this.date)
 await date.click()



}


}





module.exports={reg}