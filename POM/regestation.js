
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

const us=await this.page.locator('#username');
await us.fill(this.data.username)
}

async invaliduser(){

const us=await this.page.locator('#username');
await us.fill(this.data.invuser)
}
}





module.exports={reg}