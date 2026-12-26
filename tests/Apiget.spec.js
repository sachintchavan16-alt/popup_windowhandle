const{test,expect}=require('@playwright/test')

test('get',async({request})=>{

const responce=await request.get('https://jsonplaceholder.typicode.com/users/2');

console.log(await responce.json())

await expect(responce.status()).toBe(200)

})


test('post',async({request})=>{

const res=await request.post('https://jsonplaceholder.typicode.com/posts',{
    data :{title:  'playwright',
body:   'learning api testing',
userId: 1}
})

expect(res.status()).toBe(201)

const id=await res.json()

console.log(id)

})

test('put',async({request})=>{

const res1=await request.put('https://jsonplaceholder.typicode.com/posts/2',{
    data :{title:  'selenium',
body:   'learning api testing',
userId: 1}
})

expect(res1.status()).toBe(200)

const id=await res1.json()

console.log(id)

})