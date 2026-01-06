function userName(name="sam")
{
    if(!name)
    {
        console.log("please enter username");
        return;
    }
    return `${name} welcome`;
}


console.log(userName());


function cartPrice(...num1)
{
    return num1;
}

console.log(cartPrice(200,500,2000));


const user = {
    name:'yash',
    price: 400
};

function check(anyObj)
{
    return `user ${anyObj.name} and ${anyObj.price}`;
}