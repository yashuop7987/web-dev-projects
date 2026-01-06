var a;
let b;

console.log(a);
a=20;
console.log(b);
b=20;

foo();

function foo(){
    console.log('hello');
}
//bar();

/*let bar = function (){
    console.log('bar');
};*/

const todo = ['make dinner','go walking','play music',
    'exercise'
];

for(let i=0;i<todo.length;i++)
{  const value = todo[i];
    console.log(value);
}

let nums = [1,2,3,4,5];
let sum=0;
for(let j=0;j<nums.length;j++)
{
    sum+=nums[j];
}
console.log(sum);

let num2=[];
for(let k=0;k<nums.length;k++)
{
    num2.push(nums[k]*2);
}
console.log(num2);
