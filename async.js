console.log("start take order");

setTimeout(()=>{
    for(let i=0;i<=10;i++)
    {
        console.log("Order "+i+" Recieved");
    }
},3000);

console.log("Food is getting prepared.. wait ");
fetch('https://jsonplaceholder.typicode.com/todos/1')
  .then(response => response.json())
  .then(json => console.log(json));