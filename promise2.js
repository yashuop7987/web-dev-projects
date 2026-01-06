const a = 20;


const p = new Promise((resolve,reject)=>
{
    setTimeout(()=>{
        if(a==20)
        {
            resolve('successfull login');
        }else{
            reject('login error');
        }
    },2000);
});

console.log(p);

//fetch('http/').then().catch().finally(); 

const promiseOne = new Promise(function(resolve,reject){
   //do an async task
   //db calls , cryptography , network , validation , api calls
   setTimeout(()=>{
    console.log("async task");
    resolve();
   },1000);
});

promiseOne.then(()=>{
    console.log("promise consumed");
});

new Promise(function(resolve,reject){
    setTimeout(function(){
    console.log('async task 2');
    },1000)
}).then(function(){
    console.log('resolved');
})

