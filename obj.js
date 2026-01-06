const products = {
    name : 'pen',
    price:20.5
};

console.log(products);


const p2 ={
    name : 'xyz',
    rating:{
        stars:4.5,
        count:85
    },
    fun : function fun1(){
        console.log('function inside the object');
    }
};

console.log(p2.rating.stars);
console.log(p2.fun());
p2.fun();

console.log(JSON.stringify(p2));
const str = JSON.stringify(p2);
console.log(str);
const str2 = JSON.parse(str);
console.log(str2);
//Math.random()
// Math is object in which random is a function

console.log('hello'.length);
console.log('hello'.toUpperCase);

const p3 = products;
console.log(p3===p2);
const {name,price} = p2;
