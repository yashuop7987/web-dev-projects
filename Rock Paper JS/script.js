
/*const obj = {
    wins:0,
    lose:0,
    tie:0
};*/
  

let obj = JSON.parse(localStorage.getItem('obj'))
|| {
     wins:0,
     lose:0,
     tie:0
    };
/*if(!obj) 
{
    obj={
     wins:0,
     lose:0,
     tie:0
    };
}*/
//console.log(JSON.parse(localStorage.getItem('score')));

updateScore();
 
function playGame(playerMove)
{
    const computerMove = pickComputerMove();
    let result ='';
    if(playerMove ==='Rock')
{
if (computerMove ==='Rock')
{   result='Tie.';
    console.log('Tie.');
}else if(computerMove ==='Paper')
{   result='You Lose.';
    console.log('You Lose.');
}else if(computerMove ==='Scissor')
{  result = 'You Win.';
    console.log('You Win.');
}
}
  
if(playerMove ==='Paper')
{
    if (computerMove ==='Rock')
{    result='You Win.';
    console.log('You Lose.');
}else if(computerMove ==='Paper')
{   result='Tie.';
    console.log('You Win.');
}else if(computerMove ==='Scissor')
{   result='You Lose.';
    console.log('Tie.');
}
}

if(playerMove ==='Scissor')
{
    if (computerMove ==='Rock')
{   result='You Win.';
    console.log('You Lose.');
}else if(computerMove ==='Paper')
{   result='Tie.';
    console.log('You Win.');
}else if(computerMove ==='Scissor')
{   result='You Lose.';
    console.log('Tie.');
}

}
      if(result==='You Win.')
      {
        obj.wins++;
      }else if(result==='You Lose.')
      {
        obj.lose++;
      }else if(result==='Tie.')
      {
        obj.tie++;
      }

      document.querySelector('.js-result').innerHTML = `result : ${result}`;
      document.querySelector('.js-moves').innerHTML=` You
        <img src="images/${playerMove}-emoji.png" class="icon">
        <img src="images/${computerMove}-emoji.png" class="icon">
        Computer`;
        updateScore();
      localStorage.setItem('score',JSON.stringify(obj));

}


    function pickComputerMove(){
 const number = Math.random();
    console.log(number);
     let computerMove ='';
     let result='';
    if(number>=0 && number<1/3)
{
    computerMove='Rock';
}else if(number >1/3 && number <2/3)
{
     computerMove='Paper';
}else if(number >2/3 && number <1)
{
     computerMove='Scissor';
}
return computerMove;

}

function updateScore()
{
    document.querySelector('.js-score').innerHTML = `Wins : ${obj.wins} , Loses : ${obj.lose} , Tie : ${obj.tie}`;
}