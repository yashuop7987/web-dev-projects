

for(let i=0;i<=10;i++)
{
    console.log(`value is : ${i}`);
    for(let j=0;j<=10;j++)
    {
        console.log(`value is : ${j}`);
    }
}

for(let i=1;i<=1;i++)
{
    for(let j=1;j<=10;j++)
    {
        console.log(`${i} * ${j} = ${i*j}`);
    }
}


const arr = [1,2,3,4,5];

for (const num of arr) {
    console.log(num);
}

const str = "Hello Jee";

for(const char of str)
{
    console.log(char);
}


const m = new Map();

m.set('IN',"India");
m.set('USA',"united states of America");

for(const [key,value] of m)
{
    console.log(`${key} + ${value}`);
}

//objects are not iteratable using of 
// we have to use in 

const object = {
    c:'c++',
    java:'java',
    ruby:'ruby'
    };

    for(const key in object)
    {
        console.log(key);
    }

    for(const element in arr)
    {
        console.log(element);
    }

    //not iteratable map
   for(const key in m)
   {
    console.log(key);
   }


   arr.forEach(function(item){
    console.log(item);
   });

   arr.forEach((value)=>{
    console.log(value);
   })
function myfun(value){
    console.log(value);
}

arr.forEach((myfun)=>{
     console.log(myfun);
});

arr2 = [{name:"xyz" , price:500}, {name:"bcd" , price:200}];

arr2.forEach((item)=>{
    console.log(item);
})


const arr3 = [1,2,3,4,5,6];

arr3.forEach((item)=>{
    if(item%2==0)
    {  console.log(item);
        return item;
    }
});

const arr4 = arr3.filter((num)=>num>2);

console.log(arr4);


const array = [1,2,3,5,7,112,2,8,12,13,15,19];

function isPrime(n)
{ 
    if(n<2)
    {
        return false;
    }

    
    let c=0;
    for(let i=2;i<=n;i++)
    {
      if(n%i==0)
      {
        c++;
      }
    }

    if(c==0){
        return true;
    }else{
return false;
    }

}

console.log(array.filter(isPrime));