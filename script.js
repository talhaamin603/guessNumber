let inp=document.querySelector("#guessInput");
let guessBtn=document.querySelector("#guessBtn");   
let message=document.querySelector("#message");
let randomNumber=Math.floor(Math.random()*100)+1;

guessBtn.addEventListener("click",function(){
    let userGuess=parseInt(inp.value);
    if(isNaN(userGuess) || userGuess < 1 || userGuess > 100){
        message.textContent="Please enter a valid number between 1 and 100.";
        return;
    }
    
    if(userGuess === randomNumber){
        message.textContent="Congratulations! You guessed the right number!";
    } else if(userGuess < randomNumber){
        message.textContent="Too low! Try again.";
    } else {
        message.textContent="Too high! Try again.";
    }
 });



