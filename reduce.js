const arr = [1,23,4,5,6,7,78,891,74];


const newArr = arr.filter((item)=> item%2===0);

console.log(newArr);

newArr.forEach((value)=>{
    console.log(value);
})

const newArr2 = arr.filter((item)=> {
    return !item%2==0;
});

console.log(newArr2);



const newArr3 = [];

arr.forEach((item)=>{

    if(item>10)
    {
        newArr3.push(item);
    }
});
newArr3.forEach((item)=>{
    console.log(item);
});


const myTotal = arr.reduce(function(acc,current){
    console.log(`acc : ${acc} , current : ${current}`)
    return acc+current
},0);

console.log(myTotal);