const obj ={};
//const obj = new Object();

obj.name="yash";
obj.email="xyz@gmail.com";
obj.location=false;

console.log(obj);


//nested objects
const obj2 = {
    name:"xyz",
    obj3:{
        id:1,
        obj4:{
            id:3

        }
    }
}


const obj3 = {
    a:1,
    b:2
};
const obj4 = {
    c:3,
    d:5
};

const obj5 = Object.assign({},obj3,obj4);

console.log(obj5);

console.log(Object.keys(obj4));
console.log(Object.values(obj4));


const course = {
    name: "js course",
    price: "744",
    courseInstructor:"xyz"
};
const{courseInstructor} = course;
console.log(courseInstructor);

const{courseInstructor:instructor} =course;
console.log(instructor);