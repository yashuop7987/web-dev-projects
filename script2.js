const y = (x)=>{
    return x*x;
}

console.log(y(4));

const arr1 = [1,3,4];
const arr2 = [5,6,7];

const arr3 = arr1.concat(arr2);
console.log(arr3);

const stringfunc = ()=>{

    return "hello jee";
}

console.log(stringfunc());

let arrd = [1,2,3,4,5];

let sum = (y)=>{
    let s = 0;
    y.forEach(y => {
        s+=y;
    });
   return s;
}

console.log(sum(arrd));

//simple function
function greet(str){
    return str;
}

console.log(greet("hello"));


const number = (a,b)=>{
    if(a>b) return a;
    else return b;
}

console.log(number(2,5));


const nums = [2,4125,32,2,1,23,45,521];

const result = nums.filter((nums)=> nums%2===0);

console.log(result);
