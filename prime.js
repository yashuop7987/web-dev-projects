let n=7;


function check(num)
{ let c=0;
  for(let i=2;i<num;i++)
    { 
        if(num%i==0)
        {
          c++;
        }
    } 
 if(c==0)
 {
    return num;
 }
}

for(let i=1;i<=100;i++)
{
    console.log(check(i));
}





console.log(check(n));


