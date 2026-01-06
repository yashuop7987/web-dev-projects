console.log('start');
setTimeout(()=>{
    console.log("Timout..")
},0);

Promise.resolve().then(()=>
{
    console.log("promise resolved");
});
console.log("end");