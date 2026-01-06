const sym = Symbol("mykey1");

const obj1 = {
    name:'yash',
    email:'xyz@gmail.com',
    [sym]:"key1",
    age:18,
    location:'Bhopal'
};



console.log(obj1.name);
console.log(obj1["name"]);
console.log(typeof obj1[sym]);
console.log(obj1[sym]);

console.log(obj1);
Object.freeze(obj1);
obj1.email="hello@gmail.com";
console.log(obj1);


obj1.greeting = function(){
    console.log("hello jee");
};

obj1.greeting2=function(){
    console.log(`hello ${this.name} welcome`);
};

console.log(obj1.greeting());
console.log(obj1.greeting2());