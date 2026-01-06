function outer()
{
    let ctr =0;
    console.log("outer",ctr);

    function inner()
    {
        ctr++;
        console.log("inner",ctr);
        function innermost()
        {
            ctr++;
            console.log("innermost",ctr);
            
        }
        return innermost;

    }
    return inner;
}
const value = outer(2);
console.log(value);