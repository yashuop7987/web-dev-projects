const temp = 41;

if(temp===41)
{   const power = 120;
    console.log(`temperature is same ${120}`);
}
else{
    console.log("not same");
}

const userLoggedIn =true;
const userCard = true;

if(userLoggedIn && userCard)
{
    console.log("logged in user");
}else{
    console.log('not logged in');
}

const userEmail = '';

if(userEmail.length==0)
{
    console.log("empty");
}


const emptyObj ={};

if(Object.keys(emptyObj).length===0)
{
    console.log("empty object");


}


//null collasing operator

let val1;
val1 = null ?? 10 ?? 20;
console.log(val1);


//ternary operator
//condition ? true:false;

const penePrice = 20;
penePrice>20?console.log("true"):console.log("false")
