for(let i=0;i<10;i++)
{
    console.log(i);
}

let c =12;
while(c<20)
{
    console.log(c);
    c++;
}

do{
    c++;
    console.log(c);
    
}while(c<30);


const employee = {name:"yash" , empId:"abc152"};
for(const key in employee)
{
    console.log(key,employee[key]);
}

const weekdays = ["monday","tuesday","wednesday","thursday","friday","saturday"];

for(const day in weekdays)
{
    console.log(day);
}